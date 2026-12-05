import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const run = promisify(execFile);
const filename = version => `osmd-${version}.min.js`;
const bundle = version => `
  globalThis.opensheetmusicdisplay = {
    OpenSheetMusicDisplay: class { static Version = '${version}'; },
    MXLHelper: { MXLtoXMLstring() {} },
    VexFlowMusicSheetDrawer: class { drawPedals() {} },
  };
`;
const oldVersion = '1.0.0';
const newVersion = '2.0.0';
const oldName = filename(oldVersion);
const vendorDir = 'public/vendor';
const sources = {
  'src/domain/notation.ts': `const url = 'vendor/${oldName}';\n`,
  'scripts/build-standalone.mjs': `join(ROOT, 'public', 'vendor', '${oldName}');\n`,
  'scripts/split-etude.mjs': `const OSMD_SOURCE = join(ROOT, 'public', 'vendor', '${oldName}');\n`,
};

// The fixture runs the actual CLI with a local package and deterministic I/O
// failures so its result is independent of npm, tar, and filesystem permissions.
const setup = `
  import childProcess from 'node:child_process';
  import { syncBuiltinESMExports } from 'node:module';
  import fs from 'node:fs/promises';
  import { join } from 'node:path';
  import { promisify } from 'node:util';
  import { setTimeout as delay } from 'node:timers/promises';

  const writeFile = fs.writeFile;
  fs.writeFile = async (path, data, ...options) => {
    if (process.env.ETUDE_OSMD_FAIL === 'write' && String(data).includes('vendor/${filename(newVersion)}')) {
      await writeFile(path, 'partial write', ...options);
      throw new Error('injected notation write failure');
    }
    await writeFile(path, data, ...options);
  };
  const rename = fs.rename;
  fs.rename = async (from, to) => {
    if (process.env.ETUDE_OSMD_FAIL === 'install' && to.endsWith('build-standalone.mjs')) {
      throw new Error('injected install failure');
    }
    await rename(from, to);
  };
  childProcess.execFile = () => {};
  childProcess.execFile[promisify.custom] = async (command, args, options) => {
    if (args.includes('pack')) {
      await writeFile(join(options.cwd, 'fixture.tgz'), '');
    } else if (command === 'tar') {
      const pkg = join(args[3], 'package');
      await fs.mkdir(join(pkg, 'build'), { recursive: true });
      await writeFile(join(pkg, 'package.json'), JSON.stringify({ version: '${newVersion}' }));
      await writeFile(join(pkg, 'build', 'opensheetmusicdisplay.min.js'), ${JSON.stringify(bundle(newVersion))});
    } else {
      const vendorFiles = await fs.readdir(join(options.cwd, 'public/vendor'));
      if (vendorFiles.join(',') !== '${filename(newVersion)}') {
        throw new Error('verification builds would copy staging files from public/vendor');
      }
      if (process.env.ETUDE_OSMD_FAIL === 'hold') {
        await writeFile('verification-held', '');
        while (!(await fs.readdir('.')).includes('release-verification')) await delay(10);
      }
      if (process.env.ETUDE_OSMD_FAIL === 'gate') throw new Error('injected gate failure');
    }
    return { stdout: '', stderr: '' };
  };
  syncBuiltinESMExports();
`;

describe('OSMD updater rollback', () => {
  let root;

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'etude-osmd-test-'));
    const files = { ...sources, [`${vendorDir}/${oldName}`]: bundle(oldVersion), 'setup.mjs': setup };
    for (const [file, contents] of Object.entries(files)) {
      const path = join(root, file);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, contents);
    }
    await copyFile(new URL('../../scripts/update-osmd.mjs', import.meta.url), join(root, 'scripts/update-osmd.mjs'));
  });

  afterEach(async () => {
    await rm(root, { force: true, recursive: true });
  });

  function update(failure, keep) {
    const args = ['--import', './setup.mjs', 'scripts/update-osmd.mjs', newVersion, '--skip-e2e'];
    if (keep) args.push('--keep');
    return run(process.execPath, args, { cwd: root, env: { ...process.env, ETUDE_OSMD_FAIL: failure } });
  }

  async function expectInstalled(version) {
    const installedName = filename(version);
    expect(await readdir(join(root, vendorDir))).toEqual([installedName]);
    expect((await readdir(root)).filter(name => name.startsWith('.etude-osmd-'))).toEqual([]);
    expect(await readFile(join(root, vendorDir, installedName), 'utf8')).toBe(bundle(version));
    for (const [file, original] of Object.entries(sources)) {
      expect(await readFile(join(root, file), 'utf8')).toBe(original.replace(oldName, installedName));
      expect((await readdir(join(root, dirname(file)))).filter(name => name.startsWith('.etude-osmd-'))).toEqual([]);
    }
  }

  it.each([false, true])('preserves the original bundle and references after a partial write (--keep=%s)', async (keep) => {
    await expect(update('write', keep)).rejects.toMatchObject({ stderr: expect.stringContaining('injected notation write failure') });
    await expectInstalled(oldVersion);
  });

  it('restores files already installed when a later replacement cannot be moved into place', async () => {
    await expect(update('install', true)).rejects.toMatchObject({ stderr: expect.stringContaining('injected install failure') });
    await expectInstalled(oldVersion);
  });

  it('installs the replacement bundle and all references when verification passes', async () => {
    await update('none', false);
    await expectInstalled(newVersion);
  });

  it('refuses a second update while verification owns the checkout', async () => {
    const activeUpdate = update('hold', false).catch(error => error);
    try {
      await vi.waitFor(async () => expect(await readdir(root)).toContain('verification-held'));
      await expect(update('none', false)).rejects.toMatchObject({ stderr: expect.stringContaining('Another OSMD update') });
    } finally {
      await writeFile(join(root, 'release-verification'), '');
      expect(await activeUpdate).not.toBeInstanceOf(Error);
    }
    await expectInstalled(newVersion);
  });

  it.each([false, true])('applies --keep=%s to verification gate failures', async (keep) => {
    await expect(update('gate', keep)).rejects.toMatchObject({ stderr: expect.stringContaining('injected gate failure') });
    await expectInstalled(keep ? newVersion : oldVersion);
  });
});

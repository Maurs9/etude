/**
 * Romanian puts "de" between a number and the noun it counts, except after 1 to 19 (and 101 to 119, …): "12 note", but
 * "25 de note". Romanian strings mark the place with `[de]` right after the number: `%s[de] note`.
 */
export function romanianDe(text: string): string {
  if (!text.includes('[de]')) return text;
  return text.replace(/([\d.,\u00a0\u202f]*)\[de\]/g, (_, number: string) => {
    const n = Number(number.replace(/\D/g, ''));
    return number + (n && (n % 100 === 0 || n % 100 >= 20) ? ' de' : '');
  });
}

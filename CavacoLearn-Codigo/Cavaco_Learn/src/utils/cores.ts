export function ehCorHexadecimal(valor: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(valor.trim());
}

export function formatEuros(price: number) {
  const euros = (price / 100).toFixed(2).replace('.', ',') + ' €'
  return euros
}

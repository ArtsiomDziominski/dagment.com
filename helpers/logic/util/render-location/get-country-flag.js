export default (countryCode) => {
  if (!countryCode) return ''
  return `<svg class="svg-flag"><use xlink:href="/flags.svg#f-${countryCode}" /></svg>`
}

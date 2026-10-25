export default (params) => {
  const values = Object.values(params)
  return values.join('-')
}

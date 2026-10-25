export default ({ allCookies, store }) => {
  const { comparison_companies } = allCookies
  if (comparison_companies) store.commit('comparison/addItems', comparison_companies)
}

export default {
  setStoreNames(items) {
    return items.map((e) => {
      const translation = e.translations
        ? e.translations.find((f) => String(f.language_id) === '41')
        : null

      const name = translation
        ? translation.name || translation.name_full || translation.name_short
        : e.uri
      return {
        ...e,
        name,
        shortName: translation ? translation.name_short : ''
      }
    })
  }
}

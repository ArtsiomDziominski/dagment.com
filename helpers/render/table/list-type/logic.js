export const sortVesselTypes = (array, headers) => {
  const result = []
  const rootTypes = array.filter((e) => !e.parent)

  const items = array.filter((e) => e.parent)

  items.forEach((item, index) => {
    items[index].childs = items.filter((e) => Number(e.parent.id) === Number(item.id))
  })

  rootTypes.forEach((mainType) => {
    const types = items.filter((e) => Number(mainType.id) === Number(e.parent.id))
    result.push(types)
  })

  result.forEach((item, index) => {
    result[index] = item.map((e) => (e.childs ? getNodes(e, result[index], '–', rootTypes) : e))
  })

  return result
}

const getNodes = (item, items, divider, rootTypes) => {
  let counter = 0
  if (Array.isArray(item)) {
    return item.map((e) => getNodes(e, items, divider, rootTypes))
  }

  counter = countDividerLength(item, 0, items)
  counter--

  const isRootChild = rootTypes.map((e) => Number(e.id)).includes(Number(item.parent.id))

  if (item.childs && item.childs.length) {
    item.childs = getNodes(item.childs, items, divider, rootTypes)

    const node = `
    <div class="flex column">
      <a href="/vessels/types/${item.uri}/${item.id}/" target="_blank">${
      isRootChild ? item.name : `${divider.repeat(counter)} ${item.name}`
    }</a>
      <div class="flex column">${item.childs.map((child) => child.node).join('')}</div>
    </div>`

    return { ...item, node }
  } else if (divider && !isRootChild) {
    return {
      ...item,
      node: `<a href="/vessels/types/${item.uri}/${item.id}/" target="_blank">${divider.repeat(
        counter
      )} ${item.name}</a>`
    }
  } else {
    return item
  }
}

const countDividerLength = (item, counter, items) => {
  const found = items.find((e) => String(e.id) === String(item.id))

  if (found) {
    return counter + 1
  }

  const array = items.filter((e) => e.childs && e.childs.length)
  let number = 0
  array.forEach((e) => {
    const newNumber = countDividerLength(item, counter + 1, e.childs)
    if (newNumber > number) {
      number = newNumber
    }
  })
  return number
}

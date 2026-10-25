// TODO
export default (columns) => {
  const list = ['Capital', 'Share par value', 'Shares']

  const output = Object.fromEntries(
    list.map((name) => {
      const result = {}
      if (name === 'Capital') {
        for (const item of columns[name]) {
          result[
            item.name
          ] = `legal_entities.shares.kind=${item.type}&legal_entities.shares.capital`
        }
      } else if (name === 'Share par value') {
        result.Classes = {}
        result.Kinds = {}
        result.Types = {}
      } else if (name === 'Shares') {
        result.Classes = {}
        result.Kinds = {}
        result.Types = {}
      }

      return [name, result]
    })
  )

  return output
}

// const config = {
//   Capital: {
//     output: {
//       table: 'shares.kind_name'
//     }
//   },
//   'Share par value': {
//     items: [
//       {
//         columnName: 'Classes',
//         output: {
//           table: 'shares.class_name'
//         }
//       },
//       {
//         columnName: 'Kinds',
//         output: {
//           table: 'shares.kind_name'
//         }
//       },
//       {
//         columnName: 'Types',
//         output: {
//           table: 'shares.type_name'
//         }
//       }
//     ]
//   },
//   Shares: {
//     items: [
//       {
//         columnName: 'Classes',
//         output: {
//           table: 'shares.class_name'
//         }
//       },
//       {
//         columnName: 'Kinds',
//         output: {
//           table: 'shares.kind_name'
//         }
//       },
//       {
//         columnName: 'Types',
//         output: {
//           table: 'shares.type_name'
//         }
//       }
//     ]
//   }
// }

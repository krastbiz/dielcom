import { rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { readSheet } from 'read-excel-file/node'

const source = process.argv[2] ?? 'data/components.xlsx'
const destination = path.resolve('data/catalog-data.json')
const [header, ...rows] = await readSheet(source)
const expected = ['Brand', 'PartNumber', 'Available', 'Year', 'Price', 'id', 'Category', 'Subcategory']

if (!header || !expected.every((column) => header.includes(column))) {
    throw new Error(`Ожидались столбцы: ${expected.join(', ')}`)
}

const indexes = Object.fromEntries(expected.map((column) => [column, header.indexOf(column)]))
const seenIds = new Set()
const text = (value) => String(value ?? '').trim()

const catalog = rows.flatMap((row, index) => {
    if (row.every((value) => value === null)) return []
    const data = Object.fromEntries(expected.map((column) => [column, row[indexes[column]]]))
    const partnumber = text(data.PartNumber)
        .replace(/^\(|\)$/g, '')
        .replace(/\s+/g, '')
    const id = Number(data.id)
    if (!partnumber || data.id == null || !Number.isSafeInteger(id) || seenIds.has(id)) {
        throw new Error(`Строка ${index + 2}: требуется партномер и уникальный числовой id.`)
    }
    seenIds.add(id)
    const quantity = Number(data.Available)
    const available = quantity > 0 ? quantity : Number.isFinite(quantity) ? 'Под заказ' : text(data.Available)
    return [
        {
            brand: text(data.Brand),
            partnumber,
            available,
            year: text(data.Year),
            price: typeof data.Price === 'number' ? data.Price : text(data.Price),
            id,
            category: text(data.Category),
            subcategory: text(data.Subcategory),
        },
    ]
})

if (catalog.length === 0) throw new Error('В таблице нет позиций.')
const temporary = `${destination}.${process.pid}.tmp`
await writeFile(temporary, JSON.stringify(catalog, null, 2))
await rename(temporary, destination)
console.log(`Обновлено позиций: ${catalog.length}`)

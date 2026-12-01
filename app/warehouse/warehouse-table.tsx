'use client'

import clsx from 'clsx'
import Fuse from 'fuse.js'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import styles from '../site.module.css'
import { saveItem, useSelection } from './selection'
import table from './warehouse.module.css'

type Row = {
    id: number
    partnumber: string
    brand: string
    available: string | number
    year: string
    price: string | number
}

const columns = [
    ['partnumber', 'Партномер'],
    ['brand', 'Бренд'],
    ['available', 'Остаток'],
    ['year', 'Год выпуска'],
    ['price', 'Цена, ₽'],
] as const
const collator = new Intl.Collator('ru', { sensitivity: 'base', numeric: true })
const decimal = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const normalize = (value: string) => value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')

function compareRows(a: Row, b: Row, key: (typeof columns)[number][0], direction: number) {
    const first = a[key]
    const second = b[key]
    if (key === 'available' || key === 'price') {
        const firstAmount = Number(first)
        const secondAmount = Number(second)
        if (!(firstAmount > 0) || !(secondAmount > 0)) {
            return Number(secondAmount > 0) - Number(firstAmount > 0)
        }
        return direction * (firstAmount - secondAmount)
    }
    return direction * collator.compare(String(first), String(second))
}

export function WarehouseTable({ stock, initialQuery }: { stock: Row[]; initialQuery: string }) {
    const [query, setQuery] = useState(initialQuery)
    const [sort, setSort] = useState<{ key: (typeof columns)[number][0]; direction: 1 | -1 }>({
        key: 'partnumber',
        direction: 1,
    })
    const selection = useSelection()
    const selectedCount = Object.values(selection).filter((item) => item.selected && item.quantity > 0).length
    const index = useMemo(
        () =>
            new Fuse(stock, {
                keys: ['partnumber', 'brand'],
                threshold: 0.2,
                ignoreLocation: true,
                minMatchCharLength: 3,
            }),
        [stock],
    )
    const search = normalize(query)
    const matches = stock.filter(
        ({ partnumber, brand }) => normalize(partnumber).includes(search) || normalize(brand).includes(search),
    )
    const rows = (
        matches.length === 0 && search.length >= 3 ? index.search(query.trim()).map((result) => result.item) : matches
    ).sort((a, b) => compareRows(a, b, sort.key, sort.direction))

    return (
        <>
            <div className={table.toolbar}>
                <div className={styles['brand-search']}>
                    <label htmlFor="warehouse-query">Найти на складе</label>
                    <div className={styles['search-input']}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="10" cy="10" r="6" />
                            <path d="m15 15 6 6" />
                        </svg>
                        <input
                            id="warehouse-query"
                            type="search"
                            value={query}
                            maxLength={120}
                            placeholder="Партномер или бренд"
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                </div>
                <Link href="/request" className={styles.button}>
                    Запросить КП{' '}
                    {selectedCount > 0 && (
                        <span className={table.count} aria-label={`Выбрано позиций: ${selectedCount}`}>
                            {selectedCount}
                        </span>
                    )}
                </Link>
            </div>
            <p className={table.status} role="status">
                Найдено позиций: {rows.length}
            </p>
            {rows.length === 0 ? (
                <div className={styles['empty-brands']}>
                    <p>Позиция не найдена. Уточним возможность поставки по запросу.</p>
                    <Link href={{ pathname: '/request', query: { product: query.trim() } }}>Запросить компонент</Link>
                </div>
            ) : (
                <div className={table.scroll} tabIndex={0} role="region" aria-label="Таблица складских остатков">
                    <table className={table.stock}>
                        <caption className={styles['sr-only']}>Остатки на складе</caption>
                        <thead>
                            <tr>
                                {columns.map(([key, label]) => (
                                    <th
                                        scope="col"
                                        key={key}
                                        aria-sort={
                                            sort.key === key
                                                ? sort.direction === 1
                                                    ? 'ascending'
                                                    : 'descending'
                                                : undefined
                                        }
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSort({
                                                    key,
                                                    direction: sort.key === key && sort.direction === 1 ? -1 : 1,
                                                })
                                            }
                                        >
                                            {label}
                                            <span aria-hidden="true">
                                                {sort.key === key ? (sort.direction === 1 ? '↑' : '↓') : '↕'}
                                            </span>
                                        </button>
                                    </th>
                                ))}
                                <th scope="col" className={table.selection}>
                                    В заявку
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map(({ partnumber, brand, available, year, price, id }) => {
                                const key = `${partnumber}-${brand}-${id}`
                                const item = selection[key]
                                const checked = Boolean(item?.selected && item.quantity > 0)
                                const quantity = item?.quantity > 0 ? item.quantity : 1
                                const inStock = typeof available === 'number' && available > 0
                                const update = (selected: boolean, quantity: number) =>
                                    saveItem(key, { partnumber, brand, price, selected, quantity })
                                return (
                                    <tr key={id}>
                                        <th scope="row">{partnumber}</th>
                                        <td>{brand || '—'}</td>
                                        <td>
                                            <span
                                                className={clsx(table.badge, inStock ? table.inStock : table.onOrder)}
                                            >
                                                {inStock ? `${available} шт.` : available || 'Под заказ'}
                                            </span>
                                        </td>
                                        <td>{year || '—'}</td>
                                        <td>{Number(price) > 0 ? decimal.format(Number(price)) : 'По запросу'}</td>
                                        <td>
                                            <div className={table.controls}>
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    aria-label={`Добавить ${partnumber} в заявку`}
                                                    onChange={(event) => update(event.target.checked, quantity)}
                                                />
                                                {checked && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            aria-label={`Уменьшить количество ${partnumber}`}
                                                            onClick={() => update(quantity > 1, quantity - 1)}
                                                        >
                                                            −
                                                        </button>
                                                        <span>{quantity}</span>
                                                        <button
                                                            type="button"
                                                            aria-label={`Увеличить количество ${partnumber}`}
                                                            onClick={() => update(true, quantity + 1)}
                                                        >
                                                            +
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    )
}

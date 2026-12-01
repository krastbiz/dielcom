import clsx from 'clsx'
import Link from 'next/link'
import { brandNames, featured } from './data'
import styles from '../site.module.css'

const aliases = [
    ['сименс', 'siemens'],
    ['шнайдер', 'schneider'],
    ['омрон', 'omron'],
    ['фесто', 'festo'],
    ['техас', 'texas'],
]
export const normalizeBrandQuery = (value: string) => value.toLocaleLowerCase('ru').replace(/[\s+&.\-]/g, '')

export function findBrandNames(query: string, names: readonly string[] = brandNames) {
    const normalized = normalizeBrandQuery(query)
    const search = aliases.find(([alias]) => alias === normalized)?.[1] ?? normalized
    return names.filter((name) => normalizeBrandQuery(name).includes(search))
}

export function BrandSearchField({
    query,
    onChange,
    placeholder,
}: {
    query: string
    onChange: (value: string) => void
    placeholder: string
}) {
    return (
        <div className={styles['brand-search']}>
            <label htmlFor="brand-query">Найти производителя</label>
            <div className={styles['search-input']}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10" cy="10" r="6" />
                    <path d="m15 15 6 6" />
                </svg>
                <input
                    id="brand-query"
                    type="search"
                    placeholder={placeholder}
                    autoComplete="off"
                    maxLength={80}
                    value={query}
                    onChange={(event) => onChange(event.target.value)}
                />
            </div>
        </div>
    )
}

export function BrandResults({
    names,
    query,
    highlightFeatured = false,
}: {
    names: readonly string[]
    query: string
    highlightFeatured?: boolean
}) {
    if (names.length === 0) {
        return (
            <div className={styles['empty-brands']}>
                <p>Такого производителя пока нет в списке. Проверим возможность поставки по вашему запросу.</p>
                <Link href={{ pathname: '/request', query: { brand: query.trim() } }}>
                    Запросить этого производителя
                </Link>
            </div>
        )
    }

    return (
        <ul className={clsx(styles['brand-grid'], styles['directory-grid'])}>
            {names.map((name) => {
                const brand = highlightFeatured ? featured.find((item) => item.name === name) : undefined
                return (
                    <li key={name}>
                        <Link
                            className={clsx(styles['brand-card'], !brand && styles.directory)}
                            aria-label={`Запросить продукцию ${name}`}
                            href={{ pathname: '/request', query: { brand: name } }}
                        >
                            <span className={clsx(styles['brand-wordmark'], brand && styles[brand.variant])}>
                                {brand?.label ?? name}
                            </span>
                            <span className={styles['brand-action']} aria-hidden="true">
                                +
                            </span>
                            {brand && <p>{brand.description}</p>}
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}

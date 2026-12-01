'use client'

import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { products } from './products'
import styles from './site.module.css'

const filters = [
    ['all', 'Все направления'],
    ['electronics', 'Электроника'],
    ['automation', 'Автоматика'],
    ['measurement', 'Измерительная техника'],
]

export function Catalog() {
    const [filter, setFilter] = useState('all')
    const visibleProducts = filter === 'all' ? products : products.filter((product) => product.category === filter)

    return (
        <section
            className={clsx(styles.section, styles['catalog-section'])}
            id="catalog"
            aria-labelledby="catalog-title"
        >
            <div className={styles.wrap}>
                <div className={styles['section-heading']}>
                    <div>
                        <div className={styles.eyebrow}>НАПРАВЛЕНИЯ ПОСТАВОК</div>
                        <h2 id="catalog-title">
                            Всё для ваших задач.
                            <br />У одного поставщика.
                        </h2>
                    </div>
                    <p>Электронные компоненты, автоматика и приборы ведущих мировых производителей — под ваш запрос.</p>
                </div>
                <div className={styles['filter-tabs']} role="group" aria-label="Направление продукции">
                    {filters.map(([id, label]) => (
                        <button
                            type="button"
                            key={id}
                            className={filter === id ? styles.active : undefined}
                            aria-pressed={filter === id}
                            onClick={() => setFilter(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className={styles['catalog-grid']}>
                    {visibleProducts.map((product) => (
                        <article key={product.category} className={styles['product-card']}>
                            <div className={styles['product-visual']}>
                                <span>{product.label}</span>
                                <Image src={product.image} alt={product.alt} width={360} height={210} />
                            </div>
                            <div className={styles['product-copy']}>
                                <h3>{product.title}</h3>
                                <p>{product.description}</p>
                                <ul>
                                    {product.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                                <Link
                                    className={styles['text-button']}
                                    href={{ pathname: '/request', query: { product: product.title } }}
                                >
                                    {product.action}
                                    <span aria-hidden="true">+</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                <div className={styles['catalog-search']}>
                    <div>
                        <h3>Знаете точный партномер?</h3>
                        <p>Проверьте позицию в действующем каталоге.</p>
                    </div>
                    <form action="/warehouse" method="get">
                        <label className={styles['sr-only']} htmlFor="part-number">
                            Партномер или название компонента
                        </label>
                        <input
                            id="part-number"
                            name="q"
                            type="search"
                            placeholder="Например, 6ES7 или STM32"
                            required
                            maxLength={120}
                        />
                        <button className={clsx(styles.button, styles['button-navy'])} type="submit">
                            Найти
                        </button>
                    </form>
                    <Link href="/warehouse">Посмотреть наличие на складе</Link>
                </div>
            </div>
        </section>
    )
}

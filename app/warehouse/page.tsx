import type { Metadata } from 'next'
import clsx from 'clsx'
import stock from '../../data/catalog-data.json'
import styles from '../site.module.css'
import { WarehouseTable } from './warehouse-table'

export const metadata: Metadata = {
    title: 'В наличии',
    alternates: { canonical: '/warehouse' },
    description: 'Складские остатки электронных компонентов с поиском по партномеру и бренду.',
}

export default async function WarehousePage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
    const { q } = await searchParams
    const query = typeof q === 'string' ? q.slice(0, 120) : ''
    return (
        <section className={clsx(styles.section, styles['directory-section'])} aria-labelledby="warehouse-title">
            <div className={styles.wrap}>
                <h1 className={styles['page-title']} id="warehouse-title">
                    В наличии
                </h1>
                <p className={styles['page-intro']}>
                    Найдите компонент и добавьте нужное количество в запрос. Цены и сроки подтверждаем при обработке
                    заявки.
                </p>
                <WarehouseTable stock={stock} initialQuery={query} key={query} />
            </div>
        </section>
    )
}

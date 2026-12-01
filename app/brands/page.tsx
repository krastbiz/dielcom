import type { Metadata } from 'next'
import clsx from 'clsx'
import { BrandsDirectory } from './brands-directory'
import styles from '../site.module.css'

export const metadata: Metadata = {
    title: 'Бренды',
    alternates: { canonical: '/brands' },
    description:
        'Производители электронных компонентов, автоматики и оборудования. Поиск по списку брендов ЭлСи-Трейд.',
}

export default function BrandsPage() {
    return (
        <section className={clsx(styles.section, styles['directory-section'])} aria-labelledby="brands-title">
            <div className={styles.wrap}>
                <h1 className={styles['page-title']} id="brands-title">
                    Бренды
                </h1>
                <p className={styles['page-intro']}>Производители электроники, автоматики и измерительных приборов.</p>
                <BrandsDirectory />
            </div>
        </section>
    )
}

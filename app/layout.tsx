import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteAnalytics } from './site-analytics'
import { SiteHeader } from './site-header'
import './globals.css'
import styles from './site.module.css'

export const metadata: Metadata = {
    metadataBase: new URL('https://elctrade.ru'),
    title: { default: 'ЭлСи-Трейд — электронные компоненты и промышленная автоматика', template: '%s | ЭлСи-Трейд' },
    description:
        'Оптовые поставки электронных компонентов, промышленной автоматики и измерительных приборов. Подбор оборудования и подготовка коммерческого предложения для предприятий и ИП.',
    icons: { icon: '/redesign/logo.svg' },
    verification: { yandex: '47cd41084741f167' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="ru">
            <body className={styles.site}>
                <a className={styles['skip-link']} href="#main">
                    Перейти к содержимому
                </a>
                <SiteHeader />
                <main id="main" tabIndex={-1}>
                    {children}
                </main>
                <footer className={styles.footer}>
                    <div className={styles.wrap}>
                        <div className={styles['footer-main']}>
                            <Link className={styles.identity} href="/" aria-label="ЭлСи-Трейд — в начало">
                                <Image src="/redesign/logo.svg" alt="" width={42} height={42} />
                                <span>
                                    ЭлСи-Трейд<small>ЭЛЕКТРОНИКА И ОБОРУДОВАНИЕ</small>
                                </span>
                            </Link>
                            <p>
                                Оптовые поставки микроэлектроники
                                <br />и промышленного оборудования
                            </p>
                            <Link href="/policy#privacyPolicy">Политика конфиденциальности</Link>
                        </div>
                        <div className={styles['footer-bottom']}>
                            <span>© ООО «ЭлСи-Трейд», {new Date().getFullYear()}</span>
                            <span>Электроника. Автоматика. Точные решения.</span>
                        </div>
                    </div>
                </footer>
                <SiteAnalytics />
            </body>
        </html>
    )
}

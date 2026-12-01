'use client'

import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import styles from './site.module.css'

const links = [
    ['/#catalog', 'Продукция'],
    ['/#company', 'О компании'],
    ['/brands', 'Бренды'],
    ['/warehouse', 'В наличии'],
    ['/#contacts', 'Контакты'],
]

export function SiteHeader() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const [openPath, setOpenPath] = useState(pathname)
    const expanded = open && openPath === pathname
    const toggle = useRef<HTMLButtonElement>(null)

    function closeMenu() {
        setOpen(false)
    }

    return (
        <>
            <div className={styles.topbar}>
                <div className={clsx(styles.wrap, styles['topbar-inner'])}>
                    <span>Микроэлектроника и оборудование · оптовые поставки</span>
                    <div>
                        <a href="mailto:sales@elctrade.ru">sales@elctrade.ru</a>
                        <a href="tel:+78126035004">+7 (812) 603-50-04</a>
                    </div>
                </div>
            </div>
            <header
                className={styles.header}
                onKeyDown={(event) => {
                    if (event.key === 'Escape' && expanded) {
                        closeMenu()
                        toggle.current?.focus()
                    }
                }}
            >
                <div className={clsx(styles.wrap, styles['header-inner'])}>
                    <Link className={styles.identity} href="/" aria-label="ЭлСи-Трейд — главная" onClick={closeMenu}>
                        <Image src="/redesign/logo.svg" alt="" width={48} height={48} />
                        <span>
                            ЭлСи-Трейд<small>ТЕХНОЛОГИИ В ДВИЖЕНИИ</small>
                        </span>
                    </Link>
                    <button
                        type="button"
                        className={styles['menu-toggle']}
                        ref={toggle}
                        aria-expanded={expanded}
                        aria-controls="navigation"
                        aria-label={expanded ? 'Закрыть меню' : 'Открыть меню'}
                        onClick={() => {
                            setOpenPath(pathname)
                            setOpen(!expanded)
                        }}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                    <nav id="navigation" className={expanded ? styles.open : undefined} aria-label="Основная навигация">
                        {links.map(([href, label]) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={closeMenu}
                                aria-current={pathname === href ? 'page' : undefined}
                            >
                                {label}
                            </Link>
                        ))}
                        <Link
                            href="/#request"
                            className={clsx(styles.button, styles['button-small'])}
                            onClick={closeMenu}
                        >
                            Запросить КП
                        </Link>
                    </nav>
                </div>
            </header>
        </>
    )
}

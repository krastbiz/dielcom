'use client'

import clsx from 'clsx'
import { useRef, useState } from 'react'
import { BrandResults, BrandSearchField, findBrandNames, normalizeBrandQuery } from './brand-results'
import { brandNames, featured } from './data'
import styles from '../site.module.css'

const featuredNames: string[] = featured.map((brand) => brand.name)
const homeBrandNames = [...featuredNames, ...brandNames.filter((name) => !featuredNames.includes(name))]

export function FeaturedBrands() {
    const [query, setQuery] = useState('')
    const [expanded, setExpanded] = useState(false)
    const section = useRef<HTMLElement>(null)
    const searching = normalizeBrandQuery(query).length > 0
    const names = searching ? findBrandNames(query, homeBrandNames) : expanded ? homeBrandNames : featuredNames
    const status = searching
        ? `Найдено производителей: ${names.length}`
        : expanded
          ? `В списке ${homeBrandNames.length} производителей. Доступность позиций уточняется по запросу.`
          : ''

    return (
        <section
            ref={section}
            className={clsx(styles.section, styles['brands-section'])}
            id="brands"
            aria-labelledby="brands-title"
        >
            <div className={styles.wrap}>
                <div className={styles['section-heading']}>
                    <div>
                        <div className={styles.eyebrow}>ПРОИЗВОДИТЕЛИ</div>
                        <h2 id="brands-title">
                            Бренды, которые
                            <br />
                            знают в производстве.
                        </h2>
                    </div>
                    <BrandSearchField query={query} onChange={setQuery} placeholder="Название бренда" />
                </div>
                <div id="brand-grid">
                    <BrandResults names={names} query={query} highlightFeatured />
                </div>
                <p className={styles['brand-status']} role="status">
                    {status}
                </p>
                {!searching && (
                    <div className={styles.center}>
                        <button
                            type="button"
                            className={clsx(styles.button, styles['button-border'])}
                            aria-expanded={expanded}
                            aria-controls="brand-grid"
                            onClick={() => {
                                setExpanded(!expanded)
                                if (expanded) section.current?.scrollIntoView()
                            }}
                        >
                            {expanded ? (
                                'Свернуть список'
                            ) : (
                                <>
                                    Все производители <span>{homeBrandNames.length}</span>
                                </>
                            )}
                        </button>
                    </div>
                )}
                <noscript>
                    <p>
                        Siemens, Schneider Electric, ABB, SMC, Festo, Omron, Texas Instruments, Intel, Analog Devices,
                        Infineon, Fluke, Keysight и другие производители.
                    </p>
                </noscript>
                <div className={styles['brand-note']}>
                    <p>
                        Не нашли нужного производителя? <a href="#request">Отправьте запрос</a> — проверим возможность
                        поставки.
                    </p>
                </div>
            </div>
        </section>
    )
}

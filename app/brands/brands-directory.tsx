'use client'

import { useState } from 'react'
import { BrandResults, BrandSearchField, findBrandNames } from './brand-results'
import styles from '../site.module.css'

export function BrandsDirectory() {
    const [query, setQuery] = useState('')
    const results = findBrandNames(query)

    return (
        <>
            <BrandSearchField query={query} onChange={setQuery} placeholder="Например, Siemens или ABB" />
            <p className={styles['brand-status']} role="status">
                Производителей в списке: {results.length}
            </p>
            <div className={styles['directory-results']}>
                <BrandResults names={results} query={query} />
            </div>
        </>
    )
}

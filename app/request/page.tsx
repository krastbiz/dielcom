import type { Metadata } from 'next'
import { RequestSection } from '../request-section'

export const metadata: Metadata = {
    title: 'Запросить коммерческое предложение',
    alternates: { canonical: '/request' },
}

export default async function RequestPage({
    searchParams,
}: {
    searchParams: Promise<{ brand?: string | string[]; product?: string | string[] }>
}) {
    const { brand, product } = await searchParams
    const productName = typeof product === 'string' ? product.trim().slice(0, 120) : ''
    const brandName = typeof brand === 'string' ? brand.trim().slice(0, 80) : ''
    const draft = brandName ? `Интересует продукция ${brandName}.` : productName ? `Интересует: ${productName}.` : ''
    return <RequestSection draft={draft} />
}

import type { Metadata } from 'next'
import { FeaturedBrands } from './brands/featured-brands'
import { Catalog } from './catalog'
import { Company, Contacts, Faq, Hero, Process } from './home-sections'
import { RequestSection } from './request-section'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
    return (
        <>
            <Hero />
            <Company />
            <Catalog />
            <FeaturedBrands />
            <Process />
            <Faq />
            <RequestSection />
            <Contacts />
        </>
    )
}

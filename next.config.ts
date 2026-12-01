import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    poweredByHeader: false,
    async redirects() {
        return [
            { source: '/contacts', destination: '/#contacts', permanent: true },
            { source: '/search', destination: '/warehouse', permanent: true },
            { source: '/catalog', destination: '/#catalog', permanent: true },
        ]
    },
}

export default nextConfig

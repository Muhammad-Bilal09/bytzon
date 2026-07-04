import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Bytzon LLC',
        short_name: 'Bytzon',
        description: 'Bytzon provides innovative software development, web design, mobile apps, AI solutions, and technology consulting services.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#3B82F6',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
            {
                src: '/images/logos/logo.png',
                sizes: 'any',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
    }
}

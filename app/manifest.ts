import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WEB LAUNCH - Premium Digital Agency',
    short_name: 'WEB LAUNCH',
    description: 'Professional websites, branding, SEO and digital solutions that help businesses grow online',
    start_url: '/en',
    display: 'standalone',
    // Matches the icon background so the launch splash has no white flash.
    background_color: '#030a1c',
    theme_color: '#030a1c',
    icons: [
      {
        src: '/assets/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/assets/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        // Extra padding so Android's circle/squircle crop never cuts the logo.
        src: '/assets/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}

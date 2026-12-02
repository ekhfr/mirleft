// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['www.mirleft.com/mirleft/images'], // Remplacez par votre domaine d'hébergement d'images
    formats: ['image/avif', 'image/webp'], // Formats modernes pour un poids réduit
  },
}
module.exports = nextConfig
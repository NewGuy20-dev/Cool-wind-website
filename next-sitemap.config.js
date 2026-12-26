// Follows the live domain, the same way lib/site.ts does.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://cool-wind-website.vercel.app')).replace(/\/$/, '')

/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl,
    generateRobotsTxt: true,
    generateIndexSitemap: false,
    exclude: [
        '/api/*', 
        '/admin/*', 
        '/private/*',
        '/dashboard-wind-ops',
        '/dashboard-wind-ops/*',
        '/robots.txt',
        '/sitemap.xml',
        '/icon.png',
        '/og.jpg'
    ],
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/admin/', '/private/', '/dashboard-wind-ops/']
            }
        ]
    },
    changefreq: 'daily',
    priority: 0.7,
    sitemapSize: 5000,
    transform: async (config, path) => {
        // Custom priority based on path
        let priority = config.priority;
        let changefreq = config.changefreq;

        if (path === '/') {
            priority = 1.0;
            changefreq = 'daily';
        } else if (path.includes('/about') || path.includes('/contact')) {
            priority = 0.8;
            changefreq = 'weekly';
        } else if (path.includes('/services')) {
            priority = 0.9;
            changefreq = 'weekly';
        } else if (path.includes('/testimonials')) {
            priority = 0.7;
            changefreq = 'weekly';
        } else if (path.includes('/portfolio')) {
            priority = 0.7;
            changefreq = 'weekly';
        }

        return {
            loc: path,
            changefreq: changefreq,
            priority: priority,
            lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
        };
    }
};
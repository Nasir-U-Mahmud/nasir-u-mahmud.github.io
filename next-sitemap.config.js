/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.nasirumahmud.com',
    generateRobotsTxt: true,
    changefreq: 'monthly',
    priority: 0.7,
    exclude: ['/api/*'],
    additionalPaths: async (config) => [
        await config.transform(config, '/projects/dmrt'),
        await config.transform(config, '/projects/pavement'),
        await config.transform(config, '/projects/structural'),
    ],
}


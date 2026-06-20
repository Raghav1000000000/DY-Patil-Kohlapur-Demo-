/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://dypatilunikop.org",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  additionalPaths: async () => {
    // Dynamic college pages — one entry per slug defined in lib/data.ts
    const slugs = [
      "medical",
      "nursing",
      "physiotherapy",
      "pharmacy",
      "engineering",
      "management",
      "hospitality",
      "research",
    ];
    return slugs.map((slug) => ({
      loc: `/colleges/${slug}`,
      changefreq: "monthly",
      priority: 0.8,
      lastmod: new Date().toISOString(),
    }));
  },
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
    ],
  },
};

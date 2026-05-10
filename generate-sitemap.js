const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const siteUrl = 'https://builtbythomas.nl';

if (!supabaseUrl || !supabaseKey) {
  console.error('Supabase URL and Key are required to generate the sitemap.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function generateSitemap() {
  const staticPages = [
    '',
    '/services',
    '/work',
    '/industries',
    '/insights',
    '/calculator',
    '/pricing',
    '/process',
    '/about',
    '/contact'
  ];

  let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
  sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Add static pages
  staticPages.forEach(page => {
    sitemap += `  <url>\n`;
    sitemap += `    <loc>${siteUrl}${page}</loc>\n`;
    sitemap += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
    sitemap += `    <changefreq>${page === '' ? 'weekly' : 'monthly'}</changefreq>\n`;
    sitemap += `    <priority>${page === '' ? '1.0' : '0.8'}</priority>\n`;
    sitemap += `  </url>\n`;
  });

  try {
    // Add dynamic projects
    const { data: projects } = await supabase
      .from('projects')
      .select('slug, updated_at')
      .eq('status', 'published');

    projects?.forEach(project => {
      sitemap += `  <url>\n`;
      sitemap += `    <loc>${siteUrl}/work/${project.slug}</loc>\n`;
      sitemap += `    <lastmod>${project.updated_at.split('T')[0]}</lastmod>\n`;
      sitemap += `    <changefreq>monthly</changefreq>\n`;
      sitemap += `    <priority>0.7</priority>\n`;
      sitemap += `  </url>\n`;
    });

    // Add dynamic industries
    const { data: industries } = await supabase
      .from('industries')
      .select('slug, updated_at')
      .eq('status', 'published');

    industries?.forEach(industry => {
      sitemap += `  <url>\n`;
      sitemap += `    <loc>${siteUrl}/industries/${industry.slug}</loc>\n`;
      sitemap += `    <lastmod>${industry.updated_at.split('T')[0]}</lastmod>\n`;
      sitemap += `    <changefreq>monthly</changefreq>\n`;
      sitemap += `    <priority>0.7</priority>\n`;
      sitemap += `  </url>\n`;
    });

    // Add dynamic blog posts
    const { data: posts } = await supabase
      .from('blog_posts')
      .select('slug, updated_at')
      .eq('status', 'published');

    posts?.forEach(post => {
      sitemap += `  <url>\n`;
      sitemap += `    <loc>${siteUrl}/insights/${post.slug}</loc>\n`;
      sitemap += `    <lastmod>${post.updated_at.split('T')[0]}</lastmod>\n`;
      sitemap += `    <changefreq>monthly</changefreq>\n`;
      sitemap += `    <priority>0.6</priority>\n`;
      sitemap += `  </url>\n`;
    });

    sitemap += '</urlset>';

    const publicPath = path.join(process.cwd(), 'public', 'sitemap.xml');
    fs.writeFileSync(publicPath, sitemap);
    console.log(`Sitemap generated successfully at ${publicPath}`);
  } catch (error) {
    console.error('Error fetching data from Supabase:', error);
  }
}

generateSitemap();

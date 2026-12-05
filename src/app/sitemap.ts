import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';
import { projectsList } from '@/data/projects';
import { servicesList } from '@/data/services';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/about', '/services', '/work', '/contact', '/blog'].map((route) => ({
    url: `${site.url}${route || '/'}`,
    lastModified: new Date('2026-11-16'),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceRoutes = servicesList.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: new Date('2026-11-16'),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const workRoutes = projectsList.map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    lastModified: new Date('2026-11-16'),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...blogRoutes];
}


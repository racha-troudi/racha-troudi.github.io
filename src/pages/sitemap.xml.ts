import type { APIRoute } from 'astro';
import { projects } from '../data/content';

export const GET: APIRoute = ({ site }) => {
  const routes = ['/', ...projects.map(({ slug }) => '/projets/' + slug + '/')];
  const body = routes.map(route => '<url><loc>' + new URL(route, site) + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + body + '</urlset>', { headers: { 'Content-Type': 'application/xml' } });
};

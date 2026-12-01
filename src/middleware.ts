import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  
  // Add security headers to enhance site security
  // Content Security Policy - restricts resource loading to prevent XSS
  response.headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self';");

  // HTTP Strict Transport Security - enforces secure connections
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // X-Frame-Options - prevents clickjacking attacks
  response.headers.set('X-Frame-Options', 'DENY');

  // X-Content-Type-Options - prevents MIME type sniffing attacks
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // Referrer-Policy - controls referrer information sent with requests
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Permissions-Policy - controls browser features and APIs
  response.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

  // X-XSS-Protection - enables browser XSS protection (legacy, but still useful)
  response.headers.set('X-XSS-Protection', '1; mode=block');

  // Cache control headers
  response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  
  return response;
});
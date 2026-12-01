# Apache Performance Optimization for Astro Site

This guide explains how to implement performance optimizations for your Astro site when deploying to an Apache web server to significantly improve loading times and user experience.

## Files Included

1. `apache-performance.conf` - Apache server configuration for performance optimization
2. `performance-htaccess` - .htaccess file for directory-level optimization (rename to `.htaccess` when using)

## Performance Optimizations Implemented

### 1. Compression (Gzip/Brotli)
- Compresses text-based resources (HTML, CSS, JS, JSON, XML) to reduce transfer size
- Reduces bandwidth usage and improves loading times
- Can reduce file sizes by 70-90%

### 2. Browser Caching
- Sets appropriate cache expiration times for different file types
- Static assets (CSS, JS, images, fonts) cached for 1 year
- Dynamic content (HTML, JSON) cached for shorter periods
- Reduces server load and improves repeat visit performance

### 3. MIME Type Optimization
- Proper MIME types for modern formats (WebP, WebM, WOFF2, etc.)
- Ensures browsers handle files correctly
- Improves compatibility and performance

### 4. Cache Control Headers
- Proper Cache-Control headers for optimal caching behavior
- Immutable directive for static assets to enable long-term caching
- Vary headers for content negotiation (e.g., compressed images)

### 5. ETags
- ETags enabled for better caching validation
- Helps browsers determine if resources have changed

### 6. Additional Optimizations
- Keep-Alive enabled for persistent connections
- File prioritization for faster rendering
- Security headers preserved with performance features

## Server-Level Configuration (Recommended)

### Option 1: Virtual Host Configuration
Add the contents of `apache-performance.conf` to your virtual host configuration:

```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    DocumentRoot /path/to/your/astro/site
    
    # Include performance optimizations here
    # (paste content from apache-performance.conf)
</VirtualHost>

<VirtualHost *:443>
    ServerName yourdomain.com
    DocumentRoot /path/to/your/astro/site
    SSLEngine on
    # SSL configuration here
    
    # Include performance optimizations here
    # (paste content from apache-performance.conf)
</VirtualHost>
```

### Option 2: Main Apache Configuration
Include the configuration file in your main Apache configuration:
```apache
Include /path/to/apache-performance.conf
```

## Directory-Level Configuration (Alternative)

If you don't have access to server configuration files:

1. Rename `performance-htaccess` to `.htaccess`
2. Place the `.htaccess` file in the root directory of your deployed Astro site

**Note**: Using .htaccess files can impact performance slightly compared to server-level configuration, but still provides significant improvements.

## Prerequisites

Make sure the following Apache modules are enabled:

```bash
# Enable required modules (Ubuntu/Debian)
sudo a2enmod deflate
sudo a2enmod expires
sudo a2enmod headers
sudo a2enmod rewrite
sudo a2enmod mime
sudo a2enmod filter
sudo systemctl restart apache2

# Check if modules are enabled
apache2ctl -M | grep -E "(deflate|expires|headers|rewrite|mime|filter)"
```

## Verification

After implementing, you can verify the optimizations are working using:

1. **Compression Test**: Use https://checkgzipcompression.com/
2. **Performance Test**: Use Google PageSpeed Insights or GTmetrix
3. **Caching Test**: Check response headers with browser developer tools (Network tab)
4. **Command line**: `curl -H "Accept-Encoding: gzip" -I https://yourdomain.com`

## Additional Astro-Specific Optimizations

### Build Optimization
To maximize the effectiveness of Apache optimizations:

1. Ensure you're using Astro's built-in optimization features:
   ```bash
   npm run build -- --outDir dist
   ```

2. Consider enabling compression in your Astro build if not already enabled

### Image Optimization
Astro sites often benefit from additional image optimization:
- Pre-compress images to WebP format where possible
- Use appropriate image dimensions
- Consider lazy loading for non-critical images

## Performance Impact

After implementing these optimizations, you can expect:

- Up to 70% reduction in file sizes through compression
- Faster repeat visits due to browser caching
- Improved PageSpeed Insights scores
- Better Core Web Vitals metrics
- Reduced bandwidth usage and server load

## Troubleshooting

If you encounter issues:

1. Check Apache error logs: `sudo tail -f /var/log/apache2/error.log`
2. Verify modules are enabled: `apache2ctl -M | grep -E "(deflate|expires|headers)"`
3. Test .htaccess syntax with online validators if using .htaccess
4. Ensure your Astro build files are properly deployed to the document root

## Combining with Security Headers

These performance optimizations can be safely combined with the security headers configuration. Both configurations work together to provide a secure and fast website.

For the best results, implement both security and performance optimizations in your server configuration.
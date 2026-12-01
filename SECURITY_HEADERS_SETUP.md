# Apache Security Headers Setup for Astro Site

This guide explains how to implement security headers for your Astro site when deploying to an Apache web server.

## Files Included

1. `apache-security-headers.conf` - Apache configuration file for server-level setup
2. `.htaccess` - File for directory-level setup when direct server configuration isn't available

## Server-Level Configuration (Recommended)

### Option 1: Virtual Host Configuration
Add the contents of `apache-security-headers.conf` to your virtual host configuration:

```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    DocumentRoot /path/to/your/astro/site
    
    # Include security headers here
    # (paste content from apache-security-headers.conf)
</VirtualHost>

<VirtualHost *:443>
    ServerName yourdomain.com
    DocumentRoot /path/to/your/astro/site
    SSLEngine on
    # SSL configuration here
    
    # Include security headers here
    # (paste content from apache-security-headers.conf)
</VirtualHost>
```

### Option 2: Main Apache Configuration
Add the security headers to your main Apache configuration file (usually httpd.conf or apache2.conf).

## Directory-Level Configuration (Alternative)

If you don't have access to server configuration files, place the `.htaccess` file in the root directory of your deployed Astro site.

**Note**: Using .htaccess files can impact performance slightly compared to server-level configuration.

## Prerequisites

Make sure the following Apache modules are enabled:

```bash
# Enable required modules (Ubuntu/Debian)
sudo a2enmod headers
sudo a2enmod rewrite
sudo systemctl restart apache2

# Or on other systems
sudo httpd -M | grep headers  # should show mod_headers
```

## Verification

After implementing, you can verify the headers are working using:

1. Command line: `curl -I https://yourdomain.com`
2. Browser developer tools (Network tab)
3. Online security header checkers like securityheaders.com

## About the Security Headers

- **Content-Security-Policy**: Prevents XSS attacks by controlling resource loading
- **Strict-Transport-Security**: Enforces HTTPS connections
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-Content-Type-Options**: Prevents MIME type sniffing
- **Referrer-Policy**: Controls referrer information sharing
- **Permissions-Policy**: Controls browser feature access
- **X-XSS-Protection**: Enables browser XSS filtering (legacy)

## Troubleshooting

If you encounter issues:

1. Check Apache error logs: `sudo tail -f /var/log/apache2/error.log`
2. Verify mod_headers is enabled: `apache2ctl -M | grep headers`
3. Test .htaccess syntax with `htaccess checker` tools online

## Testing Your Build

Remember that Astro builds static files by default, so after configuring Apache, you'll need to:

1. Build your Astro site: `npm run build`
2. Deploy the `dist` folder contents to your Apache server
3. Place the security configuration as appropriate
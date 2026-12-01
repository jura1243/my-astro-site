npx astro build
sudo cp -r dist/. /var/www/jura12.ru/public_html/
sudo chown -R caddy:caddy /var/www/jura12.ru/public_html/
sudo systemctl restart caddy

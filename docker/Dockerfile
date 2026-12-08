FROM nginx:alpine

COPY index.html 404.html CNAME favicon.ico robots.txt sitemap.xml /usr/share/nginx/html/
COPY src /usr/share/nginx/html/src
COPY models /usr/share/nginx/html/models

EXPOSE 80

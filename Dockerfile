FROM ubuntu/apache2
LABEL maintainer="mungert@gmail.com"
RUN a2enmod rewrite ssl headers
COPY ./out/ /var/www/html/
COPY ./out/images/ /var/www/html/images
COPY ./out/blogpics/ /var/www/html/blogpics
COPY htaccess-blank /var/www/html/.htaccess
COPY default-ssl.conf /etc/apache2/sites-enabled/default-ssl.conf
COPY 000-default.conf /etc/apache2/sites-enabled/000-default.conf
COPY apache2.conf /etc/apache2/
# Apache workers run as www-data. Normalize copied build output so a build
# umask cannot leave .htaccess or assets unreadable/traversal-blocked.
RUN chmod -R a+rX /var/www/html
EXPOSE 443
CMD ["apachectl", "-D", "FOREGROUND"]

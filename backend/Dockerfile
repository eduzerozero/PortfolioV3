FROM composer:2@sha256:5b2137f112f939a92788ceb5e55f54859d9dbf467a44037cf7760bdda949f365 AS dependencies

WORKDIR /app

COPY composer.json composer.lock ./

RUN composer install \
    --no-dev \
    --prefer-dist \
    --no-interaction \
    --no-progress --optimize-autoloader

FROM php:8.3-apache@sha256:28e8ffe3a7265b554113c252d42f1367edcc7f2d4d925f87c31b8529e1e58fcd

# Apply available OS security updates
# Remove unnecessary build dependencies
RUN apt-get update \
    && apt-get upgrade -y \
    && apt-get purge -y \
        gcc \
        g++ \
        make \
        autoconf \
        dpkg-dev \
        linux-libc-dev \
        libc6-dev \
        pkg-config \
    && apt-get autoremove --purge -y \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install PHP dependencies
COPY --from=dependencies /app/vendor /opt/php-deps/vendor

# PHP security configuration
COPY config/security.ini /usr/local/etc/php/conf.d/99-security.ini

# Apache security configuration
COPY config/security.conf /etc/apache2/conf-available/zz-portfolio-security.conf

RUN a2enconf zz-portfolio-security

# Application
COPY sendMail.php /var/www/html/sendMail.php

# Validate configuration
RUN apache2ctl configtest \
    && php -l /var/www/html/sendMail.php

# Configure Apache for non-root execution
RUN sed -i 's/^Listen 80$/Listen 8080/' /etc/apache2/ports.conf \
    && sed -i 's/<VirtualHost \*:80>/<VirtualHost *:8080>/' \
        /etc/apache2/sites-available/000-default.conf

EXPOSE 8080

USER www-data

RUN apache2ctl configtest

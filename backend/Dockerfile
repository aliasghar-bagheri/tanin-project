# Stage 1: Build dependencies
FROM php:8.2-fpm-alpine AS builder


# Install build dependencies (for compiling)
RUN apk add --no-cache \
    autoconf \
    build-base \
    libzip-dev \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    oniguruma-dev \
    icu-dev \
    zlib-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
        pdo_mysql \
        mbstring \
        zip \
        exif \
        pcntl \
        gd \
        bcmath \
        intl \
    && apk del autoconf build-base

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer


# Set working directory
WORKDIR /var/www

# Copy composer files and install dependencies
COPY composer.json composer.lock ./
RUN composer install --optimize-autoloader --no-scripts --no-interaction

# Copy application code (exclude vendor directory)
COPY . .

# Generate key and cache configs (for production)
RUN php artisan key:generate --force \
    && php artisan config:cache \
    && php artisan route:cache \
    && php artisan view:cache \
    && php artisan event:cache \
    && php artisan optimize


# Stage 2: Runtime image
FROM php:8.2-fpm-alpine

# Only runtime packages (without dev)
RUN apk add --no-cache \
    libzip-dev \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    oniguruma-dev \
    icu-dev \
    zlib-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) pdo_mysql mbstring zip exif pcntl gd bcmath intl

# Clean up build dev dependencies to reduce image size
RUN apk add --no-cache --virtual .build-deps \
      libzip-dev libpng-dev libjpeg-turbo-dev freetype-dev oniguruma-dev icu-dev zlib-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) pdo_mysql mbstring zip exif pcntl gd bcmath intl \
    && apk del .build-deps



# Set working directory
WORKDIR /var/www

# Create user for security (non-root)
RUN addgroup -g 1000 www && adduser -u 1000 -G www -s /bin/sh -D www

# Copy from builder stage
COPY --from=builder --chown=www:www /var/www /var/www

# Set permissions for storage and cache
RUN chown -R www:www /var/www/storage /var/www/bootstrap/cache \
    && chmod -R 775 /var/www/storage /var/www/bootstrap/cache

# Expose port for PHP-FPM
EXPOSE 9000

# Run as non-root user
USER www

# Start PHP-FPM
CMD ["php-fpm"]
# Base on offical NGINX Alpine image
ARG WEB_IMAGE_URI
FROM ${WEB_IMAGE_URI}
#FROM nginx:stable-alpine

RUN apk --update add tzdata && \
    cp /usr/share/zoneinfo/Asia/Tokyo /etc/localtime && \
    apk del tzdata && \
    rm -rf /var/cache/apk/*

RUN rm -f /etc/nginx/conf.d/default.conf

WORKDIR /var/www/backend

# Copy config files
COPY ./nginx/nginx.conf /etc/nginx/nginx.conf
COPY ./nginx/conf.d/*.conf /etc/nginx/conf.d/

EXPOSE 80

# Launch NGINX
CMD nginx -g 'daemon off;'

# Base on offical NGINX Alpine image
ARG IMAGE_URI

FROM ${IMAGE_URI}

RUN apk --update add tzdata && \
    cp /usr/share/zoneinfo/Asia/Tokyo /etc/localtime && \
    apk del tzdata && \
    rm -rf /var/cache/apk/*

RUN rm -f /etc/nginx/conf.d/default.conf

# Copy config files
COPY ./docker/nginx/nginx.conf /etc/nginx/nginx.conf
COPY ./docker/nginx/conf.d/* /etc/nginx/conf.d/
COPY ./docker/nginx/maintenance /usr/share/nginx/html/maintenance

# Launch NGINX
CMD nginx -g 'daemon off;'
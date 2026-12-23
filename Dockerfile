# FRANMER franmerpools.ru: сайт + проход лендинга /lp на прежний сервер (Timeweb App Platform, Dockerfile)
FROM nginx:1.27-alpine
COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY deploy/nginx/franmerpools-old.inc /etc/nginx/franmerpools-old.inc
COPY . /usr/share/nginx/html
RUN rm -rf /usr/share/nginx/html/deploy /usr/share/nginx/html/Dockerfile /usr/share/nginx/html/.dockerignore \
 && nginx -t
EXPOSE 8080 80

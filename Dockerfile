FROM nginx:alpine

ENV PORT=80

RUN rm -rf /usr/share/nginx/html/*

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template

COPY index.html /usr/share/nginx/html/index.html
COPY pages/ /usr/share/nginx/html/pages/
COPY admin/ /usr/share/nginx/html/admin/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80

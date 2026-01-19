FROM nginx:alpine
COPY ./dist /usr/share/nginx/html
COPY ./dist/nginx/nginx.conf /etc/nginx/nginx.conf
COPY ./dist/nginx/nginx1.conf /etc/nginx/conf.d/default.conf
EXPOSE 80 443
ENTRYPOINT [ "nginx", "-g", "daemon off;" ]
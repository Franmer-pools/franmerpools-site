proxy_ssl_server_name on;
proxy_ssl_name franmerpools.ru;
proxy_set_header Host franmerpools.ru;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto https;
proxy_connect_timeout 10s;
proxy_read_timeout 30s;

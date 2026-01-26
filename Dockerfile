# Indica la imagen base que se utilizará
FROM nginx

# Copiar mi proyecto a la imagen
COPY . /usr/share/nginx/html 


# ---- Etapa de build ----
FROM node:18-alpine AS build

# Establecer directorio de trabajo
WORKDIR /app

# Copiar dependencias y archivos de configuración
COPY package.json package-lock.json* ./

# Instalar dependencias
RUN npm install -g pnpm
run pnpm install
# Copiar el resto del código fuente
COPY . .

# Compilar la app de producción
RUN npm run build

# ---- Etapa de producción ----
FROM nginx:1.27-alpine AS production

# Copiar el build generado desde la etapa anterior
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer el puerto del contenedor
EXPOSE 80

# Comando por defecto de nginx
CMD ["nginx", "-g", "daemon off;"]

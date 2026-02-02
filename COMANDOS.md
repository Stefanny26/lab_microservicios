# ⚡ Comandos Rápidos - Lab 3 Microservicios

## 🚀 Inicio Rápido

### Levantar todo el sistema
```powershell
docker-compose up --build
```

### Levantar en segundo plano
```powershell
docker-compose up -d --build
```

### Ver logs en tiempo real
```powershell
docker-compose logs -f
```

### Ver logs de un servicio específico
```powershell
docker-compose logs -f catalog
docker-compose logs -f inventory
docker-compose logs -f orders
docker-compose logs -f payments
docker-compose logs -f gateway
docker-compose logs -f frontend
```

---

## 🛑 Detener el Sistema

### Detener todos los servicios
```powershell
docker-compose down
```

### Detener y eliminar volúmenes (datos)
```powershell
docker-compose down -v
```

### Detener y eliminar imágenes
```powershell
docker-compose down --rmi all
```

---

## 🔄 Reiniciar Servicios

### Reiniciar un servicio específico
```powershell
docker-compose restart catalog
```

### Reiniciar todos
```powershell
docker-compose restart
```

### Reconstruir un servicio
```powershell
docker-compose up -d --build catalog
```

---

## 📊 Monitoreo

### Ver estado de contenedores
```powershell
docker ps
```

### Ver todos los contenedores (incluidos detenidos)
```powershell
docker ps -a
```

### Ver uso de recursos
```powershell
docker stats
```

### Inspeccionar un contenedor
```powershell
docker inspect catalog
```

---

## 🧪 Pruebas Rápidas

### Health checks
```powershell
curl http://localhost:5001/health  # Catalog
curl http://localhost:5002/health  # Inventory
curl http://localhost:5003/health  # Orders
curl http://localhost:5004/health  # Payments
```

### Métricas
```powershell
curl http://localhost:5001/metrics  # Catalog
curl http://localhost:5002/metrics  # Inventory
curl http://localhost:5003/metrics  # Orders
curl http://localhost:5004/metrics  # Payments
```

### Listar productos
```powershell
curl http://localhost:5000/catalog/api/products
```

### Listar stock
```powershell
curl http://localhost:5000/inventory/api/stock
```

### Listar órdenes
```powershell
curl http://localhost:5000/orders/api/orders
```

### Listar pagos
```powershell
curl http://localhost:5000/payments/api/payments
```

---

## 🗃️ Base de Datos

### Ver volúmenes
```powershell
docker volume ls
```

### Inspeccionar un volumen
```powershell
docker volume inspect grupo5_lab1_catalog_data
```

### Eliminar todos los volúmenes (¡CUIDADO! Borra todos los datos)
```powershell
docker volume prune
```

---

## 🧹 Limpieza

### Eliminar contenedores detenidos
```powershell
docker container prune
```

### Eliminar imágenes no usadas
```powershell
docker image prune
```

### Eliminar todo (contenedores, imágenes, volúmenes, redes)
```powershell
docker system prune -a --volumes
```

---

## 🐛 Debugging

### Entrar a un contenedor
```powershell
docker exec -it catalog /bin/bash
```

### Ver logs de Docker Compose
```powershell
docker-compose logs --tail=100
```

### Ver variables de entorno de un contenedor
```powershell
docker exec catalog env
```

### Ver procesos en un contenedor
```powershell
docker top catalog
```

---

## 📦 Construcción

### Construir sin caché
```powershell
docker-compose build --no-cache
```

### Construir un servicio específico
```powershell
docker-compose build catalog
```

### Construir en paralelo
```powershell
docker-compose build --parallel
```

---

## 🌐 Acceso Rápido

### URLs principales
- Frontend: http://localhost:3000
- Gateway: http://localhost:5000
- Catalog: http://localhost:5001/swagger
- Inventory: http://localhost:5002/swagger
- Orders: http://localhost:5003/swagger
- Payments: http://localhost:5004/swagger
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001

---

## 📊 Inicializar Datos de Prueba

### Ejecutar script de inicialización
```powershell
.\init-test-data.ps1
```

O manualmente:

```powershell
# Crear un producto
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/catalog/api/products" `
  -ContentType "application/json" `
  -Body '{"sku":"TEST-001","name":"Producto Test","price":99.99,"isActive":true}'

# Crear stock
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/inventory/api/stock" `
  -ContentType "application/json" `
  -Body '{"productSku":"TEST-001","quantity":100,"minLevel":10}'
```

---

## 🔍 Verificación Rápida

### Verificar que todos los servicios están corriendo
```powershell
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
```

### Verificar conectividad de red
```powershell
docker network inspect grupo5_lab1_labnet
```

### Ping entre contenedores
```powershell
docker exec catalog ping inventory -c 2
```

---

## 📝 Logs Específicos

### Solo errores
```powershell
docker-compose logs | Select-String "error" -CaseSensitive
```

### Logs de los últimos 5 minutos
```powershell
docker-compose logs --since 5m
```

### Logs hasta 100 líneas
```powershell
docker-compose logs --tail=100
```

---

## 🚀 Desarrollo

### Reconstruir y reiniciar después de cambios
```powershell
docker-compose up -d --build catalog
```

### Ver cambios en caliente (si está configurado)
```powershell
docker-compose watch
```

---

## 💡 Tips

1. **Primer inicio**: Puede tomar 2-3 minutos en construir todo
2. **Puerto ocupado**: Cambia los puertos en `docker-compose.yml`
3. **Limpieza regular**: Ejecuta `docker system prune` semanalmente
4. **Monitoreo**: Usa `docker stats` para ver uso de CPU/RAM
5. **Logs**: Usa `-f` para seguir logs en tiempo real

---

## 🆘 Solución de Problemas Comunes

### Puerto en uso
```powershell
# Ver qué está usando el puerto
netstat -ano | findstr :5000

# Matar el proceso (reemplaza PID)
taskkill /PID <PID> /F
```

### Servicio no responde
```powershell
# Reiniciar servicio
docker-compose restart catalog

# Ver logs del servicio
docker-compose logs catalog
```

### Error de red
```powershell
# Recrear red
docker-compose down
docker network prune
docker-compose up
```

### Error de volumen
```powershell
# Eliminar volúmenes y recrear
docker-compose down -v
docker-compose up
```

---

**Autor**: Grupo 5
**Fecha**: Febrero 2026
**Lab**: Microservicios - Lab 3

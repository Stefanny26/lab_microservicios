# 🚀 Guía de Primera Ejecución - Lab 3 Microservicios

## ✅ Prerequisitos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

1. **Docker Desktop**
   - Descargar: https://www.docker.com/products/docker-desktop
   - Versión mínima: 20.10+
   - Verificar: `docker --version`

2. **Docker Compose**
   - Generalmente viene con Docker Desktop
   - Verificar: `docker-compose --version`

3. **PowerShell** (para scripts de inicialización)
   - Versión 5.1+ (viene con Windows 10/11)

4. **(Opcional) .NET 8 SDK** - Solo si quieres ejecutar localmente sin Docker
   - Descargar: https://dotnet.microsoft.com/download/dotnet/8.0

5. **(Opcional) Node.js 20+** - Solo si quieres ejecutar el frontend localmente
   - Descargar: https://nodejs.org/

---

## 📋 Pasos de Primera Ejecución

### Paso 1: Abrir PowerShell en la carpeta del proyecto

```powershell
cd C:\Users\tefit\OneDrive\Escritorio\Grupo5\Grupo5_Lab1
```

### Paso 2: Verificar que Docker está corriendo

```powershell
docker ps
```

Si obtienes un error, asegúrate de que Docker Desktop esté corriendo.

### Paso 3: Construir y levantar todos los servicios

```powershell
docker-compose up --build
```

Este proceso:
- Descargará las imágenes base necesarias (~2 GB)
- Compilará cada microservicio
- Creará los contenedores
- Los ejecutará en el orden correcto

**⏱️ Tiempo estimado**: 5-10 minutos la primera vez

### Paso 4: Esperar a que todos estén listos

Verás mensajes como estos cuando todo esté listo:

```
catalog    | Now listening on: http://0.0.0.0:8080
inventory  | Now listening on: http://0.0.0.0:8080
orders     | Now listening on: http://0.0.0.0:8080
payments   | Now listening on: http://0.0.0.0:8080
gateway    | Now listening on: http://0.0.0.0:8080
```

### Paso 5: Verificar que todo funciona

Abre otra terminal PowerShell y ejecuta:

```powershell
# Verificar contenedores
docker ps

# Verificar health checks
curl http://localhost:5001/health
curl http://localhost:5002/health
curl http://localhost:5003/health
curl http://localhost:5004/health
```

### Paso 6: Acceder al Frontend

Abre tu navegador en: http://localhost:3000

Deberías ver la aplicación funcionando con 4 pestañas:
- 📦 Catálogo
- 📊 Stock
- 🛍️ Crear Orden
- 💳 Pagos

### Paso 7: Inicializar datos de prueba

En una nueva terminal PowerShell:

```powershell
.\init-test-data.ps1
```

Este script creará automáticamente:
- 7 productos de ejemplo
- Stock para cada producto
- 3 órdenes de ejemplo
- Pagos procesados

---

## 🧪 Verificar que Todo Funciona

### 1. Probar el Catálogo

Navega a http://localhost:3000 y:
- Haz clic en "📦 Catálogo"
- Deberías ver los productos creados
- Intenta crear un nuevo producto

### 2. Probar el Stock

- Haz clic en "📊 Stock"
- Deberías ver el inventario
- Los productos con stock suficiente muestran ✅
- Los productos con stock bajo muestran ⚠️

### 3. Probar Crear Orden

- Haz clic en "🛍️ Crear Orden"
- Ingresa un ID de cliente (ej: "TEST-001")
- Agrega productos al carrito
- Crea la orden
- La orden se crea con estado "Pending"

### 4. Probar Pagos

- Haz clic en "💳 Pagos"
- Selecciona una orden pendiente
- Elige método de pago
- Procesa el pago
- Si es aprobado (90% probabilidad), la orden cambia a "Paid"

### 5. Verificar Swagger

Accede a la documentación interactiva:
- Catalog: http://localhost:5001/swagger
- Inventory: http://localhost:5002/swagger
- Orders: http://localhost:5003/swagger
- Payments: http://localhost:5004/swagger

### 6. Verificar Métricas

- Prometheus: http://localhost:9090
  - Ve a "Status" → "Targets"
  - Todos los targets deben estar "UP"
  
- Grafana: http://localhost:3001
  - Usuario: `admin`
  - Contraseña: `admin`
  - Agrega Prometheus como data source: `http://prometheus:9090`

---

## ❓ Problemas Comunes y Soluciones

### Problema 1: "Puerto ya en uso"

**Error**: `port is already allocated`

**Solución**:
```powershell
# Ver qué está usando el puerto
netstat -ano | findstr :5000

# Cambiar el puerto en docker-compose.yml
# O detener el proceso que lo usa
```

### Problema 2: "Docker no responde"

**Solución**:
1. Abre Docker Desktop
2. Espera a que inicie completamente
3. Verifica en la bandeja del sistema que muestra el ícono de Docker verde

### Problema 3: "Out of disk space"

**Solución**:
```powershell
# Limpiar imágenes y contenedores no usados
docker system prune -a

# Verificar espacio
docker system df
```

### Problema 4: "Servicio no inicia"

**Solución**:
```powershell
# Ver logs del servicio específico
docker-compose logs catalog

# Reiniciar el servicio
docker-compose restart catalog
```

### Problema 5: "Frontend muestra error de red"

**Solución**:
1. Verifica que el Gateway esté corriendo: `docker ps`
2. Verifica que Gateway responde: `curl http://localhost:5000/catalog/health`
3. Revisa la configuración de `.env` en frontend

### Problema 6: "No aparecen datos"

**Solución**:
```powershell
# Ejecutar script de inicialización
.\init-test-data.ps1

# O crear datos manualmente desde el frontend
```

---

## 🛑 Detener el Sistema

### Opción 1: Detener sin eliminar datos

```powershell
# Presiona Ctrl+C en la terminal donde corre docker-compose
# O ejecuta:
docker-compose stop
```

Los datos se mantienen en los volúmenes Docker.

### Opción 2: Detener y eliminar contenedores (mantiene datos)

```powershell
docker-compose down
```

Los volúmenes (datos) se mantienen.

### Opción 3: Detener y eliminar todo (incluidos datos)

```powershell
docker-compose down -v
```

⚠️ **ADVERTENCIA**: Esto elimina todas las bases de datos.

---

## 🔄 Reinicios Posteriores

Para ejecuciones posteriores (después de la primera):

```powershell
# Si solo detuviste con Ctrl+C o stop
docker-compose start

# Si hiciste down
docker-compose up

# Si hiciste cambios al código
docker-compose up --build
```

---

## 📊 Monitoreo en Tiempo Real

### Ver todos los logs

```powershell
docker-compose logs -f
```

### Ver logs de un servicio específico

```powershell
docker-compose logs -f catalog
```

### Ver uso de recursos

```powershell
docker stats
```

---

## ✅ Checklist de Primera Ejecución

Marca cada paso a medida que lo completes:

- [ ] Docker Desktop instalado y corriendo
- [ ] Repositorio clonado/descargado
- [ ] Terminal abierta en la carpeta del proyecto
- [ ] Ejecutado `docker-compose up --build`
- [ ] Esperado a que todos los servicios inicien (~5-10 min)
- [ ] Verificado contenedores con `docker ps`
- [ ] Probado health checks
- [ ] Accedido al frontend (http://localhost:3000)
- [ ] Ejecutado `init-test-data.ps1`
- [ ] Probado crear producto
- [ ] Probado crear orden
- [ ] Probado procesar pago
- [ ] Accedido a Swagger
- [ ] Accedido a Prometheus
- [ ] Accedido a Grafana

---

## 📚 Próximos Pasos

Una vez que todo funcione:

1. **Explorar la aplicación**
   - Prueba todas las funcionalidades
   - Crea productos, órdenes y pagos

2. **Revisar documentación**
   - Lee [README.md](README.md) para detalles completos
   - Consulta [TESTING.md](TESTING.md) para pruebas avanzadas
   - Revisa [COMANDOS.md](COMANDOS.md) para comandos útiles

3. **Hacer pruebas con Postman**
   - Usa los ejemplos de [TESTING.md](TESTING.md)
   - Prueba cada endpoint
   - Verifica las respuestas

4. **Configurar Grafana**
   - Crea dashboards personalizados
   - Agrega gráficas de métricas
   - Configura alertas

5. **Preparar el informe**
   - Sigue [INFORME-GUIA.md](INFORME-GUIA.md)
   - Toma capturas de pantalla
   - Documenta tu experiencia

---

## 🆘 ¿Necesitas Ayuda?

1. **Revisa la documentación**:
   - [README.md](README.md) - Guía completa
   - [TESTING.md](TESTING.md) - Guía de pruebas
   - [COMANDOS.md](COMANDOS.md) - Comandos rápidos
   - [RESUMEN.md](RESUMEN.md) - Resumen ejecutivo

2. **Verifica logs**:
   ```powershell
   docker-compose logs -f
   ```

3. **Reinicia desde cero**:
   ```powershell
   docker-compose down -v
   docker system prune -a
   docker-compose up --build
   ```

---

## 🎉 ¡Listo!

Si completaste todos los pasos, tu sistema de microservicios está funcionando correctamente.

**¡Felicitaciones! 🎊**

Ahora puedes:
- Experimentar con la aplicación
- Hacer pruebas
- Preparar tu informe
- Demostrar el proyecto

---

**Fecha de creación**: Febrero 2, 2026
**Versión**: 1.0
**Autor**: Grupo 5 - Lab 3 Microservicios

---

**¿Todo funcionando?** ✅ ¡Excelente trabajo!

**¿Algún problema?** 🔍 Revisa la sección de problemas comunes arriba.

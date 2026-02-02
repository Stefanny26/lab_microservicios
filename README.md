# 🚀 Sistema de Microservicios - Lab 3

Sistema completo de e-commerce implementado con arquitectura de microservicios, siguiendo los principios de desacoplamiento y orquestación desde el frontend.

## 📋 Arquitectura

El proyecto implementa **4 microservicios independientes**:

- **Catalog Service** - Gestión de productos (puerto 5001)
- **Inventory Service** - Control de stock e inventario (puerto 5002)
- **Orders Service** - Manejo de órdenes de compra (puerto 5003)
- **Payments Service** - Procesamiento de pagos (puerto 5004)

Además incluye:

- **API Gateway** - Enrutamiento centralizado con YARP (puerto 5000)
- **Frontend React** - Interfaz web que orquesta el flujo de negocio (puerto 3000)
- **Prometheus** - Recolección de métricas (puerto 9090)
- **Grafana** - Visualización de métricas (puerto 3001)

## 🎯 Reglas de Diseño

✅ **Los microservicios NO se comunican entre sí**
- No hay llamadas HTTP entre servicios
- No hay mensajería entre servicios
- Cada servicio es completamente independiente

✅ **El Frontend orquesta toda la lógica de negocio**
- Valida stock antes de crear órdenes
- Coordina el flujo de compra completo
- Actualiza estados según resultados de pagos

✅ **Persistencia aislada**
- Cada servicio tiene su propia base de datos SQLite
- No hay relaciones entre bases de datos

## 🛠️ Tecnologías Utilizadas

- **.NET 8** - Microservicios backend
- **Entity Framework Core** - ORM para SQLite
- **YARP** - API Gateway (Yet Another Reverse Proxy)
- **React 18** - Frontend
- **Axios** - Cliente HTTP
- **SQLite** - Bases de datos
- **Prometheus** - Métricas
- **Grafana** - Dashboards
- **Docker & Docker Compose** - Contenerización y orquestación

## 📦 Estructura del Proyecto

```
Grupo5_Lab1/
├── catalog/              # Servicio de Catálogo
│   ├── Program.cs
│   ├── ProductsController.cs
│   ├── catalog.csproj
│   └── Dockerfile
├── inventory/            # Servicio de Inventario
│   ├── Program.cs
│   ├── StockController.cs
│   ├── inventory.csproj
│   └── Dockerfile
├── orders/               # Servicio de Órdenes
│   ├── Program.cs
│   ├── OrdersController.cs
│   ├── orders.csproj
│   └── Dockerfile
├── payments/             # Servicio de Pagos
│   ├── Program.cs
│   ├── PaymentsController.cs
│   ├── payments.csproj
│   └── Dockerfile
├── gateway/              # API Gateway
│   ├── Program.cs
│   ├── appsettings.json
│   ├── gateway.csproj
│   └── Dockerfile
├── frontend/             # Frontend React
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── api.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   ├── nginx.conf
│   └── Dockerfile
├── observability/        # Configuración de observabilidad
│   └── prometheus.yml
└── docker-compose.yml    # Orquestación completa
```

## 🚀 Cómo Ejecutar el Proyecto

### Opción 1: Con Docker Compose (Recomendado)

**Prerequisitos:**
- Docker Desktop instalado
- Docker Compose instalado

**Pasos:**

1. **Clonar/Abrir el proyecto**
   ```powershell
   cd C:\Users\tefit\OneDrive\Escritorio\Grupo5\Grupo5_Lab1
   ```

2. **Construir y levantar todos los servicios**
   ```powershell
   docker-compose up --build
   ```

   Este comando:
   - Construye las imágenes de todos los servicios
   - Crea las redes y volúmenes necesarios
   - Levanta todos los contenedores en el orden correcto

3. **Esperar a que todos los servicios estén listos** (~2-3 minutos)
   
   Verás mensajes como:
   ```
   catalog    | Now listening on: http://0.0.0.0:8080
   inventory  | Now listening on: http://0.0.0.0:8080
   orders     | Now listening on: http://0.0.0.0:8080
   payments   | Now listening on: http://0.0.0.0:8080
   gateway    | Now listening on: http://0.0.0.0:8080
   frontend   | ... starting nginx ...
   ```

4. **Acceder a las aplicaciones**

   - **Frontend**: http://localhost:3000
   - **Gateway API**: http://localhost:5000
   - **Prometheus**: http://localhost:9090
   - **Grafana**: http://localhost:3001 (admin/admin)

### Opción 2: Ejecución Local (Sin Docker)

**Prerequisitos:**
- .NET 8 SDK
- Node.js 20+
- npm

**Levantar cada servicio:**

```powershell
# Terminal 1 - Catalog
cd catalog
dotnet run

# Terminal 2 - Inventory
cd inventory
dotnet run

# Terminal 3 - Orders
cd orders
dotnet run

# Terminal 4 - Payments
cd payments
dotnet run

# Terminal 5 - Gateway
cd gateway
dotnet run

# Terminal 6 - Frontend
cd frontend
npm install
npm start
```

**Nota:** Deberás ajustar los puertos y configuraciones en `appsettings.json` para ejecución local.

## 🧪 Probar el Sistema

### Flujo Completo de Compra

1. **Acceder al Frontend**: http://localhost:3000

2. **Crear Productos** (Pestaña Catálogo)
   - Agregar productos con SKU, nombre y precio
   - Ejemplo: SKU="PROD-001", Nombre="Laptop", Precio=999.99

3. **Agregar Stock** (Pestaña Stock)
   - Crear stock para los SKUs de productos
   - Ejemplo: SKU="PROD-001", Cantidad=50, MinLevel=10

4. **Crear Orden** (Pestaña Crear Orden)
   - Ingresar ID de cliente
   - Agregar productos al carrito
   - El sistema valida stock en tiempo real
   - Crear la orden (se crea en estado "Pending")

5. **Procesar Pago** (Pestaña Pagos)
   - Seleccionar orden pendiente
   - Elegir método de pago
   - Procesar pago (simulado con 90% de aprobación)
   - Si el pago es aprobado, la orden cambia a "Paid"

### Verificar Métricas

1. **Prometheus**: http://localhost:9090
   - Query ejemplo: `http_requests_received_total`
   - Query ejemplo: `http_request_duration_seconds_sum`

2. **Grafana**: http://localhost:3001
   - Usuario: `admin`
   - Contraseña: `admin`
   - Agregar Prometheus como Data Source: `http://prometheus:9090`
   - Crear dashboards con las métricas de los servicios

### Endpoints Swagger

Cada microservicio expone Swagger UI:

- Catalog: http://localhost:5001/swagger
- Inventory: http://localhost:5002/swagger
- Orders: http://localhost:5003/swagger
- Payments: http://localhost:5004/swagger

## 📊 Endpoints Principales

### Catalog Service
- `GET /api/products` - Lista de productos
- `GET /api/products/{id}` - Producto por ID
- `POST /api/products` - Crear producto
- `PUT /api/products/{id}` - Actualizar producto
- `DELETE /api/products/{id}` - Eliminar producto
- `GET /health` - Health check
- `GET /metrics` - Métricas Prometheus

### Inventory Service
- `GET /api/stock` - Lista de stock
- `GET /api/stock/{sku}` - Stock por SKU
- `POST /api/stock` - Crear stock
- `PUT /api/stock/{sku}` - Actualizar cantidad
- `POST /api/stock/{sku}/increase?amount=X` - Aumentar stock
- `POST /api/stock/{sku}/decrease?amount=X` - Disminuir stock
- `GET /health` - Health check
- `GET /metrics` - Métricas Prometheus

### Orders Service
- `GET /api/orders` - Lista de órdenes
- `GET /api/orders/{id}` - Orden por ID
- `POST /api/orders` - Crear orden
- `PUT /api/orders/{id}/status` - Actualizar estado
- `DELETE /api/orders/{id}` - Cancelar orden
- `GET /health` - Health check
- `GET /metrics` - Métricas Prometheus

### Payments Service
- `GET /api/payments` - Lista de pagos
- `GET /api/payments/{id}` - Pago por ID
- `POST /api/payments` - Procesar pago
- `GET /api/payments/by-order/{orderId}` - Pagos por orden
- `GET /health` - Health check
- `GET /metrics` - Métricas Prometheus

## 🔍 Verificar que Todo Funciona

```powershell
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f catalog

# Verificar health de los servicios
curl http://localhost:5001/health  # Catalog
curl http://localhost:5002/health  # Inventory
curl http://localhost:5003/health  # Orders
curl http://localhost:5004/health  # Payments

# Verificar métricas
curl http://localhost:5001/metrics  # Catalog metrics
curl http://localhost:9090/api/v1/targets  # Prometheus targets
```

## 🛑 Detener el Sistema

```powershell
# Detener todos los contenedores
docker-compose down

# Detener y eliminar volúmenes (datos)
docker-compose down -v

# Detener y eliminar imágenes
docker-compose down --rmi all
```

## 📝 Notas Importantes

1. **Persistencia de Datos**: Las bases de datos SQLite se guardan en volúmenes Docker, por lo que los datos persisten entre reinicios.

2. **Primera Ejecución**: La primera vez que ejecutes `docker-compose up --build` tomará más tiempo porque debe descargar las imágenes base y compilar todo.

3. **Health Checks**: Los servicios tienen health checks configurados. Puedes verificar su estado con:
   ```powershell
   docker ps
   ```

4. **CORS Habilitado**: Todos los servicios tienen CORS habilitado para desarrollo.

5. **Simulación de Pagos**: El servicio de pagos simula aprobaciones con 90% de éxito.

## 🐛 Troubleshooting

**Problema: Puerto en uso**
```powershell
# Ver qué está usando el puerto
netstat -ano | findstr :5000

# Cambiar el puerto en docker-compose.yml
ports:
  - "5050:8080"  # Cambiar 5000 por 5050
```

**Problema: Error al construir imágenes**
```powershell
# Limpiar caché de Docker
docker system prune -a

# Reconstruir desde cero
docker-compose build --no-cache
```

**Problema: Servicios no se conectan**
```powershell
# Verificar la red
docker network ls
docker network inspect grupo5_lab1_labnet

# Recrear la red
docker-compose down
docker-compose up
```

## 👥 Autores

- Grupo 5 - Laboratorio 3
- Curso: Sistemas Distribuidos
- Fecha: Febrero 2026

## 📄 Licencia

Este proyecto es para fines académicos.

---

## ✅ Checklist de Actividades Completadas

- ✅ Actividad 1: Creación de los 6 proyectos
- ✅ Actividad 2: Persistencia SQLite por microservicio
- ✅ Actividad 3: Implementación de endpoints REST + Swagger
- ✅ Actividad 4: Endpoints /health y /metrics
- ✅ Actividad 5: API Gateway con YARP
- ✅ Actividad 6: Frontend como orquestador
- ✅ Actividad 7: Dockerfiles por proyecto
- ✅ Actividad 8: Orquestación con docker-compose + Prometheus + Grafana

**¡Sistema completo y funcionando! 🎉**

# 📝 Guía para el Informe del Laboratorio

## Estructura del Informe Sugerida

### 1. CARÁTULA
- Título: "Implementación de una Aplicación por Microservicios - Lab 3"
- Nombre de la institución
- Nombre del curso
- Nombres de los integrantes del Grupo 5
- Fecha: Febrero 2026

### 2. INTRODUCCIÓN (1-2 páginas)
- Breve explicación de qué son los microservicios
- Ventajas de la arquitectura de microservicios vs monolítica
- Objetivos del laboratorio

### 3. MARCO TEÓRICO (2-3 páginas)

**3.1 Microservicios**
- Definición y características
- Principios de diseño
- Ventajas y desventajas

**3.2 Tecnologías Utilizadas**
- .NET 8 y ASP.NET Core
- Entity Framework Core
- YARP (Yet Another Reverse Proxy)
- React
- Docker y Docker Compose
- Prometheus y Grafana

**3.3 API Gateway**
- Propósito y funcionalidad
- YARP como solución de gateway

**3.4 Observabilidad**
- Métricas con Prometheus
- Visualización con Grafana

### 4. DISEÑO DE LA SOLUCIÓN (3-4 páginas)

**4.1 Arquitectura General**
- Diagrama de arquitectura (crear uno basado en la descripción del lab)
- Flujo de comunicación
- Reglas de diseño implementadas

**4.2 Microservicios Implementados**

Para cada servicio incluir:
- Propósito
- Entidades de datos
- Endpoints disponibles
- Base de datos

**Catalog Service**
- Entidad: Product (Id, Sku, Name, Price, IsActive)
- Endpoints: GET/POST/PUT/DELETE /api/products

**Inventory Service**
- Entidad: StockItem (Id, ProductSku, Quantity, MinLevel)
- Endpoints: GET/POST/PUT /api/stock, increase/decrease

**Orders Service**
- Entidades: Order, OrderItem
- Endpoints: GET/POST/PUT/DELETE /api/orders

**Payments Service**
- Entidad: Payment (Id, OrderId, Amount, Method, Status)
- Endpoints: GET/POST /api/payments

**4.3 API Gateway**
- Configuración de rutas
- Mapeo de servicios

**4.4 Frontend**
- Componentes principales
- Flujo de orquestación

### 5. IMPLEMENTACIÓN (5-8 páginas)

**5.1 Estructura del Proyecto**
```
Incluir captura de pantalla de la estructura de carpetas
```

**5.2 Implementación de Microservicios**

Para cada servicio incluir:
- Fragmentos de código relevantes (Program.cs, Controller)
- Explicación de la configuración
- Captura de Swagger UI

**5.3 Implementación del Gateway**
- Código de configuración YARP
- Explicación del enrutamiento

**5.4 Implementación del Frontend**
- Capturas de cada pantalla:
  * Catálogo de productos
  * Gestión de stock
  * Creación de órdenes
  * Procesamiento de pagos

**5.5 Contenerización**
- Ejemplo de Dockerfile
- Explicación de docker-compose.yml

**5.6 Observabilidad**
- Configuración de Prometheus
- Dashboard de Grafana

### 6. PRUEBAS Y RESULTADOS (4-6 páginas)

**6.1 Pruebas Unitarias por Servicio**

Para cada servicio incluir capturas de:
- Swagger UI mostrando endpoints
- Pruebas con Postman/cURL
- Respuestas exitosas

**6.2 Prueba del Flujo Completo**

Documentar paso a paso con capturas:

1. **Crear Producto**
   - Captura del POST a /api/products
   - Captura de la lista de productos

2. **Agregar Stock**
   - Captura del POST a /api/stock
   - Captura de la consulta de stock

3. **Crear Orden**
   - Captura del frontend con productos en el carrito
   - Captura de la orden creada (estado Pending)

4. **Procesar Pago**
   - Captura del procesamiento de pago
   - Captura del pago aprobado
   - Captura de la orden actualizada (estado Paid)

**6.3 Verificación de Métricas**
- Captura de Prometheus mostrando targets
- Captura de métricas de cada servicio
- Captura de dashboard en Grafana

**6.4 Health Checks**
- Capturas de respuestas /health de cada servicio

**6.5 Ejecución con Docker Compose**
- Captura del comando `docker-compose up`
- Captura de `docker ps` mostrando todos los contenedores
- Captura de logs

### 7. ANÁLISIS Y DISCUSIÓN (2-3 páginas)

**7.1 Cumplimiento de Reglas de Diseño**
- ✅ Los microservicios NO se comunican entre sí
- ✅ El Frontend orquesta toda la lógica
- ✅ Persistencia aislada

**7.2 Ventajas Observadas**
- Independencia de servicios
- Escalabilidad
- Mantenibilidad

**7.3 Desafíos Encontrados**
- Coordinación entre servicios
- Manejo de transacciones distribuidas
- Debugging de sistemas distribuidos

**7.4 Mejoras Posibles**
- Implementar Circuit Breaker
- Agregar logging centralizado
- Implementar Service Discovery

### 8. CONCLUSIONES (1 página)
- Resumen de lo aprendido
- Logros alcanzados
- Reflexión sobre microservicios

### 9. RECOMENDACIONES (1 página)
- Mejores prácticas observadas
- Recomendaciones para proyectos futuros

### 10. BIBLIOGRAFÍA
- Documentación de .NET
- Documentación de YARP
- Documentación de Docker
- Artículos sobre microservicios

### 11. ANEXOS
- Código fuente completo (opcional, si no está en repositorio)
- Comandos utilizados
- Configuraciones adicionales

---

## 📸 Capturas de Pantalla Esenciales

### Obligatorias para el Informe:

1. **Estructura del Proyecto**
   - Explorador de archivos mostrando carpetas

2. **Código Fuente**
   - Program.cs de al menos 2 servicios
   - Ejemplo de Controller
   - appsettings.json del Gateway

3. **Swagger UI**
   - De cada uno de los 4 microservicios

4. **Frontend**
   - Pantalla de Catálogo
   - Pantalla de Stock
   - Pantalla de Crear Orden
   - Pantalla de Pagos

5. **Pruebas con Postman**
   - POST crear producto (request + response)
   - POST crear stock (request + response)
   - POST crear orden (request + response)
   - POST procesar pago (request + response)

6. **Docker**
   - `docker-compose up --build` en ejecución
   - `docker ps` mostrando todos los contenedores
   - Logs de al menos un servicio

7. **Prometheus**
   - Página de targets
   - Consulta de métricas
   - Gráfica de alguna métrica

8. **Grafana**
   - Panel de login
   - Dashboard creado

9. **Health Checks**
   - Respuesta /health de cada servicio
   - Respuesta /metrics de al menos un servicio

10. **Flujo Completo**
    - Secuencia de pantallas del flujo de compra completo

---

## 📊 Diagramas Recomendados

### 1. Diagrama de Arquitectura
```
┌─────────────┐
│   Frontend  │
│   (React)   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Gateway   │
│   (YARP)    │
└──────┬──────┘
       │
   ┌───┴───┬───────┬────────┐
   ▼       ▼       ▼        ▼
┌────┐  ┌────┐  ┌────┐  ┌────┐
│Cat │  │Inv │  │Ord │  │Pay │
└─┬──┘  └─┬──┘  └─┬──┘  └─┬──┘
  │       │       │        │
  ▼       ▼       ▼        ▼
[DB]    [DB]    [DB]     [DB]
```

### 2. Diagrama de Flujo de Compra
```
Frontend → Catalog (GET productos)
Frontend → Inventory (GET stock)
Frontend → Orders (POST crear orden)
Frontend → Inventory (POST decrementar stock)
Frontend → Payments (POST procesar pago)
Frontend → Orders (PUT actualizar estado)
```

### 3. Diagrama de Secuencia
(Incluir un diagrama UML de secuencia del flujo completo)

---

## ✅ Checklist Pre-Entrega

Antes de entregar el informe, verificar:

- [ ] Todas las capturas son claras y legibles
- [ ] Los fragmentos de código tienen sintaxis resaltada
- [ ] Todas las secciones están completas
- [ ] La numeración de páginas es correcta
- [ ] La bibliografía está en formato IEEE o APA
- [ ] El PDF tiene índice/tabla de contenidos
- [ ] Los nombres de los integrantes están correctos
- [ ] La fecha es correcta
- [ ] No hay errores ortográficos
- [ ] Las imágenes tienen pie de figura
- [ ] Las tablas tienen encabezado

---

## 💡 Tips para un Buen Informe

1. **Claridad**: Explica como si le hablaras a alguien que no conoce el proyecto
2. **Evidencia**: Cada afirmación debe tener una captura o código que la respalde
3. **Organización**: Sigue la estructura propuesta
4. **Profesionalismo**: Cuida el formato y la presentación
5. **Análisis**: No solo describas qué hiciste, explica por qué y qué aprendiste

---

## 📄 Formato Sugerido

- **Fuente**: Arial o Times New Roman 11-12pt
- **Interlineado**: 1.5
- **Márgenes**: 2.5cm
- **Páginas**: 25-35 (con capturas)
- **Formato**: PDF
- **Nombre del archivo**: `Grupo5_Lab3_Microservicios.pdf`

---

¡Éxito con el informe! 🎓

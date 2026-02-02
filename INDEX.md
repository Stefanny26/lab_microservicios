# 📚 Índice de Documentación - Lab 3 Microservicios

## 🎯 Guía de Navegación

Esta es la guía completa de documentación del proyecto. Cada archivo tiene un propósito específico.

---

## 🚀 Para Empezar (OBLIGATORIO)

### 1. [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md)
**📍 COMIENZA AQUÍ**
- Prerequisitos del sistema
- Pasos detallados para primera ejecución
- Verificación de funcionamiento
- Solución de problemas comunes
- Checklist de primera ejecución

**Cuándo usar**: Primera vez que ejecutas el proyecto.

---

## 📖 Documentación Principal

### 2. [README.md](README.md)
**Documentación completa del proyecto**
- Introducción y arquitectura
- Descripción de cada microservicio
- Instrucciones de ejecución (Docker y Local)
- Guía de pruebas
- URLs de acceso
- Troubleshooting

**Cuándo usar**: Para entender el proyecto completo y como referencia general.

---

## 🧪 Pruebas y Testing

### 3. [TESTING.md](TESTING.md)
**Guía completa de pruebas**
- Ejemplos de cURL para cada endpoint
- Pruebas con Postman
- Flujo completo de compra paso a paso
- Scripts PowerShell de prueba
- Colección Postman

**Cuándo usar**: Para probar cada endpoint y verificar funcionalidad.

---

## ⚡ Comandos y Referencia Rápida

### 4. [COMANDOS.md](COMANDOS.md)
**Referencia rápida de comandos**
- Comandos Docker Compose más usados
- Monitoreo de contenedores
- Limpieza del sistema
- Debugging
- Tips y trucos

**Cuándo usar**: Como referencia rápida durante el desarrollo.

---

## 📝 Informe del Laboratorio

### 5. [INFORME-GUIA.md](INFORME-GUIA.md)
**Guía para elaborar el informe**
- Estructura sugerida del informe
- Qué incluir en cada sección
- Capturas de pantalla necesarias
- Diagramas recomendados
- Checklist pre-entrega
- Tips de formato

**Cuándo usar**: Al preparar el informe para entregar.

---

## 📊 Resumen Ejecutivo

### 6. [RESUMEN.md](RESUMEN.md)
**Resumen ejecutivo del proyecto**
- Arquitectura implementada
- Estadísticas del proyecto
- Stack tecnológico
- Funcionalidades implementadas
- Aprendizajes clave

**Cuándo usar**: Para obtener una vista general rápida del proyecto.

---

## 🔧 Scripts y Herramientas

### 7. [init-test-data.ps1](init-test-data.ps1)
**Script de inicialización de datos**
- Crea productos de ejemplo
- Crea stock para los productos
- Crea órdenes de ejemplo
- Procesa algunos pagos

**Cuándo usar**: Después de levantar el sistema por primera vez.

**Cómo ejecutar**:
```powershell
.\init-test-data.ps1
```

---

## 📁 Archivos de Configuración

### 8. [docker-compose.yml](docker-compose.yml)
**Orquestación de todos los servicios**
- Definición de 8 servicios
- Configuración de redes
- Volúmenes persistentes
- Variables de entorno
- Dependencias entre servicios

### 9. [.gitignore](.gitignore)
**Archivos excluidos de Git**
- Binarios compilados
- node_modules
- Bases de datos
- Archivos temporales

### 10. [observability/prometheus.yml](observability/prometheus.yml)
**Configuración de Prometheus**
- Scrape intervals
- Targets de métricas
- Jobs configurados

---

## 🏗️ Estructura de Microservicios

### Catalog Service
```
catalog/
├── Program.cs              # Configuración y DbContext
├── ProductsController.cs   # Endpoints del API
├── catalog.csproj         # Dependencias
└── Dockerfile             # Imagen Docker
```

### Inventory Service
```
inventory/
├── Program.cs
├── StockController.cs
├── inventory.csproj
└── Dockerfile
```

### Orders Service
```
orders/
├── Program.cs
├── OrdersController.cs
├── orders.csproj
└── Dockerfile
```

### Payments Service
```
payments/
├── Program.cs
├── PaymentsController.cs
├── payments.csproj
└── Dockerfile
```

### Gateway Service
```
gateway/
├── Program.cs
├── appsettings.json       # Configuración YARP
├── gateway.csproj
└── Dockerfile
```

### Frontend (React)
```
frontend/
├── src/
│   ├── components/
│   │   ├── Catalog.js
│   │   ├── Stock.js
│   │   ├── CreateOrder.js
│   │   └── Payment.js
│   ├── App.js
│   ├── api.js
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── package.json
├── nginx.conf
├── .env
└── Dockerfile
```

---

## 🎯 Flujo de Trabajo Recomendado

### Primera Vez
1. ✅ Lee [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md)
2. ✅ Ejecuta `docker-compose up --build`
3. ✅ Ejecuta `init-test-data.ps1`
4. ✅ Accede al frontend y prueba
5. ✅ Lee [README.md](README.md) completo

### Durante el Desarrollo
1. 📖 Consulta [COMANDOS.md](COMANDOS.md) para comandos
2. 🧪 Usa [TESTING.md](TESTING.md) para probar
3. 🔍 Revisa logs: `docker-compose logs -f`

### Para el Informe
1. 📝 Sigue [INFORME-GUIA.md](INFORME-GUIA.md)
2. 📊 Usa [RESUMEN.md](RESUMEN.md) para datos
3. 📸 Toma capturas según la guía

---

## 🌐 URLs de Acceso Rápido

### Aplicaciones
- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:5000

### Swagger UI (Documentación Interactiva)
- **Catalog**: http://localhost:5001/swagger
- **Inventory**: http://localhost:5002/swagger
- **Orders**: http://localhost:5003/swagger
- **Payments**: http://localhost:5004/swagger

### Health Checks
- **Catalog**: http://localhost:5001/health
- **Inventory**: http://localhost:5002/health
- **Orders**: http://localhost:5003/health
- **Payments**: http://localhost:5004/health

### Observabilidad
- **Prometheus**: http://localhost:9090
- **Grafana**: http://localhost:3001 (admin/admin)

### Métricas
- **Catalog**: http://localhost:5001/metrics
- **Inventory**: http://localhost:5002/metrics
- **Orders**: http://localhost:5003/metrics
- **Payments**: http://localhost:5004/metrics

---

## 🆘 Ayuda Rápida

### ¿El sistema no inicia?
→ Ve a [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md) sección "Problemas Comunes"

### ¿Cómo pruebo un endpoint?
→ Ve a [TESTING.md](TESTING.md)

### ¿Qué comando uso para X?
→ Ve a [COMANDOS.md](COMANDOS.md)

### ¿Qué pongo en el informe?
→ Ve a [INFORME-GUIA.md](INFORME-GUIA.md)

### ¿Qué tecnologías se usaron?
→ Ve a [RESUMEN.md](RESUMEN.md) sección "Stack Tecnológico"

---

## 📋 Archivos de Documentación (Resumen)

| Archivo | Propósito | Páginas Aprox. |
|---------|-----------|----------------|
| [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md) | Guía de inicio | 8 |
| [README.md](README.md) | Documentación principal | 15 |
| [TESTING.md](TESTING.md) | Guía de pruebas | 12 |
| [COMANDOS.md](COMANDOS.md) | Referencia rápida | 6 |
| [INFORME-GUIA.md](INFORME-GUIA.md) | Guía para informe | 10 |
| [RESUMEN.md](RESUMEN.md) | Resumen ejecutivo | 8 |
| **Total** | | **~60 páginas** |

---

## ✅ Checklist General

### Instalación
- [ ] Docker Desktop instalado
- [ ] PowerShell disponible
- [ ] Proyecto descargado

### Primera Ejecución
- [ ] Leído [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md)
- [ ] Ejecutado `docker-compose up --build`
- [ ] Todos los servicios corriendo
- [ ] Datos de prueba inicializados

### Pruebas
- [ ] Frontend accesible
- [ ] Creado productos
- [ ] Creado órdenes
- [ ] Procesado pagos
- [ ] Verificado Swagger
- [ ] Verificado Prometheus
- [ ] Verificado Grafana

### Documentación
- [ ] Leído README completo
- [ ] Probado comandos de [COMANDOS.md](COMANDOS.md)
- [ ] Ejecutado pruebas de [TESTING.md](TESTING.md)

### Informe
- [ ] Leído [INFORME-GUIA.md](INFORME-GUIA.md)
- [ ] Tomado capturas necesarias
- [ ] Documentado experiencia
- [ ] Informe completo

---

## 🎓 Objetivos del Laboratorio

✅ **Construir microservicios independientes**
- 4 microservicios completamente desacoplados

✅ **Validar y coordinar datos vía HTTP**
- Frontend orquesta toda la lógica

✅ **Unificar acceso con API Gateway**
- YARP implementado y funcionando

✅ **Dockerizar servicios**
- 6 Dockerfiles creados

✅ **Orquestar con Docker Compose**
- docker-compose.yml completo

✅ **Verificar flujo completo**
- Flujo de compra end-to-end funcionando

✅ **Observabilidad**
- Prometheus y Grafana integrados

---

## 💡 Tips Finales

1. **Siempre empieza por [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md)** si es tu primera vez

2. **Usa [COMANDOS.md](COMANDOS.md)** como referencia rápida durante el desarrollo

3. **Sigue [TESTING.md](TESTING.md)** para verificar que todo funciona

4. **Consulta [INFORME-GUIA.md](INFORME-GUIA.md)** al preparar tu entrega

5. **Lee [README.md](README.md)** para entender la arquitectura completa

---

## 🚀 ¿Listo para Empezar?

**👉 Comienza aquí**: [PRIMERA-EJECUCION.md](PRIMERA-EJECUCION.md)

---

**Proyecto**: Lab 3 - Implementación de Microservicios
**Grupo**: 5
**Fecha**: Febrero 2026

---

**¡Éxito con el laboratorio! 🎉**

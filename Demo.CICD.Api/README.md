# Demo CI/CD API

API REST simple desarrollada con ASP.NET Core 8.0 para demostrar prácticas de CI/CD con GitHub Actions y Docker.

## 📋 Características

- ✅ Endpoints REST básicos (/health, /api/v1/ping, /version)
- 🐳 Dockerfile multi-stage optimizado
- 🚀 Pipeline CI/CD con GitHub Actions
- 📦 Publicación automática en GitHub Container Registry (GHCR)
- 🔍 Swagger UI para documentación de API
- ❤️ Health checks integrados

## 🏗️ Arquitectura

El proyecto implementa un pipeline completo de CI/CD:

1. **Build & Test**: Compilación y pruebas automáticas
2. **Docker Build**: Construcción de imagen multi-stage
3. **Push to GHCR**: Publicación en GitHub Container Registry
4. **Deploy**: Notificación de despliegue exitoso

## 🚀 Inicio Rápido

### Desarrollo Local

```bash
# Navegar al proyecto
cd Demo.CICD.Api

# Restaurar dependencias
dotnet restore

# Ejecutar la aplicación
dotnet run
```

La API estará disponible en: `http://localhost:5000`

### Docker Local

```bash
# Construir imagen
docker build -t demo-cicd-api -f Demo.CICD.Api/Dockerfile .

# Ejecutar contenedor
docker run -p 5000:8080 demo-cicd-api
```

### Docker Compose (desde GHCR)

```bash
# Descargar y ejecutar imagen desde GHCR
docker-compose -f docker-compose-lab4.yml up
```

## 📡 Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Información general de la API |
| GET | `/health` | Estado de salud del servicio |
| GET | `/api/v1/ping` | Endpoint de prueba |
| GET | `/version` | Información de versión |
| GET | `/swagger` | Documentación Swagger UI |

### Ejemplos de Uso

```bash
# Health check
curl http://localhost:5000/health

# Ping endpoint
curl http://localhost:5000/api/v1/ping

# Version info
curl http://localhost:5000/version
```

## 🔧 Tecnologías

- **Framework**: ASP.NET Core 8.0
- **Contenedorización**: Docker multi-stage
- **CI/CD**: GitHub Actions
- **Registry**: GitHub Container Registry (GHCR)
- **Documentación**: Swagger/OpenAPI

## 📦 Pipeline CI/CD

El workflow de GitHub Actions se activa automáticamente en:
- Push a rama `main`
- Pull requests a `main`
- Ejecución manual

### Stages del Pipeline

1. **build-and-test**
   - Setup de .NET 8.0
   - Restauración de dependencias
   - Compilación en Release
   - Ejecución de tests
   - Publicación de artefactos

2. **docker-build-and-push**
   - Login en GHCR
   - Build de imagen Docker
   - Push con múltiples tags (latest, sha, branch)

3. **deploy**
   - Notificación de despliegue exitoso
   - Información de imagen publicada

## 🐳 Dockerfile Multi-Stage

El Dockerfile está optimizado con 3 stages:

1. **build**: Compilación con SDK completo
2. **publish**: Generación de binarios optimizados
3. **final**: Imagen runtime minimal con ASP.NET Core

**Beneficios**:
- Imagen final ligera (~220MB vs ~740MB con SDK)
- Build reproducible
- Capas cacheables
- Health checks integrados

## 📝 Variables de Entorno

| Variable | Valor por Defecto | Descripción |
|----------|-------------------|-------------|
| `ASPNETCORE_ENVIRONMENT` | Production | Entorno de ejecución |
| `ASPNETCORE_URLS` | http://+:8080 | URL de binding |

## 🔐 Seguridad

- ✅ CORS configurado
- ✅ Health checks activos
- ✅ Variables de entorno para configuración
- ✅ Imagen base oficial de Microsoft
- ✅ Usuario no-root en contenedor

## 📊 Monitoreo

La API incluye:
- Health check endpoint (`/health`)
- Docker HEALTHCHECK en Dockerfile
- Información de ambiente en `/version`
- Logs estructurados

## 🤝 Contribución

1. Fork del repositorio
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit de cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Proyecto académico - Universidad del Valle de Colombia

## 👥 Autores

Estudiantes de Programación Web - Lab 4: CI/CD

---

**Fecha**: Febrero 2026  
**Curso**: Programación Web  
**Institución**: Universidad del Valle de Colombia

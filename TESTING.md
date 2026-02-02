# 🧪 Guía de Pruebas - Postman/cURL

## Configuración Inicial

**Base URL Gateway**: `http://localhost:5000`

**Servicios Directos**:
- Catalog: `http://localhost:5001`
- Inventory: `http://localhost:5002`
- Orders: `http://localhost:5003`
- Payments: `http://localhost:5004`

---

## 📦 Catalog Service

### 1. Crear Productos

```bash
# Producto 1 - Laptop
curl -X POST http://localhost:5000/catalog/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "LAPTOP-001",
    "name": "Laptop Dell XPS 15",
    "price": 1299.99,
    "isActive": true
  }'

# Producto 2 - Mouse
curl -X POST http://localhost:5000/catalog/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "MOUSE-001",
    "name": "Mouse Logitech MX Master",
    "price": 99.99,
    "isActive": true
  }'

# Producto 3 - Teclado
curl -X POST http://localhost:5000/catalog/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "KB-001",
    "name": "Teclado Mecánico Keychron K2",
    "price": 89.99,
    "isActive": true
  }'
```

### 2. Listar Productos

```bash
curl http://localhost:5000/catalog/api/products
```

### 3. Obtener un Producto

```bash
curl http://localhost:5000/catalog/api/products/1
```

### 4. Actualizar Producto

```bash
curl -X PUT http://localhost:5000/catalog/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "sku": "LAPTOP-001",
    "name": "Laptop Dell XPS 15 (Actualizado)",
    "price": 1199.99,
    "isActive": true
  }'
```

### 5. Eliminar Producto

```bash
curl -X DELETE http://localhost:5000/catalog/api/products/3
```

---

## 📊 Inventory Service

### 1. Crear Stock para Productos

```bash
# Stock para Laptop
curl -X POST http://localhost:5000/inventory/api/stock \
  -H "Content-Type: application/json" \
  -d '{
    "productSku": "LAPTOP-001",
    "quantity": 50,
    "minLevel": 10
  }'

# Stock para Mouse
curl -X POST http://localhost:5000/inventory/api/stock \
  -H "Content-Type: application/json" \
  -d '{
    "productSku": "MOUSE-001",
    "quantity": 100,
    "minLevel": 20
  }'

# Stock para Teclado
curl -X POST http://localhost:5000/inventory/api/stock \
  -H "Content-Type: application/json" \
  -d '{
    "productSku": "KB-001",
    "quantity": 75,
    "minLevel": 15
  }'
```

### 2. Listar Todo el Stock

```bash
curl http://localhost:5000/inventory/api/stock
```

### 3. Consultar Stock por SKU

```bash
curl http://localhost:5000/inventory/api/stock/LAPTOP-001
```

### 4. Actualizar Cantidad de Stock

```bash
curl -X PUT http://localhost:5000/inventory/api/stock/LAPTOP-001 \
  -H "Content-Type: application/json" \
  -d '60'
```

### 5. Aumentar Stock

```bash
curl -X POST "http://localhost:5000/inventory/api/stock/LAPTOP-001/increase?amount=20"
```

### 6. Disminuir Stock

```bash
curl -X POST "http://localhost:5000/inventory/api/stock/LAPTOP-001/decrease?amount=5"
```

---

## 🛍️ Orders Service

### 1. Crear Orden

```bash
curl -X POST http://localhost:5000/orders/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "CUST-001",
    "items": [
      {
        "productSku": "LAPTOP-001",
        "unitPrice": 1299.99,
        "quantity": 1
      },
      {
        "productSku": "MOUSE-001",
        "unitPrice": 99.99,
        "quantity": 2
      }
    ]
  }'
```

### 2. Listar Órdenes

```bash
curl http://localhost:5000/orders/api/orders
```

### 3. Obtener Orden Específica

```bash
curl http://localhost:5000/orders/api/orders/1
```

### 4. Actualizar Estado de Orden

```bash
# Cambiar a "Paid"
curl -X PUT http://localhost:5000/orders/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '"Paid"'

# Cambiar a "Cancelled"
curl -X PUT http://localhost:5000/orders/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '"Cancelled"'
```

### 5. Cancelar Orden

```bash
curl -X DELETE http://localhost:5000/orders/api/orders/1
```

---

## 💳 Payments Service

### 1. Procesar Pago

```bash
curl -X POST http://localhost:5000/payments/api/payments \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "1",
    "amount": 1499.97,
    "method": "Card"
  }'
```

### 2. Listar Pagos

```bash
curl http://localhost:5000/payments/api/payments
```

### 3. Obtener Pago Específico

```bash
curl http://localhost:5000/payments/api/payments/1
```

### 4. Obtener Pagos por Orden

```bash
curl http://localhost:5000/payments/api/payments/by-order/1
```

---

## 🏥 Health Checks

```bash
# A través del Gateway
curl http://localhost:5000/catalog/health
curl http://localhost:5000/inventory/health
curl http://localhost:5000/orders/health
curl http://localhost:5000/payments/health

# Directamente a los servicios
curl http://localhost:5001/health
curl http://localhost:5002/health
curl http://localhost:5003/health
curl http://localhost:5004/health
```

---

## 📈 Métricas Prometheus

```bash
# Métricas de cada servicio
curl http://localhost:5001/metrics
curl http://localhost:5002/metrics
curl http://localhost:5003/metrics
curl http://localhost:5004/metrics

# Verificar targets en Prometheus
curl http://localhost:9090/api/v1/targets
```

---

## 🔄 Flujo Completo de Compra

### Paso 1: Crear Productos y Stock

```bash
# 1. Crear producto
curl -X POST http://localhost:5000/catalog/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "PROD-TEST",
    "name": "Producto de Prueba",
    "price": 49.99,
    "isActive": true
  }'

# 2. Agregar stock
curl -X POST http://localhost:5000/inventory/api/stock \
  -H "Content-Type: application/json" \
  -d '{
    "productSku": "PROD-TEST",
    "quantity": 10,
    "minLevel": 2
  }'
```

### Paso 2: Verificar Disponibilidad

```bash
# Consultar producto
curl http://localhost:5000/catalog/api/products

# Consultar stock
curl http://localhost:5000/inventory/api/stock/PROD-TEST
```

### Paso 3: Crear Orden

```bash
curl -X POST http://localhost:5000/orders/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "TEST-CUSTOMER",
    "items": [
      {
        "productSku": "PROD-TEST",
        "unitPrice": 49.99,
        "quantity": 2
      }
    ]
  }'
```

### Paso 4: Decrementar Stock

```bash
curl -X POST "http://localhost:5000/inventory/api/stock/PROD-TEST/decrease?amount=2"
```

### Paso 5: Procesar Pago

```bash
curl -X POST http://localhost:5000/payments/api/payments \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "1",
    "amount": 99.98,
    "method": "Card"
  }'
```

### Paso 6: Actualizar Estado de Orden (si pago aprobado)

```bash
curl -X PUT http://localhost:5000/orders/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '"Paid"'
```

### Paso 7: Verificar Orden Final

```bash
curl http://localhost:5000/orders/api/orders/1
```

---

## 📋 Colección Postman

### Importar Variables de Entorno

```json
{
  "name": "Microservices Lab",
  "values": [
    {
      "key": "gateway_url",
      "value": "http://localhost:5000",
      "enabled": true
    },
    {
      "key": "catalog_url",
      "value": "http://localhost:5001",
      "enabled": true
    },
    {
      "key": "inventory_url",
      "value": "http://localhost:5002",
      "enabled": true
    },
    {
      "key": "orders_url",
      "value": "http://localhost:5003",
      "enabled": true
    },
    {
      "key": "payments_url",
      "value": "http://localhost:5004",
      "enabled": true
    }
  ]
}
```

---

## 🧪 Scripts PowerShell para Pruebas Automatizadas

### test-all-services.ps1

```powershell
# Crear productos
$products = @(
    @{ sku="LAPTOP-001"; name="Laptop Dell"; price=1299.99 }
    @{ sku="MOUSE-001"; name="Mouse Logitech"; price=99.99 }
    @{ sku="KB-001"; name="Teclado Keychron"; price=89.99 }
)

foreach ($product in $products) {
    $body = $product | ConvertTo-Json
    Invoke-RestMethod -Method Post -Uri "http://localhost:5000/catalog/api/products" `
        -ContentType "application/json" -Body $body
    Write-Host "Producto creado: $($product.name)"
}

# Crear stock
$stocks = @(
    @{ productSku="LAPTOP-001"; quantity=50; minLevel=10 }
    @{ productSku="MOUSE-001"; quantity=100; minLevel=20 }
    @{ productSku="KB-001"; quantity=75; minLevel=15 }
)

foreach ($stock in $stocks) {
    $body = $stock | ConvertTo-Json
    Invoke-RestMethod -Method Post -Uri "http://localhost:5000/inventory/api/stock" `
        -ContentType "application/json" -Body $body
    Write-Host "Stock creado para: $($stock.productSku)"
}

Write-Host "`n✅ Datos de prueba creados exitosamente!"
```

---

**Tip**: Usa Swagger UI para pruebas interactivas:
- http://localhost:5001/swagger (Catalog)
- http://localhost:5002/swagger (Inventory)
- http://localhost:5003/swagger (Orders)
- http://localhost:5004/swagger (Payments)

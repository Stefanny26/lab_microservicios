# Script para inicializar datos de prueba en el sistema de microservicios

Write-Host "🚀 Inicializando datos de prueba..." -ForegroundColor Cyan
Write-Host ""

$gatewayUrl = "http://localhost:5000"

# Esperar a que los servicios estén listos
Write-Host "⏳ Esperando a que los servicios estén listos..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# 1. Crear Productos
Write-Host "`n📦 Creando productos..." -ForegroundColor Green

$products = @(
    @{ sku="LAPTOP-001"; name="Laptop Dell XPS 15"; price=1299.99; isActive=$true }
    @{ sku="LAPTOP-002"; name="MacBook Pro 14"; price=1999.99; isActive=$true }
    @{ sku="MOUSE-001"; name="Mouse Logitech MX Master 3"; price=99.99; isActive=$true }
    @{ sku="KB-001"; name="Teclado Mecánico Keychron K2"; price=89.99; isActive=$true }
    @{ sku="MONITOR-001"; name="Monitor LG 27 4K"; price=399.99; isActive=$true }
    @{ sku="WEBCAM-001"; name="Webcam Logitech C920"; price=79.99; isActive=$true }
    @{ sku="HEADSET-001"; name="Audífonos Sony WH-1000XM4"; price=349.99; isActive=$true }
)

foreach ($product in $products) {
    try {
        $body = $product | ConvertTo-Json
        $response = Invoke-RestMethod -Method Post -Uri "$gatewayUrl/catalog/api/products" `
            -ContentType "application/json" -Body $body
        Write-Host "  ✅ Producto creado: $($product.name) - $($product.sku)" -ForegroundColor White
    }
    catch {
        Write-Host "  ❌ Error creando producto: $($product.name)" -ForegroundColor Red
    }
}

# 2. Crear Stock
Write-Host "`n📊 Creando inventario..." -ForegroundColor Green

$stocks = @(
    @{ productSku="LAPTOP-001"; quantity=25; minLevel=5 }
    @{ productSku="LAPTOP-002"; quantity=15; minLevel=3 }
    @{ productSku="MOUSE-001"; quantity=100; minLevel=20 }
    @{ productSku="KB-001"; quantity=75; minLevel=15 }
    @{ productSku="MONITOR-001"; quantity=40; minLevel=10 }
    @{ productSku="WEBCAM-001"; quantity=60; minLevel=12 }
    @{ productSku="HEADSET-001"; quantity=50; minLevel=10 }
)

foreach ($stock in $stocks) {
    try {
        $body = $stock | ConvertTo-Json
        $response = Invoke-RestMethod -Method Post -Uri "$gatewayUrl/inventory/api/stock" `
            -ContentType "application/json" -Body $body
        Write-Host "  ✅ Stock creado para: $($stock.productSku) - Cantidad: $($stock.quantity)" -ForegroundColor White
    }
    catch {
        Write-Host "  ❌ Error creando stock para: $($stock.productSku)" -ForegroundColor Red
    }
}

# 3. Crear algunas órdenes de ejemplo
Write-Host "`n🛍️ Creando órdenes de ejemplo..." -ForegroundColor Green

$orders = @(
    @{
        customerId = "CUST-001"
        items = @(
            @{ productSku="LAPTOP-001"; unitPrice=1299.99; quantity=1 }
            @{ productSku="MOUSE-001"; unitPrice=99.99; quantity=1 }
        )
    }
    @{
        customerId = "CUST-002"
        items = @(
            @{ productSku="LAPTOP-002"; unitPrice=1999.99; quantity=1 }
            @{ productSku="KB-001"; unitPrice=89.99; quantity=1 }
            @{ productSku="MONITOR-001"; unitPrice=399.99; quantity=2 }
        )
    }
    @{
        customerId = "CUST-003"
        items = @(
            @{ productSku="HEADSET-001"; unitPrice=349.99; quantity=2 }
        )
    }
)

$orderIds = @()
foreach ($order in $orders) {
    try {
        $body = $order | ConvertTo-Json -Depth 3
        $response = Invoke-RestMethod -Method Post -Uri "$gatewayUrl/orders/api/orders" `
            -ContentType "application/json" -Body $body
        $orderIds += $response.id
        Write-Host "  ✅ Orden creada para: $($order.customerId) - ID: $($response.id)" -ForegroundColor White
    }
    catch {
        Write-Host "  ❌ Error creando orden para: $($order.customerId)" -ForegroundColor Red
    }
}

# 4. Procesar algunos pagos
Write-Host "`n💳 Procesando pagos..." -ForegroundColor Green

$paymentMethods = @("Card", "Transfer", "Cash")
foreach ($orderId in $orderIds) {
    try {
        # Obtener la orden para saber el monto
        $order = Invoke-RestMethod -Method Get -Uri "$gatewayUrl/orders/api/orders/$orderId"
        
        $payment = @{
            orderId = $orderId.ToString()
            amount = $order.total
            method = $paymentMethods | Get-Random
        }
        
        $body = $payment | ConvertTo-Json
        $response = Invoke-RestMethod -Method Post -Uri "$gatewayUrl/payments/api/payments" `
            -ContentType "application/json" -Body $body
        
        if ($response.status -eq "Approved") {
            # Actualizar estado de la orden
            $statusBody = '"Paid"'
            Invoke-RestMethod -Method Put -Uri "$gatewayUrl/orders/api/orders/$orderId/status" `
                -ContentType "application/json" -Body $statusBody
            Write-Host "  ✅ Pago aprobado para orden #$orderId - Método: $($payment.method)" -ForegroundColor White
        }
        else {
            Write-Host "  ⚠️ Pago rechazado para orden #$orderId" -ForegroundColor Yellow
        }
    }
    catch {
        Write-Host "  ❌ Error procesando pago para orden #$orderId" -ForegroundColor Red
    }
}

# Resumen
Write-Host "`n" + "="*60 -ForegroundColor Cyan
Write-Host "✅ DATOS DE PRUEBA INICIALIZADOS CORRECTAMENTE" -ForegroundColor Green
Write-Host "="*60 -ForegroundColor Cyan
Write-Host ""
Write-Host "📊 Resumen:" -ForegroundColor Yellow
Write-Host "  - Productos creados: $($products.Count)" -ForegroundColor White
Write-Host "  - Items de stock: $($stocks.Count)" -ForegroundColor White
Write-Host "  - Órdenes creadas: $($orders.Count)" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Accede a las aplicaciones:" -ForegroundColor Yellow
Write-Host "  - Frontend:    http://localhost:3000" -ForegroundColor White
Write-Host "  - Gateway:     http://localhost:5000" -ForegroundColor White
Write-Host "  - Prometheus:  http://localhost:9090" -ForegroundColor White
Write-Host "  - Grafana:     http://localhost:3001 (admin/admin)" -ForegroundColor White
Write-Host ""
Write-Host "📖 Para más información, revisa README.md" -ForegroundColor Cyan
Write-Host ""

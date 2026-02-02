import React, { useState, useEffect } from 'react';
import { catalogAPI, inventoryAPI, ordersAPI } from '../api';

function CreateOrder() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [message, setMessage] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await catalogAPI.getProducts();
      setProducts(response.data.filter(p => p.isActive));
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const addToCart = async (product) => {
    try {
      // Verificar stock
      const stockResponse = await inventoryAPI.getStockBySku(product.sku);
      const stock = stockResponse.data;

      const existingItem = cart.find(item => item.productSku === product.sku);
      const currentQuantity = existingItem ? existingItem.quantity : 0;

      if (stock.quantity <= currentQuantity) {
        setMessage({ type: 'error', text: `Stock insuficiente para ${product.name}` });
        return;
      }

      if (existingItem) {
        setCart(cart.map(item =>
          item.productSku === product.sku
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setCart([...cart, {
          productSku: product.sku,
          name: product.name,
          unitPrice: product.price,
          quantity: 1
        }]);
      }
      setMessage({ type: 'success', text: `${product.name} agregado al carrito` });
    } catch (error) {
      setMessage({ type: 'error', text: 'Producto sin stock disponible' });
    }
  };

  const removeFromCart = (sku) => {
    setCart(cart.filter(item => item.productSku !== sku));
  };

  const createOrder = async () => {
    if (!customerId) {
      setMessage({ type: 'error', text: 'Ingrese un ID de cliente' });
      return;
    }

    if (cart.length === 0) {
      setMessage({ type: 'error', text: 'El carrito está vacío' });
      return;
    }

    try {
      const order = {
        customerId,
        items: cart.map(item => ({
          productSku: item.productSku,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          lineTotal: item.unitPrice * item.quantity
        }))
      };

      const response = await ordersAPI.createOrder(order);
      
      // Decrementar stock
      for (const item of cart) {
        await inventoryAPI.decreaseStock(item.productSku, item.quantity);
      }

      setMessage({ type: 'success', text: `Orden #${response.data.id} creada exitosamente` });
      setCart([]);
      setCustomerId('');
      loadOrders();
    } catch (error) {
      console.error('Error creating order:', error);
      setMessage({ type: 'error', text: 'Error al crear la orden' });
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  return (
    <div>
      <div className="card">
        <h2>🛍️ Crear Nueva Orden</h2>
        
        {message && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        <div className="form-group">
          <label>ID del Cliente</label>
          <input
            type="text"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            placeholder="Ej: CUST-001"
          />
        </div>

        <h3>Productos Disponibles</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {products.map((product) => (
            <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem' }}>
              <h4>{product.name}</h4>
              <p>SKU: {product.sku}</p>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#27ae60' }}>
                ${product.price.toFixed(2)}
              </p>
              <button className="btn" onClick={() => addToCart(product)}>
                Agregar al Carrito
              </button>
            </div>
          ))}
        </div>

        <h3>Carrito de Compras</h3>
        {cart.length === 0 ? (
          <p style={{ color: '#666' }}>El carrito está vacío</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.productSku} className="cart-item">
                <div>
                  <strong>{item.name}</strong> ({item.productSku})
                  <br />
                  ${item.unitPrice.toFixed(2)} x {item.quantity} = ${(item.unitPrice * item.quantity).toFixed(2)}
                </div>
                <button className="btn btn-danger" onClick={() => removeFromCart(item.productSku)}>
                  Eliminar
                </button>
              </div>
            ))}
            <div style={{ marginTop: '1rem', fontSize: '20px', fontWeight: 'bold' }}>
              Total: ${total.toFixed(2)}
            </div>
            <button className="btn btn-success" onClick={createOrder} style={{ marginTop: '1rem' }}>
              Crear Orden
            </button>
          </>
        )}
      </div>

      <div className="card">
        <h3>Órdenes Recientes</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(-10).reverse().map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customerId}</td>
                <td>${order.total.toFixed(2)}</td>
                <td>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    background: order.status === 'Paid' ? '#d4edda' : order.status === 'Cancelled' ? '#f8d7da' : '#fff3cd',
                    color: order.status === 'Paid' ? '#155724' : order.status === 'Cancelled' ? '#721c24' : '#856404'
                  }}>
                    {order.status}
                  </span>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CreateOrder;

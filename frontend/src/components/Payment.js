import React, { useState, useEffect } from 'react';
import { ordersAPI, paymentsAPI } from '../api';

function Payment() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [message, setMessage] = useState(null);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadOrders();
    loadPayments();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getOrders();
      // Solo órdenes pendientes
      setOrders(response.data.filter(o => o.status === 'Pending'));
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const loadPayments = async () => {
    try {
      const response = await paymentsAPI.getPayments();
      setPayments(response.data);
    } catch (error) {
      console.error('Error loading payments:', error);
    }
  };

  const processPayment = async () => {
    if (!selectedOrder) {
      setMessage({ type: 'error', text: 'Seleccione una orden' });
      return;
    }

    try {
      const payment = {
        orderId: selectedOrder.id.toString(),
        amount: selectedOrder.total,
        method: paymentMethod
      };

      const response = await paymentsAPI.processPayment(payment);
      const paymentResult = response.data;

      if (paymentResult.status === 'Approved') {
        // Actualizar estado de la orden
        await ordersAPI.updateOrderStatus(selectedOrder.id, 'Paid');
        setMessage({ type: 'success', text: `✅ Pago aprobado para orden #${selectedOrder.id}` });
      } else {
        setMessage({ type: 'error', text: `❌ Pago rechazado para orden #${selectedOrder.id}` });
      }

      setSelectedOrder(null);
      loadOrders();
      loadPayments();
    } catch (error) {
      console.error('Error processing payment:', error);
      setMessage({ type: 'error', text: 'Error al procesar el pago' });
    }
  };

  return (
    <div>
      <div className="card">
        <h2>💳 Procesar Pago</h2>

        {message && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        <div className="form-group">
          <label>Seleccionar Orden Pendiente</label>
          <select
            value={selectedOrder?.id || ''}
            onChange={(e) => {
              const order = orders.find(o => o.id === parseInt(e.target.value));
              setSelectedOrder(order);
            }}
          >
            <option value="">-- Seleccione una orden --</option>
            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                Orden #{order.id} - Cliente: {order.customerId} - Total: ${order.total.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        {selectedOrder && (
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
            <h3>Detalle de la Orden #{selectedOrder.id}</h3>
            <p><strong>Cliente:</strong> {selectedOrder.customerId}</p>
            <p><strong>Total:</strong> ${selectedOrder.total.toFixed(2)}</p>
            <p><strong>Items:</strong></p>
            <ul>
              {selectedOrder.items.map((item, index) => (
                <li key={index}>
                  {item.productSku} - Cantidad: {item.quantity} - Subtotal: ${item.lineTotal.toFixed(2)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="form-group">
          <label>Método de Pago</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="Card">Tarjeta</option>
            <option value="Transfer">Transferencia</option>
            <option value="Cash">Efectivo</option>
          </select>
        </div>

        <button
          className="btn btn-success"
          onClick={processPayment}
          disabled={!selectedOrder}
        >
          Procesar Pago
        </button>
      </div>

      <div className="card">
        <h3>Historial de Pagos</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Orden ID</th>
              <th>Monto</th>
              <th>Método</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {payments.slice(-15).reverse().map((payment) => (
              <tr key={payment.id}>
                <td>#{payment.id}</td>
                <td>#{payment.orderId}</td>
                <td>${payment.amount.toFixed(2)}</td>
                <td>{payment.method}</td>
                <td>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    background: payment.status === 'Approved' ? '#d4edda' : '#f8d7da',
                    color: payment.status === 'Approved' ? '#155724' : '#721c24'
                  }}>
                    {payment.status}
                  </span>
                </td>
                <td>{payment.paidAt ? new Date(payment.paidAt).toLocaleString() : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payment;

import React, { useState, useEffect } from 'react';
import { inventoryAPI } from '../api';

function Stock() {
  const [stockItems, setStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    productSku: '',
    quantity: '',
    minLevel: ''
  });

  useEffect(() => {
    loadStock();
  }, []);

  const loadStock = async () => {
    try {
      const response = await inventoryAPI.getStock();
      setStockItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading stock:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await inventoryAPI.createStock({
        ...formData,
        quantity: parseInt(formData.quantity),
        minLevel: parseInt(formData.minLevel)
      });
      setFormData({ productSku: '', quantity: '', minLevel: '' });
      setShowForm(false);
      loadStock();
    } catch (error) {
      console.error('Error creating stock:', error);
      alert('Error al crear stock');
    }
  };

  if (loading) return <div className="loading">Cargando inventario...</div>;

  return (
    <div>
      <div className="card">
        <h2>📊 Inventario / Stock</h2>
        <button className="btn btn-success" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : '+ Nuevo Item de Stock'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>SKU del Producto</label>
              <input
                type="text"
                value={formData.productSku}
                onChange={(e) => setFormData({ ...formData, productSku: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Cantidad</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Nivel Mínimo</label>
              <input
                type="number"
                value={formData.minLevel}
                onChange={(e) => setFormData({ ...formData, minLevel: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-success">Crear Stock</button>
          </form>
        )}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Cantidad</th>
              <th>Nivel Mínimo</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {stockItems.map((item) => (
              <tr key={item.id}>
                <td>{item.productSku}</td>
                <td>{item.quantity}</td>
                <td>{item.minLevel}</td>
                <td>
                  {item.quantity <= item.minLevel ? (
                    <span style={{ color: '#e74c3c' }}>⚠️ Stock Bajo</span>
                  ) : (
                    <span style={{ color: '#27ae60' }}>✅ Disponible</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {stockItems.length === 0 && (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
            No hay items en inventario
          </p>
        )}
      </div>
    </div>
  );
}

export default Stock;

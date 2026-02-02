import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Catalog from './components/Catalog';
import Stock from './components/Stock';
import CreateOrder from './components/CreateOrder';
import Payment from './components/Payment';

function App() {
  const [currentView, setCurrentView] = useState('catalog');

  return (
    <Router>
      <div className="App">
        <div className="navbar">
          <h1>🛒 Sistema de Microservicios - E-commerce</h1>
          <nav>
            <button onClick={() => setCurrentView('catalog')}>📦 Catálogo</button>
            <button onClick={() => setCurrentView('stock')}>📊 Stock</button>
            <button onClick={() => setCurrentView('order')}>🛍️ Crear Orden</button>
            <button onClick={() => setCurrentView('payment')}>💳 Pagos</button>
          </nav>
        </div>

        <div className="container">
          {currentView === 'catalog' && <Catalog />}
          {currentView === 'stock' && <Stock />}
          {currentView === 'order' && <CreateOrder />}
          {currentView === 'payment' && <Payment />}
        </div>
      </div>
    </Router>
  );
}

export default App;

import { useState } from 'react';

export default function ProductDetails({ onCalculate, onReset }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalc = () => {
    onCalculate({ name, quantity: Number(quantity), unitPrice: Number(unitPrice) });
  };

  const handleReset = () => {
    setName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <h3>Product Details</h3>
      <div>
        <label>
          Product Name:{' '}
          <input value={name} onChange={e => setName(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Quantity:{' '}
          <input
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Unit Price:{' '}
          <input
            type="number"
            value={unitPrice}
            onChange={e => setUnitPrice(e.target.value)}
          />
        </label>
      </div>
      <button onClick={handleCalc}>Calculate</button>{' '}
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

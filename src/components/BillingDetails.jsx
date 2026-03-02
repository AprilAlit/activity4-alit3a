export default function BillingDetails({ name, quantity, unitPrice }) {
  const total = quantity * unitPrice;
  return (
    <div style={{ border: '1px solid #4caf50', padding: '1rem', margin: '1rem 0' }}>
      <h3>Billing Details</h3>
      <p>Product: {name}</p>
      <p>Quantity: {quantity}</p>
      <p>Unit Price: {unitPrice}</p>
      <p>
        <strong>Total Price: {total}</strong>
      </p>
    </div>
  );
}

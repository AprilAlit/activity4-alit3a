import { Link, Outlet } from 'react-router-dom';

export default function Navigation() {
  return (
    <>
      <nav style={{ margin: '1rem 0' }}>
        <Link to="/">Home</Link> |{' '}
        <Link to="/price-checker">Price Checker</Link> |{' '}
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <Outlet />
    </>
  );
}

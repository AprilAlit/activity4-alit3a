import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h2>Home Page</h2>
      <p>
        <strong>Conditional Rendering</strong>: In React you can render different
        content based on state or props. For example, use the ternary
        operator or logical && to show elements only when a condition is true.
      </p>
      <p>
        <strong>useEffect</strong>: A hook that runs side effects after render.
        It can be used for data fetching, subscriptions, or updating
        <code>document.title</code> when a component mounts or when its
        dependencies change.
      </p>
      <p>
        <strong>Routing components</strong>: React Router provides
        <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>,
        <code>Link</code>, and <code>Outlet</code> to enable client-side
        navigation. Wrap your app in <code>BrowserRouter</code>, declare
        <code>Route</code>s inside <code>Routes</code>, and use
        <code>Link</code> to navigate without refreshing the page.
      </p>
    </div>
  );
}

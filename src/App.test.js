import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders CivicConnect login screen', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  const brand = screen.getByRole('heading', { name: /civicconnect/i });
  expect(brand).toBeInTheDocument();

  const enterButton = screen.getByRole('button', {
    name: /enter civicconnect/i
  });
  expect(enterButton).toBeInTheDocument();
});

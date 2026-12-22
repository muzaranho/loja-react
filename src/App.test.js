import { render, screen } from '@testing-library/react';
import App from './App';

test('mostra os produtos da loja', () => {
  render(<App />);
  expect(screen.getAllByText('Vaso Geométrico').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Porta-velas').length).toBeGreaterThan(0);
});

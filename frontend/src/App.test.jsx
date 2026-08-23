import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Frontend Basic Rendering', () => {
  it('renders AglaStep AI header title', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(screen.getByText('AglaStep AI')).toBeDefined();
  });
});

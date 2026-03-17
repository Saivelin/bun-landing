import { describe, test, expect } from 'bun:test';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  test('renders as button by default', () => {
    render(<Button>Click</Button>);
    const el = screen.getByRole('button', { name: 'Click' });
    expect(el.tagName).toBe('BUTTON');
    expect(el.getAttribute('type')).toBe('button');
  });

  test('renders as anchor when href provided', () => {
    render(<Button href="/page">Link</Button>);
    const el = screen.getByRole('link', { name: 'Link' });
    expect(el.tagName).toBe('A');
    expect(el.getAttribute('href')).toBe('/page');
  });

  test('adds rel for external links', () => {
    render(<Button href="https://example.com">External</Button>);
    const el = screen.getByRole('link', { name: 'External' });
    expect(el.getAttribute('rel')).toBe('noopener noreferrer');
  });

  test('does not add rel for internal links', () => {
    render(<Button href="/internal">Internal</Button>);
    const el = screen.getByRole('link', { name: 'Internal' });
    expect(el.getAttribute('rel')).toBeNull();
  });

  test('applies variant classes', () => {
    render(<Button variant="secondary">Secondary</Button>);
    const el = screen.getByRole('button', { name: 'Secondary' });
    expect(el.className).toContain('button--secondary');
  });

  test('applies size classes', () => {
    render(<Button size="lg">Large</Button>);
    const el = screen.getByRole('button', { name: 'Large' });
    expect(el.className).toContain('button--lg');
  });

  test('defaults to primary variant and default size', () => {
    render(<Button>Primary</Button>);
    const el = screen.getByRole('button', { name: 'Primary' });
    expect(el.className).toContain('button--primary');
    expect(el.className).toContain('button--default');
  });

  test('merges custom className', () => {
    render(<Button className="custom">Custom</Button>);
    const el = screen.getByRole('button', { name: 'Custom' });
    expect(el.className).toContain('custom');
    expect(el.className).toContain('button');
  });
});

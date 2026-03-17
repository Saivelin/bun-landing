import { describe, test, expect } from 'bun:test';
import { render, screen } from '@testing-library/react';
import { Typography } from './Typography';

describe('Typography', () => {
  test('renders h1 variant as h1 tag', () => {
    render(<Typography variant="h1">Heading</Typography>);
    expect(screen.getByText('Heading').tagName).toBe('H1');
  });

  test('renders h2 variant as h2 tag', () => {
    render(<Typography variant="h2">Subheading</Typography>);
    expect(screen.getByText('Subheading').tagName).toBe('H2');
  });

  test('renders h3 variant as h3 tag', () => {
    render(<Typography variant="h3">Card title</Typography>);
    expect(screen.getByText('Card title').tagName).toBe('H3');
  });

  test('renders body variant as p tag', () => {
    render(<Typography variant="body">Body text</Typography>);
    expect(screen.getByText('Body text').tagName).toBe('P');
  });

  test('renders caption variant as span tag', () => {
    render(<Typography variant="caption">Caption</Typography>);
    expect(screen.getByText('Caption').tagName).toBe('SPAN');
  });

  test('overrides tag with as prop', () => {
    render(<Typography variant="h3" as="div">Div heading</Typography>);
    expect(screen.getByText('Div heading').tagName).toBe('DIV');
  });

  test('applies variant and default color classes', () => {
    render(<Typography variant="h3">Styled</Typography>);
    const el = screen.getByText('Styled');
    expect(el.className).toContain('h3');
    expect(el.className).toContain('white');
  });

  test('applies custom color class', () => {
    render(<Typography variant="body" color="dimmed">Dimmed</Typography>);
    expect(screen.getByText('Dimmed').className).toContain('dimmed');
  });

  test('applies gradient color for h2 by default', () => {
    render(<Typography variant="h2">Gradient</Typography>);
    expect(screen.getByText('Gradient').className).toContain('gradient');
  });

  test('merges custom className', () => {
    render(<Typography variant="h3" className="custom-class">Merged</Typography>);
    const el = screen.getByText('Merged');
    expect(el.className).toContain('custom-class');
    expect(el.className).toContain('h3');
  });
});

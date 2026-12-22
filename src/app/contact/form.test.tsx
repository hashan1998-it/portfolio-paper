// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, fireEvent, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Form } from './form';
it('retains recoverable inquiries and resets only after acceptance', async () => {
  const send = vi
    .fn()
    .mockResolvedValueOnce({ status: 503 })
    .mockResolvedValueOnce({ status: 429 })
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ status: 202 });
  vi.stubGlobal('fetch', send);
  try {
    render(<Form />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(send).not.toHaveBeenCalled();
    for (const [name, value] of Object.entries({
      Name: 'Ada',
      Email: 'ada@example.com',
      'Inquiry type': 'GENERAL',
      Message: 'Hello there.',
    }))
      fireEvent.change(screen.getByLabelText(name), { target: { value } });
    for (const pattern of [/unavailable/, /Too many/, /uncertain/]) {
      fireEvent.click(button);
      expect(button).toBeDisabled();
      await screen.findByText(pattern);
      expect(screen.getByLabelText('Name')).toHaveValue('Ada');
    }
    fireEvent.click(button);
    await screen.findByText(/accepted for delivery/);
    expect(screen.getByLabelText('Name')).toHaveValue('');
  } finally {
    vi.unstubAllGlobals();
  }
});
it('requires a challenge before delivery and excludes its token from the inquiry', async () => {
  const send = vi
    .fn<typeof fetch>()
    .mockResolvedValue(new Response(null, { status: 202 }));
  vi.stubGlobal('fetch', send);
  try {
    const view = render(<Form siteKey="fixture" />);
    for (const [name, value] of Object.entries({
      Name: 'Ada',
      Email: 'ada@example.com',
      'Inquiry type': 'GENERAL',
      Message: 'Hello there.',
    }))
      fireEvent.change(view.getByLabelText(name), { target: { value } });
    const button = view.getByRole('button');
    fireEvent.click(button);
    expect(send).not.toHaveBeenCalled();
    expect(view.getByRole('alert')).toHaveTextContent(/security check/);
    const field = document.createElement('input');
    field.name = 'cf-turnstile-response';
    field.value = 'synthetic-challenge';
    button.before(field);
    fireEvent.click(button);
    await view.findByText(/accepted for delivery/);
    const options = send.mock.calls[0]?.[1];
    expect(options?.headers).toMatchObject({
      'X-Turnstile-Token': 'synthetic-challenge',
    });
    expect(options?.body).not.toContain('synthetic-challenge');
    view.unmount();
  } finally {
    vi.unstubAllGlobals();
  }
});

import app from './.open-next/worker.js';
import { DurableObject } from 'cloudflare:workers';
import { authorize, reserveWindow } from './gate.mjs';

export class ContactWindow extends DurableObject {
  async reserve(form) {
    const id = crypto.randomUUID();
    return this.ctx.storage.transaction(async (tx) => {
      const state = reserveWindow(
        (await tx.get('window')) ?? {},
        form,
        id,
        Date.now(),
      );
      if (!state) return null;
      await tx.put('window', state);
      await tx.setAlarm(Math.min(...state.leases.map((item) => item.until)));
      return id;
    });
  }
  async release(id) {
    await this.ctx.storage.transaction(async (tx) => {
      const state = await tx.get('window');
      if (!state) return;
      const now = Date.now();
      state.leases = state.leases.filter(
        (item) => item.id !== id && item.until > now,
      );
      state.times = state.times.filter((time) => time + 86400000 > now);
      if (!state.times.length) {
        await tx.delete('window');
        return;
      }
      await tx.put('window', state);
      await tx.setAlarm(
        Math.min(
          state.times[0] + 86400000,
          ...state.leases.map((item) => item.until),
        ),
      );
    });
  }
  async alarm() {
    await this.release(null);
  }
}
export default {
  async fetch(request, env, ctx) {
    if (request.method === 'GET' || request.method === 'HEAD')
      return app.fetch(request, env, ctx);
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const status = await authorize(request, env);
    if (status !== 200) return new Response(null, { status });
    const form = request.headers.get('x-form-instance');
    if (!form || !/^[a-f0-9-]{36}$/.test(form))
      return new Response(null, { status: 400 });
    let gate, id;
    try {
      gate = env.CONTACT_WINDOW.getByName('portfolio');
      id = await gate.reserve(form);
      if (!id) return new Response(null, { status: 429 });
    } catch {
      return new Response(null, { status: 503 });
    }
    const clean = new Request(request);
    clean.headers.delete('x-turnstile-token');
    clean.headers.delete('x-form-instance');
    try {
      return await app.fetch(clean, env, ctx);
    } finally {
      ctx.waitUntil(gate.release(id));
    }
  },
};

import type { WorkerOptions } from 'node:worker_threads';
import { describe, expect, it, vi } from 'vitest';

import { seal, unseal, unsealInWorker } from '../../src/node/index.js';

import { fixture, v1, v2 } from '../fixtures/index.js';

vi.mock('node:worker_threads', async (importOriginal) => {
  const original = await importOriginal<typeof import('node:worker_threads')>();

  return {
    ...original,
    Worker: class MockWorker extends original.Worker {
      constructor(filename: URL, options?: WorkerOptions) {
        filename = new URL(filename.href.replace(/\.js$/, '.ts'));
        const workerOptions = {
          ...options,
          execArgv: [...(options?.execArgv || []), '--import=tsx'],
        };
        super(filename, workerOptions);
      }
    },
  };
});

describe('node', () => {
  it('unseals what it sealed', async () => {
    const envelope = await seal(fixture.plaintext, { time: 10 });
    const plaintext = await unseal(envelope);
    expect(plaintext).toBe(fixture.plaintext);
  });

  it('unseals what it sealed with a random base', async () => {
    const envelope = await seal(v2.plaintext, { time: 10, randomBase: true });
    expect(envelope.length).toBe(v2.envelope.length + 340);
    const plaintext = await unseal(envelope);
    expect(plaintext).toBe(v2.plaintext);
  });

  it.for([v1, v2])('unseals v$v envelope', async (fixture) => {
    const plaintext = await unseal(fixture.envelope);
    expect(plaintext).toBe(fixture.plaintext);
  });

  it.for([v1, v2])('unseals v$v envelope in worker thread', async (fixture) => {
    const plaintext = await unsealInWorker(fixture.envelope);
    expect(plaintext).toBe(fixture.plaintext);
  });

  it('propagates error in worker thread', async () => {
    await expect(unsealInWorker('invalid-envelope')).rejects.toThrow(
      'magic bytes mismatch',
    );
  });

  it('aborts worker thread execution on signal', async () => {
    const controller = new AbortController();
    const promise = unsealInWorker(fixture.envelope, {
      signal: controller.signal,
    });
    controller.abort();
    await expect(promise).rejects.toThrow('aborted');
  });

  it('aborts operation for already aborted signal', async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(
      unsealInWorker(fixture.envelope, {
        signal: controller.signal,
      }),
    ).rejects.toThrow('aborted');
  });
});

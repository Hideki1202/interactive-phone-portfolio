import { describe, expect, it } from 'vitest';
import { buildMailto } from './messageLink';

describe('buildMailto', () => {
  it('addresses the owner and encodes subject and body', () => {
    const url = buildMailto({ name: 'Ana & Bia', email: 'ana@example.com', message: 'Oi!\nTudo bem?' }, 'me@example.com');
    expect(url.startsWith('mailto:me@example.com?')).toBe(true);
    const params = new URLSearchParams(url.split('?')[1]);
    expect(params.get('subject')).toBe('Portfolio message from Ana & Bia');
    expect(params.get('body')).toBe('Oi!\nTudo bem?\n\n— Ana & Bia (ana@example.com)');
  });
});

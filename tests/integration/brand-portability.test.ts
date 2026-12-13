import { describe, expect, it } from 'vitest';
import { listRegisteredBrandIds, loadValidatedBrand } from '@brands/registry';
import { LocalBrandContentProvider } from '@content';

describe('Multi-Brand Registry & ContentProvider Portability', () => {
  it('registers both contrasting brands cleanly', () => {
    const ids = listRegisteredBrandIds();
    expect(ids).toContain('stone-pizza');
    expect(ids).toContain('demo-cafe');
  });

  it('loads stone-pizza with its isolated Level C extension in demo mode', async () => {
    const loaded = loadValidatedBrand('stone-pizza', 'demo');
    expect(loaded.bundle.brand.displayName).toBe('The Stone Pizza');
    expect(loaded.extensions['stone-pizza:ingredient-converge']).toBeDefined();

    const provider = new LocalBrandContentProvider(loaded.bundle);
    const content = await provider.getContent('stone-pizza');
    expect(content.items.length).toBeGreaterThanOrEqual(4);
  });

  it('loads demo-cafe with zero pizza extensions and empty offers cleanly', async () => {
    const loaded = loadValidatedBrand('demo-cafe', 'production');
    expect(loaded.bundle.brand.displayName).toBe('Roast & Oat Coffee');
    expect(Object.keys(loaded.extensions)).toHaveLength(0);
    expect(loaded.bundle.content.offers).toHaveLength(0);

    const provider = new LocalBrandContentProvider(loaded.bundle);
    const content = await provider.getContent('demo-cafe');
    expect(content.items.some((i) => !i.available)).toBe(true);
  });

  it('rejects unknown brand IDs with actionable error message', () => {
    expect(() => loadValidatedBrand('non-existent-brand', 'demo')).toThrow(/Unknown BRAND_ID/);
  });
});


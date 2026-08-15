import { expect, test } from '@playwright/test';

test.describe('US5 motion', () => {
  test('reduced-motion : contenu intégral, aucune animation de scroll', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/fr/');
    // Tous les éléments data-reveal sont visibles (opacity 1) sans scroller
    for (const el of await page.locator('[data-reveal]').all()) {
      await expect(el).toHaveClass(/is-inview/);
    }
    // Lenis n'est pas actif
    const hasLenis = await page.evaluate(() =>
      document.documentElement.classList.contains('lenis'),
    );
    expect(hasLenis).toBe(false);
    await context.close();
  });

  test('parcours de scroll complet sans erreur console', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto('/fr/');
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.goto('/fr/projets/loyalty-ranks/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    expect(errors).toEqual([]);
  });

  test('navigation directe : état final propre (reveals visibles)', async ({ page }) => {
    await page.goto('/fr/');
    // Navigation immédiate vers une ancre profonde
    await page.goto('/fr/projets/#perso');
    await page.waitForTimeout(600);
    const section = page.locator('#perso');
    await expect(section).toBeVisible();
    // La première carte visible de la section est révélée (pas d'état cassé)
    await expect(section.locator('[data-reveal]').first()).toHaveClass(/is-inview/);
    // Après un parcours jusqu'en bas, toutes les cartes finissent révélées
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    for (const el of await section.locator('[data-reveal]').all()) {
      await expect(el).toHaveClass(/is-inview/);
    }
  });
});

import { expect, test } from '@playwright/test';
import { expectNoSeriousA11yViolations, locales } from './helpers';

for (const locale of locales) {
  test.describe(`US1 découverte (${locale})`, () => {
    test('identité et proposition de valeur visibles sans interaction', async ({ page }) => {
      await page.goto(`/${locale}/`);
      const h1 = page.locator('h1');
      await expect(h1).toContainText('Loïc Dumont');
      await expect(h1).toBeInViewport();
      // Le pitch est visible dans le viewport initial
      await expect(page.locator('.hero-pitch')).toBeInViewport();
    });

    test('chaque catégorie atteignable en 1 interaction depuis la nav', async ({ page }) => {
      await page.goto(`/${locale}/`);
      const nav = page.getByRole('navigation').first();
      await expect(nav.getByRole('link', { name: /projets|projects/i })).toBeVisible();
      await expect(nav.getByRole('link', { name: /parcours|experience/i })).toBeVisible();
      // Un clic mène à l'index projets (les deux catégories y sont ancrées)
      await nav.getByRole('link', { name: /projets|projects/i }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/projets/`));
      await expect(page.locator('#pro')).toBeAttached();
      await expect(page.locator('#perso')).toBeAttached();
    });

    test('accessibilité axe de la page d’accueil', async ({ page }) => {
      await page.goto(`/${locale}/`);
      await expectNoSeriousA11yViolations(page);
    });
  });
}

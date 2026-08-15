import { expect, test } from '@playwright/test';
import { expectNoSeriousA11yViolations, locales } from './helpers';

for (const locale of locales) {
  test.describe(`US2 projets (${locale})`, () => {
    test('index : catégories perso et pro distinctes', async ({ page }) => {
      await page.goto(`/${locale}/projets/`);
      await expect(page.locator('#pro h2').first()).toBeVisible();
      await expect(page.locator('#perso h2').first()).toBeVisible();
    });

    test('étude de cas accessible par URL directe avec les 4 volets', async ({ page }) => {
      await page.goto(`/${locale}/projets/loyalty-ranks/`);
      const labels =
        locale === 'fr'
          ? ['Contexte', 'Rôle', 'Technologies', 'Résultat']
          : ['Context', 'Role', 'Technologies', 'Outcome'];
      for (const label of labels) {
        await expect(page.locator('.facet-label', { hasText: label })).toBeVisible();
      }
    });

    test('la carte mène à l’étude de cas', async ({ page }) => {
      await page.goto(`/${locale}/projets/`);
      await page.locator('#pro a.card').first().click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/projets/[\\w-]+/`));
      await expect(page.locator('article h1')).toBeVisible();
    });

    test('parité FR/EN : même slug dans les deux langues', async ({ page }) => {
      const other = locale === 'fr' ? 'en' : 'fr';
      await page.goto(`/${locale}/projets/loyalty-ranks/`);
      await page.getByLabel(/changer de langue|switch language/i).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/projets/loyalty-ranks/`));
    });

    test('accessibilité axe (index + étude de cas)', async ({ page }) => {
      await page.goto(`/${locale}/projets/`);
      await expectNoSeriousA11yViolations(page);
      await page.goto(`/${locale}/projets/loyalty-ranks/`);
      await expectNoSeriousA11yViolations(page);
    });
  });
}

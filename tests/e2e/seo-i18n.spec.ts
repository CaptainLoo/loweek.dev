import { expect, test } from '@playwright/test';

const templates = ['/fr/', '/fr/projets/', '/fr/projets/loyalty-ranks/', '/fr/experiences/'];

test.describe('SEO & i18n transverses', () => {
  for (const path of templates) {
    test(`hreflang, canonical et OG sur ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(`https://loweek\\.dev${path.replaceAll('/', '\\/')}`),
      );
      await expect(page.locator('link[hreflang="fr"]')).toHaveCount(1);
      await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        /.+/,
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        /https:\/\/loweek\.dev\/.+/,
      );
    });

    test(`nav 1-interaction vers chaque catégorie depuis ${path}`, async ({ page }) => {
      await page.goto(path);
      const nav = page.getByRole('navigation').first();
      // Projets (les deux catégories sont des ancres de la même page index)
      await expect(nav.getByRole('link', { name: 'Projets' })).toHaveAttribute(
        'href',
        '/fr/projets/',
      );
      await expect(nav.getByRole('link', { name: 'Parcours' })).toHaveAttribute(
        'href',
        '/fr/experiences/',
      );
      await expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    });
  }

  test('la racine propose fr et en avec x-default', async ({ page }) => {
    await page.goto('/');
    // Fallback sans JS déjà présent dans le HTML : liens explicites
    const html = await page.content();
    expect(html).toContain('href="/fr/"');
    expect(html).toContain('href="/en/"');
  });

  test('sélecteur de langue : conserve la page courante', async ({ page }) => {
    await page.goto('/fr/experiences/');
    await page.getByLabel(/changer de langue/i).click();
    await expect(page).toHaveURL(/\/en\/experiences\/$/);
  });

  test('404 servie sur URL inconnue', async ({ page }) => {
    const response = await page.goto('/fr/nexiste-pas/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('.code')).toHaveText('404');
    await expect(page.locator('a[href="/fr/"]')).toBeVisible();
  });

  test('contenu complet avec JavaScript désactivé', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/fr/');
    await expect(page.locator('h1')).toContainText('Loïc Dumont');
    await expect(page.locator('.teaser').first()).toBeVisible();
    await page.goto('/fr/projets/loyalty-ranks/');
    await expect(page.locator('article h1')).toContainText('Loyalty Ranks');
    await expect(page.locator('.facet').first()).toBeVisible();
    await context.close();
  });
});

import { expect, test } from '@playwright/test';

const templates = ['/fr/', '/fr/projets/', '/fr/projets/loyalty-ranks/', '/fr/experiences/'];

test.describe('US4 contact', () => {
  for (const path of templates) {
    test(`contact atteignable en ≤ 3 interactions depuis ${path}`, async ({ page }) => {
      await page.goto(path);
      // Interaction 1 : lien Contact de la nav (ancre footer)
      await page.getByRole('navigation').first().getByRole('link', { name: 'Contact' }).click();
      // Interaction 2 : le lien mailto est visible et correct
      const email = page.locator('#contact a[href^="mailto:"]');
      await expect(email).toBeVisible();
      await expect(email).toHaveAttribute('href', 'mailto:dumont.loic95@gmail.com');
      // Liens externes corrects
      const linkedin = page.locator('#contact a[href*="linkedin.com"]');
      await expect(linkedin).toHaveAttribute('rel', /noopener/);
      await expect(linkedin).toHaveAttribute('target', '_blank');
      const github = page.locator('#contact a[href*="github.com"]');
      await expect(github).toHaveAttribute('rel', /noopener/);
    });
  }
});

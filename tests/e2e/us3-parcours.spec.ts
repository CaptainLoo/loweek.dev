import { expect, test } from '@playwright/test';
import { expectNoSeriousA11yViolations, locales } from './helpers';

for (const locale of locales) {
  test.describe(`US3 parcours (${locale})`, () => {
    test('expériences complètes en ordre anti-chronologique', async ({ page }) => {
      await page.goto(`/${locale}/experiences/`);
      const entries = page.locator('.entry');
      await expect(entries.first()).toBeVisible();
      const count = await entries.count();
      expect(count).toBeGreaterThanOrEqual(2);
      // Chaque entrée expose poste, entreprise, période, missions
      for (let i = 0; i < count; i++) {
        const entry = entries.nth(i);
        await expect(entry.locator('h2')).toBeVisible();
        await expect(entry.locator('.company')).toBeVisible();
        await expect(entry.locator('.period')).toBeVisible();
        // Missions : liste à puces, ou format condensé pour les anciennes expériences
        const missionItems = await entry.locator('.missions li').count();
        const missionsInline = await entry.locator('.missions-inline').count();
        expect(missionItems + missionsInline).toBeGreaterThanOrEqual(1);
      }
      // La première entrée est le poste actuel (période "Aujourd'hui"/"Present")
      await expect(entries.first().locator('.period')).toContainText(
        locale === 'fr' ? 'Aujourd’hui' : 'Present',
      );
    });

    test('accessibilité axe', async ({ page }) => {
      await page.goto(`/${locale}/experiences/`);
      await expectNoSeriousA11yViolations(page);
    });
  });
}

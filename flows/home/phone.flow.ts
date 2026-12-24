import { defineFlow, expect } from "builtwright";

export default defineFlow({
  title: "Browse on a phone",
  description: "On a narrow screen the rail becomes a colored stem and the ranked list does its job.",
  run: async ({ page, check }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await check("the list is usable and nothing scrolls sideways", async () => {
      await expect(page.getByRole("navigation", { name: "Stations" })).toBeHidden();
      await expect(page.getByRole("main").getByRole("listitem")).toHaveCount(8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    });
  },
});

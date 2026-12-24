import { defineFlow, expect } from "builtwright";

export default defineFlow({
  title: "Put a project on the main viewer",
  description: "Choosing a project on the side rail or the star chart shows its screenshot, description, star count and links.",
  run: async ({ page, check }) => {
    const viewer = page.getByRole("region", { name: "Main viewer" });
    await page.getByRole("navigation", { name: "Stations" }).getByRole("button", { name: "Deepmere" }).click();
    await check("a rail key shows that project", async () => {
      await expect(viewer.getByRole("heading", { name: "Deepmere" })).toBeVisible();
      await expect(viewer.getByRole("link", { name: "Begin the descent" })).toHaveAttribute("href", "https://bdesbrisay.github.io/deepmere/");
      await expect(viewer.getByRole("link", { name: "View source" })).toHaveAttribute("href", "https://github.com/BDesBrisay/deepmere");
    });
    const point = page.getByRole("button", { name: "08 Boxwork" });
    await point.click();
    await check("a star chart point shows that project", async () => {
      await expect(point).toHaveAttribute("aria-pressed", "true");
      await expect(viewer.getByRole("heading", { name: "Boxwork" })).toBeVisible();
    });
  },
});

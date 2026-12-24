import { defineFlow, expect } from "builtwright";
import { stubStars, usual } from "./github";

export default defineFlow({
  title: "Browse the projects",
  description: "The directory is an LCARS console. It lists every project with the most GitHub stars first, and opens on the top one.",
  run: async ({ page, check }) => {
    await stubStars(page, usual);
    await page.goto("/");
    const rows = page.getByRole("main").getByRole("listitem");
    await check("projects are listed by stars, and ties keep the catalog's order", async () => {
      await expect(rows.locator("strong")).toHaveText([
        "BuiltWright",
        "Posture Bot",
        "Asteria LCARS Classic",
        "Nocturne Atlas",
        "Activity Explorer for GitHub",
        "MELTFORM",
        "Deepmere",
        "Boxwork",
      ]);
    });
    await check("the main viewer opens on the top project", async () => {
      const viewer = page.getByRole("region", { name: "Main viewer" });
      await expect(viewer.getByRole("heading", { name: "BuiltWright" })).toBeVisible();
      await expect(viewer.getByRole("link", { name: "See how it works" })).toHaveAttribute("href", "https://bdesbrisay.github.io/builtwright/");
    });
    await check("each row links to its app or launch page", async () => {
      await expect(rows.getByRole("link", { name: /MELTFORM/ })).toHaveAttribute("href", "https://bdesbrisay.github.io/meltform/");
      await expect(rows.getByRole("link", { name: /Asteria/ })).toHaveAttribute("href", "asteria-lcars/");
    });
  },
});

import { defineFlow, expect } from "builtwright";
import { stubStars, usual } from "../github";

export default defineFlow({
  title: "Pick up new stars",
  description: "The page asks GitHub for current counts when it opens. If GitHub doesn't answer, it keeps the counts from the last build.",
  run: async ({ page, check }) => {
    const rows = page.getByRole("main").getByRole("listitem");
    await stubStars(page, { ...usual, "boxwork-studio": 40 });
    await page.reload();
    await check("a project that gains stars moves to the top without a new build", async () => {
      await expect(rows.first()).toContainText("Boxwork");
      await expect(rows.first()).toContainText("40");
    });
    await page.unroute("https://api.github.com/**");
    await page.route("https://api.github.com/**", (route) => route.fulfill({ status: 403, body: "rate limited" }));
    const refused = page.waitForResponse("https://api.github.com/**");
    await page.reload();
    await refused;
    await check("all eight projects are still listed when GitHub refuses", async () => {
      await expect(rows).toHaveCount(8);
      await expect(page.getByRole("region", { name: "Main viewer" }).getByRole("heading")).toBeVisible();
    });
  },
});

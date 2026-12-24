import { defineFlow, expect } from "builtwright";

export default defineFlow({
  title: "Try the LCARS console",
  description: "Asteria's launch page runs the released component package as a working console.",
  run: async ({ page, check }) => {
    await page.getByRole("main").getByRole("listitem").getByRole("link", { name: /Asteria/ }).click();
    await expect(page).toHaveURL(/\/asteria-lcars\/$/);
    await page.getByRole("tab", { name: "Communications" }).click();
    await page.getByRole("button", { name: "Send test signal" }).click();
    await check("the console sends its test signal", async () => {
      await expect(page.getByText("Test signal sent within this demo.")).toBeVisible();
    });
    await page.getByRole("switch", { name: "Power relay" }).click();
    await check("turning the relay off disables the signal", async () => {
      await expect(page.getByRole("button", { name: "Send test signal" })).toBeDisabled();
    });
    await check("the download is the package version the console runs", async () => {
      await expect(page.getByRole("link", { name: "Download the component package" })).toHaveAttribute("href", /0\.8\.4\.tgz$/);
    });
  },
});

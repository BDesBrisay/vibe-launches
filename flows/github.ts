import type { Page } from "builtwright";

/** Answers the page's star request, so flows don't depend on GitHub or today's counts. */
export async function stubStars(page: Page, stars: Record<string, number>) {
  await page.unroute("https://api.github.com/**");
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ json: Object.entries(stars).map(([name, count]) => ({ name, stargazers_count: count })) }),
  );
}

export const usual = {
  builtwright: 2,
  "posture-bot": 2,
  "asteria-lcars-classic": 1,
  "nocturne-atlas": 1,
  "github-activity-explorer": 1,
  meltform: 1,
  deepmere: 1,
  "boxwork-studio": 0,
};

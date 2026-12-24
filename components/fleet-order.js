/** Most stars first. Ties keep the order of projects.json, so put the better project higher there. */
export function rankProjects(projects, stars) {
  return projects
    .map((project, index) => ({ ...project, index, stars: stars[project.repo] ?? 0 }))
    .sort((a, b) => b.stars - a.stars || a.index - b.index);
}

/** Star counts by repository name. Throws when GitHub can't answer. */
export async function fetchStars(headers = {}) {
  const response = await fetch('https://api.github.com/users/BDesBrisay/repos?per_page=100&sort=pushed', {
    headers,
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('GitHub answered ' + response.status);
  return Object.fromEntries((await response.json()).map((repo) => [repo.name, repo.stargazers_count]));
}

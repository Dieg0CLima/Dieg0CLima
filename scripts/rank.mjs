/**
 * GitHub rank, following the github-readme-stats formula (MIT, anuraghazra):
 * a weighted mean of exponential / log-normal CDFs turned into a percentile.
 * Shared by scripts/build-svgs.mjs and the portfolio site. Lower percentile = better.
 */
export function rank(s) {
  const exp = (x) => 1 - 2 ** -x;
  const log = (x) => x / (1 + x);
  const w = [
    [2, exp(s.commits / 250)], [3, exp(s.pullRequests / 50)], [1, exp(s.issues / 25)],
    [1, exp(s.reviews / 2)], [4, log(s.stars / 50)], [1, log(s.followers / 10)],
  ];
  const total = w.reduce((a, [k]) => a + k, 0);
  const pct = (1 - w.reduce((a, [k, v]) => a + k * v, 0) / total) * 100;
  const levels = [[1, 'S'], [12.5, 'A+'], [25, 'A'], [37.5, 'A-'], [50, 'B+'], [62.5, 'B'], [75, 'B-'], [87.5, 'C+'], [100, 'C']];
  return { level: levels.find(([th]) => pct <= th)[1], pct };
}

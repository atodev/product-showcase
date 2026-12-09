// The "receipts" post lives in a private GitHub repo and is fetched server-side.
//
// Required env var (server only):
//   RECEIPTS_GITHUB_TOKEN   fine-grained token, read-only "Contents" on the private repo

const REPO = "atodev/receipts_that_follow_your_money"

export function githubFile(path: string): Promise<Response> {
  return fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.RECEIPTS_GITHUB_TOKEN}`,
      Accept: "application/vnd.github.raw+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  })
}

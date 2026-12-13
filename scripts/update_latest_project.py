import json
import os
import urllib.request
from pathlib import Path

username = "diptobuilds"
portfolio_repo = "diptobuilds.github.io"
api_url = f"https://api.github.com/users/{username}/repos?type=public&sort=pushed&per_page=100"

request = urllib.request.Request(
    api_url,
    headers={
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "diptobuilds-portfolio-updater",
    },
)
with urllib.request.urlopen(request, timeout=30) as response:
    repositories = json.load(response)

eligible = [
    repo for repo in repositories
    if repo.get("name") != portfolio_repo
    and not repo.get("fork")
    and not repo.get("archived")
]
eligible.sort(key=lambda repo: repo.get("pushed_at") or "", reverse=True)

if eligible:
    repo = eligible[0]
    result = {
        "name": repo["name"],
        "description": repo.get("description") or "",
        "url": repo["html_url"],
        "language": repo.get("language") or "",
        "pushed_at": repo.get("pushed_at") or "",
    }
else:
    result = {"name": "", "description": "", "url": "", "language": "", "pushed_at": ""}

output = Path("latest-project.json")
output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
print(f"Updated latest-project.json: {result.get('name') or 'No eligible repositories'}")

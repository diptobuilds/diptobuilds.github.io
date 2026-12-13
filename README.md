# Dipta Sarker — Portfolio

A free, static portfolio website hosted with GitHub Pages.

## Files
- `index.html`, `style.css`, `script.js`: website interface and behaviour
- `projects.json`: manually curated project cards
- `latest-project.json`: automatically refreshed latest public repository data
- `scripts/update_latest_project.py`: fetches public GitHub repository information
- `.github/workflows/update-latest-project.yml`: runs the updater every six hours and can be run manually

## Publish with GitHub Pages
1. Upload the contents of this folder to the root of `diptobuilds/diptobuilds.github.io`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for the Pages deployment to finish. The site will be at `https://diptobuilds.github.io`.

## Automatic latest-project update
The GitHub Actions workflow checks public repositories for `diptobuilds`, excludes this portfolio repository, forks and archived repositories, and chooses the repository with the most recent push. Visitors only fetch the local `latest-project.json` file; they do not call the GitHub API.

To run an update immediately:
1. Open the repository's **Actions** tab.
2. Select **Update latest GitHub project**.
3. Choose **Run workflow**.

The scheduled workflow runs approximately every six hours. GitHub may delay scheduled workflows during busy periods.

## Add project cards
Edit `projects.json`. Add objects to either `analytics` or `other`, for example:

```json
{
  "analytics": [
    {
      "name": "Customer Orders Data Cleaning",
      "description": "A SQL project focused on cleaning and validating customer order data.",
      "url": "https://github.com/diptobuilds/REPLACE-WITH-REPOSITORY",
      "tags": ["SQL", "MySQL", "Data Cleaning"]
    }
  ],
  "other": []
}
```

Replace the example repository URL with the real public repository URL before adding it.

## Notes
- The contact email is displayed publicly. A public email address may receive spam.
- This site has no paid hosting, server-side contact form, analytics service or paid API.
- GitHub Pages is static hosting; GitHub Actions updates the data file separately.

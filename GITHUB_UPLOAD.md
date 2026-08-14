# GitHub upload instructions

The existing `flowmatic` repository is incomplete: it has the root configuration files but does not have the application folders (`client/`, `server/`, `drizzle/`, or `patches/`). Do **not** upload individual files from the GitHub website. That process is what left the nested source folders out of the repository.

Instead, extract this package and publish the entire `flowmatic-self-deploy` folder with Git or GitHub Desktop. The `patches/wouter@3.7.1.patch` file and `pnpm-workspace.yaml` must remain in the repository root because the lockfile references that patch during installation.

> Before replacing the incomplete remote repository, save anything you intentionally changed in GitHub. The commands below overwrite the current remote contents with the complete package.

```bash
cd path/to/flowmatic-self-deploy
git init
git add .
git commit -m "Deploy complete Flowmatic source"
git branch -M main
git remote add origin https://github.com/affankhanlodhi89-blip/flowmatic.git
git push -u origin main --force
```

The `--force` flag is deliberate: the current remote has an incomplete upload. Use it only after you have confirmed that replacing those files is intended. GitHub Desktop can perform the same steps by selecting **Add Existing Repository**, publishing it, and choosing to overwrite the incomplete branch.

After pushing, confirm the GitHub root includes the following directories before connecting Cloudflare: `client`, `server`, `drizzle`, `shared`, and `patches`.

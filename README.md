# Release Console

An internal console that shows recent releases and the health of services. It is a React app
split into three parts that are built and deployed independently, with
[Module Federation](https://module-federation.io) and [Zephyr Cloud](https://zephyr-cloud.io).

**Live:** https://production-shell-release-console-edsonjunior1-ze.zephyrcloud.app

The data is mocked. The point of the project is the delivery: a remote can be published,
promoted and rolled back without rebuilding the app that loads it.

## Architecture

```
apps/shell          Host. Owns the layout, the selected service and the fallbacks
apps/releases       Remote. Lists releases, with a filter and details
apps/health         Remote. Shows the status of each service
packages/contracts  TypeScript types of the props between the shell and the remotes
packages/ui         Components used by more than one app. Each app bundles its own copy
```

- **Remotes do not know each other.** The shell keeps the selected service in the URL
  (`?service=`) and passes it down as props.
- **A remote can fail alone.** Each one is loaded when it is first rendered, inside its own
  error boundary.
- **A remote works alone.** `releases` and `health` also run without the shell.
- **You can see what is deployed.** Each app shows the commit it was built from, next to a
  colour made from the first six digits of that commit. When a new version is loaded, the
  colour changes.

### Inside each app

Each app is a single feature, so there is no `features` folder. A folder exists only when an app
has something to put in it.

```
src/index.ts, bootstrap.tsx  Entry points. Module Federation needs the two steps
src/App.tsx                  Root component. In a remote, the only module it exposes
src/components               Components used by this app, with their styles next to them
src/hooks                    Custom hooks
src/utils                    Pure functions, with their tests next to them
src/data                     Mocked data
src/types                    Domain types and global declarations
```

- **Apps never import from each other.** They share code only through `packages`, and ESLint
  enforces it with the Nx module boundaries rule.
- **No barrel files.** Imports point at the file that defines the module.

## Run it locally

Requires Node 22 or later (24 recommended) and Git.

```sh
npm ci
npx nx run-many -t serve --parallel=3
```

Open http://localhost:8100. The remotes run on ports 8101 and 8102.

## Check it

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run test:e2e
```

The end-to-end tests use the installed Google Chrome and start their own servers, so stop the
ones above first. They cover the selection across remotes, each remote being unavailable, and
the content hash in file names.

## Deploy it

There is no separate deploy command: a production build publishes a new version to Zephyr.

```sh
npx nx build releases
```

The first build asks you to log in to Zephyr. Build the remotes before the shell. A build that
cannot publish fails (`ZE_FAIL_BUILD`), instead of only logging the error.

**Publishing does not change what users get.** The shell loads each remote from its
`production` environment, which points at one chosen version:

```json
"zephyr:dependencies": {
  "releases": "releases.release-console.edsonjunior1@production",
  "health": "health.release-console.edsonjunior1@production"
}
```

Both steps happen in the Zephyr dashboard, in the application's **DevOps** tab:

- **Promote:** in **Environments**, edit `production`, choose the version in **Value** and select
  **Publish changes**.
- **Roll back:** in **Redeployment**, select `production` and then **Redeploy** next to an earlier
  version.

The shell picks up either one on the next load.

In a fork, change these two selectors. Zephyr takes the organization and the project from the
GitHub owner and repository.

## Problems found after publishing

Both passed locally and only appeared in the deployed app.

- **One unavailable remote left the page blank.** By default, Module Federation fetches every
  remote at startup, before React renders, so the error boundary never ran. Remotes now load on
  first use. See [ADR 2](docs/adr/0002-load-remotes-on-first-use.md).
- **Browsers could mix two versions of a remote.** File names were the same in every version, so
  a new entry file could be combined with a cached chunk. File names now include a content hash.

## Trade-offs

- **Module Federation is more than this app needs.** With one team and one release schedule,
  shared libraries in Nx would be simpler. It pays off when teams need to deploy independently.
- **Types protect a build, not a combination of versions.** The shell and the remotes are
  deployed separately, so contract changes are additive only. See
  [ADR 1](docs/adr/0001-additive-contract-changes.md).
- **Environments live in the Zephyr dashboard, not in Git.** They are not code reviewed, and the
  repository does not say which version is live. See
  [ADR 3](docs/adr/0003-resolve-remotes-through-environments.md).

## Not included

- A `staging` environment, to see the shell and a new remote together before users do.
- CI. The checks above would run on each pull request, and promotion would stay a manual step.
- A timeout for a remote that hangs. The fallback only covers one that fails.

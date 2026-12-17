# 3. Resolve remotes through environments

## Problem

With `workspace:*`, the shell follows a tag of each remote that moves by itself, so
publishing a remote can deliver it to users before anyone has checked it.

The tag does not move on every publish. In the dashboard, the `releases` tag
(`web_latest_<user>`) has four conditions: the build is not from CI, the branch is
`main`, the user is the author and the target is web. What users get therefore
depends on who publishes and from where: a local publish from `main` reaches them,
while one from CI or from another branch does not move the tag. The conditions of
the `health` tag were not read.

## Decision

- The shell selects `releases` and `health` through their `production`
  environment, pinned to a version, which only changes when someone promotes.
- A `staging` environment is left out for now. Its shell would be the same build that goes to production, with an
  environment override that points it at the remotes' `staging`.

## Alternatives

- **Follow `latest`:** no manual step, but publishing is releasing to users. Tags can
  also be rolled back, so this would repair a bad version but not prevent it.
- **`staging` from the start:** the shell and a new remote are seen together before
  users see them, at the price of more setup than the deadline allows.
- **A second shell build for staging:** kept in Git, but the build that is tested is
  not the build that is promoted.

## Cost

- Every change needs a manual promotion.
- Without `staging`, the shell and a new remote are first seen together by users.
- Environments and overrides live in the Zephyr dashboard, outside Git: they are not
  reviewed, and the repository alone does not say what an environment loads.
- `production` is also the default environment of both remotes (Zephyr marked the
  first environment of each as default on its own). The dashboard describes the
  default as the fallback when a selector cannot be matched, so a mistyped
  `@production` could resolve to the same URL as a correct one. **The URL in
  `zephyr-manifest.json` alone does not reveal a wrong selector.** The build does not
  fail either: the plugin's code only logs a warning. Read the build log, where
  `DEBUG=zephyr:remotes` shows the name of what matched (`entity_name`). The fallback
  itself has not been provoked in this project.

## Status

Implemented and tested on 2026-12-17, with the same shell build (#10, `de92cf6`) all along:

1. Publishing `releases` #11 did not change the shell, which kept showing #6.
2. Promoting #11 to `production` changed the shell on the next load.
3. Redeploying #6 from the environment's history brought the earlier version back.

Environment overrides and the fallback for a selector that matches nothing have not been
tested.

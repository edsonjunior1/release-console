# 2. Load remotes on first use

## Problem

Module Federation's default share strategy, `version-first`, fetches every remote
at startup to negotiate shared dependencies. In the published app the shell loads
each remote through its `mf-manifest.json`, and one failed manifest request
rejected the startup before React rendered: with `health` unreachable, the whole
console was a blank page. The error boundary around the remote never ran.

Local tests did not catch it, because the shell pointed at `remoteEntry.js`,
where the same failure was tolerated.

## Decision

- The shell uses `shareStrategy: 'loaded-first'`, so a remote is fetched when it
  is first rendered and its failure stays inside its boundary.
- The local `remotes` point at `mf-manifest.json`, like the published app.

## Cost

Shared versions are resolved from what is already loaded. A remote that ships a
newer React than the shell will use the shell's copy instead of bringing its own
into the negotiation. This is acceptable while the monorepo keeps one version.

`strictVersion` stays at its default for singletons, `false`: a remote that asks for
a React version the shell does not satisfy logs a warning and runs anyway. With
`true`, rolling a remote back to a build from before a major upgrade would make it
unavailable. The accepted risk is that an incompatible remote misbehaves with no
sign on screen.

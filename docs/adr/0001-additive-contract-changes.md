# 1. Contract changes are additive

Shell and remotes are built and deployed independently. `@release-console/contracts`
holds types only, so it protects a build but not a running combination of versions:
a new remote can be loaded by a shell that was built before it, and a rollback can
put an old remote under a new shell.

**Decision:** contract changes are additive only. New props are optional, existing
props are never renamed, removed or given a new meaning, and every remote works
when a prop is missing.

**Cost:** obsolete props stay around until no deployed version depends on them.

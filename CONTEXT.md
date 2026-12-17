# Release Console

An internal console that shows recent releases and the health of services, assembled from parts that are deployed independently.

## Language

### Application

**Shell**:
The application the user opens, which composes the remotes.
_Avoid_: Host, container

**Remote**:
An application with its own build and deploy, loaded by the shell while it runs.
_Avoid_: Micro-app, plugin

**Release**:
An entry shown in the console describing a change shipped to a service. It is data, unrelated to how the console itself is deployed.
_Avoid_: Using "release" for publishing or promoting the console

### Delivery

**Version**:
An immutable snapshot of one application, created by a build.
_Avoid_: Release, package version

**Publish**:
To create a new version. What users get changes only where something follows it: a tag moves by itself, an environment waits for a promotion.
_Avoid_: Release, ship

**Promote**:
To point an environment at a chosen version, changing what users get.
_Avoid_: Release, publish

**Rollback**:
To return an environment or a tag to a version it pointed at before. In Zephyr, the action is called Redeploy.
_Avoid_: Revert

**Environment**:
A stable destination that serves the version promoted to it.
_Avoid_: Environment variable

**Environment override**:
A setting that makes one environment load a different version of a remote than the build asked for.
_Avoid_: Environment variable, rebuild

**Tag**:
A pointer that moves by itself to the newest version matching its conditions.
_Avoid_: Git tag

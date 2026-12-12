---
order: 2
---

# TabooLib versioning policy

TabooLib uses a [Semantic Versioning](https://semver.org/) format. Plugins pin a framework version, and different plugins on the same server can use different framework versions.

| Component | Meaning |
| --- | --- |
| Major | Framework-wide redesigns or incompatible API changes. |
| Minor | New APIs and capabilities. Check the [upgrade guides](/en/migration/migration-6-2-to-6-3/) for changes that affect your plugin. |
| Patch | Fixes, optimizations, configuration adjustments, and small API additions. A numeric patch version without a suffix denotes a recommended release. |

When a higher component changes, reset lower components to zero. For example, the first release in the 6.1 series is `6.1.0`.

## Release and development builds

Use releases published on [GitHub](https://github.com/TabooLib/taboolib/releases) for distributed plugins. Since 6.1, commits also publish `-dev` builds to the [TabooLib repository](https://repo.tabooproject.org). For example, `6.1.0-dev` corresponds to the `6.1.0` release series. Use development builds for testing. See [Test TabooLib locally](/en/contributing/localtest/) for the local loading workflow.

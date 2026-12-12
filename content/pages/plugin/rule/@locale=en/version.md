---
order: 2
---

# Plugin version numbers

Assign a unique version to each release so users can tell whether an upgrade is available. A short dotted version such as `3.1` or a prerelease such as `1.0.3-rc` works well. Use `0.x` while the plugin is unstable and `1.x` once it is ready for a stable release.

## Semantic Versioning

[Semantic Versioning](https://semver.org/) uses `MAJOR.MINOR.PATCH`:

| Example | Meaning |
| --- | --- |
| `1.0.0` | First stable release |
| `1.0.1` | Backward-compatible fix |
| `1.1.0` | Backward-compatible feature |
| `2.0.0` | Incompatible API change |

Reset lower components to zero when increasing a higher component. Use a hyphen for a prerelease suffix and a plus sign for build metadata. SemVer communicates API compatibility and version precedence. Publish release dates separately if users need them.

## Date-based versions

A date-based scheme such as `2021-07-21` makes the release date visible. Use a fixed-width year, month, and day so filenames sort chronologically. You can append a build number or a label such as `SNAPSHOT`. Document compatibility separately if you adopt this approach.

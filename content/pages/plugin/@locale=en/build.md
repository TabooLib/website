---
order: 3
description: Build a distributable TabooLib plugin JAR or an API artifact with the Gradle Wrapper.
---

# Build and distribute

Complete [Gradle configuration](/en/plugin/configuration/settings/) first. Run the Gradle Wrapper from the project root. On Windows PowerShell, replace `./gradlew` with `.\gradlew.bat`.

## Release build

Run the `build` task to produce a distributable plugin JAR.

```bash
./gradlew build
```

The official TabooLib SDK sample writes the plugin JAR to the project's `dist/` directory. Check your Gradle configuration if you use a different template or have changed the output directory.

## API build

If other plugins depend on your API, TabooLib 6.1 and later support a separate API build.

```bash
./gradlew taboolibBuildApi
```

Pass `-PDeleteCode` to strip implementation code and reduce the API artifact's size.

```bash
./gradlew taboolibBuildApi -PDeleteCode
```

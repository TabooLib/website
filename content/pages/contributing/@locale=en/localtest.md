---
order: 1
---

# Test TabooLib locally

Clone the [TabooLib repository](https://github.com/taboolib/taboolib) and open the resulting directory.

```sh
git clone --depth=1 https://github.com/taboolib/taboolib
cd taboolib
```

## Publish to Maven Local

After changing the framework, run the following command. Use `.\gradlew.bat` in Windows PowerShell.

```sh
./gradlew publishMavenPublicationToMavenLocalRepository -PdevLocal
```

The `-PdevLocal` flag selects the local development build. Use the exact task name shown above.

## Load the build from a plugin

This example uses the TabooLib 6.1 DSL. Set `taboolib` to the local version produced by the branch you built and retain your plugin's own module selection.

```kotlin title="build.gradle.kts"
plugins {
    id("io.izzel.taboolib") version "2.0.11"
}

taboolib {
    env {
        install(UNIVERSAL, BUKKIT)
        repoTabooLib = project.repositories.mavenLocal().url.toString()
    }
    version {
        taboolib = "6.1.0-local-dev"
    }
}

repositories {
    mavenLocal()
}
```

> [!WARNING]
>
> The plugin downloads this build's modules from Maven Local each time the server starts. Run the test server on the machine where you published the local build.

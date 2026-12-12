---
order: 3
---

# Gradle project configuration (6.1)

This page covers projects pinned to TabooLib 6.1. For new projects, use the [6.3 configuration guide](/en/plugin/configuration/settings/).

## Project metadata

Set the package group and artifact version in `gradle.properties`. Use a unique package name for each plugin so its relocated TabooLib classes stay isolated.

```properties title="gradle.properties"
group=com.github.username.myproject
version=1.0.0
```

Set the project name in `settings.gradle.kts`.

```kotlin title="settings.gradle.kts"
rootProject.name = "ExampleProject"
```

## TabooLib configuration

Select modules and dependency repositories in `env`, set descriptor metadata in `description`, and pin the framework in `version`.

```kotlin title="build.gradle.kts"
import io.izzel.taboolib.gradle.*

taboolib {
    env {
        debug = false
        forceDownloadInDev = true
        repoCentral = "https://maven.aliyun.com/repository/central"
        repoTabooLib = "https://repo.tabooproject.org/repository/releases"
        fileLibs = "libraries"
        fileAssets = "assets"
        enableIsolatedClassloader = false
        install(UNIVERSAL)
    }
    version {
        taboolib = "6.1.0"
        coroutines = "1.7.3"
        skipKotlin = false
        skipKotlinRelocate = false
        skipTabooLibRelocate = false
    }
}
```

A typical configuration selects the platform and framework version:

```kotlin title="build.gradle.kts"
import io.izzel.taboolib.gradle.*

taboolib {
    env {
        install(UNIVERSAL, BUKKIT_ALL)
    }
    version { taboolib = "6.1.0" }
}
```

### Modules

Install modules explicitly in `build.gradle.kts`. Use the [module catalog](/en/plugin/modules/) to identify modules and their dependencies.

```kotlin title="build.gradle.kts"
import io.izzel.taboolib.gradle.*

taboolib {
    install(CONFIGURATION)
    install(BUKKIT)
    install(BUKKIT_UTIL, BUKKIT_XSERIES)
}
```

### Plugin descriptors

TabooLib generates descriptors for supported platforms. Descriptions, authors, dependencies, and website links are broadly supported. Bukkit supports the prefix, load phase, and API version. Unsupported fields are omitted from the generated descriptor.

#### Name and description

```kotlin title="build.gradle.kts"
taboolib {
    description {
        name("TabooLib")
        desc("A Minecraft plugin development framework")
    }
}
```

#### Contributors

```kotlin title="build.gradle.kts"
taboolib {
    description {
        contributors {
            name("Black")
            name("Black").description("TabooLib developer")
        }
    }
}
```

#### Plugin dependencies

Declare the name of the other plugin. A plugin cannot depend on itself. Dependency options can be combined.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        dependencies {
            name("XXX")
            name("XXX").optional(true)
            name("XXX").with("bukkit")
            name("XXX").loadbefore(true)
        }
    }
}
```

```kotlin title="build.gradle.kts"
taboolib {
    description {
        dependencies {
            name("XXX").optional(true)
            name("XXX").with("bukkit").optional(true)
        }
    }
}
```

#### Links

Use the `homepage` link for your plugin website.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        links {
            name("homepage").url("https://tabooproject.org")
        }
    }
}
```

#### Prefix

```kotlin title="build.gradle.kts"
taboolib {
    description {
        prefix("TabooLib")
    }
}
```

#### Load phase

`START` loads the plugin during server startup. `POSTWORLD` loads it after the first world is available.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        load("START")
    }
}
```

#### API version

Set the Bukkit API version supported by your plugin. The default can be omitted when appropriate.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        bukkitApi("1.13")
    }
}
```

### Relocation

Relocate bundled libraries to a package unique to your plugin to avoid classpath conflicts.

```kotlin title="build.gradle.kts"
taboolib {
    relocate("com.google", "my.project.library.google")
}
```

See [Third-party libraries](/en/plugin/dependencies/library/) for bundling and runtime loading, then [build the plugin](/en/plugin/build/).

---
order: 4
---

# Gradle project configuration (6.0)

This page covers projects pinned to TabooLib 6.0. For new projects, use the [6.3 configuration guide](/en/plugin/configuration/settings/).

## Project metadata

Set the package group and artifact version in `gradle.properties`. Use a unique package name for each plugin so its relocated TabooLib classes stay isolated.

```properties title="gradle.properties"
group=com.github.username
version=1.0.0
```

Set the project name in `settings.gradle.kts`.

```kotlin title="settings.gradle.kts"
rootProject.name = "ExampleProject"
```

## TabooLib configuration

Use `install` to select modules in the legacy DSL.

```kotlin title="build.gradle.kts"
taboolib {
    install("common")
    install("module-nms", "module-nms-util")
    install("platform-bukkit")
    classifier = null
    version = "6.0.X-X"
}
```

### Modules

Install modules explicitly in `build.gradle.kts`. Use the [module catalog](/en/plugin/modules/) to identify modules and their dependencies.

```kotlin title="build.gradle.kts"
taboolib {
    install("common")
    install("platform-bukkit")
}
```

In 6.0, explicitly install required dependencies. For example, install the NMS module when installing the AI module:

```kotlin title="build.gradle.kts"
taboolib {
    install("module-ai", "module-nms")
}
```

### Plugin descriptors

TabooLib generates descriptors for supported platforms. Descriptions, authors, dependencies, and website links are broadly supported. Bukkit supports the prefix, load phase, and API version alongside Nukkit in this release. Unsupported fields are omitted from the generated descriptor.

#### Name and description

```kotlin title="build.gradle.kts"
taboolib {
    description {
        desc("Example plugin description")
    }
}
```

#### Contributors

```kotlin title="build.gradle.kts"
taboolib {
    description {
        name("Black")
        name("Black").description("TabooLib developer")
    }
}
```

#### Plugin dependencies

Declare the name of the other plugin. A plugin cannot depend on itself. Dependency options can be combined.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        dependencies {
            name("Kotlin")
            name("Kotlin").with("bukkit")
            name("Kotlin").version("1.0.0")
            name("Kotlin").loadafter(true)
            name("Kotlin").loadbefore(true)
            name("Kotlin").optional(true)
            name("Kotlin").mod(true)
        }
    }
}
```

```kotlin title="build.gradle.kts"
taboolib {
    description {
        dependencies {
            name("Adyeshach").optional(true)
            name("Chemdah").with("bukkit").optional(true)
            name("spongeapi").version("7.2.0").with("sponge7")
            name("spongeapi").version("8.0.0").with("sponge8").loadafter(true)
            name("ic3").with("sponge7").mod(true)
        }
    }
}
```

#### Links

Outside Sponge 8, only the homepage is retained.

```kotlin title="build.gradle.kts"
taboolib {
    description {
        links {
            name("homepage").url("https://tabooproject.org")
            name("source").url("https://github.com/taboolib/taboolib")
            name("issues").url("https://github.com/taboolib/taboolib/issues")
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
        nukkitApi("1.0.0")
    }
}
```

### Compiler settings

Compiler options are optional. Add an option only when the build needs the corresponding behavior.

```kotlin title="build.gradle.kts"
taboolib {
    options("keep-kotlin-module")
}
```

| Option | Effect |
| --- | --- |
| `keep-kotlin-module` | Retain the Kotlin compiler's `.kotlin_module` files. |
| `skip-env` | Skip dependency loading and remove the base libraries. |
| `skip-env-relocate` | Skip base library relocation. |
| `skip-kotlin` | Skip loading and relocating the Kotlin environment. |
| `skip-kotlin-relocate` | Skip Kotlin relocation. |
| `skip-taboolib-relocate` | Skip TabooLib relocation. |
| `skip-minimize` | Keep unused library classes. |
| `skip-plugin-file` | Skip descriptor generation, including files such as `plugin.yml`. |

### Relocation

Relocate bundled libraries to a package unique to your plugin to avoid classpath conflicts.

```kotlin title="build.gradle.kts"
taboolib {
    relocate("com.google", "my.project.library.google")
}
```

See [Third-party libraries](/en/plugin/dependencies/library/) for bundling and runtime loading, then [build the plugin](/en/plugin/build/).

---
order: 3
---

# Third-party Kotlin libraries

TabooLib relocates Kotlin runtime references. Relocate Kotlin libraries as well so their packages and compatible runtime stay isolated. The examples below use kotlinx.serialization 1.3.3 and illustrate the configuration pattern.

## Serialization

### Relocate the library

```kotlin title="build.gradle.kts"
taboolib {
    relocate("kotlinx.serialization", "kotlinx.serialization133")
}
```

### Bundle the library

Use the `taboo` configuration for the specific artifacts you need. Bundling makes them available with the plugin JAR.

```kotlin
dependencies {
    taboo("org.jetbrains.kotlinx:kotlinx-serialization-core-jvm:1.3.3") { isTransitive = false }
    taboo("org.jetbrains.kotlinx:kotlinx-serialization-json-jvm:1.3.3") { isTransitive = false }
}
```

### Load at runtime

Declare the library as compile-only and add runtime dependency annotations so TabooLib can resolve the artifacts when the server starts.

```kotlin
dependencies {
    compileOnly("org.jetbrains.kotlinx:kotlinx-serialization-json:1.3.3")
}
```

```kotlin
@RuntimeDependencies(
    RuntimeDependency(
        "!org.jetbrains.kotlinx:kotlinx-serialization-core-jvm:1.3.3",
        test = "!kotlinx.serialization.Serializer",
        relocate = ["!kotlin.", "!kotlin1822.", "!kotlinx.serialization.", "!kotlinx.serialization133."],
        transitive = false
    ),
    RuntimeDependency(
        "!org.jetbrains.kotlinx:kotlinx-serialization-json-jvm:1.3.3",
        test = "!kotlinx.serialization.json.Json",
        relocate = ["!kotlin.", "!kotlin1822.", "!kotlinx.serialization.", "!kotlinx.serialization133."],
        transitive = false
    )
)
class RuntimeEnv
```

Adjust `kotlin1822` to match the Kotlin version in your project. The example corresponds to Kotlin 1.8.22.

## Coroutines

TabooLib 6.1 and later include coroutines as a built-in dependency.

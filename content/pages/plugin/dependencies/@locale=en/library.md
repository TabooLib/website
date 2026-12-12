---
order: 2
---

# Third-party libraries

Before adding a dependency, check whether the target server supplies it and which version it exposes. Use a compile-only dependency when the server already provides the required API.

## Bundle and relocate a library

The TabooLib Gradle plugin's `taboo` configuration bundles a dependency with your plugin.

```kotlin
dependencies {
    taboo("com.google.inject:guice:4.2.2")
}
```

Relocate bundled packages under a namespace unique to your plugin to avoid version conflicts with other plugins.

```kotlin
taboolib {
    relocate("com.google", "my.project.library.google")
}
```

## Load a library at runtime

Use `@RuntimeDependency` to load a dependency when its probe class is missing.

```kotlin
@RuntimeDependency(
    value = "com.google.code.gson:gson:2.8.7",
    test = "com.google.gson.JsonElement"
)
class RuntimeEnv
```

The default download source is the Aliyun Maven Central mirror. Set `repository` on the annotation to use a different repository. For Kotlin libraries, follow the [Kotlin dependency guide](/en/plugin/dependencies/library-for-kotlin/).

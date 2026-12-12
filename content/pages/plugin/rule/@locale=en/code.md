---
order: 3
---

# Coding conventions

## Defer platform-dependent initialization

Accessing the platform from a property initializer can throw an exception before the plugin has loaded.

```kotlin
val myFile = newFile(getDataFolder(), "myfile.txt")
```

Use Kotlin's `by lazy` to resolve the data folder on first access, after the platform is ready.

```kotlin
val myFile by lazy { newFile(getDataFolder(), "myfile.txt") }
```

## Expose Java types in public APIs

The Gradle plugin relocates Kotlin runtime references. A Kotlin function type exported from your plugin can therefore be unusable by callers in another plugin.

```kotlin
interface API {

    fun doSomething(function: (String) -> Unit)
}
```

Use a Java functional interface at the public boundary. For a callback with no return value, use `java.util.function.Consumer<String>`.

```kotlin
import java.util.function.Consumer

interface API {
    fun doSomething(callback: Consumer<String>)
}
```

You can use Kotlin function types in internal code.

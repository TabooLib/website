---
order: 2
---

# Upgrade from TabooLib 6.1 to 6.2

TabooLib 6.2 improves dependency loading, class scanning, and class injection, adds Minecraft 1.21 support, and supports running the `application` module directly in IntelliJ IDEA. Review the changes below if your plugin provides platform-specific implementations, uses Minecraft language files, or extends the class visitor APIs.

## Update the Gradle plugin

Use Gradle plugin 2.0.17 or later for this migration.

```kotlin title="build.gradle.kts"
plugins {
    id("io.izzel.taboolib") version "2.0.17"
}
```

## Migrate module names

The 6.2 build DSL accepts 6.1 module names for compatibility. Prefer the 6.2 names when updating the build. Replace the version placeholder with the published 6.2 release you want to use.

Before, in 6.1:

```kotlin title="build.gradle.kts (6.1)"
import io.izzel.taboolib.gradle.*

taboolib {
    description {
        contributors {
            name("Black")
            // ...
        }
        dependencies {
            name("Adyeshach")
        }
    }
    env {
        // ...
        install(NMS_UTIL, UI)
        install(EXPANSION_COMMAND_HELPER, EXPANSION_JAVASCRIPT)
        install(BUKKIT_ALL)
    }
    version {
        taboolib = "6.1.1-beta17"
    }
    relocate("ink.ptms.um", "ink.ptms.chemdah.um")
}
```

After, in 6.2:

```kotlin title="build.gradle.kts (6.2)"
import io.izzel.taboolib.gradle.*

taboolib {
    description {
        contributors {
            name("Black")
            // ...
        }
        dependencies {
            name("Adyeshach")
        }
    }
    env {
        // ...
        install(BukkitNMSUtil, BukkitUI)
        install(CommandHelper, JavaScript)
        install(Bukkit, BukkitHook, BukkitUtil, XSeries)
    }
    version {
        taboolib = "<6.2.0 release>"
    }
    relocate("ink.ptms.um", "ink.ptms.chemdah.um")
}
```

See the [6.2 Gradle reference](/en/6.2/plugin/configuration/settings/) and the [module catalog](/en/plugin/modules/).

## Replace PlatformImplementation

The `@PlatformImplementation` annotation and its registration APIs were removed.

```kotlin
@PlatformImplementation(Platform.BUKKIT)
```

Register the implementation through `PlatformFactory` and restrict it with `@PlatformSide`.

```kotlin
class DefaultSomeAPI : SomeAPI {

    override fun someFunction(someField: SomeField) {

    }

    @PlatformSide(Platform.BUKKIT)
    companion object {

        @Awake(LifeCycle.CONST)
        private fun init() {
            PlatformFactory.registerAPI<SomeAPI>(DefaultSomeAPI())
        }
    }
}
```

## Migrate Minecraft language lookups

Update code using the former locale-file APIs to `MinecraftLanguage` and the new lookup methods.

Before:

```kotlin
player.getLocaleFile()
LocaleI18n.getLocaleFile("zh_CN")
// ...
```

After:

```kotlin
player.getMinecraftLanguageFile()
MinecraftLanguage.getLanguageFile("zh_CN")
// ...
```

## Migrate class injection and scanning

### ClassVisitor

The class injection methods now receive Reflex types in place of Java reflection types.

Before:

```java
void visitStart(@NotNull Class<?> clazz, @Nullable Supplier<?> instance);
void visitEnd(@NotNull Class<?> clazz, @Nullable Supplier<?> instance);
void visit(@NotNull ClassField field, @NotNull Class<?> clazz, @Nullable Supplier<?> instance);
void visit(@NotNull ClassMethod method, @NotNull Class<?> clazz, @Nullable Supplier<?> instance);
```

After:

```java
void visitStart(@NotNull ReflexClass clazz);
void visitEnd(@NotNull ReflexClass clazz);
void visit(@NotNull ClassField field, @NotNull ReflexClass owner);
void visit(@NotNull ClassMethod method, @NotNull ReflexClass owner);
```

Override `@Nullable Object findInstance(@NotNull ReflexClass rClass)` when you need custom instance lookup. See [ClassVisitorSchedule](https://github.com/TabooLib/taboolib/blob/dev/6.2.0/common-platform-api/src/main/kotlin/taboolib/common/platform/ClassVisitorSchedule.kt) for a visitor example. Your visitor code does not require the example's `@Inject` annotation.

### ProjectScannerKt

Top-level scanner fields now contain `ReflexClass` values.

```kotlin
val runningClassMap: Map<String, Class<*>>
val runningClassMap: Map<String, ReflexClass>
```

The top-level `Class.getInstance(newInstance)` and `checkPlatform(Class)` functions were removed. See the [ReflexClass source](https://github.com/TabooLib/reflex/blob/master/reflex/src/main/kotlin/org/tabooproject/reflex/ReflexClass.kt) for the available Reflex operations.

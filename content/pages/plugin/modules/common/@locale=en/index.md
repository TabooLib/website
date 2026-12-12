# common

The `common` module bootstraps TabooLib and provides its core lifecycle, class loading, and platform types.

- [LifeCycle](/en/plugin/modules/common/common/lifecycle/)
- [ClassAppender](/en/plugin/modules/common/common/class-appender/)
- [IsolatedClassLoader](/en/plugin/modules/common/common/isolated-class-loader/)
- [PrimitiveLoader](/en/plugin/modules/common/common/primitive-loader/)
- [PrimitiveIO](/en/plugin/modules/common/common/primitive-io/)

## `TabooLib`

The runtime entry point registers lifecycle tasks, controls loading, checks the Kotlin environment, and resolves classes. Modules that need Paper's runtime remapping on 1.20.6 and later should use `TabooLib.getClass`.

```java
public static void registerLifeCycleTask(LifeCycle lifeCycle, int priority, Runnable runnable)
```

```java
public static boolean isStopped()

public static void setStopped(boolean value)

public static LifeCycle getCurrentLifeCycle()

public static void lifeCycle(LifeCycle lifeCycle)
```

```java
public static boolean isKotlinEnvironment()

public static boolean isKotlinCoroutinesEnvironment()
```

```java
public static Class<?> getClass(String name) throws ClassNotFoundException

public static Class<?> getClass(String name, boolean initialize) throws ClassNotFoundException

public static Class<?> getClass(String name, boolean initialize, ClassLoader classLoader) throws ClassNotFoundException

public static void setClassFinder(ClassFinder classFinder)

public static ClassFinder getClassFinder()

public static Map<String, Object> getAwakenedClasses()
```

## `PrimitiveSettings`

This class exposes bootstrap settings, including runtime and version properties, relocation flags, and dependency repositories.

```java
public static final Properties RUNTIME_PROPERTIES

public static final Properties VERSION_PROPERTIES

public static final String KOTLIN_VERSION

public static final String KOTLIN_COROUTINES_VERSION

public static final String TABOOLIB_VERSION

public static final boolean SKIP_KOTLIN_RELOCATE

public static final boolean SKIP_TABOOLIB_RELOCATE

public static final boolean IS_DEV_MODE

public static final boolean IS_DEBUG_MODE

public static final boolean IS_FORCE_DOWNLOAD_IN_DEV_MODE

public static final String REPO_CENTRAL

public static final String REPO_TABOOLIB

public static final String REPO_REFLEX
```

## `Plugin`

Declare your Kotlin plugin entry point as an `object` extending `Plugin`. Override lifecycle methods to run code at the appropriate stage.

```kotlin
object MyPlugin : Plugin() {

  override fun onLoad() {
  }

  override fun onEnable() {
  }

  override fun onActive() {
  }

  override fun onDisable() {
  }

  override fun nativeJarFile(): File? {
    return null
  }

  override fun nativeDataFolder(): File? {
    return null
  }
}
```

## `@PlatformSide`

Restrict a class to the platforms that provide the APIs it uses.

```kotlin
@PlatformSide(Platform.BUKKIT)
object BukkitListener {

  @SubscribeEvent
  fun onPlayerJoin(event: PlayerJoinEvent) {
  }
}
```

## `Platform`

The platform enum identifies supported runtimes.

```java
public enum Platform {

    BUKKIT("Bukkit", "org.bukkit.Bukkit"),
    BUNGEE("Bungee", "net.md_5.bungee.BungeeCord"),
    VELOCITY("Velocity", "com.velocitypowered.api.plugin.Plugin"),
    AFYBROKER("AfyBroker", "net.afyer.afybroker.server.Broker"),
    APPLICATION("Application", null);

    public static final Platform CURRENT = current();

    public static Platform[] minecraft();
}
```

# PrimitiveLoader

`PrimitiveLoader` resolves and loads TabooLib's core dependencies. Run bootstrap initialization inside `IsolatedClassLoader` so the loaded classes use the intended loader.

## Initialize modules

Initialization loads bootstrap dependencies such as ASM and jar-relocator, then the reflection module, then the remaining installed modules.

```java
public static void init() throws Throwable
```

## Load a module

The loader resolves the artifact, downloads it if necessary, verifies its integrity, and adds it to the class loader. Development mode can force a fresh download.

```java
static boolean load(String repo, String group, String name, String version, boolean isIsolated, boolean isExternal, List<String[]> relocate)
```

## Load a file

The loader applies relocation rules, adds the resulting JAR through `ClassAppender`, then processes any initialization entry in `META-INF/taboolib/extra.properties`.

```java
static void loadFile(File file, boolean isIsolated, boolean isExternal, List<String[]> relocate, boolean forceRelocate) throws Throwable
```

## Constants and paths

```java
public static final String TABOOLIB_GROUP = "!io.izzel.taboolib".substring(1);

public static final String TABOOLIB_PACKAGE_NAME = "taboolib";

public static final String TABOOPROJECT_GROUP = "!org.tabooproject".substring(1);

public static final String ASM_GROUP = "!org.objectweb.asm".substring(1);

public static final String JR_GROUP = "!me.lucko.jarrelocator".substring(1);
```

```java
public static File getCacheFile()

public static File getLibraryFile()
```

## Example

TabooLib normally invokes the loader itself. When loading a module manually, load its prerequisites first.

```java
PrimitiveLoader.load(
    PrimitiveSettings.REPO_CENTRAL,
    "com.example",
    "example-module",
    "1.0.0",
    true,
    false,
    new ArrayList<>()
);
```

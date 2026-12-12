# IsolatedClassLoader

`IsolatedClassLoader` extends `URLClassLoader` to isolate TabooLib's runtime classes. TabooLib normally initializes it automatically.

## Initialization

`init` stores the loader in `INSTANCE` and initializes `PrimitiveLoader` inside the isolated environment. The class-based constructor uses the plugin's code source and its defining loader as the parent. The alternate constructor accepts explicit URLs and a parent.

```java
public static void init(Class<?> clazz)
```

```java
public IsolatedClassLoader(Class<?> clazz)

public IsolatedClassLoader(URL[] urls, ClassLoader parent)
```

## Class lookup

The loader checks for an already loaded class, then attempts local resolution for classes outside its exclusions. When parent lookup is enabled, it can fall back to the parent.

```java
@Override
protected Class<?> loadClass(String name, boolean resolve) throws ClassNotFoundException

public Class<?> loadClass(String name, boolean resolve, boolean checkParents) throws ClassNotFoundException
```

## Exclusions

Excluded classes and packages resolve through the parent. Use exclusions when a type must be shared across the loader boundary, and ensure that the parent provides the expected version.

```java
public void addExcludedClass(String name)

public void addExcludedClasses(Collection<String> names)

public void addExcludedPackage(String name)

public void addExcludedPackages(Collection<String> names)
```

## Current instance and SPI configuration

The current loader is available through `INSTANCE`. You can supply exclusions through a service provider implementing `IsolatedClassLoaderConfig`.

```java
public static IsolatedClassLoader INSTANCE;
```

```java
public interface IsolatedClassLoaderConfig {

    default Set<String> excludedClasses() {
        return Collections.emptySet();
    }

    default Set<String> excludedPackages() {
        return Collections.emptySet();
    }
}
```

## Example

Initialize the loader, configure exclusions, and load a class.

```java
IsolatedClassLoader.init(YourPlugin.class);

IsolatedClassLoader.INSTANCE.addExcludedClass("com.example.ExcludedClass");

IsolatedClassLoader.INSTANCE.addExcludedPackage("com.example.excluded");

try {
    Class<?> clazz = IsolatedClassLoader.INSTANCE.loadClass("com.example.YourClass", true);
} catch (ClassNotFoundException e) {
    e.printStackTrace();
}
```

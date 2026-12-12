# ClassAppender

`ClassAppender` adds external JARs to TabooLib's class loading environment. The implementation uses `Unsafe` and `MethodHandles`, so it depends on JVM internals.

## Add a JAR

Pass `isIsolated = true` to load into the isolated class loader. Mark a JAR as external with `isExternal = true` to exclude it from class scanning. Load dependencies before the classes that use them.

```java
public static ClassLoader addPath(Path path, boolean isIsolated, boolean isExternal) throws Throwable
```

## Inspect the loader

`getClassLoader()` returns `IsolatedClassLoader.INSTANCE` in isolated mode and TabooLib's defining class loader otherwise. Use `isExists` to probe for a class.

```java
public static ClassLoader getClassLoader()
```

```java
public static boolean isExists(String path)
```

## Register a callback

Registered callbacks run whenever a file is added.

```java
public static void registerCallback(Callback callback)
```

```java
public interface Callback {
    void add(ClassLoader loader, File file, boolean isExternal);
}
```

## Example

Load a JAR into the isolated class loader and check that a class is available.

```java
File jarFile = new File("path/to/your.jar");
ClassLoader loader = ClassAppender.addPath(jarFile.toPath(), true, false);

boolean exists = ClassAppender.isExists("com.example.YourClass");

ClassAppender.registerCallback(new ClassAppender.Callback() {
    @Override
    public void add(ClassLoader loader, File file, boolean isExternal) {
        System.out.println("Loaded file: " + file.getName());
    }
});
```

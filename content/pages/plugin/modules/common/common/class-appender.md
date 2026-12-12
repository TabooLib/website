# ClassAppender

ClassAppender 是 TabooLib 的类加载器辅助类，负责将外部 JAR 文件加载到 ClassLoader 中。它使用了 Unsafe 和 MethodHandles 来实现跨平台的类加载功能。

## 主要功能

### 添加路径到 ClassLoader

```java
/**
 * 加载一个文件到 ClassLoader
 *
 * @param path       路径
 * @param isIsolated 是否隔离
 * @param isExternal 是否外部库（不加入 loadedClasses）
 */
public static ClassLoader addPath(Path path, boolean isIsolated, boolean isExternal) throws Throwable
```

这个方法是 ClassAppender 的核心功能，它可以将指定路径的 JAR 文件加载到 ClassLoader 中。根据不同的参数，它可以：

- 将文件加载到隔离的 ClassLoader 中（`isIsolated = true`）
- 将文件标记为外部库（`isExternal = true`），这样它就不会被扫描类

### 获取 ClassLoader

```java
/**
 * 获取 addPath 函数所使用的 ClassLoader（原函数为：judgeAddPathClassLoader）
 */
public static ClassLoader getClassLoader()
```

这个方法返回 `addPath` 函数所使用的 ClassLoader。如果启用了隔离模式（`PrimitiveSettings.IS_ISOLATED_MODE = true`），则返回 `IsolatedClassLoader.INSTANCE`，否则返回 `TabooLib.class.getClassLoader()`。

### 判断类是否存在

```java
/**
 * 判断类是否存在
 */
public static boolean isExists(String path)
```

这个方法用于判断指定路径的类是否存在。

### 注册回调

```java
/**
 * 注册回调
 */
public static void registerCallback(Callback callback)
```

这个方法用于注册回调函数，当 ClassAppender 加载一个文件时，会调用所有注册的回调函数。

## Callback 接口

```java
public interface Callback {
    /**
     * 当 ClassAppender 加载一个文件时调用
     *
     * @param loader     类加载器
     * @param file       文件
     * @param isExternal 是否外部库
     */
    void add(ClassLoader loader, File file, boolean isExternal);
}
```

## 使用示例

```java
// 加载一个 JAR 文件到隔离的 ClassLoader 中
File jarFile = new File("path/to/your.jar");
ClassLoader loader = ClassAppender.addPath(jarFile.toPath(), true, false);

// 判断类是否存在
boolean exists = ClassAppender.isExists("com.example.YourClass");

// 注册回调
ClassAppender.registerCallback(new ClassAppender.Callback() {
    @Override
    public void add(ClassLoader loader, File file, boolean isExternal) {
        System.out.println("Loaded file: " + file.getName());
    }
});
```

## 注意事项

- ClassAppender 使用了 Unsafe 和 MethodHandles 来实现跨平台的类加载功能，这些是 Java 的内部 API，可能会在未来的 Java 版本中被移除或更改。
- 在使用 ClassAppender 时，需要注意类加载的顺序和依赖关系，避免出现类加载冲突。
- 隔离模式下，加载的类会被放入 IsolatedClassLoader 中，这样可以避免与其他插件的类冲突。

> [!TIP]
>
> 本文由 Claude 3.7 生成。
>

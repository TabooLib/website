# PrimitiveIO

`PrimitiveIO` provides the logging, file, and hash operations used by the bootstrap loader.

## Logging

Use `println`, `warning`, and `error` for console output. `debug` emits messages only when `PrimitiveSettings.IS_DEBUG_MODE` is enabled.

```java
public static void debug(Object message, Object... args)

public static void println(Object message, Object... args)

public static void warning(Object message, Object... args)

public static void error(Object message, Object... args)
```

## Files

Read, copy, and download files. `validation` checks that a file exists and that its hash matches the value in the companion hash file. Handle `IOException` when downloading.

```java
public static boolean validation(File file, File hashFile)

public static String readFile(File file)

public static String readFully(InputStream inputStream, Charset charset) throws IOException

public static byte[] readFully(InputStream inputStream) throws IOException

public static File copyFile(File from, File to)

public static void downloadFile(URL url, File out) throws IOException
```

## Hashes

Use the hash helpers to compute SHA-1 values for bootstrap files or strings.

```java
public static String getHash(File file)

public static String getHash(String data)

public static String bytesToHex(byte[] bytes)
```

## Localized messages

Use `t` to choose between Chinese and English messages for the current environment.

```java
private static String runningFileName = "TabooLib";

private static boolean isChineseEnvironment = true;

public static String getRunningFileName()

public static boolean isChineseEnvironment()

public static String t(String zh, String en)
```

## Example

```java
PrimitiveIO.println("An informational message");
PrimitiveIO.warning("A warning message");
PrimitiveIO.error("An error message");
PrimitiveIO.debug("A debug-only message");

File file = new File("config.yml");
String content = PrimitiveIO.readFile(file);
System.out.println("File contents: " + content);

File from = new File("source.txt");
File to = new File("target.txt");
PrimitiveIO.copyFile(from, to);

URL url = new URL("https://example.com/file.zip");
File out = new File("downloaded.zip");
PrimitiveIO.downloadFile(url, out);

String hash = PrimitiveIO.getHash(file);
System.out.println("File hash: " + hash);

String message = PrimitiveIO.t("这是中文消息", "This is an English message");
System.out.println(message);
```

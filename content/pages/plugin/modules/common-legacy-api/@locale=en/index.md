# common-legacy-api

This module preserves utilities from TabooLib 5 for plugins that still use them. See [Data conversion](/en/plugin/modules/data-conversion/), [Time utilities](/en/plugin/modules/time-tools/), and [Game utilities](/en/plugin/modules/game-tools/) for full examples.

## Data conversion

Use `Coerce` for values read from configuration files and command arguments.

```java
int value = Coerce.toInteger("123");

boolean flag = Coerce.toBoolean("yes");

List<?> list = Coerce.toList("1,2,3");

double formatted = Coerce.format(3.14159, 2);
```

## Time

Use `TimeCycle` for fixed intervals and recurring calendar times.

```java
TimeCycle timeCycle = new TimeCycle(3600000);

TimeCycle dailyCycle = new TimeCycle(14, 30);

long millis = "1d2h30m".parseMillis();
```

## Strings

Use the Kotlin extensions for operations such as Base64 encoding and decoding.

```kotlin
val encoded = "Hello, World!".encodeBase64()

val decoded = encoded.decodeBase64()

val replaced = "Hello, World!".replace("Hello" to "Hi", "World" to "Earth")
```

## Collections

`RandomList` chooses entries according to their weights.

```kotlin
val randomList = RandomList(
    "Common" to 70,
    "Rare" to 20,
    "Epic" to 9,
    "Legendary" to 1
)

val item = randomList.random()
```

## File watching

Register a callback with `FileWatcher` to handle changes to a file.

```java
FileWatcher.INSTANCE.addSimpleListener(new File("config.yml"), file -> {
    System.out.println("File changed: " + file.getName());
});
```

## Game utilities

`Baffle` stores state per ID. Reset an ID when its player disconnects to release the cached state.

```java
Baffle timeBaffle = Baffle.of(5, TimeUnit.SECONDS);

if (timeBaffle.hasNext("player1")) {
    System.out.println("Action executed for player1");
}

timeBaffle.reset("player1");

Level.setTotalExperience(player, 1000);

LoreMap<String> loreMap = new LoreMap<>(true, true, true);
loreMap.put("Physical Damage", "PHYSICAL");
```

## Other utilities

The module also includes quaternions and command-argument helpers.

```java
Quat position = Quat.at(1.0, 2.0, 3.0);

Demand demand = new Demand("command -a value1 -b value2 --tag1 --tag2 arg1 arg2");
String arg1 = demand.get(0); // "arg1"
```

## Runtime dependencies

The module declares its external libraries as runtime dependencies. TabooLib loads these libraries automatically.

```kotlin
@Inject
@RuntimeDependencies(
    RuntimeDependency(value = "!com.google.code.gson:gson:2.8.8", test = "!com.google.gson.JsonElement"),
    RuntimeDependency(value = "!com.google.guava:guava:21.0", test = "!com.google.common.base.Optional"),
    RuntimeDependency(value = "!org.apache.commons:commons-lang3:3.5", test = "!org.apache.commons.lang3.concurrent.BasicThreadFactory")
)
object Common5
```

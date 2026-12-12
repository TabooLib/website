---
title: "Data Conversion"
---

# Data conversion

Use `Coerce` and the Kotlin extensions in `common-legacy-api` to convert configuration values and command arguments.

## Coerce

`Coerce` provides conversions from objects and strings to primitive types and collections.

```java
int intValue = Coerce.toInteger("123");
int intFromDouble = Coerce.toInteger("123.45");

long longValue = Coerce.toLong("123456789");

double doubleValue = Coerce.toDouble("3.14159");

float floatValue = Coerce.toFloat("2.718");

short shortValue = Coerce.toShort("32767");

byte byteValue = Coerce.toByte("127");

char charValue = Coerce.toChar("A");

boolean boolValue = Coerce.toBoolean("true");
boolean boolFromYes = Coerce.toBoolean("yes");
boolean boolFromOne = Coerce.toBoolean("1");
```

```java
String strValue = Coerce.toString(123);
String strFromArray = Coerce.toString(new int[]{1, 2, 3});

List<?> listValue = Coerce.toList("1,2,3");
List<?> listFromArray = Coerce.toList(new int[]{1, 2, 3});

List<Integer> intList = Coerce.toListOf("1,2,3", Integer.class);
List<String> strList = Coerce.toListOf(new int[]{1, 2, 3}, String.class);

enum TestEnum { ONE, TWO, THREE }
TestEnum enumValue = Coerce.toEnum("ONE", TestEnum.class);
TestEnum enumIgnoreCase = Coerce.toEnum("two", TestEnum.class);
```

## Number formatting

Use `format` to round a number to the requested precision.

```java
double formatted = Coerce.format(3.14159);

double formatted3 = Coerce.format(3.14159, 3);

double formattedDown = Coerce.format(3.14159, 3, BigDecimal.ROUND_DOWN);
```

## Optional results

Use the `as…` variants when you need to distinguish failed conversion from a legitimate default value. On failure these variants return `Optional.empty()`.

```java
Optional<Integer> optInt = Coerce.asInteger("123");
Optional<Integer> optIntFail = Coerce.asInteger("abc");

Optional<Boolean> optBool = Coerce.asBoolean(true);
Optional<Boolean> optBoolFail = Coerce.asBoolean("maybe");

Optional<String> optStr = Coerce.asString(123);
Optional<String> optStrNull = Coerce.asString(null);
```

## Kotlin extensions

The extension properties and functions wrap the Java conversion methods. Use `eqic` for a case-insensitive string comparison.

```kotlin
val intValue = "123".cint
val doubleValue = "3.14".cdouble
val floatValue = "2.718".cfloat
val longValue = "123456789".clong
val shortValue = "32767".cshort
val byteValue = "127".cbyte
val charValue = "A".cchar
val boolValue = "true".cbool
```

```kotlin
val formatted = 3.14159.format()
val formatted3 = 3.14159.format(3)
val formattedDown = 3.14159.format(3, BigDecimal.ROUND_DOWN)

val formattedFloat = 3.14159f.format()
val formattedFloat3 = 3.14159f.format(3)
```

```kotlin
val isEqual = "hello".eqic("HELLO")
```

## Read configuration values

With your loaded configuration in `config`, read and convert each field.

```kotlin
val damage = config.getString("weapon.damage").cdouble
val cooldown = config.getString("weapon.cooldown").cint
val enabled = config.getString("weapon.enabled").cbool

val displayDamage = damage.format(1)
```

## Parse command arguments

```kotlin
fun onCommand(sender: CommandSender, args: Array<String>) {
    if (args.isEmpty()) return

    val amount = args.getOrNull(0)?.cint ?: 1
    val multiplier = args.getOrNull(1)?.cdouble ?: 1.0

    val result = amount * multiplier
    sender.sendMessage("Result: ${result.format()}")
}
```

## Extract attributes from item lore

```kotlin
fun extractAttributes(lore: List<String>): Map<String, Double> {
    val attributes = mutableMapOf<String, Double>()

    for (line in lore) {
        val matcher = Pattern.compile("(.*?): (.*)").matcher(line)
        if (matcher.find()) {
            val name = matcher.group(1)
            val value = matcher.group(2).cdouble
            attributes[name] = value
        }
    }

    return attributes
}
```

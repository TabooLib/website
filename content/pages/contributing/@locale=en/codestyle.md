---
order: 99
---

# Code style

Follow JetBrains' [Kotlin coding conventions](https://kotlinlang.org/docs/coding-conventions.html), with these project-specific settings:

- Set the IDE's hard wrap to 160 characters. Wrap earlier where it improves readability.
- Indent with four spaces.
- Leave a blank line before the first member and after the last member in a class or interface. Use blank lines sparingly inside declarations.
- Name intentionally ignored exception variables `ignored`.

## Example

```kotlin title="Example.kts" lineNumbers="true"
package io.izzel.taboolib.example

import java.util.*
import java.util.concurrent.ThreadLocalRandom

/**
* An example class which generates a new ID based on a specified base string
* and a randomly generated integer.
*
* <p>There is a chance the integer purposely fails to generate, in which case
* you can choose to provide a backup integer.</p>
*/
class Example(private val base: String) {

    private val random = ThreadLocalRandom.current()

    /**
    * Generates and returns an ID using the base string specified on creation
    * or the alternative string if specified as well as a randomly generated
    * integer, which purposely fails to generate around 50% of the time.
    *
    * <p>A {@link ThreadLocalRandom} is used to check if the integer should
    * be generated and generates the integer itself if so.</p>
    *
    * @param alternate An alternate base string which will be used if not null
    * @return The generated ID, if available
    */
    fun generateId(alternate: String?): String? {
        return if (this.random.nextBoolean()) {
            if (alternate == null) base else alternate.toString() + " - " + random.nextInt()
        } else {
            null
        }
    }

    /**
    * Generates and returns an ID using the base string specified on creation,
    * using a randomly generated integer if it was generated successfully, or
    * using the backup integer you specify.
    *
    *
    * A [ThreadLocalRandom] is used to check if the integer should
    * be generated and generates the integer itself if so. If it was not
    * generated, that is when your backup integer will be used.
    *
    * @param backup A backup integer to use to create the ID with
    * @return The generated ID using the generated integer or the ID created
    * using the backup integer specified
    */
    fun generateId(backup: Int): String {
        return generateId(null) ?: "$base - $backup"
    }
}
```

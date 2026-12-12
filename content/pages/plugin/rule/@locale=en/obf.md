---
order: 4
---

# Obfuscation

Choose an obfuscator that supports Kotlin. Exclude all bundled TabooLib classes so the framework can continue to load them at runtime.

For ProGuard, use the following rule:

```
-keep class **.taboolib.** { *; }
```

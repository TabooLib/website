---
title: "TabooLib 5"
order: 999
---

# TabooLib 5

TabooLib 5 is an unmaintained Bukkit library. Plugins that depend on it download and load it at runtime, and each server runs one copy of TabooLib 5 at a time. Its last supported Minecraft release is 1.16.5.

```groovy title="build.gradle"
plugins {
    id 'io.izzel.taboolib' version '1.3'
}

taboolib {
    tabooLibVersion = '5.7.2'
    loaderVersion = '3.0.5'
}
```

Moving from TabooLib 5 to TabooLib 6 requires porting the plugin.

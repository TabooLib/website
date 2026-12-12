---
order: 999
---

# Repository migration

The old download host, `ptms.ink:8081`, was replaced starting with TabooLib `6.1.1-beta17`. Servers that already downloaded their dependencies can keep running. TabooLib 6.2 and later already use the replacement repository.

## For server administrators

If a plugin based on TabooLib 6.1 cannot download dependencies on its first start, ask the plugin author for an updated release. If you must update the repository manually:

1. Stop the server.
2. Open the plugin JAR as an archive and find `META-INF/taboolib/env.properties`.
3. Set `repo-taboolib` to `https://repo.tabooproject.org/repository/releases` and save the updated JAR.

![Location of env.properties inside a plugin JAR](/img/ady.png)

## For plugin developers

### TabooLib 6.0

Update the Gradle plugin:

```kts
plugins {
    id("io.izzel.taboolib") version "1.60"
}
```

### TabooLib 6.1

Update both the Gradle plugin and the framework:

```kts
plugins {
    id("io.izzel.taboolib") version "2.0.11"
}

taboolib {
    version { taboolib = "6.1.1-beta17" }
}
```

### TabooLib 6.2 and later

These versions already use the replacement repository.

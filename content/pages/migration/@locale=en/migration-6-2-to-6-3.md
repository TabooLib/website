---
order: 3
description: Update NMS class lookups, proxy implementations, and packet listeners when migrating to TabooLib 6.3.
---

# Upgrade from TabooLib 6.2 to 6.3

Minecraft 26.1 uses unobfuscated server code with Mojang names. Code that relies on Spigot-mapped NMS names needs updates to run on 26.1 and later. With TabooLib 6.3, `nmsProxy` can remap implementations written with Mojang names to Spigot names on older servers that use Spigot mappings.

Follow the changes below if your plugin uses NMS or compares packet names and you plan to support Minecraft 26.1 or later.

## Update NMS class lookups

Pass the class name relative to the `net.minecraft` package to `nmsClass`. For example, replace `nmsClass("BuiltInRegistries")` with:

```kotlin
nmsClass("core.registries.BuiltInRegistries")
```

Use the Mojang class name for compatibility with 26.1 and later. On earlier versions, `nmsClass` uses the portion after the last dot for the legacy lookup.

## Update NMS proxy implementations

Write or update the implementations behind `nmsProxy` using Mojang names for Minecraft 26.1 and later. You can also use Mojang mappings for implementations targeting Minecraft 1.17 and later.

## Update packet-name checks

If your listener compares `e.packet.name` or `e.packet.nameInSpigot` with a Spigot name, switch to `nameInMojang`:

```kotlin
if (e.packet.nameInMojang == "ClientboundMerchantOffersPacket") {
    // ...
}
```

If you match the runtime name directly, handle both names:

```kotlin
if (e.packet.name == "PacketPlayOutOpenWindowMerchant" ||
    e.packet.name == "ClientboundMerchantOffersPacket") {
    // ...
}
```

Review your [Gradle configuration for 6.3](/en/plugin/configuration/settings/) and test the plugin on the server versions you support.

---
title: "Game Tools"
---

# Game utilities

The legacy API provides utilities for cooldowns, player experience, and Minecraft item lore.

## Baffle

`Baffle` supports time-based and count-based limits. Use a player identifier for per-player state, or `*` for a shared limit.

```java
Baffle timeBaffle = Baffle.of(5, TimeUnit.SECONDS);

if (timeBaffle.hasNext("player1")) {
    System.out.println("Action executed for player1");
}

boolean canExecute = timeBaffle.hasNext("player1", false);

long nextTime = ((Baffle.BaffleTime) timeBaffle).nextTime("player1");

timeBaffle.reset("player1");

timeBaffle.next("player1");
```

```java
Baffle countBaffle = Baffle.of(3);

if (!countBaffle.hasNext("player1")) {
    System.out.println("Action executed for player1");
}

boolean reachedLimit = countBaffle.hasNext("player1", false);

countBaffle.reset("player1");

countBaffle.next("player1");
```

```java
Baffle globalBaffle = Baffle.of(10, TimeUnit.SECONDS);

if (globalBaffle.hasNext()) {
    System.out.println("Global action executed");
}

globalBaffle.reset();

globalBaffle.next();
```

## Clean up Baffle state

`Baffle` has no automatic eviction. Call `reset(playerId)` on player disconnect to release stored state. For a skill-specific cooldown map, reset the ID in each relevant limiter.

```java
@SubscribeEvent
public void onPlayerQuit(PlayerQuitEvent event) {
    String playerId = event.getPlayer().getName();

    skillCooldown.reset(playerId);
    itemCooldown.reset(playerId);
    commandCooldown.reset(playerId);
}

@Override
public void onDisable() {
    skillCooldown.resetAll();
    itemCooldown.resetAll();
    commandCooldown.resetAll();
}
```

```java
class SkillCooldownManager {
    private final Map<String, Baffle> skillCooldowns = new HashMap<>();

    public void registerSkill(String skillId, long cooldownSeconds) {
        skillCooldowns.put(skillId, Baffle.of(cooldownSeconds, TimeUnit.SECONDS));
    }

    public boolean canUseSkill(String playerId, String skillId) {
        Baffle cooldown = skillCooldowns.get(skillId);
        if (cooldown == null) {
            return true;
        }

        return cooldown.hasNext(playerId);
    }

    public void useSkill(String playerId, String skillId) {
        Baffle cooldown = skillCooldowns.get(skillId);
        if (cooldown != null) {
            cooldown.next(playerId);
        }
    }

    public long getNextUseTime(String playerId, String skillId) {
        Baffle cooldown = skillCooldowns.get(skillId);
        if (cooldown instanceof Baffle.BaffleTime) {
            return ((Baffle.BaffleTime) cooldown).nextTime(playerId);
        }
        return 0;
    }

    public void cleanupPlayer(String playerId) {
        skillCooldowns.values().forEach(baffle -> baffle.reset(playerId));
    }
}

SkillCooldownManager cooldownManager = new SkillCooldownManager();
cooldownManager.registerSkill("fireball", 10);
cooldownManager.registerSkill("teleport", 30);

String playerId = "player1";
String skillId = "fireball";

if (cooldownManager.canUseSkill(playerId, skillId)) {
    System.out.println("Player used fireball!");

    cooldownManager.useSkill(playerId, skillId);
} else {
    long nextUseTime = cooldownManager.getNextUseTime(playerId, skillId);
    System.out.println("Skill on cooldown. Available in " + nextUseTime + "ms");
}

cooldownManager.cleanupPlayer(playerId);
```

## Level

`Level` reads or updates player experience. It also converts between experience totals and levels.

```java
Level.setTotalExperience(player, 1000);

int totalExp = Level.getTotalExperience(player);

int expUntilNextLevel = Level.getExpUntilNextLevel(player);
```

```java
int expAtLevel10 = Level.getExpAtLevel(10);
int expAtLevel20 = Level.getExpAtLevel(20);
int expAtLevel30 = Level.getExpAtLevel(30);

int expToLevel10 = Level.getExpToLevel(10);
int expToLevel20 = Level.getExpToLevel(20);
int expToLevel30 = Level.getExpToLevel(30);
```

```java
class CustomExperienceSystem {
    private final Map<UUID, Integer> playerExp = new HashMap<>();

    public int getPlayerLevel(UUID playerId) {
        int exp = playerExp.getOrDefault(playerId, 0);
        int level = 0;

        while (Level.getExpToLevel(level + 1) <= exp) {
            level++;
        }

        return level;
    }

    public int getPlayerExp(UUID playerId) {
        return playerExp.getOrDefault(playerId, 0);
    }

    public void addPlayerExp(UUID playerId, int exp) {
        int currentExp = playerExp.getOrDefault(playerId, 0);
        int newExp = currentExp + exp;
        playerExp.put(playerId, newExp);

        int oldLevel = getPlayerLevel(UUID playerId);
        int newLevel = getPlayerLevel(UUID playerId);

        if (newLevel > oldLevel) {
            System.out.println("Player leveled up to " + newLevel);
        }
    }

    public int getExpToNextLevel(UUID playerId) {
        int currentExp = playerExp.getOrDefault(playerId, 0);
        int currentLevel = getPlayerLevel(playerId);
        int nextLevelExp = Level.getExpToLevel(currentLevel + 1);

        return nextLevelExp - currentExp;
    }

    public void syncWithMinecraft(Player player) {
        int exp = getPlayerExp(player.getUniqueId());
        Level.setTotalExperience(player, exp);
    }
}
```

## LoreMap

`LoreMap` matches item-lore prefixes using a trie. Constructor flags control how it handles spaces, color codes, and prefixes.

```java
LoreMap<String> defaultLoreMap = new LoreMap<>();

LoreMap<String> customLoreMap = new LoreMap<>(true, true, true);

customLoreMap.put("Physical Damage", "PHYSICAL");
customLoreMap.put("Magic Damage", "MAGIC");
customLoreMap.put("True Damage", "TRUE");

String damageType = customLoreMap.get("§c§lPhysical Damage: §a20");

LoreMap.MatchResult<String> result = customLoreMap.getMatchResult("§c§lPhysical Damage: §a20");
if (result != null && result.obj != null) {
    String type = result.obj; // "PHYSICAL"
    String remain = result.remain; // ": §a20"

    String valueStr = remain.replaceAll("§.", "").replaceAll("[^0-9]", "");
    int value = Integer.parseInt(valueStr); // 20
}
```

```java
class AttributeSystem {
    private final LoreMap<AttributeType> attributeMap = new LoreMap<>(true, true, true);

    public AttributeSystem() {
        attributeMap.put("Physical Damage", AttributeType.PHYSICAL_DAMAGE);
        attributeMap.put("Magic Damage", AttributeType.MAGIC_DAMAGE);
        attributeMap.put("True Damage", AttributeType.TRUE_DAMAGE);
        attributeMap.put("Health", AttributeType.HEALTH);
        attributeMap.put("Mana", AttributeType.MANA);
        attributeMap.put("Attack Speed", AttributeType.ATTACK_SPEED);
        attributeMap.put("Movement Speed", AttributeType.MOVEMENT_SPEED);
    }

    public Map<AttributeType, Double> parseItemAttributes(List<String> lore) {
        Map<AttributeType, Double> attributes = new HashMap<>();

        for (String line : lore) {
            LoreMap.MatchResult<AttributeType> result = attributeMap.getMatchResult(line);
            if (result != null && result.obj != null) {
                AttributeType type = result.obj;
                String remain = result.remain;

                String valueStr = remain.replaceAll("§.", "").replaceAll("[^0-9.-]", "");
                try {
                    double value = Double.parseDouble(valueStr);
                    attributes.put(type, value);
                } catch (NumberFormatException ignored) {
                }
            }
        }

        return attributes;
    }

    public enum AttributeType {
        PHYSICAL_DAMAGE, MAGIC_DAMAGE, TRUE_DAMAGE,
        HEALTH, MANA, ATTACK_SPEED, MOVEMENT_SPEED
    }
}

AttributeSystem attributeSystem = new AttributeSystem();
List<String> itemLore = Arrays.asList(
    "§b§l[§e§lAttributes§b§l]",
    "§c§lPhysical Damage: §a20",
    "§d§lMagic Damage: §a15",
    "§a§lHealth: §a100"
);

Map<AttributeType, Double> attributes = attributeSystem.parseItemAttributes(itemLore);
```

## ColorRegex

Use `patternIgnoreColor` to match text even when Minecraft color codes appear in it.

```java
Pattern pattern = ColorRegex.patternIgnoreColor("Physical Damage");

Matcher matcher = pattern.matcher("§c§lPhysical §aDam§bage");
if (matcher.find()) {
    System.out.println("Matched");
}

String regex = ColorRegex.stringToRegexIgnoreColor("Physical Damage");
System.out.println(regex);

String plainRegex = ColorRegex.stringToRegex("Physical Damage");
System.out.println(plainRegex);

String regexWithDelimiter = ColorRegex.stringToRegex("Physical Damage", "(?:\\s*)", false);
System.out.println(regexWithDelimiter);
```

```java
class LoreReplacer {
    private final Map<Pattern, String> replacements = new HashMap<>();

    public void addReplacement(String from, String to) {
        Pattern pattern = ColorRegex.patternIgnoreColor(from);
        replacements.put(pattern, to);
    }

    public String processLore(String lore) {
        String result = lore;
        for (Map.Entry<Pattern, String> entry : replacements.entrySet()) {
            Pattern pattern = entry.getKey();
            String replacement = entry.getValue();

            result = pattern.matcher(result).replaceAll(replacement);
        }
        return result;
    }

    public List<String> processLore(List<String> lore) {
        return lore.stream()
            .map(this::processLore)
            .collect(Collectors.toList());
    }
}

LoreReplacer replacer = new LoreReplacer();
replacer.addReplacement("Physical Damage", "§cPhysical Damage");
replacer.addReplacement("Magic Damage", "§dMagic Damage");
replacer.addReplacement("Health", "§aHealth");

List<String> originalLore = Arrays.asList(
    "§b§l[§e§lAttributes§b§l]",
    "§lPhysical Damage: §a20",
    "§lMagic Damage: §a15",
    "§lHealth: §a100"
);

List<String> processedLore = replacer.processLore(originalLore);
```

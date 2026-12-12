---
title: "Time Tools"
---

# Time utilities

The legacy API provides time intervals, calendar-based cycles, and parsers for user-supplied time strings.

## TimeCycle

Create a cycle from an interval in milliseconds or from a daily, weekly, or monthly schedule.

```java
TimeCycle intervalCycle = new TimeCycle(3600000);

TimeCycle dailyCycle = new TimeCycle(14, 30);

TimeCycle weeklyCycle = new TimeCycle(TimeCycle.Type.WEEK, 2, 12, 0);

TimeCycle monthlyCycle = new TimeCycle(TimeCycle.Type.MONTH, 15, 8, 0);
```

## Check time and inspect a cycle

Call `start` to set the reference time before checking a timeout. Use `isEquals` to compare a timestamp with a calendar schedule.

```java
long startTime = System.currentTimeMillis();
TimeCycle cycle = new TimeCycle(3600000);
cycle.start(startTime);

if (cycle.isTimeout()) {
    System.out.println("Time cycle has timed out");
}

if (cycle.isTimeout(startTime)) {
    System.out.println("Time cycle has timed out");
}
```

```java
TimeCycle dailyCycle = new TimeCycle(14, 30);

if (dailyCycle.isEquals()) {
    System.out.println("It's exactly 14:30 now");
}
```

```java
TimeCycle cycle = new TimeCycle(TimeCycle.Type.WEEK, 2, 12, 0);

TimeCycle.Type type = cycle.getType(); // TimeCycle.Type.WEEK

int day = cycle.getDay(); // 2

int hour = cycle.getHour(); // 12

int minute = cycle.getMinute(); // 0

long time = cycle.getTime();
```

## RealTime

`RealTime` computes the start of an upcoming calendar period. Choose `START_IN_SUNDAY` or `START_IN_MONDAY` for the appropriate week convention.

```java
long nextHour = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.HOUR, 1);

long nextDay = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.DAY, 1);

long nextWeekSunday = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.WEEK, 1);

long nextWeekMonday = RealTime.START_IN_MONDAY.nextTime(RealTime.Type.WEEK, 1);

long next2Hours = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.HOUR, 2);

long next2Days = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.DAY, 2);

long next2Weeks = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.WEEK, 2);
```

```java
long nextHour = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.HOUR, 1);
Date nextHourDate = new Date(nextHour);
SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
System.out.println("Next hour: " + sdf.format(nextHourDate));

long nextDay = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.DAY, 1);
Date nextDayDate = new Date(nextDay);
System.out.println("Next midnight: " + sdf.format(nextDayDate));

long nextWeek = RealTime.START_IN_SUNDAY.nextTime(RealTime.Type.WEEK, 1);
Date nextWeekDate = new Date(nextWeek);
System.out.println("Midnight next Sunday: " + sdf.format(nextWeekDate));

long nextWeekMonday = RealTime.START_IN_MONDAY.nextTime(RealTime.Type.WEEK, 1);
Date nextWeekMondayDate = new Date(nextWeekMonday);
System.out.println("Midnight next Monday: " + sdf.format(nextWeekMondayDate));
```

## String2Time

Use `parseMillis` for durations expressed in days (`d`), hours (`h`), minutes (`m`), or seconds (`s`).

```kotlin
val oneDay = "1d".parseMillis()
val oneHour = "1h".parseMillis()
val oneMinute = "1m".parseMillis()
val oneSecond = "1s".parseMillis()

val complex = "1d2h30m15s".parseMillis()

val halfDay = "0.5d".parseMillis()
val quarterHour = "0.25h".parseMillis()
```

```kotlin
val cooldownTime = "5m".parseMillis()
val lastUsed = System.currentTimeMillis()
val canUseAgain = lastUsed + cooldownTime

val taskDuration = "2h30m".parseMillis()
val taskStarted = System.currentTimeMillis()
val taskEnds = taskStarted + taskDuration

val permissionDuration = "7d".parseMillis()
val permissionGranted = System.currentTimeMillis()
val permissionExpires = permissionGranted + permissionDuration
```

## String2TimeCycle

Use `parseTimeCycle` for `day`, `week`, or `month` schedules and interval strings.

```kotlin
val dailyCycle = "day 14 30".parseTimeCycle()

val weeklyCycle = "week 1 12 0".parseTimeCycle()

val monthlyCycle = "month 15 8 0".parseTimeCycle()

val intervalCycle = "1h".parseTimeCycle()
val complexCycle = "1d2h30m".parseTimeCycle()
```

```kotlin
val configValue = config.getString("reset-cycle")
val resetCycle = configValue.parseTimeCycle()

val now = System.currentTimeMillis()
if (resetCycle.start(now).isTimeout()) {
    println("Running a reset")
}

val taskCycle = "day 0 0".parseTimeCycle()
val taskStart = System.currentTimeMillis()
if (taskCycle.start(taskStart).isTimeout()) {
    println("Running the daily task")
}
```

## Combine cycles and durations

The following examples use parsed values to schedule tasks and track cooldowns.

```kotlin
class TaskScheduler {
    private val tasks = mutableMapOf<String, ScheduledTask>()

    fun scheduleTask(id: String, cycleStr: String, action: () -> Unit) {
        val cycle = cycleStr.parseTimeCycle()
        val task = ScheduledTask(id, cycle, action)
        tasks[id] = task
    }

    fun checkTasks() {
        val now = System.currentTimeMillis()
        tasks.values.forEach { task ->
            if (task.shouldRun(now)) {
                task.run()
            }
        }
    }

    class ScheduledTask(val id: String, val cycle: TimeCycle, val action: () -> Unit) {
        private var lastRun = 0L

        fun shouldRun(now: Long): Boolean {
            if (lastRun == 0L) {
                lastRun = now
                return false
            }

            return cycle.start(lastRun).isTimeout()
        }

        fun run() {
            action()
            lastRun = System.currentTimeMillis()
        }
    }
}

val scheduler = TaskScheduler()

scheduler.scheduleTask("daily-reset", "day 0 0") {
    println("Running the daily reset")
}

scheduler.scheduleTask("weekly-reward", "week 1 12 0") {
    println("Granting the weekly reward")
}

scheduler.scheduleTask("hourly-check", "1h") {
    println("Running the hourly check")
}

while (true) {
    scheduler.checkTasks()
    Thread.sleep(1000)
}
```

```kotlin
class CooldownManager {
    private val cooldowns = mutableMapOf<String, Long>()

    fun setCooldown(id: String, duration: String) {
        val millis = duration.parseMillis()
        cooldowns[id] = System.currentTimeMillis() + millis
    }

    fun isOnCooldown(id: String): Boolean {
        val expireTime = cooldowns[id] ?: return false
        return System.currentTimeMillis() < expireTime
    }

    fun getRemainingTime(id: String): Long {
        val expireTime = cooldowns[id] ?: return 0
        val remaining = expireTime - System.currentTimeMillis()
        return if (remaining > 0) remaining else 0
    }

    fun formatRemainingTime(id: String): String {
        val remaining = getRemainingTime(id)
        val seconds = remaining / 1000
        val minutes = seconds / 60
        val hours = minutes / 60
        val days = hours / 24

        return when {
            days > 0 -> "${days}d ${hours % 24}h"
            hours > 0 -> "${hours}h ${minutes % 60}m"
            minutes > 0 -> "${minutes}m ${seconds % 60}s"
            else -> "${seconds}s"
        }
    }
}

val cooldownManager = CooldownManager()

cooldownManager.setCooldown("player1.ability1", "30s")
cooldownManager.setCooldown("player2.ability1", "1m")
cooldownManager.setCooldown("global.event", "1d")

if (cooldownManager.isOnCooldown("player1.ability1")) {
    val remaining = cooldownManager.formatRemainingTime("player1.ability1")
    println("Skill on cooldown. Remaining: $remaining")
} else {
    println("Skill ready")
    cooldownManager.setCooldown("player1.ability1", "30s")
}
```

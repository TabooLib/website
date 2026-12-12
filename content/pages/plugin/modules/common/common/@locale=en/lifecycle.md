# LifeCycle

`LifeCycle` enumerates the stages of TabooLib startup and shutdown.

## Stages

Choose the stage at which your task can safely access its dependencies.

```java
public enum LifeCycle {

    NONE,

    CONST,

    INIT,

    LOAD,

    ENABLE,

    ACTIVE,

    DISABLE
}
```

## Lifecycle tasks

Use `TabooLib.registerLifeCycleTask` to defer work until a stage. If the stage has already passed, the task runs immediately. Tasks at the same stage are ordered by ascending priority.

```java
public static void registerLifeCycleTask(LifeCycle lifeCycle, int priority, Runnable runnable)
```

```java
public interface LifeCycleTask {

    int priority();

    void run();
}
```

## Example

Register work to run when the plugin is enabled.

```kotlin
TabooLib.registerLifeCycleTask(LifeCycle.ENABLE, 0) {
    println("Enabled with priority 0")
}

TabooLib.registerLifeCycleTask(LifeCycle.ENABLE, 1) {
    println("Enabled with priority 1, after the priority 0 task")
}

TabooLib.registerLifeCycleTask(LifeCycle.DISABLE, 0) {
    println("Plugin disabled")
}
```

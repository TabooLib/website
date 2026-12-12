---
order: 1
description: Select a JDK for developing TabooLib plugins or contributing to TabooLib.
---

# Install a JDK

Install a Java Development Kit (JDK) from [Eclipse Adoptium](https://adoptium.net/) or [Oracle](https://www.oracle.com/java/technologies/downloads/). The JDK includes the compiler used to build your plugin.

Plugin authors should choose a JDK that can run the project's Gradle Wrapper. Check the project's Java or Kotlin compilation target and the Minecraft server's runtime requirements separately. For contributions to TabooLib itself, follow the repository's JDK 8 requirement.

Open a new terminal and run:

```sh
java -version
javac -version
```

If either command fails, check that your JDK's `bin` directory is on your `PATH`. If your IDE uses a different JDK, check its Gradle JVM setting before importing the project.

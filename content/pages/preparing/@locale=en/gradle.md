---
order: 5
description: Build with the Gradle Wrapper and install standalone Gradle only when your project requires it.
---

# Set up Gradle

TabooLib SDK templates use Gradle. When your project includes the Gradle Wrapper, run it from the project root. It downloads and runs the Gradle version pinned by the project.

- **macOS and Linux:** `./gradlew --version`
- **Windows (PowerShell):** `.\gradlew.bat --version`

Check the reported Gradle and JVM versions before [configuring the project](/en/plugin/configuration/settings/). If the wrapper reports an incompatible JVM, check your JDK selection and the IDE's Gradle JVM setting.

For a project without wrapper files, see the [Gradle installation guide](https://gradle.org/install/) and use the Gradle version required by that project.

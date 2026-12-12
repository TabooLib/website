---
order: 1
description: Create a TabooLib project from a single-module or multi-module SDK template.
---

# Create a project

[Prepare your development environment](/en/preparing/) before cloning a template.

## Choose a template [#create-a-project]

Choose the single-module template for a straightforward plugin project, or the multi-module template if your project already needs multiple Gradle modules.

### Single-module template

```bash
git clone --depth=1 https://github.com/taboolib/taboolib-sdk MyProject
```

### Multi-module template

```bash
git clone --depth=1 https://github.com/taboolib/taboolib-multi-module-sdk MyProject
```

Open `MyProject` in your editor and import the Gradle project. Check the TabooLib version pinned by the template before changing it.

[Next: Configure Gradle](/en/plugin/configuration/settings/)

## Build

After configuring Gradle, follow [Build and distribute](/en/plugin/build/).

- [Build a distributable plugin JAR](/en/plugin/build/#release-build)
- [Build an API artifact for dependent plugins](/en/plugin/build/#api-build)

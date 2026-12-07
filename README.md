# Lysz210 - Module Federation Host

Main hub and Module Federation host shell for the **Lysz210** personal website ecosystem (**Lingyong Sun**).

## Architecture & Deployment

- **Bundling:** Rsbuild with Module Federation (Host)
- **Framework:** Vue 3 with Vue Router and `vue-i18n`
- **Hosting:** Deployed to AWS S3
- **Remote Orchestration:** Dynamically loads and mounts microfrontend remotes at runtime (such as `lysz210.cv` and `lysz210.profile`) to assemble views, shared localization, social links, and downloadable CV assets.

## Core Responsibilities

- **Application Shell:** Provides the persistent layout frame, including the sticky navigation header, `vue-i18n` locale switcher (`it` / `en`), social links, and footer.
- **Routing & Internationalization:** Manages top-level navigation via `<RouterView />` and synchronizes active `vue-i18n` locale state across federated microfrontends.

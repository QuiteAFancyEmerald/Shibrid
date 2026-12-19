# 🛠️ Contributing to Shibrid

First off, thank you for considering contributing to **Shibrid**!
Whether you're fixing a bug, adding a feature, improving performance, or updating docs, all contributions help make the project better.

Shibrid is a Linux-only fork of [Shiru](https://github.com/RockinChaos/Shiru). Windows, macOS, and Android support are out of scope; upstream platform branches are kept only to reduce merge conflicts with Shiru and should not be extended.

By participating in this project, you agree to maintain a respectful and inclusive environment. Be kind, professional, and considerate in all interactions.

## 📑 Table of Contents

- [How Can I Contribute?](#-how-can-i-contribute)
    - [Reporting Bugs](#-reporting-bugs)
    - [Suggesting Features](#-suggesting-features)
    - [Asking Questions](#-asking-questions)
    - [Contributing Code](#-contributing-code)
- [Development Setup](#-development-setup)
- [Pull Request Process](#-pull-request-process)
- [Style Guidelines](#-style-guidelines)
- [Community](#-community)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## 🚀 How Can I Contribute?

### 🐛 Reporting Bugs

Found a bug? Help us fix it by creating a detailed bug report:

1. **Check existing issues** - Search the [issue tracker](https://github.com/QuiteAFancyEmerald/Shibrid/issues?q=is%3Aissue%20label%3Abug) to see if the bug has already been reported
2. **Use the bug report template** - Click "New Issue" and select "Bug Report"
3. **Provide details** - Include:
    - Your Linux distribution and desktop/session (X11 or Wayland)
    - App version
    - Steps to reproduce the bug
    - Expected vs actual behavior
    - Screenshots if applicable

### ✨ Suggesting Features

Have an idea to improve Shibrid? We'd love to hear it:

1. **Check existing requests** - Search the [issue tracker](https://github.com/QuiteAFancyEmerald/Shibrid/issues?q=is%3Aissue%20label%3Aenhancement) to avoid duplicates
2. **Use the feature request template** - Click "New Issue" and select "Feature Request"
3. **Be specific** - Clearly describe:
    - What problem does the feature solve
    - How it should work
    - Why it would be valuable on Linux

### ❓ Asking Questions

Need help or clarification? We're here to assist:

1. **Check the FAQ** - Visit the [frequently asked questions](https://shiru.app/#/faq/)
2. **Use the assistance request template** - Click "New Issue" and select "Assistance Request"
3. **Be clear** - Describe what you're trying to do and what you've already tried

### 💻 Contributing Code

Want to contribute code? Great! Here's how:

1. **Find or create an issue** - Ensure there's an issue tracking the work you plan to contribute
2. **Fork the repository** - Create your own fork to work in
3. **Create a branch** - Use a descriptive branch name like `fix-notification-crash` or `feature-custom-sounds`
4. **Make your changes** - Write clean, well-documented code
5. **Test thoroughly** - Ensure your changes work on Linux/X11 and Wayland where relevant
6. **Submit a pull request** - Reference the related issue in your PR description

## 🔧 Development Setup

### 📋 Prerequisites

- **Linux x64** (CachyOS/Arch and other modern distributions)
- **pnpm 12.17.0**
- **Node.js 24.22.1**
- Standard build tools for native modules (`base-devel` on Arch-based distributions)
- FUSE / `libfuse2` for running AppImages

### 🏗️ Building from Source

1. Clone the repository:
```bash
git clone https://github.com/QuiteAFancyEmerald/Shibrid.git
cd Shibrid
```

2. Navigate to the Electron directory:
```bash
cd electron
```

3. Install dependencies:
```bash
pnpm install --frozen-lockfile
```

4. Start development mode:
```bash
pnpm run start
```

5. Build the Linux x64 AppImage:
```bash
pnpm run build
```

The AppImage is written to `electron/dist/`.

### ⚡ CachyOS-Tuned Build

On CachyOS or a similar Arch-based host, the repository root includes a machine-tuned build script:

```bash
./scripts/build-cachyos.sh
```

This compiles native modules with `-march=native` and LTO. The resulting AppImage is pinned to the build CPU, so keep it local and do not distribute it.

## 🔄 Pull Request Process

1. **Update documentation** - If your changes affect user-facing features, update relevant documentation
2. **Follow code style** - Ensure your code follows the project's style guidelines (see below)
3. **Write clear commit messages** - Use descriptive messages that explain what and why
4. **Keep PRs focused** - One feature or fix per pull request
5. **Be responsive** - Address review feedback promptly and professionally
6. **Wait for approval** - A maintainer will review and merge your PR

### ⏱️ What to Expect

- **Review time** - We aim to review PRs within a few days, but it may take longer depending on complexity
- **Feedback** - We may request changes or ask questions - this is normal and helps maintain code quality
- **Merge** - Once approved, a maintainer will merge your PR

## 📐 Style Guidelines

### ✍️ Code Style

- Use consistent indentation (spaces/tabs as per project standard)
- Write clear, self-documenting code with meaningful variable names
- Add comments for complex logic
- Keep functions focused and reasonably sized

### 📝 Commit Messages

- Keep the **first line under ~40 characters**
- Start with a **type prefix** (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, etc.)
- Reference issues when relevant (`fix: resolve notification crash (#123)`)
- Include a description if applicable

### 🧪 Testing

- Run `pnpm check` from the repository root before submitting.
- Test your changes on Linux, including X11 and Wayland where relevant.
- Include steps to test in your PR description.
- Report any edge cases or limitations.

## 🌐 Community

### 💬 Getting Help

- **Issues** - For bugs, features, and questions
- **FAQ** - Check the [FAQ](https://shiru.app/#/faq/) for documentation

### 🏆 Recognition

All contributors are valued! Your contributions will be recognized in release notes and commit history.

## ⚖️ Legal

By contributing to Shibrid, you agree that your contributions will be licensed under the same license as the project.

> [!IMPORTANT]
> All contributions must comply with applicable laws. Do not include or promote pirated content, copyrighted material without permission, or any illegal activity. Contributors are expected to respect intellectual property rights.

---

Thank you for contributing to Shibrid! Your help makes this project better. 🎉

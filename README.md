# Shibrid

A personal, hardened local build of [Shiru](https://github.com/RockinChaos/Shiru), focused on
incredibly fast, private Debrid playback and based on the debrid architecture from
[gabrieljcodes' PR #185](https://github.com/RockinChaos/Shiru/pull/185)
(`feat/debrid-and-hayase-v2`).

<p align="center">
  <a href="#installation"><img alt="Install Linux x64" src="https://img.shields.io/badge/Install-Linux_x64_AppImage-2ea44f?logo=gnu-bash&logoColor=white"></a>
  <a href="#build"><img alt="Build from source" src="https://img.shields.io/badge/Build-from_source-blue?logo=github&logoColor=white"></a>
  <img alt="Platform" src="https://img.shields.io/badge/Platform-Linux_x64_only-crimson?logo=linux&logoColor=white">
</p>

<p align="center">
  <strong>Built for incredibly fast performance - instant Debrid cache checks, direct provider streams, and no P2P stalls in Always Debrid mode.</strong>
</p>

This fork tracks upstream Shiru and adds the fork-specific changes below. Linux x64 AppImage is the only supported build target; Windows, macOS, and Android builds are not provided or supported... this project is AI slop. But it works.

## Features

- TorBox, AllDebrid, and Real-Debrid support.
- Smart, Always Debrid, and Manual playback modes.
- Optional Mullvad/Tailscale interface requirement.

## Install

Download the latest AppImage from the [Releases page](https://github.com/QuiteAFancyEmerald/Shibrid/releases/latest).

```bash
chmod +x ~/Downloads/linux-shibrid-*.AppImage
~/Downloads/linux-shibrid-*.AppImage
```

To install it in your user path:

```bash
mkdir -p ~/.local/bin
install -m 0755 ~/Downloads/linux-shibrid-*.AppImage ~/.local/bin/shibrid.AppImage
~/.local/bin/shibrid.AppImage
```

## Updates

Update checks are off by default. When enabled in **Settings → Fork**, Shibrid checks only the
[Shibrid releases feed](https://github.com/QuiteAFancyEmerald/Shibrid/releases) and shows a
notification with a link to the release. It never downloads or installs updates.

## License & attribution

- Upstream: [RockinChaos/Shiru](https://github.com/RockinChaos/Shiru), GPLv3.
- Feature base: [gabrieljcodes/Shiru](https://github.com/gabrieljcodes/Shiru) and
  [PR #185](https://github.com/RockinChaos/Shiru/pull/185).
- Shibrid is distributed under GPL-3.0-or-later. See [LICENSE](LICENSE).

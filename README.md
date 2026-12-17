<div align="center">

# 🕶️ Inkognito

### The LinkedIn formatter that never leaves your browser.

**One HTML file. No install. No account. No server. Your words stay on your machine.**

**by [Pedro Avelino](https://www.linkedin.com/in/pedroavelino)**

[![LinkedIn](<https://img.shields.io/badge/LinkedIn-Pedro%20Avelino-0A66C2?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI%2BPHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiByeD0iMiIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSIxIiB5PSIxMyIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjNTU1Ij5pbjwvdGV4dD48L3N2Zz4=>)](https://www.linkedin.com/in/pedroavelino)
[![GitHub](https://img.shields.io/badge/GitHub-4velinux%2FInkognito-181717?logo=github&logoColor=white)](https://github.com/4velinux/Inkognito)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/psavasp)

[![Privacy check](https://github.com/4velinux/Inkognito/actions/workflows/ci.yml/badge.svg)](https://github.com/4velinux/Inkognito/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/4velinux/Inkognito?label=release&color=3F51B5)](https://github.com/4velinux/Inkognito/releases/latest)
[![Network requests](https://img.shields.io/badge/network%20requests-0-2E7D32)](#-the-receipts)
[![License: MIT](https://img.shields.io/badge/license-MIT-673AB7)](LICENSE)

<a href="docs/screenshot.png"><img src="docs/screenshot.png" alt="Inkognito with a draft and formatting toolbar on the left, a LinkedIn feed preview showing the …more cutoff and voice suggestions on the right. Open the full-size screenshot." width="900"></a>

<br>

### ⬇️ [**Download inkognito.html**](https://github.com/4velinux/Inkognito/releases/latest/download/inkognito.html) → double-click it → start writing.

**That's it. That's the whole install guide.**

Just want to try it first? [**inkognito.a-eye.cloud**](https://inkognito.a-eye.cloud) runs the editor in your browser. One click instead of a download.

</div>

---

## 🕵️ Why this exists

An unpublished post. A client's name. A half-formed opinion about your boss.

I'd rather decide which bits leave my laptop. Especially that last one.

Inkognito skips the server entirely.

→ It's one self-contained file. Open it from Downloads, a USB stick, an offline laptop.<br>
→ There's nothing to sign up for. You can pull the plug on the router and keep writing.<br>
→ A strict browser policy (`connect-src 'none'`) blocks connections from the editor.

The footer shows a live counter of network requests. Open the file from disk, write a post, copy it. Still zero.

---

## 🔒 The receipts

Talk is cheap, so I checked. On 24 September 2026, I opened six LinkedIn writing tools and Inkognito in a clean browser. I counted requests as each page loaded and typed a test phrase wherever there was an editor.

| Tool | Requests | Outside domains | Cookies | What's on the page |
|---|:---:|:---:|:---:|---|
| Taplio | 67 | 27 | 12 | Google Analytics + Ads, Meta Pixel, Microsoft Clarity session recording, RudderStack. No cookie banner. |
| ConnectSafely | 73 | 25 | 10 | Meta/X/Reddit/Google Ads pixels, Clarity, Crisp chat. Ad cookies set *before* the banner was answered. |
| WaveGen | 40 | 7 | 3 | Google Analytics, LinkedIn Insight Tag, PostHog. Fired a session-recording call right after I typed. |
| AuthoredUp | 25 | 8 | 0 | Google, MailerLite, YouTube. No editor to type into, it funnels you to sign-up. |
| Typefully | 84 | 2 | 0 | Google Fonts, Sentry. Mostly its own traffic. |
| Poper | 53 | 2 | 0 | Google Fonts, Cloudflare analytics. |
| **Inkognito** | **1** | **0** | **0** | **The page itself. Zero further requests while writing.** |

✅ [Full methodology and caveats](docs/privacy-comparison.md). This is a snapshot. A recording script on a page doesn't prove it captured the words I typed.

**Why one request here and zero in the badge?** The hosted page has to load. Its [server-side counter](functions/README.md) can count page views and downloads. The copy on disk skips that trip. The badges above load when you read this README. They're nowhere in `inkognito.html`.

> Don't take my word for it. Open the local file, clear your browser's Network panel, then type, format and copy a post. Look for HTTP requests.

---

<a name="how-it-works"></a>

## ✨ What's inside

**🖋️ Formatting**
- Bold and italic, on their own or together
- 22 Unicode letter styles (script, gothic, double-struck, small caps, and more)
- Underline, strikethrough, overline, stackable on any style
- Emoji, symbols, dividers, case changes, find & replace
- Paste from Google Docs, Word or Markdown, formatting survives

**👀 Preview**
- Desktop (555px) and mobile (390px) feed, side by side, light or dark
- The "…more" fold, estimated from your text at each width
- Up to 20 local images with descriptions, reorder/remove controls and an uncropped original viewer
- First-image-dependent galleries, keyboard navigation and fit/original-size zoom, with post text alongside
- Photo layouts are approximate. LinkedIn may crop things differently.

**✅ Checks**
- Character meter for posts, comments, headlines, About, invite notes
- Voice check: em dashes, AI-slop words, missing hooks, dead hashtags
- **Privacy check** for emails, phone numbers, card numbers, API keys and tokens. Strip tracking tags from links in one click. Give the post a final read, too. The scanner can miss things.

**💾 Drafts**
- Saved in your browser only, with JSON export/import and one-click erase

---

<a name="quick-start"></a>

## 🚀 Get it

1. Download **[`inkognito.html`](https://github.com/4velinux/Inkognito/releases/latest/download/inkognito.html)**
2. Double-click it, or drag it into any browser tab
3. Write

Keep it in Downloads, on a USB stick, wherever. It works the same offline as online. Bookmark the local file for one-click access next time.

Prefer the source? `git clone` the repo, open `inkognito.html`. No build step, ever.

<a name="examples"></a>

**🧪 Try this with the Wi-Fi off**

Choose **Start writing** and paste this into **Post text**.

```text
The Wi-Fi died.

I finished the post.
```

Select the first line and press **Ctrl+B** or **⌘B**. Choose **Copy for LinkedIn** and paste into a plain text editor. The first line stays bold. **Copy plain** gives you the original.

- **Will they see the punchline?** Try a longer post and choose **Both** in **Feed preview**. See where “…more” lands on desktop and mobile.
- **Did a client detail slip through?** Try `Contact alex@example.com`. **Voice check** flags the email address.
- **Sharing a newsletter link?** Paste `https://example.com/post?utm_source=newsletter` and choose **Strip**. You get `https://example.com/post`.

---

<a name="embedding"></a>

## 🧩 Embedding

Since v1.2.0, a host can navigate a larger image library by supplying one bounded local image at a time. Inkognito keeps the 20-photo post limit and its fit, zoom, keyboard and close controls. See the [shared embedding contract](tests/README.md#shared-embedding-contract).

## 🛠️ Optional: run it as a service

Everything above is the whole product for almost everyone. Only need this if you want Inkognito always-on at a fixed address, reachable from your phone, or auto-updating.

<details>
<summary><b>Show self-hosting options</b> (Proxmox, Docker, Windows/macOS/Linux services)</summary>

### One-line install

These commands download and run code. Read [install.ps1](install.ps1) or [install.sh](install.sh) first. The [latest release](https://github.com/4velinux/Inkognito/releases/latest) includes a SHA-256 checksum for the standalone file.

**Windows** (PowerShell):
```powershell
irm https://raw.githubusercontent.com/4velinux/Inkognito/main/install.ps1 | iex
```

**macOS, Linux, Proxmox VE, NAS** (Terminal or SSH):
```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/4velinux/Inkognito/main/install.sh)"
```

It auto-detects your machine and picks the setup, no menus involved:

| Detected | Sets up | Reachable at |
|---|---|---|
| Windows/macOS/Linux desktop | Per-user install, opens your browser, no admin needed | `localhost:8765` only |
| Headless Linux / SSH session | Sandboxed always-on service | `<machine-ip>:8765` |
| Windows Server / Server Core | Low-privilege startup task + scoped firewall rule | `<machine-ip>:8765` |
| Proxmox VE host | 64 MB Alpine LXC (re-run to update it) | `<container-ip>` |
| TrueNAS, Unraid, Synology, QNAP | Hardened Docker container | `<nas-ip>:8765` |

Every choice prints its reason first, and anything network-facing waits 5 seconds so you can cancel. Force it with `--desktop` / `--server` / `--docker` / `--proxmox` (Windows: `-Desktop` / `-Server`), skip the wait with `--yes`, or see the plan without installing with `--detect`.

### Everyday use

| | macOS / Linux | Windows |
|---|---|---|
| Open | `inkognito` | Start menu → Inkognito |
| Stop | `inkognito --stop` | `... inkognito.ps1 -Stop` |
| Autostart | `inkognito --autostart on` | `... inkognito.ps1 -Autostart on` |
| Update | `inkognito --update` | `... inkognito.ps1 -Update` |
| Status | `inkognito --status` | `... inkognito.ps1 -Status` |
| Remove | `inkognito --uninstall` | `... inkognito.ps1 -Uninstall` |

Desktop installs listen on `127.0.0.1` only. Server installs listen on your network, by design. Only the first install and `--update` fetch anything, from a GitHub release, checksum-verified.

### Proxmox VE, in detail

```bash
bash -c "$(wget -qLO - https://raw.githubusercontent.com/4velinux/Inkognito/main/proxmox/inkognito-lxc.sh)"
```

Creates an unprivileged Alpine container (1 core, 64 MB RAM, 1 GB disk), checks for updates nightly.

```bash
CTID=150 CT_NET=192.168.1.50/24 CT_GW=192.168.1.1 \
  bash -c "$(wget -qLO - https://raw.githubusercontent.com/4velinux/Inkognito/main/proxmox/inkognito-lxc.sh)"
```

| Variable | Default | What it does |
|---|---|---|
| `CTID` | next free ID | Container ID |
| `CT_HOSTNAME` | `inkognito` | Hostname |
| `CT_CORES` / `CT_RAM` / `CT_DISK` | `1` / `64MB` / `1GB` | Resources |
| `CT_BRIDGE` / `CT_VLAN` | `vmbr0` / none | Network bridge, VLAN tag |
| `CT_NET` / `CT_GW` | `dhcp` | Static IP + gateway |
| `INKOGNITO_REPO` | `4velinux/Inkognito` | Install from your fork |
| `CHANNEL` | `release` | `release` = verified, `main` = every commit |
| `AUTO_UPDATE` | `yes` | Nightly check |

```bash
pct exec <CTID> -- inkognito-update              # update now
pct exec <CTID> -- inkognito-update --rollback   # previous version
pct exec <CTID> -- inkognito-update --status     # what is live
```

### Docker

```bash
docker compose up -d        # http://localhost:8080
```

Alpine + lighttpd, non-root, read-only filesystem, zero capabilities.

</details>

---

## 💡 Good to know

- **Images are temporary.** Image pixels stay in memory and are excluded from saved drafts and JSON exports. Changing drafts clears them. Choose at most 20 images, up to 12 MiB each and 48 MiB per picker selection, with 40 million decoded pixels per image and 80 million across the gallery. Original files are unchanged. Unsupported files or dimensions fail visibly and retain the previous selection.
- **Drafts are per address.** Disk, `localhost:8765`, and a LAN IP each keep separate drafts. Export/Import moves them.
- **Copy just works,** even on `file://` and plain `http://`, via an automatic fallback.
- **Styled letters are Unicode look-alikes.** That's why bold survives a paste. Screen readers may spell those letters out and search can miss them. Use them sparingly and keep names and hashtags plain.
- **Want it reachable away from home?** Use Tailscale or WireGuard, not an open port.

---

## 🤝 Contributing

PRs welcome, forks encouraged. Read [CONTRIBUTING.md](CONTRIBUTING.md). The one non-negotiable rule is **zero network requests** from the editor. Run `bash scripts/check.sh` for the [privacy check](scripts/check.sh) and see the [browser tests](tests/README.md).

## 📄 License

[MIT](LICENSE). Built in Thailand by [Pedro Avelino](https://www.linkedin.com/in/pedroavelino) ([GitHub](https://github.com/4velinux)).

<div align="center">

⭐ **If Inkognito is useful, a star helps other people find it.**

</div>

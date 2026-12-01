---
title: How to back up browser profiles before reinstalling Windows
description: Back up Chrome, Edge, Brave, Helium, Firefox, Zen and other browser profiles before a clean Windows install, and what cannot be restored.
summary: Tabs, history, bookmarks and extensions, including in browsers without sync. And why passwords need their own plan.
topic: browsers
updated: 2026-12-01
order: 20
---

**If your browser has sync, turn it on and check that your data shows up on another device. If it
has no sync, or you want an offline copy, back up the profile with a tool such as
[CTRL+Z](/download).** Either way, make sure you can get to your passwords another way before you
wipe the PC.

## Save your passwords first

Chromium browsers on Windows protect saved passwords with keys tied to your Windows account. Even if
you copy the files, they may not work after a clean install. Use a password manager or the browser's
own sync, and check that you can sign in from another device. Keep your two-factor recovery codes
somewhere other than this PC too.

CTRL+Z deliberately leaves out saved passwords and cookies, so expect to sign in to your sites again.

## What CTRL+Z backs up

- Open tabs and sessions
- History and bookmarks
- Extensions and their data
- Preferences, search engines and site permissions

Extension data can be private too, so keep the backup somewhere safe. You can encrypt it with a
password using AES-256. CTRL+Z does not store that password, so keep it somewhere safe as well.

> **Using Zen 1.18 or later?** CTRL+Z 1.6 does not back up the file that holds Spaces, pinned tabs
> and folders. [Follow the Zen steps](/guides/back-up-zen-browser-spaces-and-profile) before you wipe
> the PC.

## Which browsers it supports

- **Chromium:** Chrome, Edge, Brave, Vivaldi, Opera and Opera GX, Helium, Chromium, Thorium, Yandex,
  Comet, Arc and Whale.
- **Firefox family:** Firefox and Firefox ESR, Zen, LibreWolf, Waterfox, Floorp, Mullvad Browser and
  Tor Browser.

For other browsers built on either one, you can choose the profile folder yourself. There is also a
[guide for Helium](/guides/back-up-helium-browser-profile).

## Back up before the wipe

1. Open **Browsers** in CTRL+Z, then choose the browsers and profiles to keep.
2. Close those browsers when asked. If a file is still locked, CTRL+Z can use Volume Shadow Copy when
   it is running as administrator and the feature is available.
3. Create the backup, with a password if you want one. You get one ZIP file per browser.
4. Run **Verify**. It reads the whole backup and tells you whether it can be restored.
5. Copy the ZIP files to a drive the wipe will not touch.

## Restore after the reinstall

1. Install the browser, open it once so it creates its own files, then close it.
2. In CTRL+Z, open the backup and choose the profiles you want.
3. Choose a browser of the same type. A Chromium backup cannot be restored to a Firefox-based browser,
   or the other way round.
4. Choose **restore as new profiles**, the recommended option, so your existing profiles are not
   overwritten.

To bring your apps back too, see
[how to reinstall all your apps](/guides/reinstall-apps-after-clean-windows-install).

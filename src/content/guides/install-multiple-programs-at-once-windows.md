---
title: 'How to auto-install multiple programs at once on Windows'
description: 'Bulk install Windows 10 and 11 apps automatically with one winget command, Ninite or a saved CTRL+Z list, including apps that winget does not have.'
summary: 'Install a whole list in one go, with one command or a saved profile.'
topic: apps
updated: 2026-12-01
order: 10
---

**For a few apps, list them in one winget command. For popular apps without a terminal, use
[Ninite](https://ninite.com). For a list you can reuse, including apps from GitHub, a download link
or an installer file, use [CTRL+Z](/download).** Many apps install without any clicks, but some may
still ask for permission or need you to finish the setup.

## With one winget command

Find each app's ID with `winget search`, then put the IDs in one command:

```powershell
winget install Microsoft.PowerToys Git.Git 7zip.7zip
```

winget installs them one after another. If it asks you to accept an agreement, read it first.
[Microsoft's install page](https://learn.microsoft.com/windows/package-manager/winget/install)
covers the other options.

## With Ninite

Choose apps on Ninite's website, then run the installer it makes for you. It installs the latest
stable versions in the background, says no to toolbars and skips apps that are up to date. You can
only choose from the apps on its website.

## With a saved list in CTRL+Z

1. Scan your PC, choose apps from the catalogue, or add them yourself. An app can come from winget, a
   GitHub release, a direct link or an installer file.
2. Put them in order. Known requirements, such as Visual C++ runtimes, are added and installed first.
3. Check the preview, and use a dry run to check each source without installing anything.
4. Start the queue. Apps install one at a time, each with its own progress and log. If one fails, you
   can retry it, and unrelated apps keep installing. The queue can resume after a reboot.

You can reuse the saved profile on another PC. To run it from a terminal, use the `ctrlz` command
line from the same folder. This shows the plan without installing anything:

```powershell
.\ctrlz.exe install .\my-apps.json
```

Add `--yes` once you have read the plan. Installers that need administrator rights still need them.

For apps winget does not have, you may need the
[silent install switches](/guides/silent-install-switches-exe-msi).

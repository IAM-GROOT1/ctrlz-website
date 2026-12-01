---
title: 'How to update all your apps on Windows'
description: 'Check for and update Windows apps with winget upgrade --all or the CTRL+Z Updates page, and find out why some apps may be missed.'
summary: 'Update apps with one command or from a list, and see why some get missed.'
topic: apps
updated: 2026-12-01
order: 13
---

**To see the updates winget has found, run `winget upgrade`. To install them, run
`winget upgrade --all`.** This does not cover every app. Some use their own updater or the
Microsoft Store, or have no package in winget.

## With winget

Check the list first:

```powershell
winget upgrade
```

Save your work and close the apps you want to update, then run:

```powershell
winget upgrade --all
```

To update just one app, use its ID:

```powershell
winget upgrade --id Mozilla.Firefox --exact
```

## Why an app might be missed

- **winget cannot tell which version you have.** Adding `--include-unknown` includes these apps. It
  may reinstall an app that is already up to date, so check the list first.
- **The app is pinned.** A pin can hold back its updates. Find out why it was pinned before you change
  that.
- **It is not in a winget source.** Use the app's own updater or its official website. You can check
  for Microsoft Store updates in the Store app.

[Microsoft's upgrade page](https://learn.microsoft.com/windows/package-manager/winget/upgrade) lists
all the options.

## With CTRL+Z

The **Updates** page in [CTRL+Z](/download) uses winget and shows the version you have next to the new
one. Update the apps you choose, or use **Update all**. It skips pinned apps unless you choose them
yourself, and you can ignore one version of an app until a newer one comes out.

It also checks apps that CTRL+Z installed from GitHub releases. You choose when to install updates to
your apps: this page does not install them on a schedule.

---
title: 'How to export a list of installed programs on Windows'
description: 'Save a list of installed Windows programs with winget, PowerShell or CTRL+Z. Includes what “not available from any source” means.'
summary: 'A list you can install from, a spreadsheet for reference, and what winget misses.'
topic: reinstall
updated: 2026-12-01
order: 3
---

**To reinstall apps from the list, use winget or CTRL+Z. If you only want a record of them, use
PowerShell to make a CSV file.** Save the list somewhere other than the drive you plan to wipe.

## A list winget can install

```powershell
winget export -o apps.json
```

This saves the apps winget can match to one of its sources. To install them later, use
[`winget import`](https://learn.microsoft.com/windows/package-manager/winget/import).

### “Installed package is not available from any source”

winget found the app on your PC but could not match it to a package in the sources it checked, so you
cannot count on the exported file to bring it back. Try searching for it by name:

```powershell
winget search "app name"
```

If you find the right package, make a note of its ID. If not, save the app's official download page or
installer.

## A list for a spreadsheet

This PowerShell command lists desktop apps from the registry and saves them as a CSV file in your user
folder. It replaces any existing file called `installed-apps.csv`:

```powershell
$paths = 'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
  'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
  'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*'
Get-ItemProperty $paths -ErrorAction SilentlyContinue |
  Where-Object DisplayName |
  Sort-Object DisplayName -Unique |
  Select-Object DisplayName, DisplayVersion, Publisher |
  Export-Csv "$HOME\installed-apps.csv" -NoTypeInformation
```

It can miss Microsoft Store apps and portable apps. Apps with the same name appear only once. You
cannot install apps from this file.

## A combined list in CTRL+Z

[CTRL+Z](/download) scans winget, the registry and Microsoft Store apps. It matches what it can to
winget packages and shows you the rest. You can link those to the right package, or add them from a
GitHub release, a direct link or an installer file. **My Apps → Export** saves your profile as JSON.

Portable apps may not appear in any of these lists, so check your own folders too. When you are ready,
[reinstall your apps from the list](/guides/reinstall-apps-after-clean-windows-install).

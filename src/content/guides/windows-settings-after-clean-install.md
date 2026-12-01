---
title: 'Windows 11 settings to change after a clean install'
description: 'Set up Windows 11 again after a clean install: show file extensions, get the classic right-click menu back, and undo changes safely.'
summary: 'Useful settings to put back, including the classic right-click menu, and how to undo them.'
topic: reinstall
updated: 2026-12-01
order: 5
---

**Install Windows updates and any drivers you need first. Then change only the settings you want.**
These are personal choices, not required fixes. They are not guaranteed to make your PC faster, and
Windows updates can change how they work.

## Useful settings to check

- Show file extensions and, if you need them, hidden files.
- Make File Explorer open to **This PC**.
- Choose light or dark mode, and where the taskbar icons go.
- Turn off tips and suggestions you do not want.
- Add **End task** to the taskbar's right-click menu, if your version of Windows offers it.

You can change many of these in Windows Settings or File Explorer, which is the best place to start.

## Get the classic right-click menu back in Windows 11

To open the full menu just once, choose **Show more options** or press **Shift+F10**.

This registry change makes the full menu the default for your Windows account. It uses a setting
Microsoft does not offer in Windows Settings, so an update may stop it working:

```powershell
reg add "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\InprocServer32" /ve /f
```

Sign out and back in to see the change. To undo it, run this command, then sign out and back in again:

```powershell
reg delete "HKCU\Software\Classes\CLSID\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}" /f
```

The undo command removes that whole key, so do not use it if something else on your PC put settings
there. Editing the wrong registry key can cause problems.

## Make changes you can undo in CTRL+Z

The **Tweaks** page in [CTRL+Z](/download) has fifteen optional settings, including the classic menu
on Windows 11. They apply only to your Windows account and do not need administrator rights. Before
changing a setting, CTRL+Z saves the old value so **Undo** can put it back. If it could not restore
the old value exactly, it leaves the setting alone.

Your profile remembers the tweaks you applied. On the new installation, CTRL+Z can offer them again,
but it changes nothing until you choose to apply them.

Next, [reinstall your apps](/guides/reinstall-apps-after-clean-windows-install).

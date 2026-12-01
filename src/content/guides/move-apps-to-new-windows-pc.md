---
title: 'How to move apps to a new Windows PC'
description: 'Set up a new Windows 10 or 11 PC with your apps. Reinstall them from a saved list, move your browser profiles, and see what needs its own plan.'
summary: 'Reinstall your apps on the new PC from a saved list instead of copying their folders.'
topic: reinstall
updated: 2026-12-01
order: 4
---

**For most apps, the safest way is to save a list on the old PC and install fresh copies on the new
one.** Copying an app's folder can miss its registry entries, services and shared files. A list does
not bring across app settings, licences or data, so plan for those separately.

## On the old PC

1. Scan the PC with [CTRL+Z](/download) and choose the apps you want.
2. Fix anything it could not match. Add other apps from GitHub, a direct link or an installer file.
3. Use **My Apps → Export**. It points out anything that needs attention on the new PC.
4. Copy the exported file and any local installers to a USB drive. If an installer will be in a
   different folder on the new PC, update its path there.
5. [Back up your browser profiles](/guides/back-up-browser-profiles-before-reinstalling-windows) if
   sync does not cover what you need.
6. Copy your documents and app data separately, and make sure you can get to your passwords.

## On the new PC

1. Install CTRL+Z and open the exported file.
2. Look through the app list and the preview. For safety, commands set to run after an app installs
   stay blocked in imported profiles until you review them.
3. Run a dry run to check the sources, then start the install.
4. Open your apps, sign in, and check their settings and data before you wipe the old PC.

If one PC is x64 and the other is ARM64, check that each app has a version that works on the new one.
CTRL+Z itself has had native ARM64 builds since version 1.6.

## If you need to move the installed apps themselves

CTRL+Z is not a PC migration tool, so it does not copy installed apps with their settings and data. If
an app cannot be reinstalled, for example because you no longer have the installer, ask the company
that made it or try a dedicated migration tool. Keep the old PC until everything works.

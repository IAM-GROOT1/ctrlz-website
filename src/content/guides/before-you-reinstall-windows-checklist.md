---
title: Checklist before you reinstall Windows
description: What to back up before you wipe your PC for a clean Windows install, including files, recovery keys, passwords, browser profiles, game saves and apps.
summary: What to save before you wipe the PC, and what is easy to forget.
topic: reinstall
updated: 2026-12-01
order: 0
---

**Before a clean install, copy your files to another drive, check that you can open the copies, and
make sure you can get to your passwords and recovery keys without this PC.** A clean install can
erase your files, and some of them may be impossible to get back.

## Files

- Desktop, Documents, Downloads, Pictures, Videos and Music.
- Other folders and drives you use. If you will erase or repartition a drive, copy everything on it.
- Cloud files. Check on the service's website that they have uploaded, not just on this PC.
- Game saves. Not every game keeps them in the cloud.
- For developers: code you have not pushed, `~/.ssh`, `.gitconfig`, `.env` files and files inside WSL.

Open a few of the copies on another device before you go on.

## Accounts and keys

- Your password manager or browser passwords. Check that you can get to them on another device.
- Two-factor recovery codes, plus another way to sign in if this PC is one of your sign-in devices.
- Your BitLocker recovery key, if a drive is encrypted.
- Licence keys. Deactivate software that limits how many PCs can use it.
- Wi-Fi passwords. Keep your network driver handy too, in case Windows does not include it.

## Browsers and apps

- [Back up your browser profiles](/guides/back-up-browser-profiles-before-reinstalling-windows) if
  sync does not cover what you need.
- [Save a list of your apps](/guides/reinstall-apps-after-clean-windows-install).
- Export settings from the apps you rely on. An app list does not include them.

## Let CTRL+Z double-check

The **Ready to wipe** page in [CTRL+Z](/download) is a free, read-only check. It reports:

- the size of your personal folders and other fixed drives
- game launchers and common game-save folders
- developer files it finds
- the age of your browser backups

It also lists things only you can confirm, such as your password export and recovery keys. This check
does not change your files or use the network. It is a reminder, not a backup, and it cannot find
everything, so check your own copies too.

## Last check before you wipe

Your backups should be on a drive you can unplug. Unplug it before you start, so you cannot erase it
by mistake. If you still need a file or a key that exists only on this PC, stop and copy it first.

---
title: 'How to back up Zen Browser, including Spaces'
description: 'Back up a Zen Browser profile on Windows, including Spaces, pinned tabs and folders, and see what CTRL+Z 1.6 does not include.'
summary: 'Keep your Spaces and pinned tabs. CTRL+Z 1.6 does not back them up, so use the manual steps.'
topic: browsers
updated: 2026-12-01
order: 21
---

**To keep your Zen Spaces, close Zen and copy your whole profile folder to another drive. On Zen 1.18
and later, check that the copy includes `zen-sessions.jsonlz4`.** Do not wipe the PC until you have
checked the copy.

> **CTRL+Z 1.6 does not back up `zen-sessions.jsonlz4` or the `zen-sessions-backup` folder.** Do
> not rely on it to save Zen Spaces, pinned tabs or folders. Its **Verify** button cannot find files
> that were never added to the backup.

## Copy the whole profile

1. In Zen, open `about:profiles`. Find the profile in use and open its **Root Directory**. If you use
   more than one profile, repeat these steps for each one.
2. Close Zen completely. Check in Task Manager that it is not still running.
3. Copy the entire profile folder to another drive.
4. On Zen 1.18 or later, check that the copy includes `zen-sessions.jsonlz4`, and the
   `zen-sessions-backup` folder if you have one. Older versions use `sessionstore.jsonlz4` and
   `sessionstore-backups`.

**Keep this copy private.** Unlike a CTRL+Z backup, it can include saved passwords, cookies and
browsing history. Keep it on an encrypted drive if you can. Keep a separate backup of your passwords
too.

## Restore the profile

1. Install Zen, using the same version or a newer one. Open it once, then close it.
2. Copy your saved profile folder to the new PC, but keep the original backup unchanged.
3. Open `about:profiles`, choose **Create a New Profile**, and use **Choose Folder** to select the
   copied folder. This leaves the profile Zen made for you unchanged.
4. Start Zen with that profile, then check your Spaces, pinned tabs, folders and extensions. Keep the
   original backup until everything is there.

If only your session is missing, follow
[Zen's official session recovery steps](https://docs.zen-browser.app/user-manual/window-sync). They
vary by version. Make a fresh copy of the whole profile before you replace any files.

## When to use CTRL+Z with Zen

[CTRL+Z](/download) can back up Zen history, bookmarks and preferences, as well as extensions and their
data. It leaves out saved passwords and cookies. That can be useful **as well as** the manual copy
above, but it does not replace it if you use Spaces.

For other browsers, see
[how to back up browser profiles](/guides/back-up-browser-profiles-before-reinstalling-windows).

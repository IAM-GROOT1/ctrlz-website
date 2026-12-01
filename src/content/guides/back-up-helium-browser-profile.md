---
title: 'How to back up Helium Browser without sync'
description: 'Back up and restore Helium Browser profiles on Windows without sync, including tabs, bookmarks and extensions, but not passwords or cookies.'
summary: 'Make an offline backup of your Helium profiles, and know what it leaves out.'
topic: browsers
updated: 2026-12-01
order: 22
---

**Use [CTRL+Z](/download) to make a Helium backup you can restore on the same PC after a clean install,
or on a new one.** It is a one-time backup, so it does not keep two PCs in sync. It does not include
saved passwords or cookies.

Helium is still changing, so check [its official website](https://helium.computer/) to see whether it
has sync. Even if it does, an offline backup can still be useful.

## Back up Helium

1. Make sure you can get to your passwords another way. A Helium backup will not include them.
2. In CTRL+Z, open **Browsers** and choose Helium and the profiles you want. If it is not found, add
   its profile folder yourself. You can find it on Helium's `chrome://version` page, next to
   **Profile Path**. Use the folder above the individual profile, normally called **User Data**.
3. Close Helium when asked, then create the backup. You can protect it with a password.
4. Run **Verify**, then copy the ZIP file to another drive.

The backup covers tabs and sessions, history, bookmarks, extensions and their data, preferences and
site permissions. Some extensions may need you to sign in or set them up again. Even without saved
passwords, your history and extension data can be private, so keep the backup safe.

## Restore Helium

1. Install Helium from its official website. Open it once, then close it.
2. In CTRL+Z, open the backup, choose the profiles you want, and select Helium as the browser to
   restore to.
3. Choose **restore as new profiles**. This is safer than merging them into profiles you already use.
4. Open Helium and check your tabs, bookmarks and extensions. Keep the backup until everything works.

Using another Chromium browser as well? See the
[browser profile backup guide](/guides/back-up-browser-profiles-before-reinstalling-windows).

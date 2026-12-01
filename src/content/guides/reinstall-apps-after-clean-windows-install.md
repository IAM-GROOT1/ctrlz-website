---
title: How to reinstall all your apps after a clean Windows install
description: Save a list of your Windows apps before a clean install and reinstall them afterwards. Compares winget export, Ninite, UniGetUI and CTRL+Z.
summary: Save the list before you wipe, then reinstall it in one go. Includes when the built-in tools are enough.
updated: 2026-12-01
order: 1
---

**Save a list of your installed apps before you wipe the PC, then give that list to a tool that can
install from it.** If winget has all your apps, its built-in `export` and `import` commands are
enough. If some of them come from GitHub, a website or an installer file, or you also want your
browser profiles back, [CTRL+Z](/download) covers those too.

## Option 1: winget export and import

winget is Microsoft's command-line package manager. On the old installation, save the list:

```powershell
winget export -o apps.json
```

Copy `apps.json` to a USB drive or another PC. On the new installation, run:

```powershell
winget import -i apps.json
```

By default, this installs the latest versions. Use `--include-versions` when exporting to record the
current ones. winget can only reinstall packages that its sources offer, so read the export output
and write down anything it leaves out. Microsoft documents both commands:
[export](https://learn.microsoft.com/windows/package-manager/winget/export) and
[import](https://learn.microsoft.com/windows/package-manager/winget/import).

## Option 2: CTRL+Z

CTRL+Z is a free, open-source Windows app made for this job.

1. **Scan.** On the old installation, it looks for apps through winget, the Windows registry and the
   Microsoft Store, and matches them to winget packages. Anything it cannot match with confidence is
   listed for you to fix.
2. **Choose.** Untick what you no longer want. Add apps that winget does not have from a GitHub
   release, a direct download link or an installer file you already have.
3. **Export.** Save the profile, a readable JSON file, somewhere the wipe will not touch. If it uses
   local installer files, copy those too.
4. **Install.** On the new installation, open the profile and check the preview. A dry run can check
   that each source still exists without installing anything. Then start the queue. If one app
   fails, the rest continue, and the queue can resume after a reboot.

Already have a list? CTRL+Z can import one from winget, Scoop or Chocolatey.

## Which tool should you use?

| Tool                                                 | A good choice when                                                            | Worth knowing                                                                             |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| winget export/import                                 | Your apps are in winget and you are happy to use a terminal                   | It only covers packages from winget's sources                                             |
| [Ninite](https://ninite.com)                         | You want a quick set of popular apps                                          | You pick from the apps on its website                                                     |
| [UniGetUI](https://github.com/marticliment/UniGetUI) | You want to manage packages every day, from several package managers          | It can export and import package lists and back up your list of packages                  |
| [CTRL+Z](/download)                                  | You are preparing for a clean install and want apps and browser profiles back | Its builds are not code-signed, so Windows may warn you or Smart App Control may block it |

We make CTRL+Z, so weigh our comparison with that in mind. The other tools were checked against
their official pages on 1 December 2026.

## What an app list does not save

None of these lists is a full backup. Back up your documents separately, and save your licence keys
and passwords. Reinstalling an app does not bring back its settings, and CTRL+Z does not back up
general app settings. Work through the
[checklist before you reinstall Windows](/guides/before-you-reinstall-windows-checklist) first.

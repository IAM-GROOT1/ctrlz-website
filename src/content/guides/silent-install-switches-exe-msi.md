---
title: 'Silent install switches for EXE and MSI files'
description: 'Common silent install switches for Inno Setup, NSIS, MSI, InstallShield, Squirrel and WiX Burn on Windows, and how to test them safely.'
summary: 'The usual switches for each type of installer, and why to test them first.'
topic: apps
updated: 2026-12-01
order: 11
---

**There is no single silent switch for every EXE. It depends on the tool that built the installer.**
Most MSI files work with `/qn`. For an EXE, check the app maker's instructions first, then find out
which tool built it.

## Common switches

| Installer type | Usual switches                                  |
| -------------- | ----------------------------------------------- |
| MSI            | `/qn /norestart`                                |
| Inno Setup     | `/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP-` |
| NSIS           | `/S`                                            |
| InstallShield  | `/s /v"/qn"`                                    |
| WiX Burn       | `/quiet /norestart`                             |
| Squirrel       | `--silent`                                      |

These are common defaults, not guarantees, because app makers can change how their installer works.
The official references are
[msiexec](https://learn.microsoft.com/windows-server/administration/windows-commands/msiexec) for
MSI, [Inno Setup](https://jrsoftware.org/ishelp/topic_setupcmdline.htm) and
[NSIS](https://nsis.sourceforge.io/Docs/Chapter3.html).

MSI files are run by `msiexec`:

```powershell
msiexec /i example.msi /qn /norestart
```

## Before you run one

- **Only use installers you trust.** A silent install hides the screens that would show what it does.
- **Use the right capital letters.** For NSIS, use a capital `/S`.
- **Watch for restarts.** Without `/NORESTART`, a very silent Inno Setup install can restart the PC
  without asking.
- **Expect permission prompts.** A silent switch does not give an installer administrator rights.
- **Test it** on a spare PC or virtual machine. A test really does install the app.

## Let CTRL+Z suggest the switches

[CTRL+Z](/download) can recognise the installer types in the table, as well as MSIX packages. It
suggests switches, shows the command before it runs and can run a real test install. If it cannot
recognise an EXE, treat its suggestion as a guess and check the app maker's instructions.

You can then add the app to a list and
[install it with the others](/guides/install-multiple-programs-at-once-windows).

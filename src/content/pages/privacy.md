---
title: Privacy
description: What CTRL+Z sends over the network, what it stores on your PC, and what this website does not do.
---

CTRL+Z is local-first. There is no account, no telemetry, no analytics, no crash reporting and no
cloud service. Your app list and browser archives stay on your machine unless you move them
yourself.

## What the app sends over the network

By default, CTRL+Z checks GitHub for its own updates when it starts. The other requests happen when
you use the feature that needs them.

| When                                            | Where                                                     | Why                                                |
| ----------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------- |
| You scan or install a winget app                | Microsoft's winget sources and the vendor's download host | winget resolves and downloads the package          |
| winget is missing or outdated                   | `aka.ms` and Microsoft's App Installer download           | bootstrap App Installer so winget can run          |
| You add or install an app from a GitHub release | `api.github.com` and `github.com`                         | resolve the latest release asset, then download it |
| You open or refresh the app catalogue           | `raw.githubusercontent.com`                               | fetch the public WinUtil catalogue                 |
| You add an app with a direct URL                | The host you entered                                      | download the installer                             |
| An installer you run downloads its own updates  | The vendor's servers                                      | that is the installer, not CTRL+Z                  |

CTRL+Z asks GitHub's public API whether a newer version of itself exists, and downloads an update
from GitHub if you choose to install it. Those requests carry no token and no identifier, and the app
never contacts this website. To stop the automatic check, turn off _Check for updates automatically_
under Settings → Updates. The Updates page also asks winget and GitHub about newer versions of your
apps.

Anonymous GitHub API requests are limited to 60 per hour per IP address; setting a `GITHUB_TOKEN`
environment variable raises that limit if you use GitHub sources heavily.

## What is stored on your PC

- Profile JSON files, wherever you save them.
- Install state, logs and settings under `%LOCALAPPDATA%\CTRL+Z` — or beside the exe in `Data\` when
  `portable.flag` is present.
- Browser archives, as ZIP files, optionally encrypted with AES-256.

Logs record app names, installer commands and errors. They do not record credentials, and the app
excludes password and cookie stores from archives by design. You can open the log folder from
Settings and delete anything you like.

## What this website does

- No cookies, no tracking pixels and no advertising or cross-site tracking.
- Visits are counted with Cloudflare Web Analytics, which is cookieless: it records page views,
  referrers, browser and country, does not fingerprint you, and does not follow you to other sites.
- Fonts are served from this domain, not a font CDN.
- Ko-fi links are plain links. This site loads nothing from Ko-fi, and if you follow one, Ko-fi's own
  privacy policy applies there.
- The download page asks `api.github.com` for the latest release so it can show a newer version.
  That request comes from your browser, is the same anonymous request anyone can make, and is
  skipped if it fails.
- This site is hosted on Cloudflare Workers, which keeps standard request logs for security and
  operations, as any web host does.

## If a Pro tier ever exists

There is no paid tier today. If one is introduced, this page will list exactly what a licence check
sends, to which service, and how often — before any build that includes it ships.

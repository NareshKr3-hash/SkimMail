# SkimMail for Windows

See which senders fill your inbox, compare message counts with estimated storage and organize whole groups at once.

## [Get SkimMail from the Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W)

Free for Windows x64 · Portable preview 1.0.6.0 · [Release notes](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.6.0)

Prefer a portable copy? Download [SkimMail.exe](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.6.0/SkimMail.exe) or the [ZIP with guide](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.6.0/SkimMail-Windows-x64.zip). Both portable downloads are unsigned and require .NET Framework 4.8.

> **Google has not verified SkimMail or its Gmail permissions.** Google may warn you or block access. To explore without connecting an account, [download the practice inbox](https://nareshkr3-hash.github.io/SkimMail/SkimMail-sample.mbox) and choose **Open MBOX file**. Its 120 messages are fictional.

[Website](https://nareshkr3-hash.github.io/SkimMail/) · [46-second privacy video on YouTube](https://youtu.be/17uejyF5HNM) · [Transcript](https://nareshkr3-hash.github.io/SkimMail/#video) · [Privacy](https://nareshkr3-hash.github.io/SkimMail/privacy.html) · [Terms](https://nareshkr3-hash.github.io/SkimMail/terms.html)

![SkimMail showing a map and sender rankings for 37,281 simulated messages](mailbox-preview.png)

## Get started

1. Install SkimMail from the [Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W) and open it from the Windows Start menu.
2. Open a local MBOX archive to explore offline, or connect one Gmail account. MBOX actions are simulated in memory. Your source file stays unchanged.

**Switching between the Store and portable versions?** Each keeps its own local cache, PIN and pending edits. Review pending edits in the old app, then right-click its tray icon and choose **Exit SkimMail**. Sign in again and set up a PIN in the new app.

<details>
<summary>Verify and run the portable EXE or ZIP</summary>

In PowerShell, run `Get-FileHash .\SkimMail.exe` or `Get-FileHash .\SkimMail-Windows-x64.zip` from your download folder. Compare the SHA-256 result below.

| File | SHA-256 |
| --- | --- |
| SkimMail.exe | `77E4C4A43E77DE7E5DEE725F45EC1602F0505083BD60B9F83BC7FAA03317C912` |
| SkimMail-Windows-x64.zip | `16DD15ED00E6F610B29469AF22391102A484D53D986B786A7C0C2CE48B4CFE86` |

For the ZIP, choose **Extract All** first. Open **SkimMail.exe** directly. Windows may warn about the unsigned publisher. Only run a copy you trust.

The [Releases page](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.6.0) hosts the portable files. The Code menu downloads the website files.
</details>

## Connect Gmail

![Welcome screen with Google sign-in, optional edits and offline access](welcome.png)

1. In 1.0.6.0, **Include Gmail edits at sign-in** is selected by default. Clear it for read-only access. Choose **Sign in with Google**. A previously read-only account needs Google approval once to enable editing. Review the requested permission in your browser. No Cloud project, API key or client file is required.
2. After sign-in, create a **4- or 6-digit SkimMail PIN**. We recommend six random digits. Windows Hello is optional. Canceling setup stops the scan.
3. On later visits, choose **Unlock and sync**. Use your PIN or Windows Hello. Editing an unlocked mailbox does not prompt for a PIN or open Google sign-in. Older versions without a saved grant, expired permissions and revoked access can require a new sign-in.

## Explore while mail loads

- **Sync starts on.** Large mailboxes can take time. Browse the first results while the scan continues. Encrypted checkpoints let you resume. SkimMail checks for changes about once a minute while connected. **Sync now** requests an earlier check.
- Compare **Messages** with **Storage**. Group by sender, type, domain or year. Click a block to filter. Group actions cover only loaded messages matching your filters at that moment. Categories and sizes are estimates.
- Right-click a block to star, unstar, archive, move to a label or delete. Move adds the destination label and removes Inbox. Delete moves messages to Gmail Trash. You can also select individual rows.
- Switch between [light](welcome.png) and [dark](welcome-dark.png) modes. Choose Manrope + Inter, Inter or Georgia + Inter on the welcome screen.

## Control when changes reach Gmail

**With Sync on and edit permission, new edits can apply automatically after a 30-second Undo window in 1.0.6.0 (10 seconds in 1.0.5.0), even in the tray.** Another action restarts the timer. Choose **Undo** for the last action or **Cancel queued** for the entire countdown batch. Trash requires separate confirmation. Try a single noncritical message first.

In 1.0.6.0, the Sync button is green when on and red when off. A green border means Gmail editing is on. A yellow border means editing is paused or unavailable. Pausing edits lets you keep incoming sync on.

Turn **Sync off** before staging edits for manual review. This pauses incoming checks and automatic sends. Requests already in progress can finish. Earlier pending edits stay in **Review** when sync resumes. Without edit permission, changes stay local.

Manual Apply covers the **entire queue across filters**. Discard unwanted changes first. Undo only works before sending. A stopped batch may be partly applied. If an item has changed or disappeared, check Gmail, discard stale edits and sync before trying again.

## Privacy and the system tray

The scan reads your account address, sender, subject, dates, mailing list ID, labels, message and history IDs and estimated sizes. It skips bodies and attachments. Gmail edit permission also allows reading and sending mail. SkimMail has no send or permanent-delete feature. The app connects directly to Google with no SkimMail server, analytics or AI processing.

Windows encrypts the Gmail index, pending edits and Google refresh token locally. Short-lived access tokens stay in memory. The portable app uses `%LOCALAPPDATA%\MailAtlas`. Use **Settings** to change your PIN, open saved mail offline or erase local Gmail data.

Closing the connected dashboard or leaving it idle for five minutes hides it in the tray. Sync can still run and the session key stays in memory. Double-click the icon to unlock. Use **Lock & exit** to end the session. Choose **Log out** to forget the stored sign-in and lock the protected cache while keeping pending changes. You can also remove the grant in [Google Account connections](https://myaccount.google.com/connections).

**Three consecutive wrong SkimMail PINs or seven days without unlocking trigger local cleanup.** This removes the index, pending edits, PIN record and saved refresh token. Background sync never extends the deadline. Windows schedules cleanup even when SkimMail is closed. A sleeping, powered-off or signed-out PC can delay it. Gmail, backups and source archives stay intact.

[Contact support](mailto:nk4556@gmail.com) with your Windows version and the step that failed. Keep messages, PINs, tokens, sign-in links and mailbox screenshots private.

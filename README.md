# SkimMail for Windows

See which senders take up the most space in Gmail or a local MBOX archive. Switch the map between message counts and estimated sizes, then organize a group with a right-click.

## [Get SkimMail from the Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W)

Free for Windows x64 · Portable preview 1.0.14.0 · [Release notes](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.14.0)

**For the new storage dashboard, use the 1.0.14.0 portable preview.** The Store version updates separately. Download [SkimMail.exe](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.14.0/SkimMail.exe) or the [ZIP with guide](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.14.0/SkimMail-Windows-x64.zip). Both portable downloads are unsigned and require .NET Framework 4.8.

> **Google has not verified SkimMail or its Gmail permissions.** Google may warn you or block access. To explore without connecting an account, [download the practice inbox](https://nareshkr3-hash.github.io/SkimMail/SkimMail-sample.mbox) and choose **Open MBOX file**. Its 120 messages are fictional.

[Website](https://nareshkr3-hash.github.io/SkimMail/) · [46-second privacy video on YouTube](https://youtu.be/17uejyF5HNM) · [Transcript](https://nareshkr3-hash.github.io/SkimMail/#video) · [Privacy](https://nareshkr3-hash.github.io/SkimMail/privacy.html) · [Terms](https://nareshkr3-hash.github.io/SkimMail/terms.html)

## What’s new in the portable preview

- **Google storage, at a glance.** The optional header shows Gmail usage, other Google services, available space and your total limit. It stays fixed while you filter your mailbox.
- **A map with two views.** Choose **Messages** for counts or **Storage** for estimated sizes on the tiles. Hover over a small tile to see both. The folder summary shows counts only.
- **More room for mail.** Drag the dividers to resize the map, rankings, folders and message list. Press **Ctrl+B** to collapse the sidebar to icons. Double-click a divider or choose **Reset layout** to restore the default sizes.

![Storage view with simulated Google quota, group sizes and a counts-only folder summary](mailbox-storage.png)

Compare the same simulated mailbox in [Messages](mailbox-preview.png) and [Storage](mailbox-storage.png), or see the [dark theme](mailbox-storage-dark.png).

## Get started

1. Install SkimMail from the [Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W) and open it from the Windows Start menu.
2. Open a local MBOX archive to explore offline, or connect one Gmail account. MBOX actions are simulated in memory. Your source file stays unchanged.

**Upgrading?** Right-click the older version’s tray icon and choose **Exit SkimMail** first. Closing the window keeps it running. The single-instance check is shared by Store and portable builds from 1.0.8.0 onward.

**Switching between the Store and portable versions?** Each keeps its own local cache, PIN and pending edits. Review pending edits in the old app, then right-click its tray icon and choose **Exit SkimMail**. Sign in again and set up a PIN in the new app.

<details>
<summary>Verify and run the portable EXE or ZIP</summary>

In PowerShell, run `Get-FileHash .\SkimMail.exe` or `Get-FileHash .\SkimMail-Windows-x64.zip` from your download folder. Compare the SHA-256 result below.

| File | SHA-256 |
| --- | --- |
| SkimMail.exe | `0B00A5B09E21D18607D84D3EB38D3E32FC90F8C16A72A7F88C9BC2EF9E12DB44` |
| SkimMail-Windows-x64.zip | `5FFEEC415BD035CD3DB96908B8B570B8477301D0C4A3675820B05F4301D58B01` |

For the ZIP, choose **Extract All** first. Open **SkimMail.exe** directly. Windows may warn about the unsigned publisher. Only run a copy you trust.

The [Releases page](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.14.0) hosts the portable files. The Code menu downloads the website files.
</details>

## Connect Gmail

![Welcome screen with Google sign-in, optional edits and offline access](welcome.png)

1. **Include Gmail edits at sign-in** is selected by default. Clear it for read-only access. Choose **Sign in with Google**. A previously read-only account needs Google approval once to enable editing. Review the requested permission in your browser. No Cloud project, API key or client file is required.
2. After sign-in, create a **4- or 6-digit SkimMail PIN**. We recommend six random digits. Windows Hello is optional. Canceling setup stops the scan.
3. On later visits, choose **Unlock and sync**. Use your PIN or Windows Hello. Editing an unlocked mailbox does not prompt for a PIN or open Google sign-in. Older versions without a saved grant, expired permissions and revoked access can require a new sign-in.

## Show Google storage in 1.0.14.0

**First sign-in** — Check **Show Google storage at sign-in** before opening the browser. It starts unchecked. You can skip it and still use Gmail.

**Already connected** — Choose **Unlock and sync**, turn on Sync and click the storage figures in the header. Choose **Connect Google storage** and approve the request with the same Google account. Let any pending countdown finish or cancel it first.

This uses the Google Drive API’s app data folder permission (`drive.appdata`). SkimMail requests only quota figures, keeps them in memory and does not list, read or write your Drive files. The header refreshes about every five minutes during sync or when you choose **Sync now**.

- **Available** is the space left after usage across all Google services. If Google omits a Gmail breakdown, Gmail shows a dash and **All used** shows combined usage.
- **Indexed est.** estimates the messages loaded on this PC. The map also uses message size estimates, so its totals can differ from Google's figures. For MBOX files the header compares the filtered selection with the whole archive.

## Explore while mail loads

- **Sync starts on.** Large mailboxes can take time. Browse the first results while the scan continues. Encrypted checkpoints let you resume. SkimMail checks for changes about once a minute while connected. **Sync now** requests an earlier check.
- Compare **Messages** with **Storage**. Group by sender, type, domain, year or Gmail label. Click a block to filter. Group actions cover only loaded messages matching your filters at that moment. Categories and tile sizes are estimates. To read a message body or check an attachment before acting, open it in Gmail.
- Right-click a block to star, unstar, archive, label, move or delete. Delete moves messages to Gmail Trash after confirmation. You can also select individual rows.
- Switch between [light](welcome.png) and [dark](welcome-dark.png) modes. Choose Manrope + Inter, Inter or Georgia + Inter on the welcome screen.

## Organize Gmail folders and labels

Choose a parent folder to include all nested labels. Group the map by **Label** to see shared combinations such as **Travel + Work**. Messages shared by a parent and child count once in the parent. Sidebar folders can overlap, so use **All mail** for the overall count. **No label** means a message has no custom label. The map combines smaller groups into **Other combinations** when there are more than 120 combinations.

| Action | What happens in Gmail |
| --- | --- |
| **Add label** | Adds the label and keeps Inbox and existing labels. |
| **Move to** a label | Adds the label and removes Inbox. Other labels stay. |
| **Archive** | Removes Inbox and preserves labels. |
| **Delete label** | Removes the label from every message, including those still loading. Emails stay in Gmail. |

Hover over a message’s **Labels** cell to see all its labels. To manage folders, enable **Sync** and **Gmail edits** and finish any queued message batch. Click **+** to create a label, or right-click a label to create a nested label, rename it or delete it. Use a slash between levels, as in `Travel/Flights`.

Folder changes have a separate 30-second countdown. Use **Undo** or **Cancel queued** to stop one. Deleting a label requires confirmation and becomes permanent once applied. Turning off Sync or edits, logging out or exiting cancels an unsent folder change. Closing to the tray allows it to continue. MBOX actions remain simulated.

## Control when changes reach Gmail

**With Sync on and edit permission, new edits can apply automatically after a 30-second Undo window even in the tray.** Another action restarts the timer. Choose **Undo** for the last action or **Cancel queued** for the entire countdown batch. Trash requires separate confirmation. Try a single noncritical message first.

The Sync button is green when on and red when off. A green border means Gmail editing is on. A yellow border means editing is paused or unavailable. Pausing edits lets you keep incoming sync on.

Turn **Sync off** before staging edits for manual review. This pauses incoming checks and automatic sends. Requests already in progress can finish. Earlier pending edits stay in **Review** when sync resumes. Without edit permission, changes stay local.

Manual Apply covers the **entire queue across filters**. Discard unwanted changes first. Undo only works before sending. A stopped batch may be partly applied. If an item has changed or disappeared, check Gmail, discard stale edits and sync before trying again.

## Privacy and the system tray

The scan reads your account address, sender, subject, dates, mailing list ID, labels, message and history IDs and estimated sizes. It skips bodies and attachments. Gmail edit permission also allows reading and sending mail. SkimMail cannot send mail or permanently delete messages through its interface. The app connects directly to Google with no SkimMail server, analytics or AI processing. Both downloads include the shared desktop OAuth registration. It can be extracted and used to identify another client as SkimMail, but cannot grant mailbox access on its own.

Windows encrypts the Gmail index, pending edits and Google refresh token locally. Short-lived access tokens stay in memory. The portable app uses `%LOCALAPPDATA%\MailAtlas`. Use **Settings** to change your PIN, open saved mail offline or erase local Gmail data.

Closing the connected dashboard or leaving it idle for five minutes hides it in the tray. Sync can still run and the session key stays in memory. Double-click the icon to unlock. Use **Lock & exit** to end the session. Choose **Log out** to forget the stored sign-in and lock the protected cache while keeping pending changes. You can also remove the grant in [Google Account connections](https://myaccount.google.com/connections).

**Three consecutive wrong SkimMail PINs or seven days without unlocking trigger local cleanup.** This removes the index, pending edits, PIN record and saved refresh token. Background sync never extends the deadline. Windows schedules cleanup even when SkimMail is closed. A sleeping, powered-off or signed-out PC can delay it. Gmail, backups and source archives stay intact.

[Contact support](mailto:nk4556@gmail.com) with your Windows version and the step that failed. Keep messages, PINs, tokens, sign-in links and mailbox screenshots private.

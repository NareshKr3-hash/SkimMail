# SkimMail Lite and SkimMail for Windows

**SkimMail Lite** is for organizing your mailbox. **SkimMail** is the full version in development, with the same management tools plus reading, attachment previews and sending. [Preview the full version](https://nareshkr3-hash.github.io/SkimMail/#reading).

## SkimMail Lite · Available now

**[Get SkimMail Lite from the Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W)** · Free for Windows x64

See which senders take up the most space in Gmail or a local MBOX archive. Right-click a group to label, star, move, archive or trash messages. Lite has no reader or composer. Keep reading and sending mail in Gmail.

The Store listing, Windows Start menu and Google sign-in screen still show **SkimMail**. The current public downloads are **SkimMail Lite**.

**Portable downloads** · [Download EXE](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.14.0/SkimMail.exe) · [ZIP with guide](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.0.14.0/SkimMail-Windows-x64.zip) · [Release notes](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.14.0)

The portable edition of SkimMail Lite includes optional Google storage totals. Both files are unsigned previews and require .NET Framework 4.8. The Store updates separately.

> **Google has not verified SkimMail or its Gmail permissions.** Google may warn you or block access. To explore without connecting an account, [download the practice inbox](https://nareshkr3-hash.github.io/SkimMail/SkimMail-sample.mbox) and choose **Open MBOX file**. Its 120 messages are fictional.

[Website](https://nareshkr3-hash.github.io/SkimMail/) · [46-second privacy video on YouTube](https://youtu.be/17uejyF5HNM) · [Transcript](https://nareshkr3-hash.github.io/SkimMail/#video) · [Privacy](https://nareshkr3-hash.github.io/SkimMail/privacy.html) · [Terms](https://nareshkr3-hash.github.io/SkimMail/terms.html)

## Explore the mailbox map in SkimMail Lite

- **Google storage, at a glance.** The optional header shows Gmail usage, other Google services, available space and your total limit. It stays fixed while you filter your mailbox.
- **A map with two views.** Choose **Messages** for counts or **Storage** for estimated sizes on the tiles. Hover over a small tile to see both. The folder summary shows counts only.
- **More room for mail.** Drag the dividers to resize the map, rankings, folders and message list. Press **Ctrl+B** to collapse the sidebar to icons. Double-click a divider or choose **Reset layout** to restore the default sizes.

![Storage view with simulated Google quota, group sizes and a counts-only folder summary](mailbox-storage.png)

Compare the same simulated mailbox in [Messages](mailbox-preview.png) and [Storage](mailbox-storage.png), or see the [dark theme](mailbox-storage-dark.png).

## SkimMail · Full version in development

**SkimMail 2.0.1.0 is in local testing.** Try the [interactive comparison](https://nareshkr3-hash.github.io/SkimMail/#reading) to see Manage mode and Reading mode with a fictional mailbox. For mailbox management today, [download SkimMail Lite](https://nareshkr3-hash.github.io/SkimMail/#manage).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="v2-read-dark.png">
  <img src="v2-read-light.png" alt="Reading mode in the 2.0 test build, showing a sample flight confirmation with an embedded logo and a hidden external image.">
</picture>

| In the 2.0 test build | How it works |
| --- | --- |
| [Manage mode](v2-manage-light.png) and [Reading mode](v2-read-light.png) | Pull the storage bar down to read and up to manage. Click the arrows or use **Ctrl+H**. The selection and filters stay in place. The app remembers your last mode. |
| Read a message | Select one message, resize the pane or double-click to expand it. Press **Space** for a quick look, **Esc** to return and **Ctrl+M** to toggle the map. Opening a message leaves its read status unchanged. |
| Organize while reading | Mark a message or a whole group read or unread. Star, label, move, archive and Trash work in both modes. The existing review and undo controls apply. |
| Images | Embedded pictures can display automatically. **Show images** contacts external image hosts for this message only. They can learn your IP address and when you opened the mail. Choose **Plain text** to see the text version. |
| Attachments | Preview PDF, PNG and JPEG files up to 8 MiB and text files up to 2 MiB. Use **Save a copy** to keep a file outside the app. |
| Write mail | **Ctrl+N** composes, **Ctrl+R** replies and **Ctrl+Shift+F** forwards text without the original files. Drafts stay in memory and are lost when the editor closes. |

**Sending is immediate.** Choose **Review send**, check the actual recipient and content, then **Keep editing** or **Send now**. The 30-second Undo window only covers mailbox edits. If delivery is uncertain, check Sent in Gmail before retrying.

The background scan still reads metadata. The 2.0 reader uses Gmail’s [modify permission](https://developers.google.com/workspace/gmail/api/auth/scopes) to open the selected message on demand, retrieve files and send confirmed mail. Metadata-only access cannot do this. Opening mail can still contact Gmail with background Sync paused. Message bodies, previews and drafts stay out of the saved index. [How the reader handles your data](https://nareshkr3-hash.github.io/SkimMail/privacy.html#reader)

## Get started with SkimMail Lite

1. Install Lite from the [Microsoft Store](https://apps.microsoft.com/detail/9N8VHPQH3C3W) and open **SkimMail** from the Windows Start menu.
2. Open a local MBOX archive to explore offline, or connect one Gmail account. MBOX actions are simulated in memory. Your source file stays unchanged.

**Upgrading?** Right-click the older version’s tray icon and choose **Exit SkimMail** first. Closing the window keeps it running. The single-instance check is shared by Store and portable builds from 1.0.8.0 onward.

**Switching between the Store and portable versions?** Each keeps its own local cache, PIN and pending edits. Review pending edits in the old app, then right-click its tray icon and choose **Exit SkimMail**. Sign in again and set up a PIN in the new app.

<details>
<summary>Verify and run the portable EXE or ZIP</summary>

These checksums identify **SkimMail Lite 1.0.14.0**. In PowerShell, run `Get-FileHash .\SkimMail.exe` or `Get-FileHash .\SkimMail-Windows-x64.zip` from your download folder. Compare the SHA-256 result below.

| File | SHA-256 |
| --- | --- |
| SkimMail.exe | `0B00A5B09E21D18607D84D3EB38D3E32FC90F8C16A72A7F88C9BC2EF9E12DB44` |
| SkimMail-Windows-x64.zip | `5FFEEC415BD035CD3DB96908B8B570B8477301D0C4A3675820B05F4301D58B01` |

For the ZIP, choose **Extract All** first. Open **SkimMail.exe** directly. Windows may warn about the unsigned publisher. Only run a copy you trust.

The [Releases page](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.0.14.0) hosts the portable files. The Code menu downloads the website files.
</details>

## Connect Gmail to SkimMail Lite

![Welcome screen with Google sign-in, optional edits and offline access](welcome.png)

1. **Include Gmail edits at sign-in** is selected by default. Clear it for metadata-only access. Choose **Sign in with Google**. An account with metadata-only access needs Google approval once to enable editing. Review the requested permission in your browser. No Cloud project, API key or client file is required.
2. After sign-in, create a **4- or 6-digit SkimMail PIN**. We recommend six random digits. Windows Hello is optional. Canceling setup stops the scan.
3. On later visits, choose **Unlock and sync**. Use your PIN or Windows Hello. Editing an unlocked mailbox does not prompt for a PIN or open Google sign-in. Older versions without a saved grant, expired permissions and revoked access can require a new sign-in.

## Show Google storage in SkimMail Lite (EXE or ZIP)

**First sign-in** — Check **Show Google storage at sign-in** before opening the browser. It starts unchecked. You can skip it and still use Gmail.

**Already connected** — Choose **Unlock and sync**, turn on Sync and click the storage figures in the header. Choose **Connect Google storage** and approve the request with the same Google account. Let any pending countdown finish or cancel it first.

This uses the Google Drive API’s app data folder permission (`drive.appdata`). SkimMail Lite requests only quota figures, keeps them in memory and does not list, read or write your Drive files. The header refreshes about every five minutes during sync or when you choose **Sync now**.

- **Available** is the space left after usage across all Google services. If Google omits a Gmail breakdown, Gmail shows a dash and **All used** shows combined usage.
- **Indexed est.** estimates the messages loaded on this PC. The map also uses message size estimates, so its totals can differ from Google's figures. For MBOX files the header compares the filtered selection with the whole archive.

## Explore while mail loads

- **Sync starts on.** Large mailboxes can take time. Browse the first results while the scan continues. Encrypted checkpoints let you resume. SkimMail Lite checks for changes about once a minute while connected. **Sync now** requests an earlier check.
- Compare **Messages** with **Storage**. Group by sender, type, domain, year or Gmail label. Click a block to filter. Group actions cover only loaded messages matching your filters at that moment. Categories and tile sizes are estimates. With Lite, open Gmail to read a message or check an attachment before acting.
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

Turn **Sync off** before staging edits for manual review. This pauses incoming checks and automatic mailbox edits. Requests already in progress can finish. Earlier pending edits stay in **Review** when sync resumes. Without edit permission, changes stay local.

Manual Apply covers the **entire queue across filters**. Discard unwanted changes first. Undo only works before Gmail applies the edit. A stopped batch may be partly applied. If an item has changed or disappeared, check Gmail, discard stale edits and sync before trying again.

## Privacy and the system tray

The scan reads your account address, sender, subject, dates, mailing list ID, labels, message and history IDs and estimated sizes. It skips bodies and attachments. Gmail edit permission also allows reading and sending mail. SkimMail Lite cannot send mail or permanently delete messages. Both editions connect directly to Google for Gmail and storage, with no SkimMail server, analytics or AI processing. In the full version, choosing **Show images** can also contact external image hosts. Both downloads include the shared desktop OAuth registration. It can be extracted and used to identify another client as SkimMail, but cannot grant mailbox access on its own.

Windows encrypts the Gmail index, pending edits and Google refresh token locally. Short-lived access tokens stay in memory. The portable app uses `%LOCALAPPDATA%\MailAtlas`. Use **Settings** to change your PIN, open saved mail offline or erase local Gmail data.

Closing the connected dashboard or leaving it idle for five minutes hides it in the tray. Sync can still run and the session key stays in memory. Double-click the icon to unlock. Use **Lock & exit** to end the session. Choose **Log out** to forget the stored sign-in and lock the protected cache while keeping pending changes. You can also remove the grant in [Google Account connections](https://myaccount.google.com/connections).

**Three consecutive wrong SkimMail PINs or seven days without unlocking trigger local cleanup.** This removes the index, pending edits, PIN record and saved refresh token. Background sync never extends the deadline. Windows schedules cleanup even when SkimMail is closed. A sleeping, powered-off or signed-out PC can delay it. Gmail, backups, source archives and files you saved separately stay intact.

[Contact support](mailto:nk4556@gmail.com) with your Windows version and the step that failed. Keep messages, PINs, tokens, sign-in links and mailbox screenshots private.

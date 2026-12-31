# SkimMail for Windows

Organize Gmail on a map. Find the senders taking up space, apply changes to a group or open a message and reply. Both editions are free for Windows x64.

| Edition | What you can do | Microsoft Store |
| --- | --- | --- |
| **SkimMail Full** | Organize Gmail, read messages, preview attachments and send mail. | [![Get SkimMail Full from the Microsoft Store](microsoft-store.svg)](https://apps.microsoft.com/detail/9NFXCHN4TT8W) |
| **SkimMail Lite** | Organize mail in groups. Keep reading and sending in Gmail. | [![Get SkimMail Lite from the Microsoft Store](microsoft-store.svg)](https://apps.microsoft.com/detail/9N8VHPQH3C3W) |

**Portable alternatives**

- [SkimMail Full EXE · 2.1.0.0](https://github.com/NareshKr3-hash/SkimMail/releases/download/v2.1.0.0/SkimMail.exe) · [Full release notes](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v2.1.0.0)
- [SkimMail Lite EXE · 1.1.0.0](https://github.com/NareshKr3-hash/SkimMail/releases/download/v1.1.0.0/SkimMail.exe) · [Lite release notes](https://github.com/NareshKr3-hash/SkimMail/releases/tag/v1.1.0.0)

Both EXEs are unsigned and require .NET Framework 4.8. **Already installed this edition from the Store?** Open it from Start and update it through the Store. Store updates arrive separately. To switch to a portable EXE, first choose **Lock & exit** in the Store copy. Store and portable profiles have separate sign-ins, PINs and pending changes. GitHub’s source archives contain the website files.

> **Google has not verified SkimMail or its Gmail permissions.** Google may warn you or block access. To explore without connecting an account, [download the practice inbox](https://nareshkr3-hash.github.io/SkimMail/SkimMail-sample.mbox) and choose **Open MBOX file**. Its 120 messages are fictional.

[Website](https://nareshkr3-hash.github.io/SkimMail/) · [Meet SkimMail 2.0](https://nareshkr3-hash.github.io/SkimMail/#video) · [Watch on YouTube](https://youtu.be/3YIaqzb6AM0) · [Privacy](https://nareshkr3-hash.github.io/SkimMail/privacy.html) · [Terms](https://nareshkr3-hash.github.io/SkimMail/terms.html)

## What’s new in Full 2.1.0.0 and Lite 1.1.0.0

These changes are in the [portable downloads](https://nareshkr3-hash.github.io/SkimMail/#portable). Check **Help (?)** for your installed version. The Microsoft Store may still offer an earlier release.

- **Subscription Manager.** Switch from **Mailbox** to **Subscriptions** to see which lists send the most mail each month, compare storage and review unsubscribe options.
- **Background queue.** Keep browsing and add another job while the first group syncs. One status bar shows completed and remaining messages, waiting jobs and the local clock. [See the sample queue](background-queue.png).
- **Two storage views.** With Google storage connected, the full header shows account usage. Click the small meter to switch between used and free space and a breakdown by service.
- **Sync around your initial.** Click the arrows for one check. They rotate during sync. Click **Sync on** or **Sync off** below your name to change automatic syncing.
- **Switch between Store and portable.** You can keep both installed. Exit one before starting the other. Only one copy of an edition can run at a time. Older versions may require exiting both editions first.

![SkimMail Full showing the smaller Gmail, Other and Free storage meter inside the full-width header, with sample data](storage-header.png)

[Explore what’s new on the website](https://nareshkr3-hash.github.io/SkimMail/#whats-new)

## Manage subscriptions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="subscriptions-dark.png">
  <img src="subscriptions-light.png" alt="Subscription Manager with ten sample mailing lists, monthly counts, storage and opt-out availability.">
</picture>

1. Choose **Subscriptions** and select a month. The monthly count changes. Total messages, estimated storage and latest mail still cover all months in your filtered view. Existing mail can take time to appear while Sync checks older headers.
2. To remove mail, choose **Trash mail**. Review the count and any starred messages. The default targets this list across all months in the current view. The wider sender option can include unrelated mail across loaded folders. Messages with pending edits are skipped.
3. To stop future mail, choose **Unsubscribe** if available. Verify the sender and destination first. A link can identify you or unsubscribe you immediately. An email request opens a draft in your mail app for you to send. **Opened** means Windows opened the destination. Only the sender can confirm the result.

Past messages can appear even after you unsubscribe. Unsubscribing leaves existing mail in place. Trashing messages leaves your subscription unchanged. [Privacy details](https://nareshkr3-hash.github.io/SkimMail/privacy.html#subscriptions)

## Profiles, time and screenshots

**Full 2.1.0.0 and Lite 1.1.0.0** can run side by side. Each edition allows one running copy and keeps its own encrypted mailbox, PIN, saved sign-in and pending changes. If both connect to the same Gmail account, changes applied to Gmail will still appear in both.

- **Check your selection.** The Messages toolbar shows how many messages you’ve selected before you act on them.
- **See local time.** Messages and Review use your Windows time zone. Older messages may show only a date until Sync retrieves their timestamps. A 24-hour clock beside **Lock & exit** shows hours, minutes and seconds.
- **Share a screenshot when needed.** In an open mailbox, choose **Settings → Allow screenshots for 60 seconds**. Screen recording and sharing can capture visible mail during that minute. Choose **Stop now** to restore protection early. The PIN dialog stays protected.

[See the selection count and clock in a sample mailbox](portable-selection.png) · [How to update a portable copy](https://nareshkr3-hash.github.io/SkimMail/#upgrade)

## SkimMail Full

[Compare Manage and Reading modes](https://nareshkr3-hash.github.io/SkimMail/#reading) with a fictional mailbox. To use Reading mode, connect Gmail with reading, sending and edits enabled.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="v2-read-dark.png">
  <img src="v2-read-light.png" alt="Reading mode in SkimMail, showing a sample flight confirmation with an embedded logo and a hidden external image.">
</picture>

| Full edition | How it works |
| --- | --- |
| [Manage mode](v2-manage-light.png) and [Reading mode](v2-read-light.png) | Pull the storage bar down to read and up to manage. Click the arrows or use **Ctrl+H**. The selection and filters stay in place. The app remembers your last mode. |
| Read a message | Select one message, resize the pane or double-click to expand it. Press **Space** for a quick look, **Esc** to return and **Ctrl+M** to toggle the map. Opening a message leaves its read status unchanged. |
| Organize while reading | Mark a message or a whole group read or unread. Star, label, move, archive and Trash work in both modes. The existing review and undo controls apply. |
| Images | Embedded pictures can display automatically. **Show images** contacts external image hosts for this message only. They can learn your IP address and when you opened the mail. Choose **Plain text** to see the text version. |
| Attachments | Preview PDF, PNG and JPEG files up to 8 MiB and text files up to 2 MiB. Use **Save a copy** to keep a file outside the app. |
| Write mail | **Ctrl+N** composes, **Ctrl+R** replies and **Ctrl+Shift+F** forwards text without the original files. Drafts stay in memory and are lost when the editor closes. |

**Sending is immediate.** Choose **Review send**, check the actual recipient and content, then **Keep editing** or **Send now**. The 30-second Undo window only covers mailbox edits. If delivery is uncertain, check Sent in Gmail before retrying.

The background scan still reads metadata. The reader uses Gmail’s [modify permission](https://developers.google.com/workspace/gmail/api/auth/scopes) to open the selected message on demand, retrieve files and send confirmed mail. Metadata-only access cannot do this. Opening mail can still contact Gmail with background Sync paused. Message bodies, previews and drafts stay out of the saved index. [How the reader handles your data](https://nareshkr3-hash.github.io/SkimMail/privacy.html#reader)

## Explore the mailbox map in both editions

- **Google storage, at a glance.** The optional header shows Gmail usage, other Google services, available space and your total limit. It stays fixed while you filter your mailbox.
- **A map with two views.** Choose **Messages** for counts or **Storage** for estimated sizes on the tiles. Hover over a small tile to see both. The folder summary shows counts only.
- **More room for mail.** Drag the dividers to resize the map, rankings, folders and message list. Press **Ctrl+B** to collapse the sidebar to icons. Double-click a divider or choose **Reset layout** to restore the default sizes.

![Storage view with simulated Google quota, group sizes and a counts-only folder summary](mailbox-storage.png)

Compare the same simulated mailbox in [Messages](mailbox-preview.png) and [Storage](mailbox-storage.png), or see the [dark theme](mailbox-storage-dark.png).

## Get started

1. Finish drafts, review pending edits and exit older builds with **Lock & exit** or the tray menu. Closing the window can keep SkimMail running.
2. Install [SkimMail Full](https://apps.microsoft.com/detail/9NFXCHN4TT8W) or [SkimMail Lite](https://apps.microsoft.com/detail/9N8VHPQH3C3W) from the Microsoft Store and open it from Start. For a portable copy, use the EXE for your edition above.
3. For portable use, save each edition’s **SkimMail.exe** in a separate folder. Verify its checksum before opening it. Windows may warn about the unsigned publisher.
4. Connect a Gmail account to read mail, or open an MBOX archive to explore the map offline. MBOX supports management only. Edits are simulated and the original archive stays unchanged.

### Updating a portable copy

If you already use portable Full 2.0.3.0 or Lite 1.0.17.0, exit and replace the EXE for that edition to keep your profile. Review pending changes after restarting.

Earlier portable versions of Lite and Full shared one mailbox. Open the new edition you want to keep that mailbox in first. If you trust the previous installation, confirm the one-time transfer and enter its PIN. SkimMail verifies the new copy before removing the old cache and PIN record. Choosing **No** leaves the original files in place with their existing expiry deadline.

The transferred mailbox opens offline. Check **Review**, turn on Sync when ready and set up Windows Hello again in Settings if you use it. The other edition starts with its own setup. Future updates within the same edition and distribution keep the profile. Builds with the new version check refuse to open a profile last used by a newer build.

<details>
<summary>Verify your EXE download</summary>

From your download folder, run `Get-FileHash .\SkimMail.exe` in PowerShell. Compare the SHA-256 result with the row for your edition.

| Edition | SHA-256 for SkimMail.exe |
| --- | --- |
| SkimMail Full 2.1.0.0 | `11B45E4A58371B25ECCAB9687545CB13A4032B5723C61C7FA7BA496F398BA4F6` |
| SkimMail Lite 1.1.0.0 | `C351CB3D69BE22639C2FDB8551CE7A4A1C1AB59F98B40641B80B1C145644D071` |

</details>

## Connect Gmail

1. Choose **Sign in with Google**. The full edition starts with **Include reading, sending and Gmail edits** checked. Lite calls this **Include Gmail edits at sign-in**. Clear the box before signing in for metadata-only access. Reading and sending require the broader permission in the full edition. Review the requested permission in your browser. No Cloud project, API key or client file is required.
2. After sign-in, create a **4- or 6-digit SkimMail PIN**. We recommend six random digits. Windows Hello is optional. Canceling setup stops the scan.
3. On later visits, choose **Unlock and sync**. Use your PIN or Windows Hello. Editing an unlocked mailbox does not prompt for a PIN or open Google sign-in. Older versions without a saved grant, expired permissions and revoked access can require a new sign-in.

## Show Google storage in either edition

**First sign-in** — Check **Show Google storage at sign-in** before opening the browser. It starts unchecked. You can skip it and still use Gmail.

**Already connected** — Choose **Unlock and sync**, turn on Sync and click the storage figures in the header. Choose **Connect Google storage** and approve the request with the same Google account. Let any pending countdown finish or cancel it first.

This uses the Google Drive API’s app data folder permission (`drive.appdata`). Each edition requests only quota figures, keeps them in memory and does not list, read or write your Drive files. The header refreshes about every five minutes during sync. Click the arrows around your initial to check sooner while Sync is on.

- **Free space** accounts for all Google services. The two meters need both a usage figure and a limit. A breakdown appears only when Google reports Gmail’s share.
- **Indexed mail** estimates the size of messages loaded on this PC. The map also uses message size estimates, so its totals can differ from Google's figures. For MBOX files the header compares the filtered selection with the whole archive.

## Explore while mail loads

- **Sync starts on.** Large mailboxes can take time. Browse the first results while the scan continues. Encrypted checkpoints let you resume. The app checks for changes about once a minute while connected. Click the arrows around your initial for a one-time check. With Sync off, this leaves pending edits in Review.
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

**With Sync on and edit permission, new edits can apply automatically after a 30-second Undo window even in the tray.** In the new portable versions, each job has its own countdown. Choose **Undo** before a job starts. Trash requires separate confirmation. Try a single noncritical message first.

- Click the waiting count to cancel an individual job. **Cancel waiting** clears all waiting jobs and leaves the active job running.
- **Pause** takes effect after the current message. You can still queue other messages. Choose **Resume** to continue.
- **Stop & review** leaves completed changes in Gmail and holds unsent edits in Review. If you exit, check Review for remaining changes when you reopen.

The Sync button is green when on and red when off. A green border means Gmail editing is on. A yellow border means editing is paused or unavailable. Pausing edits lets you keep incoming sync on.

Turn **Sync off** before staging edits for manual review. This pauses incoming checks and automatic mailbox edits. Requests already in progress can finish. Earlier pending edits stay in **Review** when sync resumes. Without edit permission, changes stay local.

Manual Apply covers the **entire queue across filters**. Discard unwanted changes first. Undo only works before Gmail applies the edit. A stopped batch may be partly applied. If an item has changed or disappeared, check Gmail, discard stale edits and sync before trying again.

## Privacy and the system tray

The scan reads your account address, sender, subject, dates, mailing list details, labels, message and history IDs and estimated sizes. It skips bodies and attachments. Gmail edit permission also allows reading and sending mail. SkimMail Lite cannot send mail or permanently delete messages. Both editions connect directly to Google for Gmail and storage, with no SkimMail server, analytics or AI processing. In the full version, choosing **Show images** can also contact external image hosts. Both downloads include the shared desktop OAuth registration. It can be extracted and used to identify another client as SkimMail, but cannot grant mailbox access on its own.

Windows encrypts the Gmail index, pending edits and Google refresh token locally. Short-lived access tokens stay in memory. The new portable profiles live under `%LOCALAPPDATA%\SkimMail\Profiles` in `Full.Portable` and `Lite.Portable`. Store editions keep separate local data. Use **Settings** to change your PIN, open saved mail offline or erase this profile’s local Gmail data.

Closing the connected dashboard or leaving it idle for five minutes hides it in the tray. Sync can still run and the session key stays in memory. Double-click the icon to unlock. Use **Lock & exit** to end the session. Choose **Log out** to forget the stored sign-in and lock the protected cache while keeping pending changes. You can also remove the grant in [Google Account connections](https://myaccount.google.com/connections).

**Three consecutive wrong SkimMail PINs or seven days without unlocking trigger local cleanup.** This removes the index, pending edits, PIN record and saved refresh token. Background sync never extends the deadline. Windows schedules cleanup even when SkimMail is closed. A sleeping, powered-off or signed-out PC can delay it. Gmail, backups, source archives and files you saved separately stay intact.

[Contact support](mailto:nk4556@gmail.com) with your Windows version and the step that failed. Keep messages, PINs, tokens, sign-in links and mailbox screenshots private.

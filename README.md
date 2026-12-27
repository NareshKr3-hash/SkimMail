# SkimMail for Windows

Find which senders fill your mailbox, compare message counts with estimated storage, and review bulk changes before they reach Gmail.

**[Download SkimMail for Windows x64](https://nareshkr3-hash.github.io/SkimMail/SkimMail-Windows-x64.zip)** · [Website](https://nareshkr3-hash.github.io/SkimMail/) · [Privacy](https://nareshkr3-hash.github.io/SkimMail/privacy.html) · [Terms](https://nareshkr3-hash.github.io/SkimMail/terms.html)

This repository hosts the public website and an unsigned Windows preview. The ZIP includes SkimMail.exe and a usage guide. Development tests used simulated mail. Live Gmail operations and Windows Hello hardware still need validation.

[Watch the 46-second privacy video with captions](https://nareshkr3-hash.github.io/SkimMail/#video) · [Download a fictional practice inbox](https://nareshkr3-hash.github.io/SkimMail/SkimMail-sample.mbox)

![SkimMail welcome screen with browser sign-in and local privacy options](welcome.png)

Choose **Manrope + Inter**, **Inter** or **Georgia + Inter** on the welcome screen. Switch between light and dark modes on either screen. Windows remembers your preferences. [See the dark welcome screen](welcome-dark.png).

![SkimMail showing a treemap and sender rankings for 37,281 simulated messages](mailbox-preview.png)

## Run the app

1. Use 64-bit Windows with .NET Framework 4.8. Close any older SkimMail window.
2. Download the ZIP above, choose **Extract All**, then open **SkimMail.exe** from the extracted folder. Windows may warn about the unsigned publisher. Only run a download you trust.
3. To try it offline, select **Open MBOX file** and choose an extracted local .mbox archive or the 120-message practice inbox above. The index stays in memory. Actions are simulated and leave the archive unchanged.

If the website download fails, [get the same ZIP from GitHub](https://github.com/NareshKr3-hash/SkimMail/raw/refs/heads/main/SkimMail-Windows-x64.zip). The green Code menu downloads the website repository.

SHA-256 of the Windows ZIP

`2EF9E49D886D8927610B104FC17DB2A37FA542963DA84FA51665796EC9338C9C`

## Connect Gmail

SkimMail includes its public Google Desktop client ID. You do not need a Cloud project, a JSON file or an API key. Older custom client files are ignored.

1. Choose **Sign in with Google**. In your browser, select the Google account, review the metadata permission and approve access. If Google blocks access, use the offline sample or contact support.
2. Return to SkimMail. On first use, enter the same **4-digit or 6-digit PIN** twice. We recommend six random digits. Windows Hello is optional. SkimMail checks your account address after sign-in and waits for PIN setup or unlock before scanning messages. Canceling setup stops the scan.
3. The first scan can take a while. Interact with the progress window during long scans to avoid the five-minute idle timeout. Resume a checkpoint from Settings. Subsequent syncs require an empty queue.

**Already have a PIN?** Your existing PIN still works, including longer PINs. Unlock your saved mailbox, then choose **Settings → Change SkimMail PIN** to set a new 4-digit or 6-digit PIN without losing pending edits. You can still open saved mail offline from Settings.

## Explore and review

- Switch between **Messages** and **Storage**. Group by sender, domain, type or year. Click a block to filter, then search or inspect rows. Categories and sizes are estimates.
- Right-click a group to star, unstar, move, archive or delete the matching messages. Move adds a label and removes Inbox. Delete stages a move to Gmail Trash.
- Open **Review** to check the whole queue across filters. Discard unwanted edits. Applying changes requires another local unlock, confirmation and separate Google management access for the same account. Try one noncritical message first.
- Undo covers staged changes only. Interrupting a batch can leave some changes applied. Check Gmail before retrying.

## Data and privacy

The Gmail scan reads the account address, sender, subject, dates, mailing list ID, message and history IDs, labels and estimated sizes. It skips message bodies and attachments. Google’s management permission also allows reading and sending mail. SkimMail uses it to apply reviewed changes and has no send feature.

Windows protects the saved Gmail index and queue under **%LOCALAPPDATA%\\MailAtlas** with a PIN or optional Windows Hello unlock. Google tokens stay in memory. SkimMail has no mailbox server, analytics or AI processing.

**Three wrong SkimMail PINs or seven days without a successful local unlock erase the local cache and pending edits.** Windows Task Scheduler runs cleanup even when SkimMail is closed. If the PC is unavailable, cleanup can be delayed until the next available signed-in session. This leaves Gmail, source archives, backups and older app configuration intact.

Use **Lock & exit** when stepping away. To remove the local cache manually, choose **Settings → Erase local Gmail index and queue**. Manage Google access separately in [Google Account connections](https://myaccount.google.com/connections).

## Support

[Contact SkimMail support](mailto:nk4556@gmail.com). Include your Windows version and the step that failed. Keep messages, PINs, sign-in codes and mailbox screenshots private.

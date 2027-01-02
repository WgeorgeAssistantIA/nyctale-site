import type { Article } from "./blog-posts";

// "Crashes / disk / tools" cluster (EN). French originals in blog-posts-seo-fr.ts.
export const seoEnArticles: Article[] = [
  {
    slug: "windows-11-blue-screen-fix",
    lang: "en",
    traduction: "ecran-bleu-windows-11",
    title: "Windows 11 Blue Screen: How to Read the Error Code and Fix the Cause",
    seoTitle: "Windows 11 blue screen: causes, error code and fixes",
    excerpt:
      "A blue screen is scary, but it is a protection, not a death sentence. How to read the stop code, the 6 most common causes and the method to find yours.",
    date: "2026-10-01",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "A blue screen on Windows 11 is a protective measure: Windows stops on purpose because it detected an error it cannot safely fix without risking your files. In most cases the cause is a faulty driver, a damaged system file or failing memory, and it can be fixed without replacing the computer.",
      },
      {
        type: "p",
        text: "The scenario is always the same: everything works, then the screen turns blue with a sad face, a cryptic error code, and the computer restarts. The worst part is the uncertainty: is it a one-off accident or the start of a breakdown? Depending on your Windows 11 version, the screen may even appear black rather than blue: it is the same mechanism.",
      },
      { type: "h2", text: "In short: 3 questions to ask yourself" },
      {
        type: "ol",
        items: [
          "Did it happen only once? An isolated blue screen is nothing alarming: restart, let Windows update and keep an eye on it.",
          "Did it happen right after an update, or after installing a driver or program? Then the cause is almost certain: undo that change.",
          "Does it keep happening, even with nothing new? Note the error code and follow the method below: the cause is probably hardware (memory, disk, heat).",
        ],
      },
      { type: "h2", text: "What does a blue screen mean, and what does the code say?" },
      {
        type: "p",
        text: "When the core of Windows hits a situation it cannot handle, for instance a driver writing to the wrong place in memory, it prefers to stop everything rather than risk damaging your data. It then shows a stop code in capital letters and restarts. That code is your best lead: it points to the family of cause.",
      },
      {
        type: "ul",
        items: [
          "DRIVER_IRQL_NOT_LESS_OR_EQUAL, SYSTEM_SERVICE_EXCEPTION, KERNEL_SECURITY_CHECK_FAILURE: a faulty driver or system software. Think about what was installed or updated recently.",
          "MEMORY_MANAGEMENT, PAGE_FAULT_IN_NONPAGED_AREA: RAM (a failing module) or a driver misusing it.",
          "CRITICAL_PROCESS_DIED, INACCESSIBLE_BOOT_DEVICE, NTFS_FILE_SYSTEM: damaged system files or a struggling disk.",
          "DPC_WATCHDOG_VIOLATION, CLOCK_WATCHDOG_TIMEOUT: a component stopped responding in time, often a storage or graphics driver.",
        ],
      },
      {
        type: "p",
        text: "The code alone is not a diagnosis: the same code can have several origins. But it stops you from going in every direction. If you did not have time to read it, Windows keeps it on record, as we will see below.",
      },
      {
        type: "p",
        text: "On Windows 11, the screen shows a message such as \"Your device ran into a problem\" with a rising percentage, a QR code and the stop code at the bottom. The restart is automatic, which is handy but sometimes stops you from reading the code. To keep it on screen, open Advanced system settings > Startup and Recovery, then untick \"Automatically restart\". At the next crash, the screen will stay up and you will have time to note or photograph the code.",
      },
      {
        type: "p",
        text: "The QR code leads to a general Microsoft help page. It is rarely more useful than the stop code itself: that is the one you will search for, adding your computer's model.",
      },
      { type: "h2", text: "The 6 most common causes of a blue screen" },
      { type: "h3", text: "1. A faulty or incompatible driver" },
      {
        type: "p",
        text: "This is the number one cause. A driver is a small program that lets Windows talk to a component (graphics card, Wi-Fi, storage). A badly written, outdated or wrongly installed driver crashes the whole system. Graphics and network drivers are the most frequent culprits after an update.",
      },
      { type: "h3", text: "2. A Windows update that went wrong" },
      {
        type: "p",
        text: "An update can replace a driver without warning or leave files half installed. If blue screens start on the day of an update, uninstalling it (Settings > Windows Update > Update history > Uninstall updates) is the first thing to try.",
      },
      { type: "h3", text: "3. Failing RAM" },
      {
        type: "p",
        text: "A memory module that makes errors causes seemingly random blue screens, with a different code each time. That is the classic sign: if the codes change from one crash to the next, think memory. Windows includes a test tool (Windows Memory Diagnostic, launched by typing mdsched in search).",
      },
      { type: "h3", text: "4. Damaged system files" },
      {
        type: "p",
        text: "After a power cut, a forced shutdown or a struggling disk, Windows files can be corrupted. Two commands, run in an administrator command prompt, fix them in most cases: [DISM /Online /Cleanup-Image /RestoreHealth, then sfc /scannow](/blog/sfc-scannow-and-dism-which-order-read-the-results).",
      },
      { type: "h3", text: "5. A disk reaching the end of its life" },
      {
        type: "p",
        text: "A disk that struggles to read its data crashes Windows, especially at startup. If the blue screen appears during boot, or comes with slowdowns and freezes, check the disk's health before anything else. Our guide to the signs of a failing hard drive explains how.",
      },
      { type: "h3", text: "6. Heat" },
      {
        type: "p",
        text: "An overheating processor or graphics card can cause crashes, often under load (gaming, video editing, a big update). If the fan races just before the blue screen, the cooling lead is serious: dust, worn thermal paste or blocked airflow.",
      },
      {
        type: "p",
        text: "A word on drivers, the first lead. For the graphics card, download the driver straight from its maker's site (NVIDIA, AMD or Intel) rather than through third-party software. For everything else, Windows Update sometimes offers \"optional updates\" (Settings > Windows Update > Advanced options) containing newer drivers. Beware of programs promising to update all your drivers in one click: they regularly install the wrong one, and that is a good way to create a blue screen rather than fix one.",
      },
      {
        type: "p",
        text: "If you suspect memory and the computer has several modules, remove one and test with the other, then swap. A faulty module causes the crashes, the other does not. Always switch off and unplug the computer before opening the case, and touch a metal part to discharge static electricity.",
      },
      { type: "h2", text: "How to find the cause yourself, step by step" },
      {
        type: "ol",
        items: [
          "Note the stop code, by photographing the screen at the next crash, or find it in Event Viewer (Windows Logs > System, event 1001 or 41).",
          "Think back to the latest change: update, new driver, new program, new device plugged in. Unplug unnecessary devices (USB stick, printer, external drive).",
          "Uninstall the recent update or driver, or use System Restore to go back a few days.",
          "Run DISM /Online /Cleanup-Image /RestoreHealth then sfc /scannow to repair system files.",
          "Test memory with Windows Memory Diagnostic, then check the disk's health.",
          "If the crash prevents booting, use Safe Mode (hold Shift while clicking Restart) to carry out these checks.",
        ],
      },
      {
        type: "p",
        text: "Windows also saves a dump file at each crash, in C:\\Windows\\Minidump. Free tools can read it and often name the faulty driver. It is valuable help when the stop code is too vague.",
      },
      {
        type: "p",
        text: "To avoid living through this again, two habits are worth it. The first is to let Windows create restore points before major updates, which lets you roll back in minutes. The second is to back up your files regularly: a blue screen is rarely dangerous for data, but a failing disk always is.",
      },
      { type: "h2", text: "When should you worry, and when should you reinstall Windows?" },
      {
        type: "ul",
        items: [
          "A single blue screen, then nothing for weeks: do nothing special, just keep Windows and drivers up to date.",
          "Several blue screens a week, with different codes: test memory and disk, this is the profile of a hardware problem.",
          "Blue screens at every startup: back up your files without waiting, the disk may be at fault.",
          "Resetting Windows (Settings > System > Recovery) is the heaviest solution: it fixes a software problem but changes nothing for a failing memory module or disk.",
        ],
      },
      {
        type: "p",
        text: "In almost none of these cases is the computer \"fit for the bin\": a memory module costs a few tens of euros to replace, so does a disk, and most blue screens come from a driver.",
      },
      { type: "h2", text: "What Nyctale checks in 19 seconds" },
      {
        type: "p",
        text: "Nyctale reads the Windows log for you: how many sudden shutdowns and crashes occurred over the last 30 days, and whether a disk health warning is flagged. It cross-checks these clues with what is occupying the computer, then names the probable cause. See our dedicated [Windows PC crash analyzer and Kernel-Power 41 diagnostic](/diagnostic-crash-pc) in plain English. When the problem is hardware, it tells you frankly rather than sending you chasing a useless setting.",
      },
    ],
    faq: [
      {
        q: "Does a blue screen mean my PC is dead?",
        r: "No. It is a protection: Windows stops to avoid damaging your files. Most blue screens come from a driver or an update and are fixed without replacing the computer.",
      },
      {
        q: "Why do I get a blue screen for no apparent reason?",
        r: "With no recent change, the suspects are RAM, the disk and heat. If the error codes vary from one crash to another, memory is the first lead.",
      },
      {
        q: "Can I lose my files because of a blue screen?",
        r: "Rarely: the very purpose of a blue screen is to protect data. The real risk concerns a failing disk, hence the value of backing up as soon as crashes repeat.",
      },
      {
        q: "Where can I find the code of a past blue screen?",
        r: "In Event Viewer, Windows Logs > System: event 1001 (BugCheck) gives the stop code, and event 41 (Kernel-Power) flags the unexpected restart.",
      },
      {
        q: "Can Nyctale fix a blue screen?",
        r: "Nyctale spots the signs in the Windows log and names the probable cause. When it is software, it guides you through the fix; when it is hardware, it says so, because no software replaces a memory module or a disk.",
      },
    ],
    liens: ["failing-hard-drive-signs", "slow-computer-no-obvious-reason", "fan-that-never-stops-spinning", "pc-restarts-by-itself", "windows-11-crashes-at-startup", "windows-event-viewer-how-to-read-the-log", "windows-safe-mode-when-to-use-it-and-how-to-enter", "drivers-when-to-update-and-when-to-hold-off", "sfc-scannow-and-dism-which-order-read-the-results"],
  },
  {
    slug: "failing-hard-drive-signs",
    lang: "en",
    traduction: "disque-dur-va-lacher-signes",
    title: "Hard Drive Failure Symptoms: 7 Warning Signs and the Free SMART Test",
    seoTitle: "Hard Drive Failure Symptoms: 7 Warning Signs & Free SMART Health Test",
    excerpt:
      "Hard drive or SSD failing? The 7 early warning signs of hard drive failure, how to run a free SMART wear & health test, and how to save your data.",
    image: { src: "/images/blog/nyctale-disque-dur-signes-en.jpg", alt: "Hard drive about to fail: the warning signs : 7 signs that should alert you — Slowdowns with no software cause ; Clicking or grinding noises ; Unreadable or corrupted files ; Blue screens, crashes at startup ; A SMART alert ; + 2 more signs" },
    date: "2026-10-01",
    updated: "2026-11-10",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "A hard drive or SSD that is about to fail almost always leaves signs before the breakdown: unexplained slowdowns, freezes, files that no longer open, clicking noises on a mechanical drive, or errors reported by the SMART monitoring tool. The right reaction is not to repair, but to back up your files immediately.",
      },
      {
        type: "p",
        text: "When a drive dies, what you lose is not settings but your photos, your documents and years of files. Spotting the early signs and checking the drive's health in a few minutes can spare you a real disaster. Here is how, without paid software.",
      },
      { type: "h2", text: "In short: the golden rule" },
      {
        type: "ol",
        items: [
          "A single suspicious sign (slowdowns, noise, unreadable files) justifies backing up right now, before any diagnosis.",
          "SMART status can be read for free in a few minutes; a \"Caution\" or \"Bad\" alert should be taken seriously.",
          "A failing drive cannot be repaired: it is replaced, after copying your data.",
        ],
      },
      { type: "h2", text: "The 7 signs that should alert you" },
      { type: "h3", text: "1. Slowdowns with no software cause" },
      {
        type: "p",
        text: "The disk is slow to respond, the computer freezes for a few seconds when opening a folder, [the disk indicator in Task Manager stays at 100%](/blog/disk-100-percent-windows) with no demanding program. This symptom has many causes, but a drive struggling to read its data is one of them.",
      },
      { type: "h3", text: "2. Clicking, grinding or odd whirring noises" },
      {
        type: "p",
        text: "On a mechanical hard drive, repeated clicks or a grinding sound often point to a read-head or motor problem. If you hear such a noise, stop using the drive as much as possible and copy the essentials without delay. SSDs are silent and do not give this signal.",
      },
      { type: "h3", text: "3. Files that become unreadable or corrupted" },
      {
        type: "p",
        text: "A document that no longer opens, a half-displayed photo, an archive flagged as corrupt: if this affects several files for no reason, the disk may have bad sectors.",
      },
      { type: "h3", text: "4. Blue screens or crashes at startup" },
      {
        type: "p",
        text: "Recurring blue screens, especially at startup, can come from a struggling disk. Our article on [the Windows 11 blue screen](/blog/windows-11-blue-screen-fix) explains how to tell this case from a simple faulty driver.",
      },
      { type: "h3", text: "5. A very slow boot or a disappearing disk" },
      {
        type: "p",
        text: "A computer that takes several minutes to start, or a secondary drive that vanishes from Explorer and comes back, often signals a read or connection problem. Also consider the cable or USB port before condemning the drive.",
      },
      { type: "h3", text: "6. Errors during a disk check" },
      {
        type: "p",
        text: "If the Windows check tool (chkdsk) reports bad sectors or repeated errors, the drive is ageing badly. A one-off error on a file can be fixed; errors that keep coming back are a bad sign.",
      },
      { type: "h3", text: "7. A SMART alert" },
      {
        type: "p",
        text: "This is the most objective sign, explained in the next section. It can appear before any visible symptom.",
      },
      {
        type: "p",
        text: "A detail on interpreting the values. SMART attributes show a \"raw\" value and a \"normalised\" value that the manufacturer lowers as health degrades. What matters is not the value itself but its trend: a reallocated-sector counter going from 0 to 8 then to 40 within a few weeks is far more worrying than a counter steady at 8 for two years. So record the status once, then re-check from time to time to see the trend.",
      },
      { type: "h2", text: "What is SMART, and how do you read it for free?" },
      {
        type: "p",
        text: "SMART is a self-monitoring system built into almost every hard drive and SSD. The drive constantly measures its own condition (reallocated sectors, read errors, temperature, wear) and can flag that it is in poor health. It is not infallible: a drive can fail without a SMART alert, and an alert does not mean immediate failure. But it is the best indicator available.",
      },
      {
        type: "p",
        text: "To read it, the simplest method is a free utility such as CrystalDiskInfo: it shows the overall status (Good, Caution, Bad) and the detail of each attribute. Windows also provides a summary health state: in PowerShell, the Get-PhysicalDisk command reports \"Healthy\", \"Warning\" or \"Unhealthy\" for each disk.",
      },
      {
        type: "ul",
        items: [
          "Reallocated sectors: the drive had to replace defective areas. A few are normal, a fast rise is worrying.",
          "Pending and uncorrectable sectors: areas the drive can no longer read. This is a serious signal.",
          "Temperature: a drive that is regularly too hot ages faster.",
          "For an SSD: the wear percentage and the remaining spare level show how much life the drive has left.",
        ],
      },
      {
        type: "p",
        text: "If the drive is already badly affected, to the point of not starting or no longer being recognised, caution changes nature. Avoid plugging it in again and again: each attempt can make things worse. A lab data recovery service can sometimes save files, but it generally costs several hundred euros, which makes preventive backup infinitely more cost-effective.",
      },
      {
        type: "p",
        text: "If the drive makes noises, do not shake it, do not put it in the freezer (a persistent myth) and never open a mechanical hard drive: dust alone is enough to destroy it. Copy what you can, starting with the most precious files rather than the largest, because if the drive dies mid-copy you will at least have saved the essentials.",
      },
      { type: "h2", text: "What to do if the drive shows signs of weakness" },
      {
        type: "ol",
        items: [
          "Back up first. Copy your important files (photos, documents, mail) to an external drive or online storage. Do it before any check that stresses the drive.",
          "Avoid heavy operations: defragmentation, full scans, reinstalling. They make the drive work hard and can hasten failure.",
          "Check the cable and port if the drive is external, before concluding it has failed.",
          "If the alert is confirmed, replace the drive. A 500 GB SSD generally costs between €40 and €70, a modest expense compared with losing your data.",
          "To change drives without reinstalling everything, a cloning tool copies the old drive to the new one, system included.",
        ],
      },
      {
        type: "p",
        text: "Keep in mind that a good backup follows the 3-2-1 rule: three copies of your data, on two different media, one of them off-site. A single copy on the computer's own drive is not a backup.",
      },
      {
        type: "p",
        text: "For an SSD, the lifespan quoted by manufacturers is expressed in amount of data written. Office or family use almost never approaches the limit: SSD failures more often come from a controller or firmware fault than from cell wear. That is why an SSD can look perfectly healthy by SMART, then vanish all at once. Here again, backup remains the only real protection.",
      },
      {
        type: "p",
        text: "External drives deserve the same attention. An external drive that is moved often, unplugged without ejecting and dropped now and then lives more dangerously than an internal one. If your only copies of family photos are on such a drive, it is time to make a second copy.",
      },
      { type: "h2", text: "Hard drive or SSD: which ages better?" },
      {
        type: "p",
        text: "A mechanical hard drive is sensitive to shocks and to wear of its moving parts. It sometimes warns through noise, but also fails without notice. An SSD has no moving parts and resists shocks better, but its wear depends on the volume of data written, and a failure can be sudden. In both cases, SMART monitoring and backups are essential.",
      },
      {
        type: "p",
        text: "A mechanical drive more than four or five years old that slows the computer is a good candidate for replacement with an SSD: the machine regains its snap, and you reduce the risk of failure.",
      },
      { type: "h2", text: "What Nyctale checks in 19 seconds" },
      {
        type: "p",
        text: "Nyctale asks Windows for the health state of your drives and clearly flags if one is in warning. It cross-checks this with recent crashes and disk activity, to tell a simple software slowdown from a real hardware problem. If the drive is at fault, it tells you frankly: no software repairs a wearing drive, you need to back up and replace it.",
      },
      {
        type: "p",
        text: "Going further: a click or a scratch does not always come from the disk. To tell a hard drive noise from a fan noise or an electronic whine, read [what each PC noise means](/blog/pc-noises-what-each-sound-means).",
      },
    ],
    faq: [
      {
        q: "How do I know if my hard drive is dying?",
        r: "Watch for unexplained slowdowns, freezes, corrupted files, clicking noises and SMART alerts. A single sign is already reason enough to back up your files.",
      },
      {
        q: "How can I check my drive's SMART status for free?",
        r: "With a free utility such as CrystalDiskInfo, which shows Good, Caution or Bad. In PowerShell, the Get-PhysicalDisk command also reports health (Healthy, Warning, Unhealthy).",
      },
      {
        q: "Can a drive fail with no signs at all?",
        r: "Yes, especially SSDs, whose failure can be sudden. That is why regular backups matter more than monitoring.",
      },
      {
        q: "Can a failing hard drive be repaired?",
        r: "Not durably. Software errors can be fixed, but a drive accumulating bad sectors must be replaced after backing up your data.",
      },
      {
        q: "How much does replacing a drive cost?",
        r: "A 500 GB SSD generally costs between €40 and €70. At a repair shop, add fitting and possibly cloning or a Windows reinstall.",
      },
    ],
    liens: ["pc-noises-what-each-sound-means", "windows-11-blue-screen-fix", "disk-100-percent-windows", "slow-pc-startup", "pc-restarts-by-itself", "pc-freezes-hardware-or-software", "windows-updates-stuck-or-failing", "windows-11-crashes-at-startup", "buying-a-used-pc-inspection-checklist", "ssd-lifespan-how-to-read-wear-and-health"],
  },
  {
    slug: "best-free-pc-diagnostic-tools",
    lang: "en",
    traduction: "meilleurs-logiciels-gratuits-diagnostic-pc",
    title: "The Best Free PC Diagnostic Tools (and What to Expect From Them)",
    seoTitle: "Best free PC diagnostic tools: our selection",
    excerpt:
      "The best free PC diagnostic tools: our selection to test CPU, RAM, disk health and temperature, plus the strengths and limitations of each software.",
    date: "2026-10-01",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "To diagnose a PC for free, you already have a good part of the tools in Windows: Task Manager, Resource Monitor, Event Viewer and Memory Diagnostic. A few free utilities such as CrystalDiskInfo, HWiNFO or Autoruns complete the toolbox for the disk, temperatures and startup.",
      },
      {
        type: "p",
        text: "The choice is vast, and many programs promise to \"optimise\" or \"repair\" your PC in one click. The truth is more modest: a good diagnosis means asking the right question of each component, then interpreting the answer. Here are the tools worth your time, what they measure and their limits.",
      },
      { type: "h2", text: "In short: which tool for which symptom?" },
      {
        type: "ol",
        items: [
          "Slow or freezing PC: Task Manager, then Resource Monitor.",
          "Blue screens or restarts: Event Viewer and Windows Memory Diagnostic.",
          "Suspicion about the disk: CrystalDiskInfo.",
          "Noisy fan or overheating: HWiNFO to read temperatures.",
          "Slow startup: Autoruns, or the Startup apps tab in Task Manager.",
        ],
      },
      {
        type: "p",
        text: "Before opening any tool, think about method: a good diagnosis goes from the simplest to the most technical, and from the most frequent to the rarest. So you start by looking at what occupies the processor, memory and disk, then consult the event log if the problem left traces, and only then bring out specialised tools for the disk, temperatures or memory. This order avoids spending an hour on a memory test when a stuck program was the real culprit.",
      },
      { type: "h2", text: "The tools already built into Windows" },
      { type: "h3", text: "Task Manager" },
      {
        type: "p",
        text: "Opened with Ctrl + Shift + Esc, it shows live what is occupying the processor, memory, disk and network. Sorting by column points to the program behind a slowdown in seconds. It is the first tool to open, and it is enough in a large share of cases.",
      },
      { type: "h3", text: "Resource Monitor" },
      {
        type: "p",
        text: "Reached from the Performance tab of Task Manager, it details disk and memory activity file by file. Useful when the disk is saturated at 100%: it shows which program is reading or writing.",
      },
      { type: "h3", text: "Event Viewer" },
      {
        type: "p",
        text: "This is Windows' logbook. It records crashes, sudden shutdowns, thermal throttling of the processor and disk errors. It is very rich but austere: you need to know what to look for, for instance event 41 for an unexpected restart.",
      },
      { type: "h3", text: "Windows Memory Diagnostic" },
      {
        type: "p",
        text: "Launched by typing mdsched in search, it tests RAM at the next restart. Valuable when blue screens show varying codes. A full multi-pass test is more reliable than a quick one.",
      },
      { type: "h3", text: "Windows Security" },
      {
        type: "p",
        text: "It includes an antivirus and a device health check. For most home users it is enough: a second antivirus often slows things more than it protects.",
      },
      {
        type: "p",
        text: "To interpret HWiNFO, a few benchmarks help. At idle, a processor generally sits between 35 and 60 °C depending on the machine and season. Under heavy load, values near 90 °C or above are too high and can trigger protective throttling. A sharp gap between idle and load, with a very fast rise, often suggests worn thermal paste or a clogged heatsink. These benchmarks are indicative: the normal range depends on the model.",
      },
      {
        type: "p",
        text: "Windows also offers a \"Reliability Monitor\", reached by typing perfmon /rel in search. It shows application crashes, failed updates and abnormal shutdowns on a timeline, day by day. It is one of the least known tools and one of the most telling for understanding when a problem started.",
      },
      { type: "h2", text: "Free utilities that complete the toolbox" },
      {
        type: "ul",
        items: [
          "CrystalDiskInfo: reads SMART status of drives and SSDs (Good, Caution, Bad). Simple and reliable for monitoring wear.",
          "HWiNFO: shows sensors, temperatures, frequencies and voltages. Useful to confirm overheating, but dense: it is easy to drown in it.",
          "Autoruns (Microsoft Sysinternals): lists everything that starts with Windows, including entries Task Manager does not show. Powerful, to be handled with care.",
          "Process Explorer (Sysinternals): a very detailed Task Manager that shows which program each process belongs to.",
          "MemTest86: a very thorough memory test, run from a USB stick, for cases where the built-in test does not settle it.",
          "CrystalDiskMark: measures drive speed, useful to compare before and after a drive change.",
        ],
      },
      {
        type: "p",
        text: "One precaution: download these tools only from their publisher's own site. Search engines sometimes show fake download pages at the top, stuffed with unwanted software.",
      },
      { type: "h2", text: "\"Cleaners\" and \"optimisers\": best avoided" },
      {
        type: "p",
        text: "Programs that promise to \"boost\" your PC in one click are rarely useful. Windows already includes disk cleanup and startup management. Many of these programs run in the background themselves and push you to buy a paid version after displaying hundreds of harmless \"problems\". A registry clean-up has practically no measurable effect on speed.",
      },
      {
        type: "p",
        text: "The right reflex is the opposite: first understand the cause, then act. A diagnosis that names a precise culprit is worth more than a blind clean-up.",
      },
      {
        type: "p",
        text: "Some manufacturers supply their own diagnostic tools (Dell, HP, Lenovo, ASUS). They are useful for testing the components specific to your model, but they often ship with commercial offers or notifications. Use them if they serve you, without granting them more permissions than needed.",
      },
      {
        type: "p",
        text: "Keep an eye on privacy too. A diagnostic tool reads a lot of information about your machine. Prefer well-known publishers, download from their official site, and check what is sent online if the program talks to a server.",
      },
      { type: "h2", text: "The limits of free tools" },
      {
        type: "p",
        text: "Each tool answers a precise question, but none says \"here is why your PC is slow\". It is up to you to cross-check results: a calm Task Manager with a disk at 100%, an event log reporting thermal throttling, a SMART status in warning. Reading these clues takes experience, and free tools do not supply it.",
      },
      {
        type: "p",
        text: "Time is the other limit: opening five programs, noting values, looking up what a code means easily takes an hour for someone not used to it. This cross-checking work is precisely what Nyctale aims to automate.",
      },
      { type: "h2", text: "What Nyctale does in 19 seconds" },
      {
        type: "p",
        text: "Nyctale queries the same sources as these tools (processes, Windows log, drive health) and cross-checks them to name the probable cause in plain language. See our dedicated [Windows PC crash analyzer and Kernel-Power 41 diagnostic](/diagnostic-crash-pc). The analysis is free; the full version, which guides the fix, costs €24.99 once, with no subscription. When the problem is hardware, it tells you rather than sending you chasing a setting.",
      },
      {
        type: "p",
        text: "Related reading: [before reformatting your PC, what a diagnostic can save you](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you).",
      },
    ],
    faq: [
      {
        q: "What is the best free software to diagnose a PC?",
        r: "There is no single one: Task Manager for slowdowns, CrystalDiskInfo for the disk, HWiNFO for temperatures and Windows Memory Diagnostic for RAM. Each answers a precise question.",
      },
      {
        q: "Can I diagnose a PC without installing anything?",
        r: "Largely yes: Task Manager, Resource Monitor, Event Viewer and Memory Diagnostic are already in Windows.",
      },
      {
        q: "Are PC cleaning programs useful?",
        r: "Rarely. Windows already does the essentials, and many of these programs push a paid version after exaggerating the problems found.",
      },
      {
        q: "How do I test my PC's RAM?",
        r: "Type mdsched in Windows search and run the test at restart. For a deeper test, MemTest86 runs from a USB stick.",
      },
      {
        q: "How does Nyctale differ from these tools?",
        r: "It cross-checks several sources (processes, Windows log, drive health) to name a probable cause in plain language, instead of leaving you to interpret numbers and codes. The analysis is free, the full version costs €24.99 once.",
      },
    ],
    liens: ["slow-wifi-on-pc-is-it-the-pc-or-the-router", "windows-11-blue-screen-fix", "failing-hard-drive-signs", "slow-computer-no-obvious-reason", "before-reformatting-your-pc-what-a-diagnostic-can-save-you", "windows-event-viewer-how-to-read-the-log"],
  },
  {
    slug: "is-my-pc-compatible-with-windows-11",
    lang: "en",
    traduction: "mon-pc-est-il-compatible-windows-11",
    title: "Is My PC Compatible With Windows 11? How to Check",
    seoTitle: "Is My PC Compatible With Windows 11? How to Check",
    excerpt:
      "Processor, TPM, Secure Boot, memory, storage: the official Windows 11 requirements and a five-minute way to check your PC.",
    image: { src: "/images/blog/nyctale-compatibilite-windows-11-en.png", alt: "The 5 things to check before moving to Windows 11: processor, TPM 2.0, Secure Boot, memory and storage, UEFI boot" },
    date: "2026-10-14",
    readMin: 3,
    blocks: [
      {
        type: "p",
        text: "To find out whether your PC is compatible with Windows 11, compare it with Microsoft's official requirements: a supported processor, a TPM 2.0 chip, Secure Boot, and enough memory and storage. Microsoft offers a free tool that runs this check, and the official specifications page remains the reference, since exact requirements should be confirmed at the source.",
      },
      {
        type: "p",
        text: "Many perfectly healthy PCs are refused the upgrade, often for an easy-to-fix reason, sometimes because of a hardware limit. This article explains what Windows 11 asks for, how to test your machine and what to do with the verdict. Exact values are on the [Windows 11 specifications page](https://www.microsoft.com/windows/windows-11-specifications), which we invite you to read.",
      },
      { type: "h2", text: "Which requirements should you check?" },
      {
        type: "p",
        text: "The points that block most often:",
      },
      {
        type: "ul",
        items: [
          "The processor: it must be on Microsoft's list of supported ones",
          "TPM 2.0: a security chip, sometimes present but switched off in the BIOS",
          "Secure Boot: a firmware option, sometimes disabled",
          "Memory and storage: minimums to meet",
          "UEFI boot mode: rather than the legacy mode",
        ],
      },
      { type: "h2", text: "How do you test your PC?" },
      {
        type: "ul",
        items: [
          "Use Microsoft's PC Health Check app: it says whether the PC is compatible and, if not, why",
          "Look in Windows Settings under Windows Update: a message shows whether the upgrade is offered",
          "For detail, open System Information (msinfo32), which shows the BIOS mode and the Secure Boot state",
        ],
      },
      { type: "h2", text: "What if TPM or Secure Boot shows as \"absent\"?" },
      {
        type: "p",
        text: "It is often a setting turned off rather than missing hardware. In your motherboard's BIOS or UEFI, look for the TPM options (sometimes called PTT on Intel or fTPM on AMD) and Secure Boot. Names vary by brand: check the manufacturer's documentation, and note your settings before changing anything.",
      },
      { type: "h2", text: "What if the processor is not supported?" },
      {
        type: "p",
        text: "This is the firmest limit. You then have three options: stay on your current Windows version for as long as it is supported (for Windows 10, free support ended on 14 October 2025: see [Windows 10 end of support: what to do with your PC](/blog/windows-10-end-of-support-what-to-do-with-your-pc)), consider replacing or upgrading hardware, or, for advanced users, look at unofficial workarounds, which carry risks and are not guaranteed. Our article [before buying a new PC](/blog/before-buying-a-new-pc) helps you decide.",
      },
      { type: "h2", text: "Before migrating: check the PC's health" },
      {
        type: "p",
        text: "An upgrade on a fragile PC goes badly. Check your disk (see [signs of a failing hard drive](/blog/failing-hard-drive-signs)), free space and recent crashes. A Nyctale analysis reads the Windows log and disk health: a good starting point before any migration. If Windows 11 later feels slow, read [Windows 11 slow after an update](/blog/windows-11-slow-after-update).",
      },
      { type: "h2", text: "Conclusion: check first, always back up" },
      {
        type: "p",
        text: "Check compatibility with the official tool, fix what is only a setting and back up your data before any upgrade. Nyctale's analysis is free and gives you a health overview of the PC in a few minutes.",
      },
    ],
    faq: [
      {
        q: "How do I know if my PC can run Windows 11?",
        r: "With Microsoft's official app, or in Windows Update settings.",
      },
      {
        q: "My PC has a TPM but is refused, why?",
        r: "It may be disabled in the BIOS, or the processor is not supported.",
      },
      {
        q: "Can you install Windows 11 without TPM 2.0?",
        r: "Officially no. Workarounds exist but are neither official nor guaranteed.",
      },
      {
        q: "Should I back up before upgrading?",
        r: "Yes, always.",
      },
      {
        q: "Is Windows 10 still usable?",
        r: "Its free support ended on 14 October 2025. An Extended Security Updates programme runs until 12 October 2027 for consumers: our article on Windows 10 end of support covers the options.",
      },
    ],
    liens: ["before-buying-a-new-pc", "failing-hard-drive-signs", "windows-11-slow-after-update", "windows-10-end-of-support-what-to-do-with-your-pc"],
  },
  {
    slug: "windows-10-end-of-support-what-to-do-with-your-pc",
    lang: "en",
    traduction: "windows-10-fin-de-support-que-faire-de-son-pc",
    title: "Windows 10 End of Support: What to Do With Your PC",
    seoTitle: "Windows 10 End of Support: What to Do With Your PC",
    excerpt:
      "Windows 10 has been out of support since 14 October 2025. Migrate, replace, switch to Linux or join ESU until October 2027: how to decide.",
    image: { src: "/images/blog/nyctale-windows-10-fin-de-support-en.png", alt: "Timeline: free Windows 10 support ends on 14 October 2025, consumer ESU ends on 12 October 2027, and four options: Windows 11, replace the PC, Linux or ESU" },
    date: "2026-10-14",
    readMin: 4,
    blocks: [
      {
        type: "p",
        text: "Windows 10 has not been supported since 14 October 2025: it no longer receives free security fixes, and continuing to use it exposes your PC more. You have four options: migrate to Windows 11 if your PC is compatible, replace the PC, switch to a Linux distribution, or enrol in Microsoft's Extended Security Updates (ESU) programme, which runs until 12 October 2027 for consumers.",
      },
      {
        type: "p",
        text: "The question concerns millions of perfectly good PCs. Before throwing out or replacing anything, decide based on your machine's real condition. The ESU terms have already changed once: read [Microsoft's official page](https://www.microsoft.com/windows/extended-security-updates) before enrolling.",
      },
      { type: "h2", text: "Option 1: migrate to Windows 11" },
      {
        type: "p",
        text: "If your PC is compatible, it is the simplest and free route. Check compatibility: see [is my PC compatible with Windows 11?](/blog/is-my-pc-compatible-with-windows-11) and the [official specifications page](https://www.microsoft.com/windows/windows-11-specifications). Back up first.",
      },
      { type: "h2", text: "Option 2: look into extended security updates" },
      {
        type: "p",
        text: "The consumer ESU programme gives access to critical and important security fixes until 12 October 2027, and you can enrol at any time until then. It includes no new features and no technical support. For an individual in the European Economic Area, according to Microsoft's page consulted on 14 October 2026:",
      },
      {
        type: "ul",
        items: [
          "if you sign in to Windows with a Microsoft account, enrolment is at no extra cost, as long as you stay signed in with that account (otherwise updates stop after up to 60 days and you must re-enrol);",
          "if you prefer to keep a local account, a one-time purchase of 30 US dollars (or the local-currency equivalent, plus tax) lets you enrol.",
        ],
      },
      {
        type: "p",
        text: "You need a PC running Windows 10 version 22H2 (Home or Pro, among others), fully updated, and an administrator account. It is a delay, not a lasting solution: ESU stops in October 2027.",
      },
      { type: "h2", text: "Option 3: replace the PC" },
      {
        type: "p",
        text: "If the PC is too old for Windows 11 and for your uses, replacement can be justified. Our article [before buying a new PC](/blog/before-buying-a-new-pc) helps decide, and a diagnosis of the PC's condition avoids replacing a machine that is still healthy.",
      },
      { type: "h2", text: "Option 4: switch to Linux" },
      {
        type: "p",
        text: "A mainstream Linux distribution can give an old PC a second life for browsing, email and office work. The change of habits is real, and some software or devices have no equivalent. Try it from a USB stick before committing. Nyctale also exists in a Linux version.",
      },
      { type: "h2", text: "How do you decide according to the PC's condition?" },
      {
        type: "ul",
        items: [
          "Healthy and compatible PC: Windows 11",
          "Healthy but incompatible PC, simple uses: Linux or, for a time, the extended option",
          "Tired PC (worn disk, overheating, slowness): replacement",
        ],
      },
      {
        type: "p",
        text: "An analysis of the PC's condition helps decide: Nyctale's analysis is free.",
      },
      { type: "h2", text: "What to do in the meantime?" },
      {
        type: "p",
        text: "Keep Windows and your software up to date, use an account without administrator rights day to day, avoid dubious attachments and sites, and back up regularly.",
      },
      { type: "h2", text: "Conclusion: decide according to the machine's real condition" },
      {
        type: "p",
        text: "Do not replace a healthy PC out of reflex, and do not keep an unsupported system indefinitely. If you enrol in ESU, you have until 12 October 2027 to prepare what comes next.",
      },
    ],
    faq: [
      {
        q: "What happens when Windows 10 is no longer supported?",
        r: "It no longer receives free security fixes, which exposes the PC more.",
      },
      {
        q: "Must my PC move to Windows 11?",
        r: "No, other options exist, but check compatibility first.",
      },
      {
        q: "Is Linux a good option?",
        r: "For simple uses on an older PC, often yes; test first.",
      },
      {
        q: "Should I back up?",
        r: "Yes, before any migration.",
      },
      {
        q: "How long can I stay on Windows 10 safely?",
        r: "Free support ended on 14 October 2025. With consumer ESU, security fixes continue until 12 October 2027, after enrolment.",
      },
      {
        q: "Is ESU paid?",
        r: "Not if you stay signed in to Windows with a Microsoft account. With a local account it is a one-time purchase of 30 US dollars (or equivalent, plus tax), according to Microsoft's page consulted on 14 October 2026.",
      },
      {
        q: "Where can I find the official dates?",
        r: "On Microsoft's ESU page.",
      },
    ],
    liens: ["is-my-pc-compatible-with-windows-11", "before-buying-a-new-pc", "failing-hard-drive-signs"],
  },
  {
    slug: "startup-programs-which-ones-to-disable",
    lang: "en",
    traduction: "programmes-au-demarrage-lesquels-desactiver",
    title: "Windows 10 & 11 Startup Programs: Which Ones to Disable Safely",
    seoTitle: "Startup Programs in Windows 10/11: Which Ones Are Safe to Disable?",
    excerpt:
      "Which startup programs can you safely disable in Windows 10 & 11? Complete Task Manager list of what to turn off (Steam, Spotify, updaters) vs keep.",
    image: { src: "/images/blog/nyctale-programmes-demarrage-en.jpg", alt: "Startup programs sorted by impact: disable game launchers, messaging apps, secondary updaters and manufacturer assistants; keep the antivirus and drivers; look up an unknown item before deciding" },
    date: "2026-10-20",
    updated: "2026-11-10",
    readMin: 5,
    blocks: [
      {
        type: "p",
        text: "To speed up startup, disable startup programs you do not need straight away: game launchers, software updaters, messaging apps, manufacturer assistants. Leave the antivirus, drivers and anything you do not recognise in place until you have checked. Disabling is not uninstalling: you can go back.",
      },
      {
        type: "p",
        text: "The more programs at startup, the longer Windows takes to become usable. Each is sometimes justified, often superfluous. This article complements [a slow PC at startup](/blog/slow-pc-startup).",
      },
      { type: "h2", text: "Where do you see startup programs?" },
      {
        type: "p",
        text: "Open Task Manager (Ctrl + Shift + Esc), then the 'Startup apps' tab ('Startup' on Windows 10). Each line shows the name, publisher, status and startup impact (high, medium, low). Sorting by impact brings out the heaviest.",
      },
      {
        type: "p",
        text: "The same list exists in Settings > Apps > Startup, with a toggle on each line. In Task Manager, right-clicking a line and choosing 'Disable' does the same thing.",
      },
      { type: "h2", text: "Which startup programs are safe to disable?" },
      {
        type: "ul",
        items: [
          "Game launchers and platforms you do not use every time you turn on the PC (Steam, Epic Games Launcher, EA App, Battle.net, Ubisoft Connect): they are heavy at boot and launch fine when you click them.",
          "Messaging, music and video apps you prefer to open yourself (Spotify, Discord, Microsoft Teams, Skype, Zoom, WhatsApp).",
          "Automatic updaters and helpers for secondary software (Adobe Acrobat Synchronizer, Creative Cloud, Java Update Scheduler, Google Update, CCleaner).",
          "Manufacturer assistants and utilities whose background features you do not use (HP Support Assistant, Lenovo Vantage, Dell SupportAssist, MyASUS).",
          "Cloud sync tools you do not need from the very first second (OneDrive, Dropbox, Google Drive) if you prefer launching them on demand.",
        ],
      },
      { type: "h2", text: "Which should you leave enabled?" },
      {
        type: "ul",
        items: [
          "Your antivirus and security tools (Windows Security notification icon / SecurityHealthSystray).",
          "Essential hardware drivers and utilities: audio (Realtek HD Audio Universal Service), touchpad (Synaptics, ELAN), graphics (Intel, AMD, NVIDIA).",
          "Any system entry you do not recognise: check the 'Publisher' column (Microsoft Corporation, Intel, Realtek) or look up its name before deciding.",
        ],
      },
      { type: "h2", text: "What if I get it wrong?" },
      {
        type: "p",
        text: "Nothing serious: disabling a startup program does not delete it. It will simply launch on demand, when you open it. If something is missing, re-enable it in the same list.",
      },
      { type: "h2", text: "How much time do you save?" },
      {
        type: "p",
        text: "It varies enormously by machine and list. Measure it yourself: restart, note the time until the PC is really usable, disable three heavy items, then try again. Nyctale reports the number of programs that launch with Windows among its checks.",
      },
      { type: "h2", text: "What if the PC is still slow?" },
      {
        type: "p",
        text: "Startup programs are only one cause among others: see [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason). For official procedures, see [Microsoft support](https://support.microsoft.com).",
      },
      { type: "h2", text: "Conclusion: disable with method" },
      {
        type: "p",
        text: "Sort by impact, disable what is not essential, keep security and drivers, measure the gain. Nyctale's free analysis counts your startup programs.",
      },
    ],
    faq: [
      {
        q: "Can I disable all startup programs?",
        r: "No: keep security and essential drivers.",
      },
      {
        q: "Does disabling delete the program?",
        r: "No, it simply no longer launches at startup.",
      },
      {
        q: "How do I know if an item is useful?",
        r: "Look up its name; if in doubt, leave it.",
      },
      {
        q: "Is the gain guaranteed?",
        r: "No: it depends on the machine. Measure before and after.",
      },
      {
        q: "Does Nyctale look at this?",
        r: "Yes, it is one of its diagnostic rules.",
      },
    ],
    liens: ["slow-pc-startup", "slow-computer-no-obvious-reason", "windows-11-slow-after-update", "laptop-battery-draining-fast", "does-antivirus-really-slow-down-a-pc", "clean-your-pc-without-dodgy-optimisers", "windows-safe-mode-when-to-use-it-and-how-to-enter", "windows-fast-startup-why-your-pc-never-fully-shuts-down", "new-pc-what-to-do-first"],
  },
  {
    slug: "ram-full-how-to-read-memory-usage",
    lang: "en",
    traduction: "memoire-ram-saturee-comment-la-lire",
    title: "RAM Full at Idle on Windows 11 & 10: How to Read Memory Usage and What to Do",
    seoTitle: "High RAM Usage at Idle (Windows 11/10): Why Memory Is Full & Fixes",
    excerpt:
      "High RAM usage (70-90%) at idle on Windows 11 or 10? How to read Task Manager (cached, committed, available memory) and fix real memory saturation.",
    image: { src: "/images/blog/nyctale-memoire-ram-en.jpg", alt: "Reading memory in Task Manager: in use (compressed), available, committed, cached; what matters is available memory and slowness, not the percentage" },
    date: "2026-10-23",
    updated: "2026-11-10",
    readMin: 6,
    blocks: [
      {
        type: "p",
        text: "RAM that looks full at idle on Windows 11 or 10 is not always a problem: Windows deliberately keeps data cached in free memory and hands it back as soon as a program needs it. The real warning sign is available memory that stays very low while the PC gets slow. To check, open Task Manager (Ctrl + Shift + Esc), Performance tab, Memory section, then sort processes by memory to find the big consumers.",
      },
      {
        type: "p",
        text: "RAM is the computer's working space. When it truly runs short, Windows compresses data or moves part of it to the disk, which is far slower: everything turns sluggish, even if the processor and disk are fine. But a high percentage on its own does not mean memory is short. This article explains how to read each figure, how to tell well-used memory from saturated memory, and what to do in each case. If your PC is slow with no obvious cause, also see [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason).",
      },
      { type: "h2", text: "Is 'full' memory at idle always a problem?" },
      {
        type: "p",
        text: "No. Empty RAM is wasted RAM: Windows uses it to keep files and programs you opened recently or open often, so they start faster. This cached memory shows up as occupied, but it is released instantly when an application asks for it. That is why a PC can show 60 or 70% memory in use while doing nothing, and still run perfectly smoothly.",
      },
      {
        type: "p",
        text: "Trouble starts when truly available memory gets very low and slowdowns follow: windows that take a while to appear, tabs that reload, a disk that never stops working. That pair, 'little available memory + slowness', is what you are looking for, not an isolated percentage.",
      },
      { type: "h2", text: "How do you read memory in Task Manager?" },
      {
        type: "ol",
        items: [
          "Open Task Manager with Ctrl + Shift + Esc (click 'More details' if it opens in compact view).",
          "Go to the Performance tab, then click 'Memory': the graph shows usage over the last minute.",
          "Below the graph, read the counters listed below, ideally after a few minutes at idle, then during your normal use.",
          "Go back to the Processes tab and click the Memory column header to sort from hungriest to lightest.",
        ],
      },
      {
        type: "ul",
        items: [
          "In use (Compressed): memory occupied by programs and Windows. The figure in brackets is the part Windows has compressed to save space.",
          "Available: what Windows can give a program right away, cache included. This is the most telling figure: if it stays comfortable, memory is not saturated.",
          "Committed: two numbers, for example 14/20 GB. The first is memory programs have reserved, the second is the limit (RAM plus page file). It is not memory actually in use right now.",
          "Cached: memory kept in reserve to speed Windows up, released whenever needed.",
        ],
      },
      { type: "h2", text: "Committed memory is above my RAM: is the PC using the disk?" },
      {
        type: "p",
        text: "Not necessarily, and this is a very common mix-up. Many programs reserve more memory than they actually use. The 'committed' total can therefore exceed the installed RAM without Windows writing anything to disk. Cross-check it with available memory and with disk activity, also on the Performance tab.",
      },
      {
        type: "p",
        text: "We made that mistake ourselves: an early version of Nyctale's memory rule read this figure too quickly as a lack of RAM. On a real machine, it reported a shortage while 24% of memory was still available. It now requires Windows to be actually reading data back from the disk before drawing that conclusion. Remember that one figure alone is not a diagnosis: what matters is how the figures combine with the slowness you feel.",
      },
      { type: "h2", text: "What uses memory when you are doing nothing?" },
      {
        type: "p",
        text: "The first suspect is almost always the browser: every tab, every extension and every web app left open in the background takes its share, and twenty tabs can tie up several gigabytes. Next come messaging and video-call apps left open, file sync software, game launchers and manufacturer utilities that start with Windows.",
      },
      {
        type: "p",
        text: "Many of these programs start on their own with the computer, which explains memory that is already well filled 'at idle'. Cleaning up startup often solves a good part of the problem: see [which startup programs you can safely disable](/blog/startup-programs-which-ones-to-disable).",
      },
      { type: "h2", text: "What should you do when memory is really saturated?" },
      {
        type: "ul",
        items: [
          "Close the tabs and applications you are not using: it is the only action that frees memory right away.",
          "Turn on your browser's memory saving (Chrome's Memory Saver, Edge's sleeping tabs): inactive tabs release their memory.",
          "Restart: a PC left on for days, or put to sleep without ever restarting, accumulates processes that no longer close.",
          "Disable unneeded startup programs, see [a slow PC at startup](/blog/slow-pc-startup).",
          "Beware of 'RAM cleaners': forcibly emptying the cache makes Windows reload everything and slows things down more than it speeds them up.",
          "If available memory stays very low during your normal use, every day, add memory if your PC allows it.",
        ],
      },
      { type: "h2", text: "Should you add RAM or replace the PC?" },
      {
        type: "p",
        text: "Adding memory is often the most cost-effective repair when saturation is real and daily. It is not always possible: on many thin laptops, memory is soldered to the motherboard. Before deciding, also check the disk: a lack of RAM on a mechanical hard drive is all the more noticeable because the disk is slow, as explained in our article on [100% disk usage on Windows](/blog/disk-100-percent-windows).",
      },
      {
        type: "p",
        text: "Replacing the PC makes more sense when memory is soldered and insufficient, when the processor and disk are just as old, or when the repair bill outweighs the benefit. Our article [before buying a new PC](/blog/before-buying-a-new-pc) helps you decide.",
      },
      { type: "h2", text: "What does Nyctale check on the memory side?" },
      {
        type: "p",
        text: "Nyctale distinguishes three situations: working memory that is truly saturated (it calculates available memory excluding Windows' normal cache), a computer falling back on the disk for lack of RAM, and constant memory compression, a classic cause of heat when you have 'done nothing'. A dedicated rule also spots a browser taking a large share of memory, and checks whether its memory saving is already turned on. For each case, it explains the cause in plain language and suggests the right action.",
      },
      { type: "h2", text: "Conclusion: read before you buy" },
      {
        type: "p",
        text: "Well-filled memory at idle is often the sign of a Windows that is doing its job. Look at available memory and felt slowness before the percentage, close what you do not use, clean up startup, and only add RAM if saturation is real and daily. Nyctale's free analysis reads the state of memory and tells you whether it is really to blame.",
      },
    ],
    faq: [
      {
        q: "Is it normal for my RAM to be at 70% while doing nothing?",
        r: "Often yes: Windows keeps data cached in free memory and releases it as soon as a program needs it. Look at available memory and how smooth the PC feels instead.",
      },
      {
        q: "How do I see my RAM usage?",
        r: "In Task Manager (Ctrl + Shift + Esc), Performance tab, Memory section; the Processes tab, sorted by the Memory column, shows the hungriest programs.",
      },
      {
        q: "Committed memory is higher than my RAM, is that serious?",
        r: "Not necessarily: it is reserved memory, not used memory. Cross-check it with available memory and disk activity.",
      },
      {
        q: "Are RAM cleaners useful?",
        r: "No: forcibly emptying the cache makes Windows reload everything. Closing unneeded programs works better.",
      },
      {
        q: "How much RAM do I need?",
        r: "It depends on your use: watch available memory during a normal day before deciding to add more.",
      },
    ],
    liens: ["slow-computer-no-obvious-reason", "startup-programs-which-ones-to-disable", "slow-pc-startup", "disk-100-percent-windows", "before-buying-a-new-pc"],
  },
  {
    slug: "before-reformatting-your-pc-what-a-diagnostic-can-save-you",
    lang: "en",
    traduction: "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter",
    title: "Before Reformatting Your PC: What a Diagnostic Can Save You",
    seoTitle: "Reformat a Slow PC? What to Check Before You Do (Windows 10/11)",
    excerpt:
      "Should you reformat a slow PC? The causes of slowness you can fix without reinstalling Windows, what a reformat won't fix, and how to decide first.",
    image: { src: "/images/blog/nyctale-avant-formater-en.jpg", alt: "Two columns: what you can fix without reformatting (stuck program, full memory, full disk, heavy startup, browser, system files) and what a reformat does not fix (worn disk, overheating, worn battery, hardware too limited)" },
    date: "2026-10-27",
    updated: "2026-11-10",
    readMin: 7,
    blocks: [
      {
        type: "p",
        text: "Before reformatting a slow PC, check the cause first: many slowdowns come from a runaway program, full memory, a nearly full disk, too many startup programs or damaged system files, and all of them can be fixed without reinstalling Windows. Conversely, a failing disk, overheating or hardware that is too old will come back after the reformat. A few minutes of diagnosis is enough to know which case you are in.",
      },
      {
        type: "p",
        text: "Reformatting is tempting because it promises a 'like new' PC. But it has a cost: documents to back up, software to reinstall, accounts to sign back into, settings to redo, often a whole evening or more. And it repairs nothing physical. This article sorts out what a reformat really fixes, what it does not, and what to check before you decide. If your PC slows down for no visible reason, start with [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason).",
      },
      { type: "h2", text: "Why does reformatting feel like it fixes everything?" },
      {
        type: "p",
        text: "Because it resets everything at once: no more startup programs, no more piled-up extensions, no more temporary files, a suddenly very empty disk. For a few weeks, the PC feels fast. But if the real cause was one of those build-ups, fixing that one alone was enough. And if the cause was hardware, it comes back with the first heavier task.",
      },
      {
        type: "p",
        text: "There is also a case where slowness comes from a fake restart. With Windows 'Fast startup', the Shut down button does not fully clear the system session: a PC switched off every evening may not have truly restarted for days. A real restart (Start > Power > Restart) sometimes fixes in one minute what you expected to fix by reformatting.",
      },
      { type: "h2", text: "Which causes can you fix without reformatting?" },
      {
        type: "ul",
        items: [
          "A runaway program: it hogs the processor or memory. Task Manager (Ctrl + Shift + Esc), sorted by CPU then by memory, shows it in seconds.",
          "Full memory: often the browser or apps left open; see [how to read full RAM](/blog/ram-full-how-to-read-memory-usage).",
          "A nearly full disk: Windows needs free space to work; emptying the recycle bin, temporary files and old updates often frees a lot.",
          "Too many startup programs: each one slows down sign-in and takes memory; see [which startup programs to disable](/blog/startup-programs-which-ones-to-disable).",
          "A browser overloaded with tabs and extensions, which can take a large share of memory on its own.",
          "Damaged system files, which Windows can check and repair by itself with two commands ([DISM, then sfc /scannow](/blog/sfc-scannow-and-dism-which-order-read-the-results)).",
        ],
      },
      {
        type: "p",
        text: "That last case deserves attention, because it is invisible. On the work PC used to build Nyctale, the sfc /scannow command found and repaired corrupted system files. No message had warned about it, only slowdowns and erratic behaviour: exactly the kind of symptom that pushes people to reformat, while Windows can repair it for free in 10 to 20 minutes.",
      },
      { type: "h2", text: "Which causes does a reformat not fix?" },
      {
        type: "ul",
        items: [
          "A disk at end of life: reformatting does not rejuvenate it, and reinstalling Windows on a failing disk means risking losing everything a second time; see [signs of a failing hard drive](/blog/failing-hard-drive-signs).",
          "Overheating: dust in the air vents or worn thermal paste make the PC run hot, and it throttles itself to stay safe; a clogged PC will heat up again from day one. See [a fan that never stops spinning](/blog/fan-that-never-stops-spinning).",
          "A worn battery on a laptop: it drains fast, and no software gives it its capacity back.",
          "Hardware too limited for your uses: little soldered memory, a mechanical hard drive, an old processor; see [before buying a new PC](/blog/before-buying-a-new-pc).",
        ],
      },
      {
        type: "p",
        text: "Reformatting those PCs means losing a day to find the same problem again. For dust, blowing out the vents with compressed air, device off and unplugged, often fixes most of it; a full clean with fresh thermal paste usually costs 50 to 80 euros at a repair shop. For a mechanical hard drive that is still healthy but slow, swapping it for an SSD changes far more than a reinstall.",
      },
      { type: "h2", text: "What should you check before deciding?" },
      {
        type: "ol",
        items: [
          "Disk health and free space: a disk reported as unhealthy comes before everything else (back up first).",
          "Processor and memory load at idle: a program running while you do nothing is an immediate lead.",
          "Startup programs: Settings > Apps > Startup, with the impact of each one.",
          "Signs of overheating: a fan blowing hard at idle, a processor slowing down to protect itself.",
          "Recent crashes and sudden shutdowns in the Windows log: they point to hardware, power or a driver.",
          "The last real restart, Fast startup included.",
        ],
      },
      {
        type: "p",
        text: "Done by hand, these checks take several different tools. A diagnostic bundles them in one go. To compare free options, see [the best free PC diagnostic tools](/blog/best-free-pc-diagnostic-tools).",
      },
      { type: "h2", text: "What if reformatting is still necessary?" },
      {
        type: "p",
        text: "Sometimes it is: a system too damaged to repair, a serious infection, or wanting a clean slate before giving away or selling the PC. Prepare it: back up documents, photos and bookmarks to an external drive or online storage, note your licences and make sure you know your passwords, keep the manufacturer's website at hand for drivers.",
      },
      {
        type: "p",
        text: "Before a full reformat, there is a middle step: resetting Windows. In Settings > System > Recovery > Reset this PC, the 'Keep my files' option reinstalls Windows while keeping your personal documents, but removes installed apps and restores default settings. It is lighter than a reformat, and it fixes purely software problems. It does not change anything about a worn disk or overheating either.",
      },
      { type: "h2", text: "What does Nyctale check before you decide?" },
      {
        type: "p",
        text: "Nyctale runs 11 diagnostic rules that cover both columns of this article: stuck program or heavy consumer, full memory or memory made up for by the disk, fake restart caused by Fast startup, thermal throttling, recent crashes in the Windows log, full disk and disk health, worn battery, startup programs, clogged cooling, memory-hungry browser and damaged system files. For each finding, it says plainly whether the cause can be fixed by software or is hardware, and so whether a reformat would help at all.",
      },
      {
        type: "p",
        text: "It does not promise that a diagnostic always avoids a reformat: it only tells you whether the cause lies elsewhere. Repairs that change the system, such as the system file check, only run with your consent.",
      },
      { type: "h2", text: "Conclusion: diagnose before erasing" },
      {
        type: "p",
        text: "A few minutes of diagnosis can save you a day of reinstalling, or save you from reinstalling onto a disk that is about to fail. Start with a real restart, look at what is consuming resources, trim startup, check the disk and the heat; only reformat once those causes are ruled out. [Nyctale's analysis](/en) is free; the first repair is offered, and the full version costs €24.99 as a one-time purchase.",
      },
    ],
    faq: [
      {
        q: "Should I reformat a slow PC?",
        r: "Not first: many slowdowns come from a program, memory, a full disk or startup, and can be fixed without reinstalling.",
      },
      {
        q: "Does reformatting fix everything?",
        r: "No. It does not repair a worn disk, overheating caused by dust, a tired battery or hardware that is too old.",
      },
      {
        q: "What should I back up before reformatting?",
        r: "Documents, photos, browser bookmarks, software licences, and make sure you know your passwords.",
      },
      {
        q: "Is there a lighter option?",
        r: "Yes: Reset this PC with the 'Keep my files' option, in Settings > System > Recovery. Installed apps are removed, your documents stay.",
      },
      {
        q: "Does Nyctale cost anything?",
        r: "The analysis is free, the first repair is offered, then the full version costs €24.99 as a one-time purchase, with no subscription.",
      },
    ],
    liens: ["slow-computer-no-obvious-reason", "ram-full-how-to-read-memory-usage", "failing-hard-drive-signs", "before-buying-a-new-pc", "best-free-pc-diagnostic-tools", "windows-updates-stuck-or-failing", "clean-your-pc-without-dodgy-optimisers"],
  },
  {
    slug: "pc-restarts-by-itself",
    lang: "en",
    traduction: "pc-qui-redemarre-tout-seul",
    title: "PC Restarts on Its Own (or Randomly): 5 Causes and How to Check Why",
    seoTitle: "PC Keeps Restarting on Its Own or Randomly? 5 Causes & How to Check",
    excerpt:
      "Why did your PC restart on its own? How to check Windows Event Viewer logs (Event 41, 1001) in 2 minutes, find the exact cause, and fix random reboots.",
    image: { src: "/images/blog/nyctale-pc-redemarre-en.jpg", alt: "Three cases to tell apart: intended restart (update, Windows message), abrupt shutdown (black screen, events 41, 6008 and 1001 in the log) and a blue screen hidden by automatic restart" },
    date: "2026-10-30",
    updated: "2026-11-10",
    readMin: 7,
    blocks: [
      { type: "p", text: "A PC that restarts by itself almost always has an identifiable cause: a Windows update installing, overheating, a weakening power supply or battery, an unstable driver, or more rarely a faulty disk or memory. The method has two steps: first find out whether the restart was intended by Windows or was an abrupt shutdown, then read the traces Windows records after every abnormal shutdown. Those traces exist on every Windows 10 and 11 PC, and they save you from replacing parts at random." },
      { type: "p", text: "Quick answer: to check why your PC restarted, type “reliability” in the Windows search bar and open “View reliability history”, or open Event Viewer > Windows Logs > System and look for event 41 (abrupt shutdown), 6008 (unexpected shutdown) or 1001 (hidden blue screen) at the time of the restart." },
      { type: "p", text: "Nothing is more annoying than a restart in the middle of an unsaved document, and it is tempting to suspect the worst straight away. Yet a single restart is often nothing to worry about; it is repetition that should make you investigate. If your PC also shows a blue screen before restarting, read our article on [the blue screen in Windows 11](/blog/windows-11-blue-screen-fix) as well, which covers the error codes." },
      { type: "h2", text: "Is the restart intended or abrupt?" },
      { type: "p", text: "An intended restart is orchestrated by Windows: it follows an update, a driver installation or a click of yours. Windows closes programs, shows “Restarting” or “Working on updates”, then starts again. After an update it may do this at night or when you are away from the screen, which in the morning looks like a PC that restarted “by itself”." },
      { type: "p", text: "An abrupt shutdown, on the other hand, looks like a power cut: the screen goes black at once, with no message, and the PC restarts or stays off. Windows had no time to shut down properly. On the next boot it notices and writes it to the system log: event 41 (“Kernel-Power”, the system rebooted without cleanly shutting down), event 6008 (“the previous system shutdown was unexpected”) and, if a blue screen occurred, event 1001, which keeps the error code." },
      { type: "p", text: "One detail often misleads people: by default, Windows restarts automatically after a system error. The blue screen only appears for a moment, or not at all, and all you see is a restart. If you suspect this, the log will tell you: an event 1001 at the time of the restart means a blue screen you never saw." },
      { type: "h2", text: "What are the most frequent causes?" },
      { type: "h3", text: "1. A Windows update" },
      { type: "p", text: "This is the most mundane cause and the easiest to check. Windows Update restarts outside the “active hours” you have set; if they do not match your real schedule, the restart comes at the wrong time. Nothing serious: it is an intended restart, not a fault." },
      { type: "h3", text: "2. Overheating" },
      { type: "p", text: "When the processor reaches a dangerous temperature, it first slows down to protect itself, then the PC cuts out if that is not enough. The typical sign: a shutdown during a game, a video export or a long session, and a fan that blows hard even at idle. On a PC more than three or four years old, dust in the vents and worn thermal paste are the most common cause." },
      { type: "p", text: "To find out whether your PC is affected, measure it: our guide to [normal CPU and GPU temperatures](/blog/normal-cpu-gpu-temperatures) explains how, and where to find your model's limit." },
      { type: "h3", text: "3. A weakening power supply or battery" },
      { type: "p", text: "On a desktop, a tired or undersized power supply gives out when power demand rises, typically under graphics load. On a laptop, a worn battery can cut the machine off well before it shows 0%. A faulty power strip or a power cut leave exactly the same traces as a fault: that is why an abrupt shutdown on its own does not prove overheating." },
      { type: "h3", text: "4. An unstable driver or program" },
      { type: "p", text: "A faulty graphics, Wi-Fi or storage driver causes blue screens, and therefore restarts. Suspicion grows when the problems started right after a driver update or after installing software that adds drivers (antivirus, monitoring tools, peripheral software)." },
      { type: "h3", text: "5. A faulty disk or memory" },
      { type: "p", text: "A faulty memory module or a disk near the end of its life cause random crashes, unrelated to load or updates. It is the least frequent cause, but the most important one to catch, because it puts your data at risk." },
      { type: "h2", text: "How to check why your PC restarted on its own (step by step)" },
      { type: "p", text: "Work in this order, from simplest to most technical. Most of the time, the cause shows up within the first three steps." },
      {
        type: "ol",
        items: [
          "Note the context of each restart: the time, what you were doing (gaming, video, nothing at all), and whether the PC was on battery or plugged in. A restart always under load points to heat or power; at idle, to a driver or hardware.",
          "Open Settings > Windows Update > Update history. An update installed at the time of the restart explains everything.",
          "Type “reliability” in Windows search and open “View reliability history”. This monitor shows, day by day, improper shutdowns and application crashes, in a more readable form than Event Viewer.",
          "For the details, open Event Viewer (right-click Start), then Windows Logs > System, and filter on IDs 41, 6008 and 1001. Compare their times with your restarts.",
          "Keep an eye on heat: a fan that never stops is a clue, see [a PC fan always running at full speed](/blog/fan-that-never-stops-spinning).",
          "If you suspect a hidden blue screen, turn off automatic restart: Control Panel > System > Advanced system settings > Startup and Recovery, untick “Automatically restart”. On the next crash, the blue screen will stay up with its code.",
          "Finally, check the hardware: disk health (see [signs of a failing hard drive](/blog/failing-hard-drive-signs)) and memory, with the Windows Memory Diagnostic tool (type mdsched in search).",
        ],
      },
      { type: "p", text: "One trap to know when reading the log: a single abrupt shutdown often writes two or three events at once (41 on reboot, 6008, and 1001 if there was a blue screen). Counting log lines therefore overstates the number of crashes. Nyctale itself had this flaw in an early version: one incident counted as three and looked like a serious problem. It now groups events written less than ten minutes apart, to count incidents rather than lines. Our page on [diagnosing crashes and Kernel-Power event 41](/diagnostic-crash-pc) compares this reading with Event Viewer and other free tools." },
      { type: "h2", text: "What do you do for each cause?" },
      {
        type: "ul",
        items: [
          "Update: let it finish, then set your active hours in Settings > Windows Update > Advanced options, so restarts happen when you are not working.",
          "Overheating: dust out the vents with a can of compressed air, with the device off, unplugged, and preferably outdoors. Do not rest a laptop on a bed or sofa. If the heat persists, a full clean with fresh thermal paste at a repair shop usually costs 50 to 80 euros. No software can fix dust.",
          "Driver: if the problem began after a driver update, open Device Manager, right-click the device > Properties > Driver > “Roll Back Driver”.",
          "Power supply or battery: plug the PC straight into the wall, without a power strip, and remove recently added hardware. On a laptop, compare behaviour on battery and on mains power.",
          "Disk or memory: back up your files before anything else, then have the faulty part replaced.",
        ],
      },
      { type: "h2", text: "When should you see a professional?" },
      { type: "p", text: "Call a repairer if abrupt shutdowns keep happening with no cause found after these checks, if the PC cuts out as soon as it works a little despite dusting, if the disk shows signs of wear, or if the computer no longer starts at all. In every case, back up your data first: it is the one action you can never regret. And if you are tempted to reinstall everything, first read [what a diagnostic can save you before reformatting](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you): reformatting fixes neither overheating nor a tired power supply." },
      { type: "p", text: "If your PC does not restart but stays frozen, with a still picture and a stuck mouse, the approach is different: see [how to tell whether a freezing PC has a hardware or software problem](/blog/pc-freezes-hardware-or-software)." },
      { type: "h2", text: "Conclusion: read the traces rather than guess" },
      { type: "p", text: "Windows keeps a record of every abnormal shutdown; you just need to know where to look. [Nyctale's analysis](/en) does it for you: it reads the system log for the last thirty days, counts distinct incidents, and treats three or more abrupt shutdowns in a month as the most serious sign in its report. It also cross-checks those shutdowns with the episodes where the processor had to slow down to protect itself from heat: when both coincide, with no stuck program to explain them, it points to cooling rather than software. The analysis is free, the first repair is on the house, and the full version costs €24.99 as a one-time purchase." },
    ],
    faq: [
      {
        q: "Why does my PC restart without warning?",
        r: "Most often because of a Windows update, overheating, a weakening power supply or battery, an unstable driver, and more rarely a faulty disk or memory. The Windows log lets you decide between them.",
      },
      {
        q: "How do I see unexpected shutdowns in Windows?",
        r: "The simplest way: type “reliability” in search and open the reliability history. For details, Event Viewer, System log, IDs 41, 6008 and 1001.",
      },
      {
        q: "Can a PC restart because of heat?",
        r: "Yes. An overheated processor first slows down, then the PC cuts out to protect its components. A shutdown under load with a noisy fan is the typical sign.",
      },
      {
        q: "Why don't I see the blue screen?",
        r: "Because Windows restarts automatically after a system error. Untick “Automatically restart” in Startup and Recovery to keep the blue screen and its code on display.",
      },
      {
        q: "Can Nyctale find the cause?",
        r: "Its free analysis reads the abnormal shutdowns of the last thirty days, disk health and signs of overheating, and states the most likely cause in plain language.",
      },
    ],
    liens: ["normal-cpu-gpu-temperatures", "windows-11-blue-screen-fix", "fan-that-never-stops-spinning", "failing-hard-drive-signs", "before-reformatting-your-pc-what-a-diagnostic-can-save-you", "pc-freezes-hardware-or-software", "windows-11-crashes-at-startup", "buying-a-used-pc-inspection-checklist", "windows-event-viewer-how-to-read-the-log", "windows-fast-startup-why-your-pc-never-fully-shuts-down"],
  },
  {
    slug: "pc-freezes-hardware-or-software",
    lang: "en",
    traduction: "pc-qui-freeze-materiel-ou-logiciel",
    title: "PC freezes: hardware or software problem?",
    seoTitle: "PC Keeps Freezing Randomly (Windows 10/11): Hardware or Software?",
    excerpt: "Screen frozen, mouse stuck? How to tell whether your Windows 10/11 PC freezes because of software or a hardware fault (RAM, disk, heat) and fix it.",
    image: {
      src: "/images/blog/nyctale-pc-freeze-en.jpg",
      alt: "Three freeze profiles: likely software (always with the same program, never in Safe Mode), likely heat (after a while or under load, fan blowing hard) and likely hardware (at random, even at idle, in Safe Mode too)"
    },
    date: "2026-11-03",
    readMin: 7,
    blocks: [
      {
        type: "p",
        text: "A PC that freezes is suffering either from software hogging the processor, memory or disk, or from a struggling component: overheating, a tired disk, faulty memory, an unstable driver. To decide, four clues are usually enough: is the freeze total or limited to one window, when does it happen, what does the Windows history say, and does the PC still freeze in Safe Mode? If it never freezes in Safe Mode, a program or driver is to blame; if it freezes there too, hardware becomes the main suspect."
      },
      {
        type: "p",
        text: "A freeze is more puzzling than a crash: no blue screen, no message, just a still picture and a power button you end up holding down. It does leave clues, though, provided you note them at the right moment. This article gives an elimination method, from the simplest test to the most technical. If your PC is not frozen but merely slow, read [why a computer is slow for no obvious reason](/blog/slow-computer-no-obvious-reason) instead."
      },
      {
        type: "h2",
        text: "Freeze, crash or slowdown: what are we talking about?"
      },
      {
        type: "p",
        text: "Three situations look alike but have different causes. A slowdown is a PC that responds, but late. A crash is a stop: blue screen, black screen, restart. A freeze is a PC that is still on but no longer responds at all, with a frozen picture and sometimes looping sound."
      },
      {
        type: "p",
        text: "The distinction matters, because a freeze you end by holding the power button becomes, as far as Windows is concerned, an abrupt shutdown: at the next startup, the system log records event 41 (Kernel-Power). So if you see those events piling up, they are not necessarily crashes; they may be your own forced restarts after a freeze. Our article on [a PC that restarts by itself](/blog/pc-restarts-by-itself) explains how to read those traces, and the one on [the Windows 11 blue screen](/blog/windows-11-blue-screen-fix) covers freezes that end in a system error."
      },
      {
        type: "h2",
        text: "Is the PC really frozen, or just very busy?"
      },
      {
        type: "p",
        text: "Before suspecting a fault, check that the system is truly stuck. An overloaded PC can look frozen for a minute or two and then recover: that is overload, not a freeze. Four quick tests, in order:"
      },
      {
        type: "ol",
        items: [
          "Wait two minutes without touching anything. If the PC recovers, it was busy: a program, an update or an overloaded disk was holding it up.",
          "Press Ctrl + Shift + Esc to open Task Manager. If it opens, Windows is still running: see which program is taking up the processor, memory or disk, and close it.",
          "Press the Num Lock key. If its light turns on and off, on most keyboards, the system still responds to the keyboard: the block is more likely in the display or a single program.",
          "Press Windows + Ctrl + Shift + B. This shortcut restarts the graphics driver: a beep and a screen that flickers and comes back point to a display problem, often the graphics card driver."
        ]
      },
      {
        type: "p",
        text: "If only one application is frozen and the rest responds, the problem is almost always software: the program is waiting for a resource, looping or crashing, and Windows adds “Not responding” to its title bar. If everything is frozen, mouse included, and none of these tests gets a response, the cause runs deeper: an overloaded system, the disk, memory, a driver or hardware."
      },
      {
        type: "h2",
        text: "When does the freeze happen?"
      },
      {
        type: "p",
        text: "The moment of the freeze is the most useful clue, and it costs nothing: note it for a week, along with what you were doing at the time."
      },
      {
        type: "h3",
        text: "Always with the same program"
      },
      {
        type: "p",
        text: "A game, an editing program, one particular browser: the culprit is that program, its extension or the driver it uses most, usually the graphics driver. Updating or reinstalling the program is the first thing to try."
      },
      {
        type: "h3",
        text: "After a while or under heavy load"
      },
      {
        type: "p",
        text: "A PC that lasts twenty minutes and then freezes during a game or a video export points to heat, especially if the fan is blowing hard. The processor first slows itself down for protection, then the system can lock up or cut out. Our article on [a fan that never stops spinning](/blog/fan-that-never-stops-spinning) helps sort this out."
      },
      {
        type: "h3",
        text: "When a lot is open"
      },
      {
        type: "p",
        text: "If freezes come with many tabs or programs open, the working memory is probably full: Windows falls back on the much slower disk, and everything stalls at times. See [how to read a full RAM](/blog/ram-full-how-to-read-memory-usage)."
      },
      {
        type: "h3",
        text: "At random, even at idle"
      },
      {
        type: "p",
        text: "A freeze unrelated to what you are doing, including when the PC is idle, points to hardware: a failing disk, a faulty memory stick, an unstable power supply. It is the least common case, but the one that deserves the most attention, because your data may be at stake."
      },
      {
        type: "h3",
        text: "Since a specific update"
      },
      {
        type: "p",
        text: "If the freezes started right after a Windows update, a driver update or a software install, the coincidence is a strong clue: roll back before looking any further."
      },
      {
        type: "h2",
        text: "Where does Windows keep a record of freezes?"
      },
      {
        type: "p",
        text: "A freeze leaves no message on screen, but it often leaves traces in the logs, as long as you read them soon afterwards."
      },
      {
        type: "ul",
        items: [
          "Reliability history: type “reliability” in Windows search and open “View reliability history”. It shows, day by day, applications that stopped responding, improper shutdowns and hardware failures. The same program coming back every day is a serious suspect.",
          "Event Viewer, Application log: event 1002 (“Application Hang”) names the program that stopped responding.",
          "Event Viewer, System log: repeated warnings from the “disk” source (event 153, an I/O operation was retried) or from the storage controller (event 129, a reset) at the time of the freezes point to the disk or its connection.",
          "Event 41 at restart only confirms that the PC was switched off without a clean shutdown, which also happens when you force it off after a freeze."
        ]
      },
      {
        type: "p",
        text: "Compare the times of these events with your notes. A program that shows up at every freeze points to software; disk errors at every freeze point to hardware; no trace at all, with random freezes, suggests memory or the power supply."
      },
      {
        type: "h2",
        text: "How do you isolate the cause: software or hardware?"
      },
      {
        type: "p",
        text: "If the clues are not enough, work by elimination, from simplest to most technical."
      },
      {
        type: "ol",
        items: [
          "Start in Safe Mode: Settings > System > Recovery > Advanced startup > Restart now, then Troubleshoot > Advanced options > Startup Settings > Restart, and press 4. Windows then loads only the essentials. Use the PC that way for as long as it normally takes for a freeze to happen.",
          "If the PC never freezes in Safe Mode, the culprit is a driver or a program loaded at startup. Do a clean boot: type msconfig, Services tab, tick “Hide all Microsoft services”, then “Disable all”, and disable the programs in the Startup tab of Task Manager. Then re-enable them in small groups to find the culprit. Our guide to [startup programs you can disable](/blog/startup-programs-which-ones-to-disable) helps you sort them.",
          "If the PC freezes in Safe Mode too, hardware becomes the main suspect. Test the memory with the Windows Memory Diagnostic tool (type mdsched in search): it restarts the PC and checks the memory before Windows loads.",
          "Check the disk's health and back up your files before any other test: see [signs of a failing hard drive](/blog/failing-hard-drive-signs).",
          "Unplug recently added hardware (USB stick, external drive, card) and, on a desktop PC, plug it straight into the wall, without a power strip."
        ]
      },
      {
        type: "h2",
        text: "What do you do depending on the answer?"
      },
      {
        type: "ul",
        items: [
          "A program is to blame: update or reinstall it, disable its extensions, and limit the programs that launch at startup.",
          "A driver is to blame: if the problem began after an update, open Device Manager, right-click the device > Properties > Driver > “Roll Back Driver”. Otherwise, install the manufacturer's version.",
          "Full working memory: close unused tabs and programs; if it keeps coming back, adding memory fixes the problem for good.",
          "Heat: dust out the vents with a can of compressed air, with the device switched off and unplugged, and never rest a laptop on a bed or sofa. If it keeps overheating, a clean with fresh thermal paste at a repair shop usually costs 50 to 80 euros. No software can fix dust.",
          "Faulty disk or memory: back up immediately, then have the part replaced. Before reinstalling everything, read [what a diagnostic can save you before reformatting](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you): reformatting fixes neither a tired disk nor overheating."
        ]
      },
      {
        type: "h2",
        text: "Conclusion: a freeze is diagnosed by elimination"
      },
      {
        type: "p",
        text: "A freeze does not reveal its cause, but when it happens, the Windows logs and the Safe Mode test are almost always enough to choose between software, heat and hardware. [Nyctale's analysis](/en) does not see the freeze itself, since it is not running while the freeze happens; what it does read is the list of suspects: programs using a processor core for no reason, working memory that is full or spilling onto the disk, episodes over the past two weeks where the processor had to slow down because of heat, abrupt shutdowns in the past month, and a disk that is nearly full or reported unhealthy by Windows. The analysis is free, the first repair is on the house, and the full version costs €24.99 as a one-time purchase."
      },
      { type: "p", text: "If the freeze comes after a while in use, check the heat: [how to tell if your PC runs too hot](/blog/normal-cpu-gpu-temperatures) gives the measuring method, at idle and then under load." }
    ],
    faq: [
      {
        q: "Why does my PC freeze?",
        r: "Most often because a program or driver is blocking the system, the working memory is full or the PC is overheating; more rarely because of a faulty disk, memory stick or power supply."
      },
      {
        q: "How do I know if the problem is hardware?",
        r: "If the PC also freezes in Safe Mode, or at random even when idle, hardware becomes the main suspect. Then test the memory with mdsched and check the disk's health."
      },
      {
        q: "Can a disk freeze the whole computer?",
        r: "Yes. A disk struggling to read or write blocks Windows while it waits for answers. Warnings from the “disk” source in the System log at the time of the freezes confirm it."
      },
      {
        q: "Should I force the PC off when it is frozen?",
        r: "Only as a last resort, after waiting two minutes and trying Ctrl + Shift + Esc. A forced shutdown can lose unsaved work and later shows up as an abrupt shutdown (event 41)."
      },
      {
        q: "What does Nyctale read?",
        r: "Its free analysis reads runaway programs, working memory, thermal throttling, abrupt shutdowns and disk health, then states the most likely cause in plain language."
      }
    ],
    liens: [
      "pc-noises-what-each-sound-means",
      "normal-cpu-gpu-temperatures",
      "pc-restarts-by-itself",
      "ram-full-how-to-read-memory-usage",
      "failing-hard-drive-signs",
      "fan-that-never-stops-spinning",
      "ssd-lifespan-how-to-read-wear-and-health"
    ]
  },
  {
    slug: "normal-cpu-gpu-temperatures",
    lang: "en",
    traduction: "temperature-normale-processeur-carte-graphique",
    title: "How to Tell If Your PC Runs Too Hot: Normal CPU and GPU Temperatures",
    seoTitle: "Normal CPU and GPU Temperatures: Is Your PC Running Too Hot?",
    excerpt: "Is your PC running too hot? How to measure CPU and GPU temperatures at idle and under load, spot thermal throttling, and cool your computer down.",
    image: {
      src: "/images/blog/nyctale-pc-temperature-en.jpg",
      alt: "Three levels: normal (fan rises under load then settles), keep an eye on it (loud fan at idle, PC slows under load) and act (shutdowns under load, artefacts on screen)"
    },
    date: "2026-11-06",
    readMin: 8,
    blocks: [
      {
        type: "p",
        text: "There is no universal normal temperature: it depends on the processor or graphics card model, the load and the ventilation. To know whether your PC runs too hot, measure at idle and then under load, compare with the limit the manufacturer gives for your exact model, and watch how the machine behaves: fan at full speed at idle, slowdowns under load, sudden shutdowns."
      },
      {
        type: "p",
        text: "The charts online give precise ranges, but they do not agree from one site to the next, and what is ordinary for a thin laptop would be abnormal in a well-ventilated tower. Rather than a number to remember, here is a method, and how to read what it tells you."
      },
      {
        type: "h2",
        text: "Is there a normal temperature for a PC?"
      },
      {
        type: "p",
        text: "No, not a single one. A processor goes from a calm temperature to a high one within seconds as soon as it is asked to work: that is ordinary behaviour, and the fan is there to keep up. The value you read also depends on the room, the case, the age of the machine and how the manufacturer tuned the cooling."
      },
      {
        type: "p",
        text: "The only solid reference is the manufacturer's limit, and that varies too. Intel, for example, says the maximum junction temperature differs by product and is usually [between 100°C and 110°C](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html). Be careful what that figure means: it is the point where protections kick in, not a cruising temperature to aim for, nor proof that a value just below it is healthy."
      },
      {
        type: "p",
        text: "So the right question is not 'how many degrees?' but 'when, and what is the machine doing at that moment?'. A high temperature during a video render that falls afterwards has nothing in common with a high temperature while nothing is running."
      },
      {
        type: "h2",
        text: "What is the average CPU temperature?"
      },
      {
        type: "p",
        text: "If you want an order of magnitude before measuring, here are the ranges most often observed on a healthy PC in a room at around 20 to 25°C. They are typical values, not a manufacturer standard: your model can sit a little outside them and be perfectly fine."
      },
      {
        type: "ul",
        items: [
          "At idle (desktop open, nothing running): usually around 30 to 50°C, a little more on a thin laptop.",
          "Under an ordinary load (browsing, office work, video): usually around 50 to 70°C.",
          "Under heavy, sustained load (games, video export): around 70 to 85°C is common on a desktop; a thin laptop often reaches 85 to 95°C.",
          "Close to your model's maximum, or high while nothing is running: that is the case to investigate, with the method below."
        ]
      },
      {
        type: "p",
        text: "Some recent processors are designed to go up to their limit whenever the cooling allows: AMD has said, for example, that its Ryzen 7000 desktop processors running at 95°C under full load is intended behaviour. An average therefore tells you little on its own; what counts is whether the temperature falls after the effort and whether the PC keeps its speed."
      },
      {
        type: "h2",
        text: "How do you measure CPU and GPU temperature?"
      },
      {
        type: "p",
        text: "You need a utility that reads the sensors. HWiNFO, covered in our [selection of free diagnostic tools](/blog/best-free-pc-diagnostic-tools), shows both the processor and the graphics card. For the graphics card alone, Task Manager (Performance tab, GPU section) also shows the temperature on many PCs with a dedicated card. Measuring carries no risk: these tools only read."
      },
      {
        type: "ol",
        items: [
          "Wait five to ten minutes after startup: Windows often works in the background right after boot, which would skew the reading.",
          "Close your programs and note the idle temperature, along with the fan noise.",
          "Run what you normally do when the PC struggles: a game, a video export, a long work session. Let it go for at least fifteen minutes, because heat builds up.",
          "Note the settled value rather than a one-second peak, and look at the processor frequency: if it drops while the task continues, that is an important clue.",
          "Stop the task and watch: the temperature should fall and the fan should calm down within a few minutes."
        ]
      },
      {
        type: "p",
        text: "Repeat the measurement with the PC in its usual spot. A laptop tested on a desk and then used on a sofa gives very different numbers."
      },
      {
        type: "h2",
        text: "How do you know whether the reading is worrying?"
      },
      {
        type: "p",
        text: "First find the exact name of your component, shown by your utility or in Task Manager, then its page on the manufacturer's site: Intel or AMD for the processor, the chip or card maker for graphics. The term to look for is the maximum operating temperature, sometimes written Tjunction or Tjmax. Then compare your reading with that limit, and read it together with the behaviour:"
      },
      {
        type: "ul",
        items: [
          "Well below the limit under load, then calm again afterwards: all is fine, even if the number looks high to you.",
          "Close to the limit under load, but with no loss of speed: keep an eye on it. Some recent processors and thin laptops are tuned to run hot, and this does not prove a fault.",
          "Close to the limit with a collapsing frequency: the PC is throttling. You lose performance, and the cooling cannot keep up.",
          "Temperature that stays high at idle, fan blowing while nothing is running: this is the most telling sign, whatever the exact number."
        ]
      },
      {
        type: "h2",
        text: "What is thermal throttling?"
      },
      {
        type: "p",
        text: "A processor has [two protections, according to Intel](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html): throttling, then automatic shutdown. When the chip gets too hot, it first reduces its power to stay at a safe temperature: the PC slows down, with no error message at all. That is why a machine can turn slow under load without anything appearing to crash. If throttling is not enough, the PC cuts out."
      },
      {
        type: "p",
        text: "Windows keeps a record of these episodes: event 37 from the Kernel-Processor-Power source, in the System log. But do not read it too quickly. It only says the processor was limited, and heat is not the only possible reason: a power limit, the battery or a manufacturer profile produce the same event."
      },
      {
        type: "p",
        text: "We fell for this ourselves. On the PC used to calibrate Nyctale, the first version of the rule concluded it was dust. Looking closely at the 12 events in the period, 8 fell within ten minutes of a startup, and the other 4 reported a continuous limit lasting 33 to 48 hours, in other words a permanent power cap. Not one was a heat spike."
      },
      {
        type: "h2",
        text: "What can Nyctale check, and what can it not see?"
      },
      {
        type: "p",
        text: "To be clear: Nyctale does not read any temperature. It uses no sensor and no driver. Its free analysis reads the Windows log over 14 days and discards what misleads: limits at startup, limits on battery, where throttling is intended, and permanent caps lasting an hour or more. It then needs at least three real episodes before reporting that the PC is slowing itself down to avoid overheating."
      },
      {
        type: "p",
        text: "It cross-checks that result with what is running at the time. If the machine throttles while lightly loaded and no stuck program explains the heat, Nyctale concludes the problem is most likely the cooling, and says no software can fix it. If a program is to blame, it points you there first. It also flags a processor running below 60% of its normal speed, which can come from heat or from an overly strict power-saving mode."
      },
      {
        type: "p",
        text: "Its limit: this reading covers the processor. For the graphics card, only a measurement with a utility will tell you."
      },
      {
        type: "h2",
        text: "What do you do when the temperature climbs?"
      },
      {
        type: "p",
        text: "Go from the simplest to the most expensive, measuring again after each step:"
      },
      {
        type: "ol",
        items: [
          "Look for a runaway program: in Task Manager, sort by processor. It is the quickest cause to fix, as our guide to [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason) explains.",
          "Free up the airflow: a laptop on a bed, sofa or cushion has its air intakes blocked. Put it on a hard surface.",
          "Dust the vents with a can of compressed air, with the device off and unplugged, preferably outdoors. Also check that the fan spins: our article on [a fan that never stops](/blog/fan-that-never-stops-spinning) goes through the causes.",
          "Check the power mode: Balanced is enough for everyday use and runs cooler than maximum performance modes.",
          "In games, cap the frame rate: the graphics card stops working harder than it needs to.",
          "If the heat persists on a machine several years old, the thermal paste is probably worn. A full clean with fresh paste at a repair shop usually costs 50 to 80 euros."
        ]
      },
      {
        type: "p",
        text: "Be wary of any program that promises to cool your PC: if the cause is dust or thermal paste, no software will change anything."
      },
      {
        type: "h2",
        text: "When should you really worry?"
      },
      {
        type: "p",
        text: "Three signs call for action right away. The PC shuts down or [restarts by itself](/blog/pc-restarts-by-itself) during heavy work: the final protection has probably kicked in, especially if the fan was blowing hard just before. It [freezes](/blog/pc-freezes-hardware-or-software) after a while in use. Or artefacts appear on screen under load (blotches, coloured shapes, lines), which points to the graphics card."
      },
      {
        type: "p",
        text: "In those cases, stop heavy tasks, back up your important files and have the machine checked if the steps above change nothing. Keep in mind that a sudden shutdown alone does not prove overheating: a power cut, a held button or an empty battery give the same result. What counts is the combination with throttling or load."
      },
      {
        type: "h2",
        text: "Conclusion: a method rather than a number"
      },
      {
        type: "p",
        text: "Measure at idle and under load, compare with your model's page, watch what the machine does. If you want to know, without a technical tool, whether your processor has throttled over the past two weeks, [Nyctale's free analysis](/en) reads those episodes in the Windows log and tells you whether the cooling is to blame."
      }
    ],
    faq: [
      {
        q: "What is a normal processor temperature?",
        r: "There is no single value: it depends on the model, the load and the cooling. As an order of magnitude, a healthy PC usually sits around 30 to 50°C at idle and 70 to 85°C under heavy load, and a thin laptop often goes higher. Compare your reading with the maximum temperature on your model's page, and above all check that the temperature falls after the effort."
      },
      {
        q: "Why does my PC slow down when it heats up?",
        r: "The chip reduces its power to stay at a safe temperature: that is thermal throttling. The PC turns slow without showing any error."
      },
      {
        q: "How do I measure my PC's temperature safely?",
        r: "With a sensor-reading utility such as HWiNFO, at idle and then after at least fifteen minutes under load. These tools change nothing."
      },
      {
        q: "Should I replace the thermal paste?",
        r: "Only if the PC still runs hot after a good dusting, most often on a machine several years old. A repair shop usually does it for 50 to 80 euros along with a full clean."
      },
      {
        q: "Does Nyctale show the PC's temperature?",
        r: "No. It does not read temperature sensors. It reads the episodes where the processor was limited in the Windows log, discards false signals and cross-checks the result with the machine's load."
      }
    ],
    liens: [
      "pc-noises-what-each-sound-means",
      "fan-that-never-stops-spinning",
      "pc-restarts-by-itself",
      "pc-freezes-hardware-or-software",
      "slow-computer-no-obvious-reason", "laptop-battery-draining-fast"]
  },
  {
    slug: "pc-noises-what-each-sound-means",
    lang: "en",
    traduction: "bruits-du-pc-ce-que-signifie-chaque-bruit",
    title: "PC Noises: What Each Sound Means (Disk, Fan, Coil Whine)",
    seoTitle: "Strange PC Noise: Clicking, Whirring or Whining, What to Do?",
    excerpt: "Clicking, whirring, grinding, high-pitched whine or beeps: identify which component is making noise, judge how serious it is and know when to back up urgently.",
    image: {
      src: "/images/blog/nyctale-pc-noises-en.jpg",
      alt: "Three levels of PC noise severity: normal (fan rising under load, soft hard drive scratching while reading), keep an eye on it (loud fan at idle, fan rubbing or ticking, high-pitched whine in games) and act now (repeated hard drive clicks, electrical crack or burning smell, beeps and a PC that will not start)"
    },
    date: "2026-11-10",
    updated: "2026-12-25",
    readMin: 8,
    blocks: [
      { type: "p", text: "Repeated clicking from the hard drive is the most serious noise: back up your data right away. A whoosh that rises and falls with activity is normal; if it stays loud at idle, a program or dust is making the machine hot. A high-pitched whine that changes with load, especially in games, is usually coil whine: annoying, rarely dangerous. Before you worry, locate the source and note when the noise appears." },
      { type: "p", text: "A computer is never completely silent, and a new noise is all the more worrying when you do not know where it comes from. This guide helps you sort it out: how to locate a noise, what each family of sounds means (disk, fan, whine, vibration, beeps), which ones call for immediate action, and what diagnostic software can or cannot confirm. For a fan that never calms down, see also [the guide to a PC fan that never stops spinning](/blog/fan-that-never-stops-spinning)." },
      { type: "h2", text: "How do you locate a computer noise?" },
      { type: "p", text: "The same noise can come from several components. Two questions are often enough: where is it, and when does it appear?" },
      { type: "ol", items: [
        "Listen at idle, a few minutes after startup, then during a heavy task (a game, a video export, copying large files). A noise that follows the load comes from a fan or an electronic whine; a noise that follows file reads comes from the disk.",
        "Bring your ear close to each area of the case: the front and drive bays for the hard drive, the top and back for the processor and case fans, the graphics card in the middle, the power supply at the top or bottom at the back. On a laptop, listen near the air vents.",
        "Open Task Manager (Ctrl + Shift + Esc), Processes tab, and watch the CPU and Disk columns when the noise appears: a spike at the same moment is an excellent clue.",
        "Note the exact moment: only at startup, when going to sleep, in games, all the time. If you can, record the noise with your phone; a repair shop will identify it faster.",
      ] },
      { type: "p", text: "Never stop a fan with your finger or an object to “test” it: you could break a blade or let the machine overheat. Switching the computer off and checking for a cable or dust in a fan is safer." },
      { type: "h2", text: "Why is my PC making a clicking noise?" },
      { type: "p", text: "A clicking noise from a PC usually comes from a mechanical hard drive or from a fan. If your PC has a hard drive and the click is new and keeps repeating, back up your files first. If it only has an SSD, look for a cable or dust touching a fan. A muffled click is just harder to locate: the case or the desk dampens the sound, so it does not tell you which part is responsible." },
      { type: "ul", items: [
        "Repeated clicks, with files that open slowly or a PC that freezes: suspect the hard drive and back up right away.",
        "Fast, regular ticking that speeds up and slows down with the airflow: something is touching a fan.",
        "A single click when the PC turns on, shuts down or goes to sleep: usually normal, from the hard drive parking its heads or a relay in the power supply.",
      ] },
      { type: "h2", text: "Is a clicking or grinding hard drive serious?" },
      { type: "p", text: "It depends on the kind of click. A mechanical hard drive has spinning platters and a read head that moves. Soft, discreet scratching while it reads or writes is normal: that is the head positioning itself. A slightly louder click when the PC shuts down or goes to sleep, as the heads park, is normal too. The manufacturer Seagate describes these sounds on its page about [identifying hard drive sounds](https://www.seagate.com/support/kb/identifying-hard-drive-sounds-and-determining-what-they-mean/)." },
      { type: "p", text: "What should alarm you is a new, regular noise: a sharp click repeating every few seconds, a metallic grinding or scraping, or a drive that spins up, stops and spins up again in a loop, sometimes while the PC freezes. These symptoms often signal a mechanical failure in progress." },
      { type: "ul", items: [
        "Back up your important files immediately to another device (external drive, USB stick, cloud storage), starting with what cannot be replaced: photos, documents.",
        "Then use the drive as little as possible: no defragmentation, no repeated checks, no unnecessary large transfers.",
        "If the data is precious and the drive no longer reads, switch it off and take it to a data recovery service rather than insisting.",
      ] },
      { type: "p", text: "An SSD has no moving parts: it makes no noise, even at the end of its life. A click on a PC with only an SSD therefore comes from somewhere else, most often a fan. Silence does not prove an SSD is healthy either: to know a drive's real condition, read [the signs of a failing hard drive and the SMART test](/blog/failing-hard-drive-signs)." },
      { type: "h2", text: "Whooshing, droning or rubbing: what is the fan telling you?" },
      { type: "p", text: "A fan produces several different noises, and they do not mean the same thing." },
      { type: "h3", text: "A whoosh that rises then falls" },
      { type: "p", text: "This is normal: the processor or graphics card heats up during an effort, the fan speeds up, then slows down when the load drops. Nothing to do." },
      { type: "h3", text: "A loud fan at idle" },
      { type: "p", text: "If the fan blows hard while you are doing nothing, the processor is still getting hot. Two causes dominate: a program looping in the background, or heat that is not being removed well (dust in the vents, a laptop resting on a bed or sofa, worn thermal paste on a machine several years old). Task Manager settles it in seconds. If no program explains the heat, a clean-out is needed; at a repair shop, a full clean with fresh thermal paste usually costs 50 to 80 euros. To go further, see [how to tell if your PC is running too hot](/blog/normal-cpu-gpu-temperatures)." },
      { type: "h3", text: "Rubbing, rhythmic ticking or an irregular noise" },
      { type: "p", text: "A fan that rubs, ticks with every turn or makes a noise that varies regardless of load has a mechanical problem: a cable touching the blades, built-up dust, a worn bearing. Switch off, unplug, look: moving a cable aside or removing dust often fixes it. A worn bearing, recognisable by a low drone or a squeak at startup that fades as it warms up, is fixed by replacing the fan, an inexpensive part on a desktop PC. Do not wait too long: a fan that slows down or stops lets the machine overheat." },
      { type: "h2", text: "A high-pitched whine or buzz: should you worry?" },
      { type: "p", text: "A high-pitched whine, sometimes close to a buzz, whose pitch changes with activity is usually coil whine. It comes from the coils in the power circuits, most often on the graphics card or in the power supply, which vibrate slightly depending on the current flowing through them. It is typical of games and game menus, where the graphics card renders hundreds of frames per second." },
      { type: "p", text: "This noise is annoying but is generally not a sign of failure. Its intensity varies from one unit to another of the same model. To reduce it, cap the frame rate (vertical sync or a frame limiter in the game or graphics driver): the whine often drops sharply in menus. If it is unbearable on a new product, the seller's warranty is the only real solution." },
      { type: "p", text: "Important exception: a sharp electrical crack, a buzz with a smell of burning or hot plastic, or smoke is not coil whine. Switch the computer off, unplug it and do not turn it back on until it has been checked, especially the power supply." },
      { type: "h2", text: "Humming, vibration or beeps: how do you sort the rest?" },
      { type: "h3", text: "A low hum or vibration" },
      { type: "p", text: "It often comes from a part that vibrates rather than a failing component: a loose screw, a badly fixed side panel, a hard drive not screwed into its bay, a spinning optical drive, or a case standing on a surface that resonates. Press gently on the panel while the noise is there: if it stops, tighten the screws or put the PC on a more stable surface." },
      { type: "h3", text: "Beeps at startup" },
      { type: "p", text: "Beeps from the motherboard at startup are error codes: they report a problem detected before Windows even starts, often the memory or the graphics card. Their meaning depends on the motherboard or computer manufacturer: count the beeps (long and short) and look them up in your model's documentation. A single short beep followed by a normal startup is, on some machines, the usual signal that all is well." },
      { type: "h3", text: "Which noise calls for immediate action?" },
      { type: "ul", items: [
        "Repeated clicks, grinding or looping spin-ups from the hard drive: back up immediately.",
        "Electrical cracking, burning smell or smoke: switch off and unplug.",
        "Beeps at startup with a PC that will not start: motherboard documentation or a repair shop.",
        "A fan that rubs, slows down or stops: deal with it quickly, before the heat causes slowdowns or shutdowns.",
      ] },
      { type: "p", text: "The rest, a loud fan at idle, a whine in games or a vibration, can wait for a clean-out or a setting change, as long as you check that things do not get worse." },
      { type: "h2", text: "What software can check, and what it cannot" },
      { type: "p", text: "No software can hear your PC. Nyctale cannot either: it does not use the microphone and does not read any temperature sensor. It can, however, confirm or rule out the causes behind a noise, using what Windows already records:" },
      { type: "ul", items: [
        "For the disk: it reads the health status Windows reports for each drive and flags it if it turns to “Warning” or “Unhealthy”. An “Unknown” status, common on USB enclosures, is not treated as a failure.",
        "For a fan at idle: it spots a Windows component or a program keeping the processor busy in a loop, the most common cause of a fan that never calms down.",
        "For heat: it counts, in the Windows log, the episodes over the past 14 days when the processor had to slow itself down for protection, and cross-checks them with sudden shutdowns. If no program explains the heat, it concludes there is a cooling problem and tells you plainly: no software replaces a clean-out.",
      ] },
      { type: "p", text: "A clicking hard drive whose health status still reads “Healthy” remains a warning sign: the health status does not always warn before a failure. When in doubt, back up first and analyse second. If the noise comes with freezes or restarts, read also [PC freezes: hardware or software?](/blog/pc-freezes-hardware-or-software) and [PC restarts by itself](/blog/pc-restarts-by-itself)." },
      { type: "h2", text: "Conclusion: listen, locate, sort" },
      { type: "p", text: "A PC noise is judged by its source and by when it appears. A clicking hard drive comes before everything else: back up first. The fan almost always tells a story about heat, software or physical. A high-pitched whine is usually a nuisance, not a failure, and vibrations are fixed with a screwdriver. To check in a few seconds the state of your drives and what is heating up your machine, [Nyctale's free analysis](/en) reads these signals without changing anything." },
    ],
    faq: [
      { q: "Why is my PC making a muffled clicking noise?", r: "Most often because of a mechanical hard drive or a cable or dust touching a fan, with the case dampening the sound. If your PC has a hard drive and the click is new and repeats, back up your files before looking any further." },
      { q: "My hard drive is clicking, what should I do?", r: "If the clicks are regular and new, or if there is grinding, back up your important files immediately, then use the drive as little as possible. Soft scratching during reads is normal." },
      { q: "Why is my fan loud when I am not doing anything?", r: "Because the processor is still getting hot: a program is looping in the background, or heat is not removed well because of dust or a blocked vent. Task Manager tells the two apart." },
      { q: "What is coil whine?", r: "A high-pitched whine produced by the coils in power circuits, mainly on the graphics card or power supply, which varies with load. Annoying but generally harmless; capping the frame rate often reduces it." },
      { q: "Does an SSD make noise before it fails?", r: "No. An SSD has no moving parts and stays silent, even at the end of its life. You need to read its health status to know whether it is weakening." },
      { q: "What do beeps at startup mean?", r: "They are motherboard error codes, often related to the memory or graphics card. Their meaning depends on the manufacturer: check your model's documentation." },
    ],
    liens: ["failing-hard-drive-signs", "fan-that-never-stops-spinning", "normal-cpu-gpu-temperatures", "pc-freezes-hardware-or-software"]
  },
  {
    slug: "laptop-battery-draining-fast",
    lang: "en",
    traduction: "batterie-de-portable-qui-se-vide-vite",
    title: "Laptop Battery Draining Fast: Diagnosis and Fixes",
    seoTitle: "Laptop Battery Draining Fast: Wear or Settings?",
    excerpt: "Wear, power-hungry programs, power mode, brightness: how to tell a tired battery from a setting to fix, using the Windows battery report.",
    date: "2026-11-13",
    readMin: 8,
    blocks: [
      { type: "p", text: "A battery that drains fast comes either from wear (its capacity has dropped) or from settings and programs that use too much. To decide, generate the Windows battery report: it compares the original capacity with the current full-charge capacity. If the gap is small, the problem is software and you can act on it; if it is large, no setting will give back what the battery has lost." },
      { type: "p", text: "Before buying a new battery, check what is really happening. Many \"worn out\" laptops mostly have a screen that is too bright, a program running in the background or a badly chosen power mode. This article explains how to measure wear, what to adjust and in what order, and what Nyctale does and does not read about a battery." },
      { type: "h2", text: "How do you measure battery wear?" },
      { type: "p", text: "Windows can produce a detailed report. Open a command prompt and type \"powercfg /batteryreport\": the command creates an HTML file, by default in your user folder, named battery-report.html. The /output parameter lets you pick another location, which keeps a new report from overwriting the previous one. Open it in your browser." },
      { type: "p", text: "In the installed batteries section, two lines matter: \"Design capacity\" (the original capacity) and \"Full charge capacity\" (the actual capacity at full charge). The report also shows usage history and runtime estimates, richer after a few days of normal use." },
      { type: "p", text: "Wear is computed like this: 100 × (1 − full-charge capacity ÷ design capacity). A battery whose full-charge capacity is 60% of its design capacity is therefore 40% worn. A reduced capacity indicates wear, but does not by itself prove the battery must be replaced: it depends on the runtime you need." },
      { type: "h2", text: "What does Nyctale read about the battery?" },
      { type: "p", text: "On a laptop, Nyctale's free analysis computes this same wear from the battery data Windows reads. It flags a worn battery from 40% wear, that is, when only 60% of the original capacity remains; this threshold is a choice of the tool, not a manufacturer standard. The finding is ranked \"nothing urgent\": if the runtime bothers you, a new battery solves the problem." },
      { type: "p", text: "When Windows does not publish the wear detail (this happens on very degraded batteries), Nyctale falls back on the battery's general status. If Windows reports an abnormally low or critical level, Nyctale says so: it is often the sign of a battery at the end of its life, especially if the computer shuts off minutes after unplugging the cable. On a desktop computer, this rule does not apply." },
      { type: "p", text: "Nyctale does not, however, measure each program's consumption on battery. To find what drains the battery, its findings on the processor and on startup programs give leads, but the per-app battery usage display in Windows Settings (System > Power, depending on the version) remains the right tool." },
      { type: "h2", text: "What are the software causes?" },
      { type: "h3", text: "A program that works constantly" },
      { type: "p", text: "A stuck or overly active program that keeps the processor busy prevents the machine from idling, and the battery pays for it. Task Manager (Ctrl + Shift + Esc) shows what is using the processor. A fan blowing for no apparent reason is a good hint: see [a fan that never stops spinning](/blog/fan-that-never-stops-spinning)." },
      { type: "h3", text: "Too many startup programs" },
      { type: "p", text: "Each program launched at startup stays in memory and wakes up regularly. Disabling those you do not need also lightens startup: see [which startup programs to disable](/blog/startup-programs-which-ones-to-disable) and [a slow PC at startup](/blog/slow-pc-startup)." },
      { type: "h3", text: "A badly chosen power mode" },
      { type: "p", text: "Windows offers power modes, in Settings > System > Power, \"Power mode\" line. The most frugal one, \"Best power efficiency\", extends runtime but limits performance; a higher-performance mode uses more. The right choice depends on what you do: word processing or video editing." },
      { type: "h3", text: "Screen, connections and syncing" },
      { type: "p", text: "The screen is often a laptop's first source of consumption: lowering brightness is the setting that pays off most. Wi-Fi, Bluetooth and permanent syncing weigh less, but they add up." },
      { type: "h2", text: "What should you adjust first, and in what order?" },
      { type: "ol", items: [
        "Lower the screen brightness: it is the clearest gain.",
        "Open Task Manager and spot a program using the processor for no reason; close or uninstall it.",
        "Choose a power mode suited to what you are doing on battery.",
        "Disable unneeded startup programs.",
        "Turn off Bluetooth and Wi-Fi when you do not need them.",
        "Install the driver and BIOS updates offered by your laptop's manufacturer: they sometimes fix power consumption problems.",
      ] },
      { type: "p", text: "Beware of extreme modes: a very frugal mode can noticeably slow the PC. If your processor runs well below its normal speed, Nyctale flags it and offers, only with your agreement, to switch back to the balanced power mode; it changes nothing without confirmation, because on a laptop that costs runtime. For a PC that slows down with no obvious cause, also see [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason)." },
      { type: "h2", text: "Why does the battery drain even when the PC is off?" },
      { type: "p", text: "A laptop that is off or asleep can lose a few percentage points of charge over a few days: this is normal, as a battery discharges naturally and some functions stay powered. If the loss is large, two leads. First, sleep and hibernation: a PC put to sleep with active applications may wake up and consume. Second, Windows fast startup, which does not fully shut the machine down: on some models, disabling it stops the drain. Check your manufacturer's support for your exact model." },
      { type: "h2", text: "How do you preserve the battery in the long term?" },
      { type: "p", text: "Avoid heat: a hot battery wears faster, and a laptop left on a bed or sofa smothers its fan (see [normal processor temperatures](/blog/normal-cpu-gpu-temperatures)). Avoid letting it drop to zero repeatedly. Many manufacturers offer a charge-limiting feature, handy if the laptop stays plugged in for weeks; its settings vary by brand, so check your own documentation." },
      { type: "h2", text: "When should you replace the battery?" },
      { type: "p", text: "When the report shows a much reduced capacity and runtime no longer suffices despite the settings above, or when the laptop shuts off soon after being unplugged. Check whether the battery is replaceable on your model: on some laptops it is screwed in and accessible, on others glued inside, and the replacement is then better left to a professional. If you are hesitating between repairing and changing machine, read [before buying a new PC](/blog/before-buying-a-new-pc)." },
      { type: "h2", text: "Conclusion: measure before replacing" },
      { type: "p", text: "The battery report decides between wear and settings: compare full-charge capacity with design capacity, then act in order (brightness, programs, power mode, startup). If the battery is really tired, replacing it will be the only real fix. To find out in 19 seconds whether your laptop has a worn battery, a processor working for no reason or too many startup programs, [Nyctale's free analysis](/) reads these signals without changing anything." },
    ],
    faq: [
      { q: "How do I know if my battery is worn?", r: "Generate the report with the powercfg /batteryreport command, then compare the design capacity with the full-charge capacity. The bigger the gap, the more worn the battery." },
      { q: "Can software drain my battery?", r: "Yes: a program using the processor constantly, too many startup programs, a power-hungry mode or a very bright screen." },
      { q: "When should I replace the battery?", r: "When capacity is much reduced and runtime no longer suffices despite the settings, or when the laptop shuts off soon after being unplugged." },
      { q: "Does power-saving mode slow the PC?", r: "Sometimes: the most frugal mode limits performance. Choose the mode according to what you do." },
      { q: "Does Nyctale read the battery?", r: "Yes, on a laptop: it computes wear and flags a worn battery from 40%. It does not measure each program's consumption." },
    ],
    liens: ["slow-wifi-on-pc-is-it-the-pc-or-the-router", "slow-computer-no-obvious-reason", "startup-programs-which-ones-to-disable", "normal-cpu-gpu-temperatures", "before-buying-a-new-pc", "buying-a-used-pc-inspection-checklist"]
  },
  {
    slug: "windows-updates-stuck-or-failing",
    lang: "en",
    traduction: "mises-a-jour-windows-qui-bloquent-ou-echouent",
    title: "Windows Updates Stuck or Failing: What to Do",
    seoTitle: "Windows Update Stuck or Failing: What to Do",
    excerpt: "Update stuck at 0 percent, error at restart, rollback: the simple checks, the update history, then DISM and sfc, in the right order.",
    image: { src: "/images/blog/nyctale-mises-a-jour-windows-en.jpg", alt: "Five steps, from least to most invasive, for a Windows update that is stuck: wait, check disk space and connection, read the update history and error code, run the troubleshooter, then DISM followed by sfc /scannow. Back up before pushing further." },
    date: "2026-11-17",
    readMin: 7,
    blocks: [
      { type: "p", text: "When a Windows update gets stuck or fails, start with the simplest steps: wait, check free disk space and your connection, restart, then run the Windows Update troubleshooter. If it keeps failing, repair the system files with DISM and then sfc /scannow. And back up your documents before pushing further." },
      { type: "p", text: "Updates are essential for security, but when one stalls, it stalls the PC with it. Here is an order of checks, from least invasive to heaviest, so you do not make things worse by tinkering. If the PC slows down after an update that installed fine, that is a different problem: read [Windows 11 slow after an update](/blog/windows-11-slow-after-update) instead." },
      { type: "h2", text: "Is the update really stuck?" },
      { type: "p", text: "An update can stay at the same percentage for a long time without being frozen: the progress shown is not linear, and big Windows updates are the slowest. Allow at least an hour before concluding it is stuck. That delay is a common-sense guide, not a Microsoft rule." },
      { type: "p", text: "One useful hint: if the percentage has not moved for a long time and disk activity is zero, a block is likely. It is only a hint. Powering off in the middle of an installation can leave Windows in a state that needs repair, so do it only as a last resort, after backing up what matters." },
      { type: "h2", text: "Which simple checks should you do first?" },
      { type: "ul", items: [
        "Free space on the system drive: an update needs room to download, unpack and keep what it needs to roll back. Nyctale rates a drive 'almost full' below 10 percent free and 'getting full' below 18 percent; those are its own thresholds, not Microsoft requirements.",
        "The network connection: a Wi-Fi link that drops during the download is enough to make the operation fail. If your connection is slow on the PC only, see [Slow Wi-Fi on PC: is it the PC or the router?](/blog/slow-wifi-on-pc-is-it-the-pc-or-the-router).",
        "Unneeded devices: unplug USB sticks, external drives, printers and adapters for the duration of the update.",
        "A normal restart, then a new search for updates: many failures do not repeat on the second attempt.",
      ] },
      { type: "h2", text: "How do you find the exact error message?" },
      { type: "p", text: "In Windows Settings, the Windows Update section offers an update history. It lists what installed and what failed, with the update's name (often a number starting with KB) and, in some cases, an error code. Copy it exactly: that is what lets you avoid searching blindly. The exact menu labels vary between Windows versions." },
      { type: "p", text: "Then search for that code, with the update's name, on [Microsoft support](https://support.microsoft.com/windows). The same code can have several causes; do not follow a tutorial that tells you to delete system folders without explaining why." },
      { type: "h2", text: "Which Windows tool should you run first?" },
      { type: "p", text: "Windows includes a Windows Update troubleshooter. In Settings, it sits in the troubleshooting section, among the other troubleshooters (the exact path depends on your version). It detects and fixes common blocks and does not touch anything important: it is the safest step. Run it, let it finish, restart, then search for updates again." },
      { type: "h2", text: "How do you repair Windows system files?" },
      { type: "p", text: "If the failure persists, Windows' own files may be damaged. Right-click the Start button, open Terminal as administrator, then run the two commands in this order, waiting for the first to finish before typing the second:" },
      { type: "ol", items: [
        "DISM /Online /Cleanup-Image /RestoreHealth: repairs Windows' store of spare parts",
        "sfc /scannow: checks the system files and replaces damaged ones from that store",
      ] },
      { type: "p", text: "Allow 10 to 20 minutes while the computer works on its own, then restart. This is the order Nyctale suggests too: repair the store first, then the files. Without administrator rights, these commands cannot repair anything." },
      { type: "p", text: "Nyctale checks this point read-only, repairing nothing by itself: with administrator rights, it rereads the Windows image state that Windows has already recorded and looks in the maintenance log for traces of files it could not repair. It only speaks on evidence: it never claims everything is fine, because that reading can miss things. If it finds a problem Windows can repair on its own, it can start the repair with your confirmation. If Windows cannot replace its files, the repair goes beyond a few clicks: it then advises a repair professional or a reinstall of Windows keeping your files, after a backup. However, Nyctale does not read the Windows Update history or error codes: it will not tell you which update failed." },
      { type: "h2", text: "What if Windows rolls back?" },
      { type: "p", text: "Windows sometimes undoes a failing update: the PC restarts on the previous version. That is not serious in itself, and it is the intended behaviour so you are not left with a half-installed system. Note the message shown, check the update history, free some space, check the system files with DISM and sfc, then try again." },
      { type: "p", text: "If the same update fails several times with the same error, there is no point retrying identically: look for the cause. Sometimes a fix published later solves the problem without any action from you." },
      { type: "h2", text: "When should you stop tinkering and ask for help?" },
      { type: "p", text: "Stop if the PC no longer starts normally or crashes in a loop: see [the blue screen on Windows 11](/blog/windows-11-blue-screen-fix) and [a PC that restarts by itself](/blog/pc-restarts-by-itself). A drive in poor condition can also make update writes fail: check [the signs of a failing hard drive](/blog/failing-hard-drive-signs). Back up before any heavy operation, and remember that [reformatting is not the first resort](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you)." },
      { type: "h2", text: "Conclusion: patience, free space, then tools" },
      { type: "p", text: "In most cases, free disk space, a stable connection and the troubleshooter are enough. When they are not, DISM then sfc fix a good share of damaged files. To understand their answer, see [how to read sfc and DISM results](/blog/sfc-scannow-and-dism-which-order-read-the-results). To know within seconds whether your drive is too full or system files are damaged, [Nyctale's free analysis](/) checks both without changing anything." },
    ],
    faq: [
      { q: "Why is my Windows update stuck?", r: "Common causes are a drive that is too full, an unstable connection, a damaged system file or simply a long installation. Start by waiting, then check free space and read the update history to find the error code." },
      { q: "How long should I wait before deciding it is stuck?", r: "At least an hour, without powering off mid-installation. If the percentage has stopped moving and the disk has been idle for a long time, a block is likely." },
      { q: "In what order should I run DISM and sfc?", r: "DISM /Online /Cleanup-Image /RestoreHealth first, then sfc /scannow, in a Terminal opened as administrator. It is also the order Nyctale suggests." },
      { q: "Windows went back to the old version: is that serious?", r: "No, it is the intended behaviour when an update fails. Note the message, free some space, check the system files, then try again." },
      { q: "Does Nyctale detect a failed update?", r: "No: it does not read the Windows Update history. It checks free disk space and, with administrator rights, the state of Windows system files, two common causes of failure." },
    ],
    liens: ["slow-wifi-on-pc-is-it-the-pc-or-the-router", "windows-11-slow-after-update", "before-reformatting-your-pc-what-a-diagnostic-can-save-you", "failing-hard-drive-signs", "windows-11-blue-screen-fix", "sfc-scannow-and-dism-which-order-read-the-results", "svchost-exe-what-is-it-high-cpu"]
  },
  {
    slug: "slow-wifi-on-pc-is-it-the-pc-or-the-router",
    lang: "en",
    traduction: "wifi-lent-sur-pc-est-ce-le-pc-ou-la-box",
    title: "Slow Wi-Fi on PC: Is It the PC or the Router?",
    seoTitle: "Slow Wi-Fi on PC but Not on Phone: PC or Router?",
    excerpt: "Three tests to tell whether slowness comes from your PC, the Wi-Fi or the router: compare with another device, use a cable, test next to the router. Then what to check on the PC.",
    image: { src: "/images/blog/nyctale-slow-wifi-pc-or-router-en.jpg", alt: "Three tests to locate slow Wi-Fi: is another device fast in the same spot? Is the PC fast on a cable? Is it fast next to the router? Depending on the answers: the PC, the Wi-Fi and its range, or the router and the line." },
    date: "2026-11-20",
    readMin: 8,
    blocks: [
      { type: "p", text: "To find out whether slow Wi-Fi comes from the PC or the router, run three tests: compare with another device in the same spot, plug the PC in with a network cable, then test one metre from the router. If other devices are fast and only the PC is slow, the cause is on the PC (driver, Wi-Fi card, background activity). If everything is slow, look at the router, the range or the line." },
      { type: "p", text: "A slow connection implicates everyone: the PC, the Wi-Fi, the router, the internet provider. Rather than restarting everything at random, work by comparison: each test rules out one suspect. This article gives the order of the tests, what to check on the PC when it is the only one at fault, and what Nyctale can (and cannot) tell you, since it does not measure the network." },
      { type: "h2", text: "How do you measure speed without fooling yourself?" },
      { type: "p", text: "Use an online speed test, always the same one, and run it two or three times in a row: a single test can land in the middle of an update or a backup. During the measurement, close running downloads and pause syncing (OneDrive, Dropbox, backups)." },
      { type: "p", text: "Watch the units. Subscriptions and speed tests talk in megabits per second (Mbps), while browsers and File Explorer often show megabytes per second (MB/s). One byte is eight bits: a download at 12 MB/s is roughly 100 Mbps. Many 'slow connections' are really just a mix-up between the two." },
      { type: "h2", text: "Test 1: is the PC the only slow device?" },
      { type: "p", text: "Measure speed on a phone or another computer, in the same place at the same time, on the same Wi-Fi network. It is also Microsoft's first piece of advice: if the network works well on another device, the problem probably comes from the PC." },
      { type: "ul", items: [
        "The other device is clearly faster: the problem is specific to your PC (Wi-Fi card, driver, a setting, a background program). Skip to the section about the PC.",
        "Both are slow: the cause is more general (Wi-Fi, router, line). Carry on with tests 2 and 3.",
      ] },
      { type: "h2", text: "Test 2: does speed come back on a cable?" },
      { type: "p", text: "A network cable plugged straight into the router takes Wi-Fi out of the equation. If your laptop has no network port, a USB-to-Ethernet adapter does the job; otherwise, run the test on another computer that has one." },
      { type: "ul", items: [
        "Fast on cable, slow on Wi-Fi: the problem is the Wi-Fi itself (distance, walls, interference, frequency band, Wi-Fi card driver).",
        "Slow even on cable: look at the router, the line or the subscription. If another computer is fast on the same cable, go back to the PC.",
      ] },
      { type: "h2", text: "Test 3: is it fast next to the router?" },
      { type: "p", text: "Repeat the measurement over Wi-Fi one metre from the router. If speed is good nearby and poor in the room where you work, it is a matter of range and obstacles: thick walls, floors, a router shut inside a cabinet. Clear the router, move the PC closer, or consider a repeater or a mesh Wi-Fi system." },
      { type: "p", text: "The frequency band matters too. Many routers broadcast on 2.4 GHz and 5 GHz, sometimes under two different network names. 5 GHz generally offers more speed but has a shorter range and goes through walls less well; 2.4 GHz reaches further but more slowly. Microsoft suggests trying the other band when the connection is a problem. If your PC does not see the 5 GHz network while your phone does, its Wi-Fi card may not support that band, or the band may be disabled in the driver's advanced properties." },
      { type: "h2", text: "If the PC alone is at fault, what should you check?" },
      { type: "h3", text: "What is using the connection in the background" },
      { type: "p", text: "A Windows update, a OneDrive sync or a cloud backup can take all the bandwidth with nothing on screen. Task Manager (Ctrl + Shift + Esc), Performance tab, shows the Wi-Fi card's throughput; Resource Monitor (type 'resmon' in the Start menu), Network tab, shows what each program sends and receives. If an update drags on, see [Windows updates that get stuck or fail](/blog/windows-updates-stuck-or-failing)." },
      { type: "h3", text: "The Wi-Fi card driver" },
      { type: "p", text: "A damaged or badly updated driver is enough to throttle a Wi-Fi card. Microsoft suggests uninstalling it from Device Manager (Network adapters, right-click the Wi-Fi card, 'Uninstall device') and restarting so Windows reinstalls it; download the driver from your PC maker's website first, just in case. It is most relevant if the problem began after an update." },
      { type: "h3", text: "The card's power saving" },
      { type: "p", text: "In the Wi-Fi card's properties, Power Management tab, the option 'Allow the computer to turn off this device to save power' can cause drop-outs; Microsoft suggests unticking it to test. On a laptop, a very frugal power mode can also slow the whole PC down; see [laptop battery draining fast](/blog/laptop-battery-draining-fast) for the settings." },
      { type: "h3", text: "A VPN, a proxy, or a PC that is simply overloaded" },
      { type: "p", text: "A VPN routes all traffic through a remote server: switch it off for a test. Finally, a PC whose processor or disk is saturated loads pages slowly even with a good connection; in that case the speed test is fine but everything else crawls. See [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason) and [disk at 100 percent](/blog/disk-100-percent-windows)." },
      { type: "p", text: "As a last resort, Windows offers a network reset (Settings, Network and internet, Advanced network settings, 'Network reset'): it removes and then reinstalls the network adapters and their settings. You will have to re-enter your Wi-Fi passwords, and a VPN may need reinstalling." },
      { type: "h2", text: "What Nyctale can and cannot tell you" },
      { type: "p", text: "Nyctale does not measure your network: it runs no speed test and reads neither the Wi-Fi signal quality nor the card's driver. So it will not tell you whether the router is at fault. What it does is check the PC side of the equation in 19 seconds: a program keeping the processor busy in the background, saturated memory, a disk that is nearly full or in poor health, too many startup programs." },
      { type: "p", text: "When it sees a Windows update or a OneDrive or Dropbox sync at work, it presents it as normal, temporary activity and advises you to wait: that is often the same activity that is also using the connection. If Nyctale shows a healthy PC and the PC is still the only slow device, the most likely lead becomes the Wi-Fi card and its driver. To compare with other tools, see [the best free PC diagnostic tools](/blog/best-free-pc-diagnostic-tools)." },
      { type: "h2", text: "When should you contact your internet provider?" },
      { type: "p", text: "When, on a cable and next to the router, speed stays far below your subscription across several devices and at several times of day. Before calling, restart the router (unplug it for at least 30 seconds, as Microsoft advises) and write down your results: device, cable or Wi-Fi, time, measured speed. Support that receives precise tests can act faster than when told 'the internet is slow'." },
      { type: "h2", text: "Conclusion: compare to locate" },
      { type: "p", text: "Three tests are enough to place the problem: another device, a cable, being close to the router. If the PC alone is at fault, look at what runs in the background, then at the Wi-Fi card driver. For Microsoft's full official procedure, see [Fix Wi-Fi connection issues in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows). And to rule out an overloaded PC in seconds, [Nyctale's free analysis](/) checks processor, memory, disk and startup without changing anything." },
    ],
    faq: [
      { q: "Why is my Wi-Fi slow on my PC but not on my phone?", r: "The problem is then probably specific to the PC: the Wi-Fi card driver, a card that does not pick up the same band (5 GHz), the card's power saving, a VPN, or a program using the connection in the background." },
      { q: "Why test on a cable?", r: "A cable takes Wi-Fi out. If speed returns to normal on the cable, the cause is the Wi-Fi (range, obstacles, band, driver); if it stays slow, look at the router, the line or the PC." },
      { q: "What is the difference between Mbps and MB/s?", r: "One byte is eight bits. A download shown at 12 MB/s is roughly 100 Mbps, the unit used by subscriptions and speed tests." },
      { q: "Does Nyctale measure the network?", r: "No. It runs no speed test and does not read the Wi-Fi signal. It checks the PC (processor, memory, disk, startup), which lets you rule out an overloaded PC." },
      { q: "When should I call my internet provider?", r: "When, on a cable and next to the router, speed stays very low across several devices and at several times, even after restarting the router." },
    ],
    liens: ["slow-computer-no-obvious-reason", "windows-updates-stuck-or-failing", "best-free-pc-diagnostic-tools", "disk-100-percent-windows"]
  },
  {
    slug: "does-antivirus-really-slow-down-a-pc",
    lang: "en",
    traduction: "un-antivirus-ralentit-il-vraiment-un-pc",
    title: "Does Antivirus Really Slow Down a PC?",
    seoTitle: "Does Antivirus Slow Down Your PC? How to Check",
    excerpt: "Yes, a little, and mostly during a scan. How to see whether antivirus is to blame, why two antivirus programs are a problem, and how to lighten it without losing protection.",
    date: "2026-11-24",
    readMin: 7,
    blocks: [
      { type: "p", text: "Yes, antivirus slows a PC down, but on a healthy machine you rarely notice it outside scans. It becomes a nuisance in four cases: during a full scan, when two antivirus programs run together, on an old PC or one short of memory, and when the software adds modules you never use. In every case, you tune the protection, you do not remove it." },
      { type: "p", text: "'It's the antivirus slowing everything down' is a convenient explanation: sometimes right, often wrong. Look before you blame. This article gives the check to run while the PC is slow, the situations where antivirus really weighs, the settings worth changing, and what Nyctale can (and cannot) tell you about it." },
      { type: "h2", text: "Why does antivirus use resources?" },
      { type: "p", text: "Because it works in two different ways that are often confused." },
      { type: "ul", items: [
        "Real-time protection: it checks files and programs at the moment they are opened or launched. A small job, but a permanent one. You feel it mostly when opening or copying many files at once, or right after power-on, when everything starts at the same time.",
        "Scanning: quick (the most exposed locations) or full (every file and program on the device). A big job, but an occasional one.",
      ] },
      { type: "p", text: "France's public cybersecurity site, Cybermalveillance.gouv.fr, puts it simply: yes, antivirus can slow a device down, since it checks what you do, but depending on the power of the machine the slowdown is generally imperceptible ([antivirus, 10 questions, in French](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/antivirus)). The same page adds that scanning speed can be a selection criterion on older equipment." },
      { type: "h2", text: "How do you know if antivirus is the cause?" },
      { type: "p", text: "One rule: look while the PC is slow, not afterwards. Five minutes are enough." },
      { type: "ol", items: [
        "Open Task Manager (Ctrl + Shift + Esc), Processes tab.",
        "Click the CPU header to sort, wait about thirty seconds, then do the same with Disk and Memory.",
        "Look for a security-related name. For the antivirus built into Windows, it is the Microsoft Defender antimalware service: the file is called MsMpEng.exe, and the displayed name ('Antimalware Service Executable', for instance) changes between versions.",
        "Open Windows Security, 'Virus & threat protection': the page shows whether a scan is running, when the last one took place and how long it took.",
        "Measure again an hour later, without touching anything.",
      ] },
      { type: "ul", items: [
        "Antivirus is at the top, then disappears: it was a scan. Nothing to fix.",
        "It is at the top at every check, several days in a row: it really weighs, read on.",
        "It is nowhere near the top of the list: it is not the culprit. See [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason) or [a disk at 100%](/blog/disk-100-percent-windows) instead.",
      ] },
      { type: "p", text: "Beware of one trap: switching protection off 'just to see' is not a good test. You are browsing without a safety net in the meantime, and the result proves little if a scan was running and stopped at the same moment." },
      { type: "h2", text: "When does it really weigh?" },
      { type: "h3", text: "During a full scan" },
      { type: "p", text: "That is expected. Microsoft says a full scan can last from several hours to several days depending on the volume and type of content: archives and large containers take time to open. Another surprising detail: by default, Defender aims for an average processor load of 50% during a scheduled scan, and Microsoft states this is not a hard limit. A scan you start by hand ignores that limit ([scan best practices, Microsoft](https://learn.microsoft.com/en-us/defender-endpoint/mdav-scan-best-practices), a page written for businesses, about the same engine). Click 'Full scan' in the middle of the day and the PC may well crawl." },
      { type: "p", text: "For this specific case, see [why Antimalware Service Executable climbs to 100% CPU](/blog/antimalware-service-executable-high-cpu)." },
      { type: "h3", text: "When two antivirus programs coexist" },
      { type: "p", text: "Two real-time protections check the same files at the same moment: the load adds up and they can get in each other's way. Windows avoids the most common case: if you install a compatible antivirus, Microsoft Defender turns itself off. That leaves the real duplicates: two third-party antivirus programs installed one after the other, or a trial version shipped with the PC and never uninstalled." },
      { type: "h3", text: "On an old PC or one short of memory" },
      { type: "p", text: "On a machine already at its limits, any extra load shows. A mechanical hard drive in particular suffers when a scan reads thousands of small files while you work. Antivirus is then the last straw, not the cause: also look at [RAM that is full](/blog/ram-full-how-to-read-memory-usage)." },
      { type: "h3", text: "When the security suite does too much" },
      { type: "p", text: "VPN, password manager, cleaner, optimiser, browser extension: some suites stack modules that start with Windows. Each takes its share. The ones you do not use can usually be turned off one by one in the software's settings, without touching the protection itself." },
      { type: "h2", text: "How do you lighten it without lowering your guard?" },
      { type: "ul", items: [
        "Keep one active antivirus. Uninstall the other through Windows settings, then restart (a real restart, not a shutdown).",
        "Then check in Windows Security that a protection is active: once a third-party antivirus is uninstalled, Defender should take over again.",
        "Leave the computer on now and then while you are not using it: Microsoft says Defender tries to scan during those moments. A PC that is always off or always in use gives it none.",
        "If scans fall at a bad time, choose the time: Task Scheduler, then Microsoft, Windows, Windows Defender, the scheduled scan task, Triggers tab ([Microsoft's procedure](https://support.microsoft.com/en-us/windows/experience/schedule-a-scan-in-microsoft-defender-antivirus)).",
        "Prefer the quick scan day to day. Microsoft considers that most users never need to run a full scan by hand; Cybermalveillance advises a regular in-depth scan. The two can be reconciled: a full scan once in a while, when the PC is free.",
        "Turn off side modules you do not need, and sort out [startup programs](/blog/startup-programs-which-ones-to-disable), leaving the antivirus itself alone.",
        "Keep Windows and the antivirus up to date.",
      ] },
      { type: "p", text: "What about exclusions? Windows lets you exclude a file or folder from scanning, and Microsoft points out that this is safer than turning off the whole protection ([Windows Security](https://support.microsoft.com/en-us/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app)). It is a last resort for a specific, known case, such as a large working folder that only you fill. Never exclude the Downloads folder, a whole drive or the antivirus itself because a tutorial says so: what is excluded is no longer checked." },
      { type: "h2", text: "Should you go without antivirus to gain speed?" },
      { type: "p", text: "No. The gain would be small on a healthy PC, and the risk very real: malware slows a machine far more than antivirus does, not to mention your data. Windows already includes protection, with nothing to buy or install. The switches found online to 'disable it permanently' trade a supposed slowdown for a real problem." },
      { type: "p", text: "Beware of the opposite too: the 'optimisers' and 'cleaners' sold to restore speed often add their own startup program. Diagnose first, install later, and only if it helps." },
      { type: "h2", text: "What Nyctale can and cannot tell you" },
      { type: "p", text: "Nyctale is not an antivirus: it does not look for viruses, does not say which antivirus is installed and does not count how many there are. For a few seconds it measures processor activity, program by program. When it sees the Microsoft Defender engine working, it presents it as normal activity and advises you to wait, as this usually finishes within 20 to 40 minutes. It only alerts you about a windowless program using close to half a core or more." },
      { type: "p", text: "One limit to know: without administrator rights, which is the case for the Microsoft Store version, Windows does not let it read the processor time of protected services, Defender's included. So if Nyctale reports nothing, that does not clear the antivirus: Task Manager has the final say. Nyctale does check the other suspects in 19 seconds: saturated memory, a nearly full or tired disk, overheating, too many startup programs. If one of them shows up, antivirus was probably just the last straw." },
      { type: "h2", text: "Conclusion: tune rather than remove" },
      { type: "p", text: "Look at Task Manager while the PC is slow. If antivirus is at the top and then disappears, it was a scan: let it finish. If it stays there, keep one antivirus, trim its modules and move its scans. If it is not there, look elsewhere: [Nyctale's free analysis](/) reviews processor, memory, disk and startup without changing anything." },
    ],
    faq: [
      { q: "Does antivirus slow down the PC?", r: "A little, because it checks files as you open them. On a healthy PC you rarely notice it outside full scans." },
      { q: "Why does MsMpEng.exe use so much CPU?", r: "It is the Microsoft Defender engine. High activity usually means a scan is running: leave the PC on and check again later. If it lasts for days, look for a duplicate antivirus or a scan scheduled at a bad time." },
      { q: "Can I have two antivirus programs on the same PC?", r: "It is not advised: two real-time protections check the same files and can get in each other's way. Microsoft Defender turns itself off when a compatible antivirus is installed; uninstall any other duplicate." },
      { q: "Should I disable antivirus to go faster?", r: "No. The gain is small on a healthy PC and you lose protection. Adjust the scan time and turn off side modules you do not need instead." },
      { q: "Does Nyctale detect a heavy antivirus?", r: "Not always. It flags a program using a lot of processor in the background, but without administrator rights Windows does not let it measure the Microsoft Defender service. For antivirus, check with Task Manager." },
    ],
    liens: ["slow-computer-no-obvious-reason", "slow-pc-startup", "startup-programs-which-ones-to-disable", "disk-100-percent-windows", "ram-full-how-to-read-memory-usage", "antimalware-service-executable-high-cpu"]
  },
  {
    slug: "windows-11-crashes-at-startup",
    lang: "en",
    traduction: "windows-11-plante-au-demarrage",
    title: "Windows 11 Won't Boot or Crashes at Startup: Where to Start",
    seoTitle: "Windows 11 Won't Boot: Where to Start",
    excerpt: "Windows 11 won't boot: black screen, restart loop, stuck on the logo. The order of checks, from simplest to heaviest, without risking your data.",
    date: "2026-11-27",
    readMin: 5,
    blocks: [
      { type: "p", text: "When Windows 11 won't boot or crashes at startup, start with the simplest steps: unplug unneeded devices, wait for the disk to stop working, then try a full restart and Safe Mode. Only after that try Startup Repair and a system file check. Back up your data as soon as the PC starts, even in Safe Mode." },
      { type: "p", text: "A PC that does not start properly is stressful, but the cause is often harmless: an interrupted update, a faulty device, a damaged system file. This article proposes an order, from least risky to heaviest. If the crash takes the form of a blue screen, read [blue screen on Windows 11](/blog/windows-11-blue-screen-fix)." },
      { type: "h2", text: "Step 1: rule out simple causes" },
      { type: "ul", items: [
        "Unplug USB sticks, external drives, printers and any unneeded accessory",
        "Wait a few minutes: after an update, Windows may finish operations in the background",
        "Power off completely (long press on the button) and restart",
      ] },
      { type: "h2", text: "Step 2: try Safe Mode" },
      { type: "p", text: "Safe Mode starts Windows with the bare minimum. If it works, the problem probably comes from a driver or a program. From the Windows recovery environment, which opens automatically after several failed starts, choose the advanced options then Safe Mode. Exact labels can vary: see [Microsoft support](https://support.microsoft.com) for your version." },
      { type: "h2", text: "Step 3: Startup Repair" },
      { type: "p", text: "Also from the recovery environment, the Startup Repair option tries to fix loading problems. It does not touch your personal files." },
      { type: "h2", text: "Step 4: check system files" },
      { type: "p", text: "If Windows starts, even in Safe Mode, open an administrator command prompt and run the system file check (`sfc /scannow`). If it reports files it cannot repair, the DISM command for repairing the system image is the next step. Nyctale also checks the integrity of Windows system files in one of its rules." },
      { type: "h2", text: "Step 5: rule out a disk problem" },
      { type: "p", text: "A failing disk causes startup freezes: see [signs of a failing hard drive](/blog/failing-hard-drive-signs). If the disk is the cause, back up first." },
      { type: "h2", text: "Step 6: the heavy options" },
      { type: "p", text: "System Restore (if a restore point exists), then resetting Windows while keeping files, then reinstalling. Each step is heavier: only try them after backing up whatever can be saved." },
      { type: "h2", text: "When should you ask for help?" },
      { type: "p", text: "If nothing works, if you hear abnormal disk noises or if your data is precious: a professional can recover files before any reinstall. See also [PC restarts by itself](/blog/pc-restarts-by-itself)." },
      { type: "h2", text: "Conclusion: simple to heavy, back up first" },
      { type: "p", text: "Go in order of increasing risk. Once the PC is back, [Nyctale's free analysis](/) reads the Windows log and disk health to understand what happened." },
    ],
    faq: [
      { q: "Windows 11 will not start, what first?", r: "Unplug devices, wait, restart completely, then try Safe Mode." },
      { q: "Does Startup Repair delete my files?", r: "No, it does not touch your personal files." },
      { q: "What does sfc /scannow do?", r: "It checks Windows system files and repairs damaged ones." },
      { q: "Should I reinstall Windows?", r: "As a last resort, after backing up what can be saved." },
      { q: "Can the problem come from the disk?", r: "Yes, a failing disk causes startup freezes." },
    ],
    liens: ["windows-11-blue-screen-fix", "pc-restarts-by-itself", "failing-hard-drive-signs", "ssd-lifespan-how-to-read-wear-and-health", "windows-event-viewer-how-to-read-the-log", "windows-safe-mode-when-to-use-it-and-how-to-enter", "drivers-when-to-update-and-when-to-hold-off", "sfc-scannow-and-dism-which-order-read-the-results"]
  },
  {
    slug: "buying-a-used-pc-inspection-checklist",
    lang: "en",
    traduction: "acheter-un-pc-d-occasion-checklist-de-controle",
    title: "Buying a Used PC: An Inspection Checklist",
    seoTitle: "Buying a Used PC: Inspection Checklist",
    excerpt: "Disk, battery, abrupt shutdowns, screen, ports, Windows: the checks to make before paying for a used PC, in what order, and the signs that justify walking away.",
    date: "2026-12-01",
    readMin: 8,
    blocks: [
      { type: "p", text: "Before buying a used PC, check in this order: disk health, battery wear, abrupt shutdowns over the last few weeks, heat under load, then the screen, keyboard, ports and Windows status. Walk away if the disk is flagged as unhealthy, if the seller refuses any trial, or if the PC is still locked to its previous owner." },
      { type: "p", text: "A used PC can be a very good deal or a purchase you regret within two months. The difference is about ten minutes of checking, done before you pay, not after. If you are still torn with buying new, start with [replace the PC or repair it](/blog/before-buying-a-new-pc). This article gives the order of the checks, what each one tells you, and what Nyctale can and cannot check for you." },
      { type: "h2", text: "What should you check before even turning the PC on?" },
      { type: "ul", items: [
        "The chassis: cracks at the corners, missing screws, hinges that wobble or creak, signs of a drop.",
        "The charger: original if possible, cable not frayed. A generic charger is not a defect, but it is a negotiating point.",
        "The ports: plug a USB drive into each one, a headset into the audio jack, the charger into its socket. Nothing should wobble or get hot.",
        "The listing: the model, memory and processor advertised should match what Windows shows (Settings, System, About).",
      ] },
      { type: "p", text: "Also ask to see the PC start from cold, switched off for a while. A machine that is already on and warm hides slow startup and a fan that races as soon as it boots." },
      { type: "h2", text: "How do you check the screen, keyboard and the rest by using them?" },
      { type: "ul", items: [
        "The screen: show a full-screen white, black, red, green and blue in turn. Look for dead pixels, stains and uneven backlight at the edges, and test maximum brightness.",
        "The keyboard: open Notepad and press every key, including Shift, Alt Gr and the function keys. A key that responds only every other time is a real defect.",
        "The trackpad: movement, left click, right click, two-finger scrolling.",
        "The camera, microphone, speakers and Wi-Fi: open the Camera app, record a few seconds of voice, play a sound, then connect to the seller's Wi-Fi.",
      ] },
      { type: "h2", text: "How do you tell whether the disk is healthy?" },
      { type: "p", text: "This is the most important check: the disk holds everything, and its failure is the most expensive in lost data. Start with what you can see: in Task Manager (Ctrl + Shift + Esc), Performance tab, the disk shows its capacity and its type, SSD or mechanical drive. A mechanical drive in a PC sold for its speed is a mismatch with the listing, and on its own it explains plenty of slowness." },
      { type: "p", text: "For health itself, Windows does the reporting. Nyctale reads the health state Windows assigns to each disk: a disk in « warning » or « unhealthy » triggers the most urgent alert of the analysis. It also counts, over the last 30 days, the times Windows ran into an unreadable area on an internal disk and the operations it had to retry or abandon. USB drives and external disks are left out of this count. With administrator rights it also reads the drive's own counters: SSD wear and uncorrected errors. The Microsoft Store version does not have those rights, so it does not." },
      { type: "p", text: "A disk showing any of these signs is a reason to walk away or to negotiate hard. For the details, see [signs of a failing hard drive](/blog/failing-hard-drive-signs)." },
      { type: "h2", text: "How do you judge a laptop battery?" },
      { type: "p", text: "Battery wear is calculated by comparing its full-charge capacity with its original capacity. Windows can give you both without installing anything: in a command prompt, `powercfg /batteryreport` creates an HTML report, at the location it prints, listing the design capacity and the full-charge capacity. Nyctale does the same calculation (one minus the ratio of the two) and only calls a battery « worn » from 40% wear: that threshold is a choice of the tool, not a standard." },
      { type: "p", text: "When buying, a worn battery is not necessarily a deal-breaker: it shortens runtime, and a new battery can be fitted. But it should come off the price. Also unplug the charger during your test: a laptop that shuts down a few minutes after you unplug it has a battery at the end of its life. A desktop PC has no battery to check. More in [laptop battery draining fast](/blog/laptop-battery-draining-fast)." },
      { type: "h2", text: "What does the crash and heat history say?" },
      { type: "p", text: "Windows keeps a log. Nyctale reads the abrupt shutdowns in it over 30 days: events 41, 6008 and 1001. Events less than ten minutes apart count as one incident, and three or more incidents are the most serious sign of the analysis. It also reads, over 14 days, the moments when the processor was throttled by heat, and it combines these to conclude on a cooling problem. Details in [PC restarts by itself](/blog/pc-restarts-by-itself)." },
      { type: "p", text: "One limit matters a lot for a used PC: if Windows has just been reinstalled, the log starts almost empty. A history with no incidents then proves very little. Ask the seller when Windows was reinstalled, and be wary of a PC « refreshed » the day before the sale with no explanation." },
      { type: "p", text: "Nyctale reads no temperature and hears nothing. So do the test by hand: play a full-screen video for five to ten minutes. A fan that screams without stopping or a burning underside are signals, and [PC noises](/blog/pc-noises-what-each-sound-means) explains what each one can mean." },
      { type: "h2", text: "How do you run the analysis at the seller's?" },
      { type: "p", text: "Nyctale's free analysis takes about 19 seconds and changes nothing. But it is a program to install: only install it on a seller's PC with their agreement, and ask yourself whether you want to do that on a stranger's machine. A portable version exists, on a USB drive, with no installation, but it belongs to the Pro offer aimed at repair technicians: it is not the free version." },
      { type: "p", text: "Simpler alternatives: ask the seller to run the analysis themselves and show you the result, or settle for the Windows checks described above (disk type, battery report, hands-on test). Either way, keep in mind what the analysis does not see: it does not look at the screen, keyboard, ports, hinges, Windows activation, or the accounts linked to the machine." },
      { type: "h2", text: "Windows, accounts and paperwork: what should you check before paying?" },
      { type: "ul", items: [
        "Windows activated: Settings, System, Activation. The state should read as active.",
        "A clean Windows: open Settings, Accounts. No account of the previous owner should remain, and no password should be requested before Windows even starts. In that case, walk away.",
        "A reset done in front of you, or done by you as soon as you are home, if the seller has not already prepared the machine. You should not inherit their files or accounts.",
        "Proof of purchase: an invoice if the seller is a business, at minimum a document describing the PC, its serial number and its condition, dated and signed by both parties.",
      ] },
      { type: "p", text: "Your rights depend on who is selling. According to the French Service-Public page (checked on 17 August 2026, in French), the legal guarantee of conformity applies between a professional seller and a non-professional buyer, for new and second-hand goods alike: the defect must then appear within 2 years of delivery. It does not apply to goods sold by a private individual ([legal guarantee of conformity, Service-Public, in French](https://www.service-public.fr/particuliers/vosdroits/F11094)). With a private seller you can only rely on what is written down, so describe the PC's condition in the listing and on the receipt." },
      { type: "h2", text: "Which signals justify walking away?" },
      { type: "ul", items: [
        "A disk flagged as unhealthy, or unreadable areas in the last few weeks.",
        "Repeated abrupt shutdowns in a history that is not blank.",
        "A PC still tied to a previous account, or asking for a password before Windows.",
        "A seller who refuses any trial, will not show a cold start, or gives no proof of purchase.",
        "A listing that does not match: memory, processor, an SSD advertised when it is a mechanical drive.",
        "A price close to a new PC, or a nearly dead battery with no price reduction.",
      ] },
      { type: "h2", text: "Conclusion: ten minutes of checking is worth a warranty" },
      { type: "p", text: "Check the disk first, then the battery, the history and the rest, and always keep the right to say no. For the part Windows records, [Nyctale's free analysis](/) reads disk health, battery wear and the last 30 days of abrupt shutdowns in a few seconds: a good complement, not a complete test." },
    ],
    faq: [
      { q: "What is the most important check on a used PC?", r: "The disk's health: it holds all the data and its failure costs the most. Then check the battery, the abrupt shutdowns in the history, and the screen, keyboard and ports." },
      { q: "Can I test a used PC before buying it?", r: "Yes. Ask to switch it on from cold, to test the screen, keyboard and ports, and to look at the disk and the battery. A seller who refuses any trial is a bad sign." },
      { q: "How do I know whether a used laptop's battery is worn?", r: "Compare its full-charge capacity with its original capacity. The Windows command `powercfg /batteryreport` creates a report that gives both. Nyctale calls a battery worn from 40% wear." },
      { q: "Is a reset PC a good sign?", r: "It is necessary to erase the seller's data, but it also empties the crash history: a lack of incidents then proves very little. Ask for the date of the reinstall." },
      { q: "What are my rights if the PC fails after I buy it?", r: "With a professional seller, the legal guarantee of conformity applies, second-hand included (2-year period according to Service-Public, in French). With a private seller it does not apply: keep a written description of the PC's condition." },
    ],
    liens: ["before-buying-a-new-pc", "failing-hard-drive-signs", "laptop-battery-draining-fast", "pc-restarts-by-itself", "pc-noises-what-each-sound-means", "ssd-lifespan-how-to-read-wear-and-health"]
  },
  {
    slug: "ssd-lifespan-how-to-read-wear-and-health",
    lang: "en",
    traduction: "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante",
    title: "SSD Lifespan: How to Read Wear and Health",
    seoTitle: "SSD Lifespan: How to Read Wear and Health",
    excerpt: "An SSD wears by writes, not by time. Where to read its wear in Windows 11, what Windows does not monitor, what Nyctale reads (and what it does not), and the signs that should trigger a backup.",
    date: "2026-12-04",
    readMin: 8,
    blocks: [
      { type: "p", text: "An SSD does not wear with time but with the data written to it: each memory cell endures a limited number of writes. To read its state, Windows 11 shows drive health, but only for NVMe SSDs; for others you need the manufacturer's tool or a PowerShell command. Either way, an SSD can stop without warning: wear can be monitored, but nothing replaces a backup." },
      { type: "p", text: "People say both that an SSD lasts forever and that it will die tomorrow. Neither is true. This article shows where to find the indicators, how to read them without over-reading them, and what [Nyctale's free analysis](/) reads for you. For a mechanical hard drive, which warns in other ways (noises, slowdowns), see [signs of a failing hard drive](/blog/failing-hard-drive-signs)." },
      { type: "h2", text: "How does an SSD really wear?" },
      { type: "p", text: "An SSD keeps your data in flash memory cells. Erasing and rewriting a cell damages it a little, and eventually it can no longer hold the information. The drive's controller therefore spreads writes across all cells and keeps spare blocks in reserve to replace those that give up. Reading data does not wear it; writes are what count." },
      { type: "p", text: "In practice, an office PC that writes little wears its SSD very slowly, while a workload that writes constantly (video editing, very large temporary files, a machine used as a server) consumes it faster. We deliberately give no lifespan in years and no guaranteed write volume: these values vary from one model to another and belong in the manufacturer's datasheet, not in an article." },
      { type: "h2", text: "Where can you read your SSD's wear in Windows 11?" },
      { type: "p", text: "Windows 11 has a built-in indicator: Settings, System, Storage, Advanced storage settings, Disks & volumes, then the Properties of the disk concerned. According to Microsoft's support page, it shows the estimated remaining life (an estimate based on the manufacturer's prediction), the available spare (the share of spare blocks still free) and the drive temperature." },
      { type: "p", text: "There is an important limit: again according to Microsoft, Windows only monitors NVMe SSDs, not SATA SSDs or hard drives. If your SSD is SATA, this section may be missing; that does not mean the drive is healthy, only that Windows does not track it there. Microsoft also notes that the indicator can reach 0% without the drive failing right away: it is an estimate, not a date." },
      { type: "h2", text: "What do Windows' critical warnings mean?" },
      { type: "p", text: "For an NVMe SSD, Windows can show a warning in three cases, according to the same Microsoft page:" },
      { type: "ul", items: [
        "Spare capacity is low: the replacement blocks have dropped below the manufacturer's safety threshold.",
        "Reliability is degraded: the drive has hit significant errors in its memory or its internal controller.",
        "The drive is read-only: your data can still be read, but nothing can be written any more.",
      ] },
      { type: "p", text: "Microsoft recommends taking these warnings seriously and backing up your data. It also lists symptoms that can come with them: slowdowns or freezes, longer startup, Windows updates that fail. If you recognise these, see [a PC that freezes: hardware or software](/blog/pc-freezes-hardware-or-software) and [Windows 11 crashes at startup](/blog/windows-11-crashes-at-startup)." },
      { type: "h2", text: "What does Nyctale read on your SSD, and what does it not?" },
      { type: "p", text: "Nyctale does not replace the manufacturer's tool. Here is what, according to its code, it checks:" },
      { type: "ul", items: [
        "The health state Windows gives each disk. Only “warning” and “unhealthy” trigger the alert, the most urgent in the analysis. The “unknown” state, common with some USB enclosures or controllers, is ignored: it means “no information”, not “sick”.",
        "In the Windows log, over 30 days, the unreadable areas met on an internal disk and the operations Windows had to retry or abandon. USB sticks and external drives are left out of this count.",
        "With administrator rights, the drive's own counters: uncorrected read or write errors and the wear percentage. The wear alert triggers from 80%; that threshold is the tool's own choice, not a manufacturer standard.",
      ] },
      { type: "p", text: "Now the limits. The Microsoft Store version has no administrator rights: it does not read the wear counters, only the health state and the log. An SSD that does not publish its wear (this depends on the model) cannot be judged on it either. And reading wear is among the tool's most recent additions: if your version is older, check what your report shows. Nyctale does not alert on drive temperature and does not replace a full surface test." },
      { type: "h2", text: "How can you read wear yourself with PowerShell?" },
      { type: "p", text: "In a PowerShell window opened as administrator, the command `Get-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object Wear, Temperature, ReadErrorsUncorrected` shows the counters. According to Microsoft's documentation, `Wear` is a wear percentage, and 100 means the estimated wear limit has been reached. The value can be empty: some drives do not publish it." },
      { type: "p", text: "Test run on 4 December 2026 on a Windows 11 PC with an NVMe SSD: `Get-PhysicalDisk` reported “Healthy”, but the counters command, run without administrator rights, refused to answer (CIM access unavailable). That is why Nyctale only reads these counters as administrator. For a friendlier display, the SSD maker usually offers its own utility, and third-party software shows the same indicators." },
      { type: "h2", text: "Which warning signs should you watch for day to day?" },
      { type: "ul", items: [
        "Sudden slowdowns or files that take a long time to open.",
        "Read or write errors, corrupted files that no longer open.",
        "Repeated freezes or crashes, especially at startup.",
        "A drive that turns read-only: copy everything immediately, before looking for the cause.",
        "A “warning” or “unhealthy” state in Windows.",
      ] },
      { type: "p", text: "An SSD makes no noise: unlike a hard drive, no clicking warns you. A worn or faulty SSD can also fail all at once, with no earlier symptom, and recovering data from it is often harder. If you are buying a used PC, this is the first check to make: see [the used-PC inspection checklist](/blog/buying-a-used-pc-inspection-checklist)." },
      { type: "h2", text: "How do you spare an SSD, and what to do before it fails?" },
      { type: "ul", items: [
        "Keep free space: an almost full SSD has less room to spread writes and slows down.",
        "Avoid needless writes on the system disk: massive temporary downloads, large working files that can live on another drive.",
        "Do not defragment by hand: Windows applies an optimisation suited to SSDs.",
        "Install the firmware updates the manufacturer offers, following its instructions and after a backup.",
      ] },
      { type: "p", text: "Above all, apply the rule of at least two copies, one outside the PC. Wear can be read, but a sudden failure cannot be predicted: backup is the only real insurance." },
      { type: "h2", text: "Conclusion: read the wear, but back up first" },
      { type: "p", text: "Check drive health in Windows 11 if your SSD is NVMe, read the counters with PowerShell or the manufacturer's tool otherwise, and treat any warning as a signal to back up. [Nyctale's free analysis](/) checks disk health and the errors Windows logged in a few seconds, plus SSD wear when it can be read; it complements the manufacturer's tool without replacing it. Source cited: [Microsoft support page on storage warnings](https://support.microsoft.com/en-us/help/4564625/what-to-do-about-a-critical-warning-for-a-storage-device)." },
    ],
    faq: [
      { q: "Does an SSD last forever?", r: "No. Its cells endure a limited number of writes, but for ordinary use the limit is rarely reached before the PC is replaced. Lifespan depends on the model and on what you write to it." },
      { q: "Where can I see my SSD's wear in Windows 11?", r: "In Settings, System, Storage, Advanced storage settings, Disks & volumes, then the disk's Properties. Windows only monitors NVMe SSDs, though, not SATA drives or hard drives." },
      { q: "What happens when wear reaches 100%?", r: "It means the estimated wear limit is reached, not that the drive fails at once: it is an estimate. Back up and plan its replacement." },
      { q: "Should I defragment an SSD?", r: "Not by hand. Windows applies an optimisation suited to SSDs, and a classic defragmentation has no point on this kind of drive." },
      { q: "Does Nyctale read SSD wear?", r: "Yes, when the drive publishes it and the analysis has administrator rights: the alert triggers at 80% wear. The Microsoft Store version lacks those rights; it reads the health state and the Windows log." },
    ],
    liens: ["failing-hard-drive-signs", "buying-a-used-pc-inspection-checklist", "pc-freezes-hardware-or-software", "windows-11-crashes-at-startup"]
  },
  {
    slug: "windows-event-viewer-how-to-read-the-log",
    lang: "en",
    traduction: "observateur-d-evenements-windows-lire-le-journal",
    title: "Windows Event Viewer: How to Read the Log Without Being a Technician",
    seoTitle: "Windows Event Viewer: How to Read the Log",
    excerpt: "The event log tells you what happened on your PC. How to open it, filter the essentials, spot events 41, 6008 and 1001, and know when an error is harmless.",
    date: "2026-12-08",
    readMin: 7,
    blocks: [
      { type: "p", text: "Event Viewer is Windows’ logbook: it records starts, shutdowns, errors and updates. To find the cause of a fault, do not read everything: open the System log, filter on the Critical and Error levels, and look at what happened just before the time of the problem. Three events come up again and again in sudden failures: event 41 (restart without a clean shutdown), 6008 (the previous shutdown was unexpected) and 1001 (a crash report)." },
      { type: "p", text: "The tool has a bad reputation: thousands of lines, technical vocabulary, red errors that look frightening when almost all of them are harmless. This article gives a method for not drowning in it, what the most useful events mean, and what [Nyctale’s free analysis](/) reads for you. If your PC restarts or crashes, it complements [the article on the blue screen in Windows 11](/blog/windows-11-blue-screen-fix) and the one on [a PC that restarts by itself](/blog/pc-restarts-by-itself)." },
      { type: "h2", text: "How do you open Event Viewer?" },
      { type: "p", text: "The simplest way: type “Event Viewer” in Windows search, or press the Windows and R keys, type `eventvwr.msc` and confirm. The window opens with three areas: the tree on the left, the list of events in the middle, the actions on the right. Clicking an event shows its detail in the lower pane." },
      { type: "p", text: "In the tree, open “Windows Logs”. Two logs matter here. The System log holds what concerns Windows itself: starts, shutdowns, drivers, disks, hardware. The Application log holds messages from programs. To understand a restart, a crash or a slow disk, start with System. Windows limits the size of each log: when it is full, the oldest events are overwritten, so an incident from long ago may be gone." },
      { type: "h2", text: "Which levels should you look at, and how do you filter?" },
      { type: "p", text: "Each event has a severity level:" },
      { type: "ul", items: [
        "Information: normal operation. By far the majority of lines.",
        "Warning: something unusual, rarely serious on its own.",
        "Error: an operation failed.",
        "Critical: a serious event, such as an unexpected system shutdown.",
      ] },
      { type: "p", text: "To avoid reading thousands of information lines, filter. Right-click “System”, choose “Filter Current Log…”, tick Critical and Error under “Event level” and set the period (for example the last 24 hours, or the last seven days). The list often shrinks to a few dozen lines, or to nothing on a healthy PC. Windows also offers a ready-made view: under “Custom Views”, “Administrative Events” gathers the critical events, errors and warnings from all logs." },
      { type: "p", text: "A useful reflex: note the time of the symptom (the crash, the freeze, the restart) and look at the events just before and just after. The cause is almost always in the minutes that precede, not at the time the PC restarted." },
      { type: "h2", text: "Which events are really worth your attention?" },
      { type: "p", text: "Among thousands of possible identifiers, a few come up in most failures. Here are those Nyctale looks for, according to its code, plus a few others." },
      { type: "ul", items: [
        "Kernel-Power, event 41 (critical): the system restarted without shutting down cleanly first. It is the signature of a power cut, a crash, or a freeze followed by a held power button. In the event’s details, a “BugcheckCode” of 0 generally means there was no blue screen; any other value is the code of a blue screen.",
        "Event 6008 (error): “the previous system shutdown was unexpected”. It is written at the next start and gives the time of the last known shutdown. It often accompanies the 41.",
        "Event 1001 (System log): a crash report was recorded, for example after a blue screen. It contains the stop code, useful to look up the cause on Microsoft’s site.",
        "Event 4101 (Display): the display driver stopped responding and Windows restarted it. An isolated case is ordinary; repeated cases point to the graphics driver or card.",
        "Source “disk”, events 7, 11, 51 and 153: unreadable areas, controller errors, operations Windows had to retry. Several of these on the same internal drive justify a backup without waiting.",
        "Source WHEA-Logger: hardware errors reported by the processor or chipset. Corrected errors are frequent and often harmless; uncorrected errors are the ones that matter.",
      ] },
      { type: "p", text: "A single sudden shutdown often writes two or three of these events a few seconds apart: the 41 at restart, the 6008, and the 1001 if there was a blue screen. That is one incident, not three failures. This is why Nyctale groups events less than ten minutes apart before counting." },
      { type: "h2", text: "How do you read an event and spot a pattern?" },
      { type: "p", text: "Click an event: the “General” tab gives a sentence of description, the “Details” tab the raw data. The message is sometimes obscure, but three pieces of information are enough: the source (who wrote the event), the identifier and the time. Patterns say more than a single event: the same source coming back every day at the same time, several errors bunched within the same minute, or a series starting just after an update or a driver installation." },
      { type: "p", text: "To look for an explanation, copy the source name and the identifier into a search engine (for example “Kernel-Power 41”) rather than the whole message. Official documentation is on [Microsoft Learn](https://learn.microsoft.com/windows/). Be wary of sites offering to “fix” the event: a line in the log describes a symptom, it is not a defect to repair." },
      { type: "p", text: "If you prefer the command line, PowerShell can query the log. The command `Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 41, 6008, 1001; StartTime = (Get-Date).AddDays(-30) }` lists the three events above over thirty days. We ran it on 8 December 2026 on a healthy Windows 11 PC: it works, and returns nothing when none of these events exist (the “no events” message is not an error, it is a genuine zero)." },
      { type: "h2", text: "When should you worry, and when not?" },
      { type: "p", text: "A healthy PC shows a few errors and warnings, especially at startup: a service initialising too early, a driver reloading. Do not worry about an isolated error, even a red one, if the PC works normally. What should catch your attention:" },
      { type: "ul", items: [
        "repeated errors from the same source, day after day;",
        "events that coincide with the symptom you see (freeze, crash, slowness);",
        "critical events, especially 41 and 1001;",
        "disk errors, which justify backing up first and looking for the cause afterwards.",
      ] },
      { type: "p", text: "A PC that has been reset or whose log has been cleared looks “clean” without being so: the absence of events then proves almost nothing, which also matters when you [buy a used PC](/blog/buying-a-used-pc-inspection-checklist). For a failure to start, see rather [Windows 11 won’t boot or crashes at startup](/blog/windows-11-crashes-at-startup)." },
      { type: "h2", text: "What does Nyctale read in this log for you?" },
      { type: "p", text: "If you do not want to dig through the log, [Nyctale’s free analysis](/) does it in a few seconds and summarises it in plain language. According to its code, it reads in the System log, over the last 30 days, events 41, 6008 and 1001 (abnormal shutdowns and crashes), disk errors (7, 11, 51, 153) while ignoring USB sticks and external drives, WHEA hardware errors, graphics driver resets (4101) and, over 14 days, the processor throttling events." },
      { type: "p", text: "For abnormal shutdowns, it groups nearby events and counts incidents: one or two over thirty days, it flags a point to watch; from three, it ranks it among the most serious alerts. These thresholds are the tool’s choices, not a Microsoft standard." },
      { type: "p", text: "Its limits: Nyctale does not read the whole log, only these targeted events, and it does not replace Event Viewer for an unusual failure. If Windows refuses access to the log, it does not wrongly conclude there is nothing: it tells “no events” apart from “could not read”. And since the log is size-limited, a very old incident is no longer there. [The best free PC diagnostic tools](/blog/best-free-pc-diagnostic-tools) compares the other tools that read this information." },
      { type: "h2", text: "Conclusion: a log is a timeline" },
      { type: "p", text: "Open the System log, filter on Critical and Error, note the time of the symptom and look for events 41, 6008 and 1001: you do not need to understand everything to find the useful clue. A single error is rarely a verdict; a series that coincides with your problem is a lead. And if you would rather have a tool do the sorting, [Nyctale’s free analysis](/) is there for that." },
    ],
    faq: [
      { q: "Where is the Windows event log?", r: "Type “Event Viewer” in Windows search, or run eventvwr.msc. The log that helps with failures is Windows Logs, then System." },
      { q: "Which levels should I look at?", r: "Critical and Error, over the period around the problem. Information events are mostly normal and bury the rest." },
      { q: "What does event 41 Kernel-Power mean?", r: "The system restarted without shutting down cleanly: power cut, crash, or a freeze followed by a forced shutdown. The event’s details give a blue screen code if there was one." },
      { q: "Are all errors in the log serious?", r: "No. A healthy PC shows a few, especially at startup. What matters is repeated errors, those that coincide with your symptom, and critical events." },
      { q: "Does Nyctale read the event log?", r: "Yes, it reads in the System log, over 30 days, abnormal shutdowns (41, 6008, 1001), disk errors and hardware errors, then summarises them in plain language. It does not replace Event Viewer for an unusual failure." },
    ],
    liens: ["windows-11-blue-screen-fix", "pc-restarts-by-itself", "best-free-pc-diagnostic-tools", "windows-11-crashes-at-startup", "drivers-when-to-update-and-when-to-hold-off"]
  },
  {
    slug: "clean-your-pc-without-dodgy-optimisers",
    lang: "en",
    traduction: "nettoyer-son-pc-sans-optimiseurs-douteux",
    title: "Clean Your PC Without Dodgy Optimisers: What Windows Already Does",
    seoTitle: "Clean Your PC Without Dodgy Optimisers",
    excerpt: "Windows already has what you need to free space and lighten a PC. How to clean with the built-in tools, what not to touch and why to be wary of “boosters”.",
    date: "2026-12-11",
    readMin: 7,
    blocks: [
      { type: "p", text: "Windows already contains what you need to clean a PC: the Storage section, Disk Cleanup, app uninstalling and the list of programs that start with Windows. A third-party “optimiser” adds almost nothing and adds risk. The right method has two steps: diagnose first, then clean, and only what you understand." },
      { type: "p", text: "You have probably seen the pop-up saying your PC has hundreds of “problems” and offering to fix everything in one click. The pitch is well rehearsed: it plays on fear to sell or install something. This article gives the sober route: what Windows’ tools can do, what is better never done, how to tell what really slows your machine, and what an honest diagnostic tool can do for you." },
      { type: "h2", text: "Why be wary of optimisers and “boosters”?" },
      { type: "p", text: "The problem is not the idea of cleaning, it is how it is sold. Many of these programs show an alarming counter of “problems” that are not problems: temporary files counted as errors, registry entries judged “obsolete” that bother nobody. The bigger the number, the more urgent the purchase seems. A serious diagnostic does the opposite: it tells you when everything is fine." },
      { type: "p", text: "Some change the registry needlessly, which can destabilise Windows for a gain nobody measures. Others install with advertising modules or programs that launch at every start-up: the tool meant to lighten the PC ends up on the list of what slows it. And some programs are plainly malicious while posing as cleaners. To recognise the pattern, the French cyber-security body Cybermalveillance.gouv.fr describes the fake technical support scam: a frightening message that pushes you to install a tool or call a number. Its leaflet for older people recommends, from the extract we read, uninstalling at once any suspicious application installed at the request of a fake technician." },
      { type: "h2", text: "What can you do with Windows’ own tools?" },
      { type: "p", text: "Windows covers most of the useful cleaning. Exact labels vary a little between versions: find them in Settings (the paths below are those of Windows 11, as described by several guides and by Nyctale’s own text)." },
      { type: "ul", items: [
        "Storage: Settings > System > Storage shows what takes the space, by category, and offers to delete temporary files with a summary of the space you would recover;",
        "Disk Cleanup: it removes temporary files and, through “Clean up system files”, leftovers from old Windows updates. Microsoft pushes Storage Sense instead, but the older tool is still there;",
        "Apps: Settings > Apps, to uninstall those you no longer use. This is often where the most gigabytes are won;",
        "Start-up: Settings > Apps > Startup, where each program has a switch. Turning off a start-up deletes nothing: the program stays installed and works when you open it yourself. See [which start-up programs to disable](/blog/startup-programs-which-ones-to-disable);",
        "The Recycle Bin and the Downloads folder: two places where gigabytes sleep without anyone remembering.",
      ] },
      { type: "p", text: "These operations take longer to describe than to do, and they are reversible or harmless. The one point of care is sorting: a file you do not recognise in a personal folder is not “junk” by definition." },
      { type: "h2", text: "What should you absolutely not do?" },
      { type: "ul", items: [
        "clean the registry blindly: the gain is tiny, the risk is real, and you only see it after the restart;",
        "delete “useless” system files by hand because you read their name on a forum;",
        "install several cleaners “to be safe”: they get in each other’s way and each one adds itself to start-up;",
        "turn off Windows services whose role you do not know because a tutorial promised a faster PC;",
        "pay to “repair” a problem announced by an advert or a phone call.",
      ] },
      { type: "h2", text: "How do you know what really slows your PC?" },
      { type: "p", text: "Cleaning without a diagnosis is tidying a cupboard when the problem is in the engine. The causes of a slow PC are few: a nearly full disk, saturated memory, a runaway program, too many start-up programs, a machine running hot or a disk at the end of its life. Each can be checked, and [the article on a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason) gives the steps." },
      { type: "p", text: "A few reference points, the ones Nyctale uses (they are the tool’s own choices, not official standards): on the system drive, less than 10% free space is flagged as a serious problem, because Windows no longer has room to work; less than 18% as something to watch. For start-up, the tool flags 12 or more programs launched automatically. If you are below that, turning off start-ups will not change much, and neither will cleaning." },
      { type: "h2", text: "What does Nyctale actually do about cleaning?" },
      { type: "p", text: "The answer deserves precision, because Nyctale is neither an optimiser nor a “diagnostic with no action”. Its job is to read the machine’s state (disk, memory, start-up, Windows log) and say what is wrong, without false alarms. The analysis is free. When the disk is too full, the desktop version offers a fix, with confirmation:" },
      { type: "ul", items: [
        "empty Windows’ temporary folders, sending them to the Recycle Bin first; a file used by an open program is simply skipped;",
        "then empty the Recycle Bin;",
        "never touch a personal folder in this automatic clean-up;",
        "for big files, list the largest ones in Downloads, Desktop, Documents, Pictures and Videos and let you choose: what you tick goes to the Recycle Bin, nothing is permanently erased;",
        "for start-up, turn off an entry without deleting it.",
      ] },
      { type: "p", text: "Nyctale does no “registry cleaning” and does not announce hundreds of problems. Its alert text for a nearly full disk comes down to one idea: make room by emptying the Recycle Bin, deleting what is no longer needed or moving photos and videos to an external drive. In other words, the same thing you can do by hand with Windows. What the tool adds is the diagnosis that says whether that really is the problem and not something else. See also [what Nyctale reads in your PC](/blog/best-free-pc-diagnostic-tools)." },
      { type: "h2", text: "When is cleaning not enough?" },
      { type: "p", text: "When the cause is not software clutter. Three cases come back:" },
      { type: "ul", items: [
        "a worn or unhealthy disk: no cleaning slows the decline, you need to back up and replace it; see [the signs of a failing hard drive](/blog/failing-hard-drive-signs);",
        "a machine running hot: if the cause is dust, no software, no cleaner, no optimisation can fix it, and being wary of any program that promises otherwise is a good rule; see [the fan that never stops spinning](/blog/fan-that-never-stops-spinning);",
        "a machine too old for your uses: that is a hardware question, not a tidying one.",
      ] },
      { type: "p", text: "If after trying everything the PC is still slow, read [before reformatting your PC](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you): an analysis can spare you a pointless reinstall, or confirm that it is the right fix." },
      { type: "h2", text: "What if you have already installed a dodgy optimiser?" },
      { type: "p", text: "Pay nothing and call no number shown on screen. Open Settings > Apps, find the program (and anything installed at the same time or on the same date), then uninstall it. Next check the PC with Windows’ antivirus (Windows Security) or the one you already use, and look at the start-up list. If you gave out bank details or let someone take control of your PC, the Cybermalveillance.gouv.fr leaflet on fake technical support lists the steps, including contacting your bank." },
      { type: "h2", text: "Conclusion: the built-in tools are almost always enough" },
      { type: "p", text: "Diagnose, free space with Windows’ Storage, uninstall what is no longer used, turn off needless start-ups: that is the essential, without installing anything. If you want to know in a few seconds what really weighs on your PC, [Nyctale’s free analysis](/) tells you without false alarms." },
    ],
    faq: [
      { q: "Do I need cleaning software for my PC?", r: "No, in the vast majority of cases. Windows’ Storage section, Disk Cleanup, app uninstalling and start-up management do most of the useful work." },
      { q: "Are PC optimisers dangerous?", r: "Some are: false alarms to push a purchase, adverts, programs that add themselves to start-up, needless system changes, even malware. Not all of them, but the real benefit is small." },
      { q: "Should I clean the Windows registry?", r: "Not blindly. The speed gain is tiny and a wrong deletion can destabilise Windows. It is not what slows a PC." },
      { q: "How do I free disk space without installing anything?", r: "Through Settings > System > Storage, Disk Cleanup, uninstalling unused apps, and emptying the Recycle Bin and the Downloads folder." },
      { q: "Is Nyctale a cleaning program?", r: "No, it is first of all a diagnostic tool. When the disk is too full, the desktop version offers, with confirmation, to empty temporary files and the Recycle Bin, but it does not clean the registry and does not announce false problems." },
    ],
    liens: ["slow-computer-no-obvious-reason", "startup-programs-which-ones-to-disable", "before-reformatting-your-pc-what-a-diagnostic-can-save-you", "disk-100-percent-windows"]
  },
  {
    slug: "windows-safe-mode-when-to-use-it-and-how-to-enter",
    lang: "en",
    traduction: "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer",
    title: "Windows Safe Mode: When to Use It and How to Enter It",
    seoTitle: "Safe Mode on Windows 11: When and How to Enter It",
    excerpt: "Safe Mode starts Windows with the bare minimum. What it is for, how to enter it even when Windows will not start, which variant to pick, and how to get out without staying stuck.",
    date: "2026-12-15",
    readMin: 8,
    blocks: [
      { type: "p", text: "Safe Mode starts Windows with only the essential files and drivers. Its purpose is to tell whether a problem comes from Windows itself or from a driver, program or service added later: if the PC behaves normally in Safe Mode, the culprit is almost always among the things that are not loaded there. To enter it, go through the recovery environment: Troubleshoot, Advanced options, Startup Settings, Restart, then press 4 (or F4)." },
      { type: "p", text: "Safe Mode has a reputation as a technician's last resort. It is really a sorting tool, as useful for a black screen at startup as for a program that blocks everything. This article explains what it changes, how to enter it in the three common situations (Windows starts, Windows will not start, you are stuck at the sign-in screen), which variant to choose, and how to leave it. If your PC will not start at all, also read [Windows 11 won't start or crashes at startup](/blog/windows-11-crashes-at-startup)." },
      { type: "h2", text: "What does Safe Mode actually change?" },
      { type: "p", text: "According to Microsoft's support page, Safe Mode starts Windows in a basic state, with a limited set of files and drivers: only the essential services and drivers are started. Programs that launch at startup, non-essential third-party drivers and most utilities are not loaded. The display is often low resolution with a stripped-down look, and some features are missing: that is normal and does not mean there is another fault." },
      { type: "p", text: "Microsoft's reasoning is elimination: if the problem does not appear in Safe Mode, default settings and basic drivers are unlikely to be the cause, which narrows the search. If it also appears in Safe Mode, it more likely comes from Windows itself, a damaged system file or the hardware: disk, memory, a component." },
      { type: "h2", text: "When should you use Safe Mode, and when not?" },
      { type: "p", text: "It helps when Windows starts badly or crashes as soon as something loads:" },
      { type: "ul", items: [
        "a black screen or crash right after installing a driver (graphics card, printer, accessory);",
        "a restart loop or a blue screen that returns at every startup, see [blue screen on Windows 11](/blog/windows-11-blue-screen-fix);",
        "a startup program that freezes everything: in Safe Mode you can uninstall or disable it;",
        "unwanted software that reopens or protects itself when Windows runs normally;",
        "a recent driver or update to remove when normal Windows does not stay up long enough to do it.",
      ] },
      { type: "p", text: "It is useless, even misleading, in other cases: a PC that is merely slow does not need Safe Mode, and being fast in that mode proves nothing since almost nothing is loaded. For slow startups, look at [startup programs](/blog/startup-programs-which-ones-to-disable) instead. A problem that only occurs under a specific load (a game, video editing, a large file) will not reproduce in such a stripped-down mode either." },
      { type: "h2", text: "How do you enter Safe Mode when Windows starts?" },
      { type: "p", text: "The three paths below lead to the same screen. Exact labels vary by Windows version: follow what your screen shows." },
      { type: "ul", items: [
        "From the sign-in screen or the Start menu: hold the Shift key while clicking Restart. The PC restarts on a blue menu: choose Troubleshoot, then Advanced options, then Startup Settings, then Restart.",
        "From Windows 11 Settings: the Restart now option under advanced startup is under System, then Recovery (label seen in guides, check it on your version). The blue menu opens the same way.",
        "With System Configuration (the msconfig command, Boot tab, Safe boot checkbox): a method described by third-party guides that forces the PC to restart in Safe Mode. Careful: as long as the box is ticked, the PC will restart there every time.",
      ] },
      { type: "p", text: "On restart, the Startup Settings screen lists numbered options. Press the matching number or function key: 4 or F4 for Safe Mode, 5 or F5 for Safe Mode with Networking, 6 or F6 for Safe Mode with Command Prompt. Pressing Enter starts Windows normally. If your drive is encrypted with BitLocker, Microsoft states that you need the recovery key to complete this task: look for it before you start (your Microsoft account, in particular)." },
      { type: "h2", text: "How do you enter it when Windows will not start?" },
      { type: "p", text: "When Windows fails to start several times, it usually opens the recovery environment by itself: the same blue menu as above. Otherwise, guides suggest forcing it by cutting the power with a long press on the power button during startup, two or three times in a row, until the repair screen appears. This is a rough method: cutting power mid-write can damage files, and it leaves a trace in the Windows log (event 41, see [the Event Viewer](/blog/windows-event-viewer-how-to-read-the-log)). Use it only when nothing else works, and do not touch the PC during disk activity." },
      { type: "p", text: "From that menu the path is the same: Troubleshoot, Advanced options, Startup Settings, Restart. If Startup Settings does not appear, look under See more recovery options; if the recovery environment will not launch at all, Windows installation media on a USB stick, created from another PC, opens the same repair environment." },
      { type: "h2", text: "Which variant: 4, 5 or 6?" },
      { type: "ul", items: [
        "Safe Mode (4 or F4): the default choice. Windows starts without network drivers, which isolates the problem even better. Preferred for uninstalling a driver or a program.",
        "Safe Mode with Networking (5 or F5): adds the network drivers and services. Choose it if you need the Internet: downloading a driver, running an online antivirus scan, looking for a fix.",
        "Safe Mode with Command Prompt (6 or F6): opens a command window instead of the usual desktop. For repair commands such as `sfc /scannow` or DISM, which also run from option 4; the prompt mainly helps when the desktop does not appear.",
      ] },
      { type: "p", text: "On the same screen, three other options are worth knowing: Disable automatic restart after failure (number 9), which leaves the blue screen displayed instead of restarting; Enable boot logging (number 2), which writes the list of loaded drivers to an ntbtlog.txt file; and Enable low-resolution video (number 3), for when the screen stays black or unreadable after a display change." },
      { type: "h2", text: "What should you do once in Safe Mode?" },
      { type: "ul", items: [
        "Back up your important files first if there is serious doubt (disk, worrying symptoms), to an external drive.",
        "Uninstall the last driver or program installed before the problem: Settings, Apps, Installed apps, or Device Manager for a driver (Properties, Driver tab, Roll Back Driver).",
        "Disable recent startup programs: Task Manager (Ctrl + Shift + Esc), Startup apps tab.",
        "Run the system file check: `sfc /scannow` in a Command Prompt opened as administrator, then DISM if it finds files it cannot repair.",
        "Read the log: Event Viewer works in Safe Mode, and critical errors around the time of the problem give you the lead.",
      ] },
      { type: "p", text: "Then restart normally to test. If the PC starts fine, the problem was tied to what you just removed or disabled; if not, it comes from elsewhere, which is useful information in itself." },
      { type: "h2", text: "How do you get out, and what if the PC stays in Safe Mode?" },
      { type: "p", text: "Usually a simple restart brings back normal Windows. If the PC returns to Safe Mode at every startup, Microsoft gives the procedure: press Windows + R, type `msconfig`, confirm, open the Boot tab, clear the Safe boot checkbox under boot options, then restart. This mostly happens when the mode was forced by that very box." },
      { type: "h2", text: "Safe Mode or clean boot: what is the difference?" },
      { type: "p", text: "Both isolate a conflict, but they are not the same. Safe Mode is a boot option that loads a fixed, reduced set of drivers and services. A clean boot is a normal startup where you yourself disable, with msconfig, the non-Microsoft services and startup programs, then re-enable them by halves to find which one causes the problem. Microsoft presents it as finer-grained, but it assumes Windows starts: if the PC does not start, use the recovery environment. Microsoft also warns that changing advanced System Configuration options without guidance might make the computer unusable: note what you change, and put everything back to normal startup after the test." },
      { type: "h2", text: "What does Nyctale do in all this?" },
      { type: "p", text: "Nyctale does not launch Safe Mode and does not tell you whether to go there: that is a choice made earlier, at startup, when Windows is not working. Its role starts when the PC works again. [The free analysis](/) reads, in about twenty seconds, the Windows log (abrupt shutdowns, disk errors, restarts), the disk state and startup programs, which often gives the lead you were looking for in Safe Mode: a program blocking startup, a tired disk, repeated shutdowns. It does not, however, identify a specific faulty driver, and it does not repair an impossible startup for you." },
      { type: "h2", text: "Conclusion: a sorting tool, not one more fault" },
      { type: "p", text: "Remember the essentials: Safe Mode loads the minimum, it tells you whether the culprit is a driver or a program, you enter it through Troubleshoot, Advanced options, Startup Settings and then key 4, and you leave it by restarting. Once the PC is back, [run Nyctale's free analysis](/) to understand what happened and keep it from happening again." },
    ],
    faq: [
      { q: "What is Windows Safe Mode for?", r: "To start Windows with the bare minimum of files and drivers, to find out whether a problem comes from a driver, a program or Windows itself, and to remove whatever blocks a normal startup." },
      { q: "How do I enter Safe Mode on Windows 11?", r: "Hold Shift while clicking Restart, then Troubleshoot, Advanced options, Startup Settings, Restart, and press 4 or F4. On a PC that will not start, the recovery environment often opens by itself after several failures." },
      { q: "What is the difference between keys 4, 5 and 6?", r: "4 or F4: plain Safe Mode. 5 or F5: with Networking, to reach the Internet. 6 or F6: with Command Prompt, instead of the desktop." },
      { q: "Does Safe Mode delete my files?", r: "No, it deletes nothing: it is only another way to start Windows. Still back up your files if the disk or the startup worries you." },
      { q: "My PC stays in Safe Mode at every startup, what do I do?", r: "Open msconfig (Windows + R), Boot tab, clear Safe boot, confirm and restart." },
    ],
    liens: ["windows-11-crashes-at-startup", "windows-11-blue-screen-fix", "startup-programs-which-ones-to-disable", "windows-event-viewer-how-to-read-the-log", "drivers-when-to-update-and-when-to-hold-off", "sfc-scannow-and-dism-which-order-read-the-results"]
  },
  {
    slug: "drivers-when-to-update-and-when-to-hold-off",
    lang: "en",
    traduction: "pilotes-quand-les-mettre-a-jour-quand-s-abstenir",
    title: "Drivers: When to Update and When to Hold Off",
    seoTitle: "Update Windows Drivers: When and How",
    excerpt: "Should you update all your drivers? Rarely. When it helps, how to do it safely with Windows' own tools, and how to go back to the previous driver if things get worse.",
    date: "2026-12-18",
    readMin: 8,
    blocks: [
      { type: "p", text: "Update a driver when a specific reason justifies it: a problem the new version fixes, a security fix announced by the manufacturer, or hardware or a game that requires a recent version. When everything works, leave it alone: an update can also introduce a fault, and Windows Update already takes care of most common drivers. Before any change, note the current version and know how to roll back." },
      { type: "p", text: "Programs promising to “update all your drivers in one click” are tempting, but they answer a need most PCs do not have. This article gives a method: who already updates your drivers, when to act, how to do it cleanly with Windows' own tools, how to undo it, and what Nyctale can (and cannot) tell you about it." },
      { type: "h2", text: "What is a driver, and who already updates yours?" },
      { type: "p", text: "A driver is the small piece of software that lets Windows talk to a component or device: graphics card, sound card, Wi-Fi, printer, touchpad. When it misbehaves, symptoms range from a display glitch to a crash or even a blue screen: a driver is among the most common causes, as [the page on the blue screen on Windows 11](/blog/windows-11-blue-screen-fix) explains." },
      { type: "p", text: "According to [Microsoft's support page on updating drivers](https://support.microsoft.com/en-us/windows/update-drivers-manually-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6), the best way to get driver updates is automatically through Windows Update. It covers network adapters, printers, scanners and video cards, among others, and its drivers are normally up to date. Device Manager and the manufacturer's website are the other two routes, useful for a specific case. In other words: if Windows Update is up to date, you generally have nothing more to do." },
      { type: "h2", text: "When should you update a driver?" },
      { type: "ul", items: [
        "A specific problem that the new version fixes: the manufacturer's release notes say so. If your symptoms are not listed, nothing proves the update will fix them.",
        "A component that misbehaves right after a Windows update. Microsoft notes that if the problem appeared after an update through Windows Update, reinstalling the previous driver often fixes it: the right move may be to go back rather than forward.",
        "A security or stability fix announced by the maker of the device or component.",
        "New hardware, or a game whose page states a minimum graphics driver version.",
        "A graphics driver that crashes repeatedly: this is the one case Nyctale spots by itself (see below).",
      ] },
      { type: "h2", text: "When is it better to hold off?" },
      { type: "ul", items: [
        "When everything works: an update adds risk with no visible benefit.",
        "When a third-party tool offers to update everything at once. Microsoft asks you to avoid downloading drivers from any site other than the manufacturer's official one; a program that fetches them elsewhere falls outside that advice. The same caution applies to “optimisers”: see [clean your PC without dodgy optimisers](/blog/clean-your-pc-without-dodgy-optimisers).",
        "Just before important work, an exam or a presentation: if the update goes wrong, you lose time at the worst moment.",
        "When the problem is probably not a driver: a PC that is merely slow almost never needs another driver, see [why a PC is slow for no obvious reason](/blog/slow-computer-no-obvious-reason).",
      ] },
      { type: "h2", text: "How do you update a driver without taking risks?" },
      { type: "p", text: "The order matters more than the tool:" },
      { type: "ol", items: [
        "Note the current version. Right-click the Start menu, open Device Manager, expand the component's category, right-click the device, Properties, Driver tab: the date and version are generally shown there. A screenshot is enough.",
        "Prepare the safety net. If System Protection is on for your PC, create a restore point; otherwise at least back up your important files.",
        "Try the automatic route first: right-click the device, Update driver, then “Search automatically for updated driver software”. If Windows finds nothing, Microsoft says it offers to search Windows Update.",
        "Otherwise, go through the manufacturer. Download the driver from its official site, checking that it matches your Windows version and architecture (Microsoft stresses this), unzip it if needed, then in Update driver choose “Browse my computer for drivers” and point to the folder. If the installed driver is already the latest, Windows says so.",
        "One driver at a time, then restart and test: if a problem appears, you know which one caused it.",
      ] },
      { type: "h2", text: "How do you roll back if things get worse?" },
      { type: "p", text: "Three levels, from lightest to heaviest:" },
      { type: "ul", items: [
        "Roll Back Driver: Device Manager, right-click the device, Properties, Driver tab, “Roll Back Driver” button. You must be signed in with administrator rights, and the button only helps if a previous driver exists to restore.",
        "Uninstall the device, then restart: Microsoft says Windows then tries to reinstall the driver by itself (some devices, such as printers, need a manual reinstall).",
        "System Restore, if you created a restore point before installing: it brings Windows back to its earlier state.",
      ] },
      { type: "p", text: "If the PC no longer starts normally after the installation, [Safe Mode](/blog/windows-safe-mode-when-to-use-it-and-how-to-enter) lets you remove the driver; the page [Windows 11 crashes at startup](/blog/windows-11-crashes-at-startup) covers the other leads." },
      { type: "h2", text: "What does Nyctale see, and what does it not see?" },
      { type: "p", text: "Nyctale does not list your drivers, does not compare their version with a manufacturer's, does not say a driver is “outdated” and installs none: that information is not in what it reads. One case is watched. [The free analysis](/) looks in the Windows log, over 30 days, for event 4101 from the Display source, which means the display driver stopped responding and Windows had to restart it (a black screen for a few seconds, a game or video that freezes or closes)." },
      { type: "p", text: "One isolated incident is ordinary. From two distinct incidents, Nyctale flags it and advises installing the latest driver from the manufacturer's website (NVIDIA, AMD or Intel); if crashes continue with a clean driver, it suggests having the graphics card, its cooling and its power supply checked. For any other component, symptoms and Windows' own tools are your guide. To read these events yourself, see [the Windows Event Viewer](/blog/windows-event-viewer-how-to-read-the-log)." },
      { type: "h2", text: "What if the problem persists after the change?" },
      { type: "p", text: "A fault that begins right after the update points to it: roll back and see whether the symptom disappears. If nothing changes, the driver was probably not the cause. Look elsewhere, for example with [PC freezes: hardware or software?](/blog/pc-freezes-hardware-or-software) or, after unexplained restarts, [PC restarts by itself](/blog/pc-restarts-by-itself)." },
      { type: "h2", text: "Conclusion: one reason, one safety net" },
      { type: "p", text: "A driver is updated for a specific reason, after noting the version and planning the way back, through Windows Update or the manufacturer's site, one component at a time. If you first want to know what Windows has logged on your PC (abrupt shutdowns, disk errors, graphics driver), [run Nyctale's free analysis](/)." },
    ],
    faq: [
      { q: "Should I update all my drivers?", r: "No. Only when a specific reason justifies it: a problem fixed, a security fix, hardware or a game that requires it. Windows Update already handles most common drivers." },
      { q: "Where can I safely download a driver?", r: "Through Windows Update, Device Manager or the manufacturer's official site. Microsoft asks you to avoid other sites." },
      { q: "How do I go back to the old driver?", r: "Device Manager, the device's Properties, Driver tab, “Roll Back Driver” (administrator rights required). Otherwise uninstall the device and restart, or use System Restore." },
      { q: "Are driver-updater programs safe?", r: "We have not tested them. Microsoft recommends downloading drivers only from the manufacturer's official site: a tool that fetches them elsewhere falls outside that advice." },
      { q: "Does Nyctale update drivers?", r: "No. It neither lists nor installs them. It only flags repeated graphics driver crashes read from the Windows log." },
    ],
    liens: ["windows-11-blue-screen-fix", "windows-11-crashes-at-startup", "windows-safe-mode-when-to-use-it-and-how-to-enter", "windows-event-viewer-how-to-read-the-log"]
  },
  {
    slug: "windows-fast-startup-why-your-pc-never-fully-shuts-down",
    lang: "en",
    traduction: "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment",
    title: "Windows Fast Startup: why your PC never fully shuts down",
    seoTitle: "Windows 11 Fast Startup: why your PC never really shuts down",
    excerpt: "On Windows, “Shut down” is not a full shutdown: it is Fast Startup. What that changes, how to see whether your PC is affected, when to turn it off and how.",
    date: "2026-12-22",
    readMin: 7,
    blocks: [
      { type: "p", text: "Yes: on Windows, clicking Shut down does not completely switch the computer off. By default Windows uses Fast Startup: it closes your session, then saves the system state to the hibernation file so the next start is quicker. The consequence is that a PC you shut down every evening can show several days of uptime, and a software problem that survives one shutdown after another is not mysterious. A real restart comes from the Restart button." },
      { type: "p", text: "This is not a flaw: it is a deliberate feature, and it is useful for speed. But it explains a situation many people live through without understanding it: “I turned it off and on again and the problem is still there”. This article explains what Fast Startup does, how to check whether your PC is affected, when it is better to turn it off and how. If your problem is rather a PC that is slow from the moment you switch it on, also read [slow PC startup](/blog/slow-pc-startup)." },
      { type: "h2", text: "What is Fast Startup, exactly?" },
      { type: "p", text: "Windows has three ways to start: cold (the traditional start), wake-from-hibernation, and Fast Startup, which combines the two and has existed since Windows 8. According to Microsoft’s documentation for driver developers, Windows first performs a full shutdown sequence and then saves a hibernation file; at the next start it simply reloads that file instead of rebuilding everything. Microsoft says a fast startup tends to take significantly less time than a cold startup." },
      { type: "p", text: "From the user’s side everything looks like a full shutdown: the screen goes dark, the fans stop. Microsoft’s documentation nevertheless states that the system has actually gone through the hibernate state (S4) while appearing to have done a full shutdown (S5). Another point from the same page: with Fast Startup the user session is closed before the file is written, which sets it apart from a classic hibernation where the session is kept. Microsoft also notes that this is the default transition when a shutdown is requested." },
      { type: "p", text: "The hibernation file (hiberfil.sys) takes up space: according to Microsoft, a reduced version, usable only by Fast Startup, is about 20% of physical memory, against 40% for a full file (hibernate, hybrid sleep). A practical detail: without hibernation there is no Fast Startup. Turning hibernation off with `powercfg /hibernate off` therefore also removes Fast Startup, even if the registry setting may still read as enabled." },
      { type: "h2", text: "Why doesn’t Shut down fix a problem?" },
      { type: "p", text: "Because a shutdown does not reset everything. The user session is closed, but what Windows saves to speed up the next start (the kernel, the drivers and their state) is restored rather than rebuilt. A driver or service that has fallen into a bad state can therefore come back in the same state after a shutdown followed by a power-on. That is why support staff keep saying: “try Restart, not Shut down”." },
      { type: "p", text: "The Restart button, by contrast, triggers a full shutdown followed by a cold start: that is the difference with Shut down when Fast Startup is on. According to Microsoft, a full shutdown (S5) occurs, among other cases, when a restart is requested. And if Fast Startup is turned off, both shutdown and restart become genuine full restarts." },
      { type: "p", text: "Typical symptoms of Fast Startup hiding a problem: a program that always freezes in the same way after several shutdowns, a device (Wi-Fi, Bluetooth, printer) that does not come back until you restart, slowness that builds up over the days, an update that seems not to apply. These cases do not prove that Fast Startup is the cause, but they justify trying a real restart before going further. After crashes or abrupt shutdowns, see [PC restarts by itself](/blog/pc-restarts-by-itself) instead." },
      { type: "h2", text: "How can you tell whether your PC is affected?" },
      { type: "p", text: "The simplest way: open Task Manager (Ctrl + Shift + Esc), Performance tab, then CPU. The “Up time” field (the label varies with the version) shows how long Windows has been running without a real restart. If you shut the PC down every evening but this counter shows several days, Fast Startup is active: the shutdown did not reset the counter. A restart (Restart button) brings it back to zero." },
      { type: "p", text: "That does not mean it is a problem. A PC that has run without trouble for five days needs nothing. The counter becomes interesting when a bug returns from one shutdown to the next, or when the computer slows down over the week: a full restart frees memory and unblocks stuck programs. To understand what occupies the machine in the meantime, see [RAM full: how to read memory usage](/blog/ram-full-how-to-read-memory-usage)." },
      { type: "h2", text: "Should you turn Fast Startup off?" },
      { type: "p", text: "Not systematically. Fast Startup saves time at every power-on, and if your PC behaves well nothing requires it. It is better to turn it off in these situations:" },
      { type: "ul", items: [
        "the same problem comes back after every shutdown and only goes away with Restart;",
        "your uptime counter shows several days although you shut down every evening, and the machine is slowing down;",
        "you have installed a driver or a device and want a cold start every time to test cleanly;",
        "you use Wake-on-LAN: Microsoft states it is not supported from the fast-startup state or from the full “soft off” shutdown, but it is from sleep (S3) or hibernate (S4).",
      ] },
      { type: "p", text: "The price is a slightly longer start, whose length depends on your drive: on an SSD the difference is often modest, but we have not measured it, so we give no figure. If you hesitate, first try a few days of using Restart instead of Shut down: it gives the same reset without changing anything." },
      { type: "h2", text: "How do you turn it off, step by step?" },
      { type: "ol", items: [
        "Open Control Panel, then Hardware and Sound, then Power Options.",
        "Click “Choose what the power buttons do”.",
        "Click “Change settings that are currently unavailable” (administrator rights required): without this the checkbox stays greyed out.",
        "Untick “Turn on fast startup (recommended)”, then “Save changes”.",
        "Restart: the next shutdown will be a genuine full shutdown.",
      ] },
      { type: "p", text: "If the checkbox does not appear at all, hibernation is probably disabled on your PC: in that case Fast Startup no longer exists, since it relies on the hibernation file. To bring it back later you need to re-enable hibernation and then tick the box again. Labels can differ slightly depending on the Windows version: follow what your screen shows." },
      { type: "h2", text: "What does Nyctale do about this?" },
      { type: "p", text: "It is one of Nyctale’s checks (rule R3, “restarts that are not restarts”). It reads from the registry whether Fast Startup is enabled, checks that hibernation actually exists (without it, it does not blame Fast Startup), then counts in the Windows log the shutdowns (event 6006) that happened since the last real boot. If you shut the PC down while it has been running without interruption, it tells you plainly; if it has run for four days or more with Fast Startup active, or ten days without it, it simply suggests a restart." },
      { type: "p", text: "With your confirmation it can also turn Fast Startup off or run the restart for you. What it does not do: it does not judge whether Fast Startup is the cause of your problem, it only observes that your shutdowns did not reset the machine. [The free analysis](/) takes about twenty seconds." },
      { type: "h2", text: "Conclusion: Restart resets, Shut down does not necessarily" },
      { type: "p", text: "Remember the essentials: on Windows, Shut down uses Fast Startup, which looks like a shutdown but is not one; only Restart guarantees a cold start. It is not a flaw, but it is a frequent explanation when a bug survives several shutdowns. You can simply get into the habit of restarting now and then, or turn the feature off if you prefer a true shutdown. To check in one go the time since the last real restart, memory, disk and startup programs, [run Nyctale’s free analysis](/)." },
    ],
    faq: [
      { q: "Are Shut down and Restart the same thing on Windows?", r: "No. With Fast Startup on (the default), Shut down saves the system state to the hibernation file to speed up the next start, whereas Restart does a full shutdown followed by a cold start." },
      { q: "How do I know whether Fast Startup is on?", r: "Control Panel, Power Options, “Choose what the power buttons do”: the “Turn on fast startup” checkbox is ticked or not. Task Manager (Performance, CPU) also shows the uptime." },
      { q: "Does turning Fast Startup off damage the PC?", r: "No, it is a Windows setting. The only expected consequence is a slightly longer start." },
      { q: "Why is the “Turn on fast startup” checkbox greyed out or missing?", r: "It is greyed out until you click “Change settings that are currently unavailable”. If it does not appear at all, hibernation is probably disabled, and Fast Startup with it." },
      { q: "Does Nyctale turn Fast Startup off by itself?", r: "No: it offers to, and asks for your confirmation before changing the setting or restarting the computer." },
    ],
    liens: ["slow-pc-startup", "pc-restarts-by-itself", "ram-full-how-to-read-memory-usage", "startup-programs-which-ones-to-disable"]
  },
  {
    slug: "antimalware-service-executable-high-cpu",
    lang: "en",
    traduction: "antimalware-service-executable-processeur-100",
    title: "Antimalware Service Executable at 100% CPU: Why It Happens and What to Do",
    seoTitle: "Antimalware Service Executable High CPU: What to Do",
    excerpt: "MsMpEng.exe is the Microsoft Defender engine, not a virus. Why it climbs so high, especially when you are not touching the PC, how to see what it is scanning, and the popular fix you should skip.",
    image: { src: "/images/blog/nyctale-antimalware-en.jpg", alt: "Measured MsMpEng load, as a percentage of the whole processor: 1.8% on average on a quiet PC, 12.1% while copying 38,343 small files, 12.3% during a quick scan started by hand, with peaks close to 40%" },
    date: "2026-12-24",
    readMin: 7,
    blocks: [
      { type: "p", text: "Antimalware Service Executable (the file MsMpEng.exe) is the engine of Microsoft Defender, the antivirus built into Windows. When it uses a lot of processor, it is most often scanning files: a scheduled scan while the PC is not in use, a scan you started, or many files opened or copied at once. It is neither a virus nor a fault, and the load drops once the work is done. What deserves your attention is a heavy load that comes back every day while you are working." },
      { type: "p", text: "This article sticks to that one service. We read what Microsoft documents about its engine, then measured its load on a real laptop. You will find how to check that the file is genuine, what makes it climb, how to look up when its scans ran, and what is best left alone. For the wider question of how much an antivirus weighs, see [does antivirus really slow down a PC?](/blog/does-antivirus-really-slow-down-a-pc)" },
      { type: "h2", text: "Is Antimalware Service Executable a virus?" },
      { type: "p", text: "No, it is part of Windows. It runs all the time, because real-time protection checks files and programs as they are opened or launched. The displayed name changes between versions: on our test PC (Windows 11, Defender 4.18.26110), the file describes itself as 'Microsoft Defender Antimalware Service'. It is the same program, MsMpEng.exe." },
      { type: "p", text: "Malware can borrow the name, though. Checking takes a minute and requires no installation:" },
      { type: "ol", items: [
        "Press Windows + R, type services.msc and confirm.",
        "In the list, double-click 'Microsoft Defender Antivirus Service'.",
        "Read the path to executable. It should point to C:\\ProgramData\\Microsoft\\Windows Defender\\Platform\\, followed by a version number, then MsMpEng.exe. An original copy also sits in C:\\Program Files\\Windows Defender.",
        "Open that folder (paste the path into the File Explorer address bar), right-click MsMpEng.exe, then Properties, Digital Signatures tab: the signer should be Microsoft.",
      ] },
      { type: "p", text: "An MsMpEng.exe running from Downloads, AppData or a temporary folder has no business being there. In that case, run an offline scan: Windows Security, Virus & threat protection, Scan options, Microsoft Defender Antivirus (offline scan). The PC restarts and the scan runs before Windows loads, so save your work first." },
      { type: "h2", text: "Why does it climb to 100% CPU?" },
      { type: "p", text: "Here are five situations that Microsoft's documentation explains, starting with the most surprising one." },
      { type: "ul", items: [
        "A scheduled scan while the PC is idle. You will read everywhere that Defender limits itself to 50% of the processor. That is the default value, but Microsoft states that it is ignored when the scan runs on an idle computer, which is also the default setting ([Defender settings reference](https://learn.microsoft.com/en-us/powershell/module/defender/set-mppreference)). You come back to your desk, the fan is roaring and the figure is huge: that is by design.",
        "A scan you started yourself. It ignores that limit too ([scan best practices](https://learn.microsoft.com/en-us/defender-endpoint/mdav-scan-best-practices)).",
        "Many files at once: installing a game, extracting an archive, copying a project folder, or moving all your files to [a new PC](/blog/new-pc-what-to-do-first). Each file is checked along the way. Microsoft also lists unsigned programs and complex formats that take time to open ([common reasons for high CPU](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-performance-issues)).",
        "A definitions update. According to the same page, Defender scans the device by default after receiving new definitions, so a scan can start outside the scheduled time.",
        "Another security program. Two tools checking the same files get in each other's way; Microsoft lists such conflicts among the things to check.",
      ] },
      { type: "p", text: "On an old or modest PC, each of these is more noticeable, and you often hear it first: see [the fan that never stops spinning](/blog/fan-that-never-stops-spinning)." },
      { type: "h2", text: "What load is normal? What we measured" },
      { type: "p", text: "Every three seconds, we recorded the processor time of MsMpEng.exe on a 2017 laptop (Core i5-8250U, 8 logical cores, Windows 11) on 24 December 2026. Percentages refer to the whole processor, as in Task Manager." },
      { type: "ul", items: [
        "PC on, no heavy task: 1.8% on average, with a peak at 14.9%.",
        "Copying a folder of 38,343 small files (322 MB): 12.1% on average for 2 min 10 s, with a peak at 39.9%.",
        "Quick scan started by hand: 12.3% on average for 2 min 21 s, with a peak at 39.8%.",
      ] },
      { type: "p", text: "Two lessons. First, copying many small files cost almost as much as a quick scan, so 'it is busy although no scan is running' is nothing unusual. Second, 12% here is the equivalent of one core in eight kept busy; on a processor with fewer cores, the same work inevitably takes a larger share. These are figures from one machine on one day: they give an order of magnitude, not a standard. We measured neither a full scan nor a scheduled scan on an idle PC, the two cases where the load can be heaviest." },
      { type: "h2", text: "How do you find out what is keeping it busy?" },
      { type: "p", text: "Defender keeps a log of its scans, and you can read it without administrator rights. It is the most useful check, because it replaces an impression with an exact time." },
      { type: "ol", items: [
        "Right-click the Start button, then Event Viewer.",
        "Expand Applications and Services Logs, Microsoft, Windows, Windows Defender, then click Operational.",
        "Look for the numbers 1000 (scan started), 1001 (scan finished) and 1002 (scan stopped before it finished).",
        "Compare those times with the moment the PC was slow.",
      ] },
      { type: "p", text: "An example from our test PC: a scan started on 23 December at 21:14 and finished at 21:21, a little under eight minutes. Had the PC been slow at that moment, the explanation was found. To go further with this tool, see [how to read Event Viewer](/blog/windows-event-viewer-how-to-read-the-log)." },
      { type: "p", text: "No scan at the time of the slowdown? Then real-time protection is probably reacting to another program. In Task Manager (Ctrl + Shift + Esc), sort by CPU then by Disk while the PC is slow: the program working right next to Defender is your best suspect (backup, sync, game launcher, development tool). If it is a “Service Host” line, see [which service is hiding behind svchost.exe](/blog/svchost-exe-what-is-it-high-cpu)." },
      { type: "p", text: "If you are comfortable with commands, Microsoft provides a [performance analyzer](https://learn.microsoft.com/en-us/defender-endpoint/tune-performance-defender-antivirus). In PowerShell opened as administrator, New-MpPerformanceRecording -RecordTo C:\\defender.etl records the activity; reproduce the slowdown, press Enter, then Get-MpPerformanceReport -Path C:\\defender.etl -TopFiles 5 -TopProcesses 5 shows the files and programs that cost the most scanning time." },
      { type: "h2", text: "What should you do, and what should you avoid?" },
      { type: "h3", text: "What helps" },
      { type: "ul", items: [
        "Let it finish. Keep the PC on and plugged in, then check the log for a 1001 event.",
        "Restart for real if the load stays high with no scan running: use the Restart button, because [Shut down does not fully switch Windows off](/blog/windows-fast-startup-why-your-pc-never-fully-shuts-down).",
        "Install Windows updates, which also bring Defender's own.",
        "Keep a single antivirus, and move the scan time if it falls badly: the steps are in [our article on antivirus](/blog/does-antivirus-really-slow-down-a-pc).",
        "Exclude one specific folder, if the analyzer or your own observations point to it and you alone fill it. Microsoft notes that [this is safer than turning protection off](https://support.microsoft.com/en-us/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app), but that whatever is excluded is no longer checked. Never Downloads, a temporary folder or a whole drive.",
      ] },
      { type: "p", text: "Can you lower the 50% limit? Yes, as administrator, with Set-MpPreference -ScanAvgCPULoadFactor 30. The effect is limited: the setting applies neither to scans you start yourself nor to those running while the PC is idle, and the scan takes longer. For full scans, Microsoft recommends keeping the default value." },
      { type: "h3", text: "What to avoid" },
      { type: "ul", items: [
        "Excluding MsMpEng.exe itself. Many guides suggest it, but a process exclusion does not do what people think: according to Microsoft, it tells Defender to stop checking the files opened by that process. So it does not lighten the checking of files opened by your other programs. Worse, if you enter the name without the path, it applies to any program with that name, wherever it runs from: exactly what malware calling itself MsMpEng.exe would hope for.",
        "Turning off real-time protection. Microsoft says it turns itself back on after a short while, and that scheduled scans keep running in the meantime. You lose the protection without removing the cause.",
        "Disabling Defender through the registry, or installing an 'optimiser' that promises to. See [cleaning your PC without dodgy optimisers](/blog/clean-your-pc-without-dodgy-optimisers).",
      ] },
      { type: "h2", text: "What Nyctale can tell you about this service" },
      { type: "p", text: "Not much, and it is better to say so. Without administrator rights, which is the case for the Microsoft Store version, Windows does not let Nyctale's analysis read the processor time of MsMpEng.exe. So if Nyctale reports nothing, that does not clear Defender: Task Manager and the log described above are better judges. As for continuous monitoring, it deliberately ignores Windows maintenance tasks, Defender included, so as not to alert you for nothing." },
      { type: "p", text: "Nyctale helps with the next step, when Defender is not to blame or is only the last straw. In 19 seconds, [the free analysis](/) looks at memory, disk, overheating, startup programs and other runaway programs, without changing anything." },
      { type: "h2", text: "Conclusion: check the time before touching the settings" },
      { type: "p", text: "Antimalware Service Executable at 100% is most often a scan making use of a moment when you are away. Check once that the file really is Microsoft's, compare the time of the slowdown with Defender's log, and let the scan finish if the two match. If the load comes back every day while you work, look for the program opening all those files rather than disarming the antivirus. And if Defender is not at the top of the list, the problem lies elsewhere: see [why a computer is slow for no obvious reason](/blog/slow-computer-no-obvious-reason)." },
    ],
    faq: [
      { q: "Can I stop Antimalware Service Executable?", r: "It is not advised: it is Windows' own protection. Real-time protection can be turned off for a short while in Windows Security, but it turns itself back on and scheduled scans continue. Only installing another compatible antivirus makes Defender step back." },
      { q: "Is MsMpEng.exe a virus?", r: "No, it is the Microsoft Defender engine. Check its location, C:\\ProgramData\\Microsoft\\Windows Defender\\Platform, and its Microsoft signature. A file with the same name elsewhere, in Downloads for example, is suspicious." },
      { q: "Why does it climb when I am not using the computer?", r: "By default, Defender runs its scheduled scans when the PC is not in use, and the 50% processor limit does not apply in that case. It is deliberate: the scan finishes sooner, at the time when it bothers you least." },
      { q: "How long does it last?", r: "On our test PC, a quick scan took 2 min 21 s when started by hand, and almost 8 minutes the evening before. A full scan can take from several hours to several days according to Microsoft, depending on the amount and type of files." },
      { q: "Should I exclude MsMpEng.exe from scanning?", r: "No. A process exclusion covers the files that process opens, not the load it creates, and it can benefit malware using the same name." },
    ],
    liens: ["does-antivirus-really-slow-down-a-pc", "fan-that-never-stops-spinning", "slow-computer-no-obvious-reason", "disk-100-percent-windows", "windows-event-viewer-how-to-read-the-log", "new-pc-what-to-do-first", "svchost-exe-what-is-it-high-cpu"]
  },
  {
    slug: "new-pc-what-to-do-first",
    lang: "en",
    traduction: "pc-neuf-que-faire-en-premier",
    title: "New PC: What to Do First, and Why It Feels Slow for the First Few Days",
    seoTitle: "New PC: What to Do First, and Why It Feels Slow",
    excerpt: "A new PC that feels slow in its first days is usually a PC at work: updates, indexing, antivirus. The order to follow, the settings to check, and when slowness stops being normal.",
    image: { src: "/images/blog/nyctale-pc-neuf-en.jpg", alt: "Measured curve: 3,000 files copied in 40 seconds, about 200 catalogued by Windows when the copy ends, all catalogued 2 min 20 s later" },
    date: "2026-12-25",
    readMin: 7,
    blocks: [
      { type: "p", text: "A new PC that feels slow in its first few days is usually a PC at work: it is installing updates, cataloguing your files for search and checking them with the antivirus. Go in this order: updates, restart, recovery key, a single antivirus, preinstalled programs, then your files. After that, leave it switched on and plugged in overnight. If it is still slow once all of this is done, the cause lies elsewhere, and it is best to look for it while you can still return the PC." },
      { type: "p", text: "This article is about what happens after the purchase. If you are still deciding whether to replace your computer, read [replace your PC or repair it](/blog/before-buying-a-new-pc); if yours is second-hand, use [the used PC checklist](/blog/buying-a-used-pc-inspection-checklist) instead. In all honesty, we had no brand-new PC at hand. We rely on Microsoft's documentation and on a measurement taken on our test laptop." },
      { type: "h2", text: "Why is a new PC slow for the first few days?" },
      { type: "p", text: "Because several setup jobs overlap, at the very moment you want to try it out:" },
      { type: "ul", items: [
        "Updates. Weeks or months separate the factory from your desk. Microsoft says the update offered during first-time setup [can take 30 minutes or more](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/windows-updates-during-oobe-in-windows-11), including a restart. Others often follow: drivers, Microsoft Store apps, antivirus.",
        "Indexing. Windows builds a catalogue of your files to speed up search. According to Microsoft, [the first run can take up to a couple of hours](https://support.microsoft.com/en-us/windows/experience/performance-optimization/search-indexing-in-windows).",
        "Antivirus. It checks files as you copy them to the PC. We measured this below.",
        "Syncing. If OneDrive folder backup is on, whatever you copy into Documents or Pictures is also sent to the internet.",
        "Programs added by the manufacturer: assistant, store, trial antivirus. Some launch at every startup.",
      ] },
      { type: "p", text: "Windows also keeps part of its housekeeping for the times when you are doing nothing. According to [Microsoft's documentation on automatic maintenance](https://learn.microsoft.com/en-us/windows/win32/taskschd/task-maintenence), these tasks run when the PC is idle and on AC power, and pause when you come back. A laptop used for an hour on battery and then closed therefore gives them few chances to finish." },
      { type: "h2", text: "What happens after you copy your files?" },
      { type: "p", text: "On 25 December 2026, we copied 3,000 files (images, web pages and documents, 1.2 GB) into the Documents folder of a 2017 laptop (Core i5-8250U, 8 logical cores, 16 GB of memory, Windows 11). Every few seconds we recorded the load of the antivirus and of indexing, as a percentage of the whole processor, then the number of files that had entered the Windows catalogue." },
      { type: "ul", items: [
        "The copy took about 40 seconds. During that time the antivirus used 5.5% of the processor on average, with a peak at 17.6%.",
        "When the copy finished, Windows had catalogued only about 200 of the 3,000 files.",
        "It needed another 2 min 20 s to finish. Indexing then used 8.7% of the processor on average, roughly two thirds of one core, with a peak at 14.5%.",
      ] },
      { type: "p", text: "In other words, the invisible part lasted more than three times as long as the copy. With 3,000 files, you notice nothing. With years of photos and documents, on a PC that is also installing updates, you do. These are the figures of a single machine on a single day; it was not new and was being used for other things at the same time. Take them as an order of magnitude, not a standard." },
      { type: "h2", text: "What should you do first, and in what order?" },
      { type: "ol", items: [
        "Plug the PC in and connect it to the internet. If Windows offers an update during setup, accept it, unless you are in a hurry.",
        "Open Settings, Windows Update, and check for updates. Install, restart, repeat, until Windows finds nothing more. Leave optional drivers alone if everything works: see [when to update a driver](/blog/drivers-when-to-update-and-when-to-hold-off).",
        "Use Restart, not Shut down: with the default settings, [Shut down does not fully switch Windows off](/blog/windows-fast-startup-why-your-pc-never-fully-shuts-down).",
        "Find your recovery key (next section) before you put a single photo on it.",
        "Keep one antivirus. If a trial version is installed and you do not plan to pay for it, uninstall it: Microsoft states that its own antivirus, Defender, [can be re-enabled automatically](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-compatibility) when the other one expires or is uninstalled. Then check it in Windows Security.",
        "Uninstall the trials and games you do not want (Settings, Apps, Installed apps). Keep the manufacturer's update tool and anything you are unsure about, then trim [the startup programs](/blog/startup-programs-which-ones-to-disable).",
        "Copy your files in one go, preferably in the evening, and leave the PC on and plugged in all night, without sleep.",
        "Set up a backup before you wipe the old PC. A new drive can fail too.",
      ] },
      { type: "p", text: "What can wait: cleaning software, “optimisers” and guides that have you disable services. On a PC fresh out of the box, there is almost nothing to clean. See [cleaning your PC without dodgy optimisers](/blog/clean-your-pc-without-dodgy-optimisers)." },
      { type: "h2", text: "Which settings should you check before moving your files?" },
      { type: "ul", items: [
        "Encryption and its key. When you first sign in with a Microsoft account, on a compatible PC, [Device Encryption is turned on and a recovery key is attached to that account](https://support.microsoft.com/en-us/windows/security/encryption/device-encryption-in-windows). Windows may ask for it one day, for example after a repair. Without it, your files are lost: [Microsoft can neither retrieve nor recreate it](https://support.microsoft.com/en-us/windows/security/encryption/find-your-bitlocker-recovery-key). Open aka.ms/myrecoverykey, check that it is there and write it down somewhere other than this PC. If someone else set the PC up for you, the key may be in their account.",
        "OneDrive backup. Click the cloud near the clock, then Settings, Sync and backup, [Manage backup](https://support.microsoft.com/en-us/onedrive/back-up-your-folders-with-onedrive). Choose the folders yourself rather than finding out later.",
        "S mode. If Windows refuses to install a program from outside the Microsoft Store, the PC may be in S mode. Leaving it is [free, but permanent](https://support.microsoft.com/en-us/windows/experience/platform-variants/windows-10-and-windows-11-in-s-mode-faq).",
        "Power mode. In Settings, System, Power, a laptop set for battery life favours the battery over speed. That is a choice, not a fault.",
      ] },
      { type: "h2", text: "How do you check you received the right PC?" },
      { type: "p", text: "Do it in the first few days, while returning it is easy." },
      { type: "ul", items: [
        "The specifications: Task Manager (Ctrl + Shift + Esc), Performance. Processor, memory, drive type and capacity should match the invoice.",
        "The screen, keyboard, ports, camera, sound and Wi-Fi: try everything once, as you would with [a used PC](/blog/buying-a-used-pc-inspection-checklist).",
        "The battery: in a command prompt, powercfg /batteryreport creates a report. On a new PC, the full charge capacity should be close to the design capacity. Keep this file: it will be your point of comparison in two years.",
      ] },
      { type: "p", text: "Return rules depend on your country and on the shop. In the European Union, a distance purchase [can be cancelled within 14 days of delivery](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm), and goods carry [a legal guarantee of at least two years](https://europa.eu/youreurope/citizens/consumers/shopping/guarantees/index_en.htm). In a shop, look at the receipt. If the PC is a gift, ask for the invoice now." },
      { type: "h2", text: "When does slowness stop being normal?" },
      { type: "p", text: "Our rule of thumb, which is not official: the PC is up to date, it has been restarted, it has spent a night on and plugged in after you copied your files, and it is still slow. Open Task Manager while it is struggling, sort by CPU, then by Disk, and read the first name:" },
      { type: "ul", items: [
        "TiWorker or Windows Modules Installer, SearchIndexer, OneDrive: a job is still running. Let it finish.",
        "Antimalware Service Executable: the antivirus is checking files. See [why it climbs so high](/blog/antimalware-service-executable-high-cpu).",
        "A manufacturer's program or a trial antivirus: uninstall it if you do not need it.",
        "Nothing in particular, but memory almost full with little open: too many startup programs, or too little memory for what you do. See [how to read memory usage](/blog/ram-full-how-to-read-memory-usage).",
        "A drive stuck at 100%: go through [the causes of a disk at 100%](/blog/disk-100-percent-windows).",
      ] },
      { type: "p", text: "A blue screen, abrupt shutdowns or a PC that restarts by itself are not part of breaking it in. Note the date, take a photo of the screen and contact the seller without waiting." },
      { type: "h2", text: "What can Nyctale tell you about a new PC?" },
      { type: "p", text: "Less than about a PC with some history. Nyctale reads the Windows log: 30 days for abrupt shutdowns, 14 days for heat throttling. On a PC first switched on yesterday, that log is almost empty. A clean result therefore proves nothing about how sturdy the machine is; run it again after a month. Another limit: without administrator rights, Windows does not let the scan read the processor time of indexing, the antivirus or update installation. For those jobs, Task Manager is a better judge." },
      { type: "p", text: "What it does see from day one: saturated memory, a nearly full drive, too many startup programs, an application running wild. [The free analysis](/) takes 19 seconds and changes nothing." },
      { type: "h2", text: "Conclusion: let it finish before you judge it" },
      { type: "p", text: "Judge a new PC once its jobs are done, not while they are running. Update it, restart it, find the recovery key, copy your files one evening and let it work overnight. If it is still slow the next day, look for the name of the program responsible, and keep an eye on the return deadline." },
    ],
    faq: [
      { q: "How long does a new PC stay slow?", r: "Microsoft mentions 30 minutes or more for the update offered during first-time setup, and up to a couple of hours for the first indexing run. No official figure covers the whole process. Our rule of thumb: one night on and plugged in after you copy your files." },
      { q: "Do I need to install antivirus on a new PC?", r: "Windows already includes Microsoft Defender. One active antivirus is enough. If a trial of another product is installed, either keep it and pay for it, or uninstall it, then check in Windows Security that real-time protection is on." },
      { q: "Should I update Windows before copying my files?", r: "Yes, preferably. Updates require restarts, and copying files triggers the antivirus and then indexing. Separating the two keeps everything from overlapping." },
      { q: "Should I wipe a new PC to remove preinstalled software?", r: "Rarely. Uninstalling what you do not need is enough in most cases, and you keep the drivers and update tool chosen by the manufacturer." },
      { q: "Is it normal for my new PC to run hot and loud?", r: "Yes, as long as jobs are running in the background: updates, antivirus, indexing. If the fan is still loud at rest after a night on and plugged in, find out which program is using the processor." },
    ],
    liens: ["before-buying-a-new-pc", "startup-programs-which-ones-to-disable", "antimalware-service-executable-high-cpu", "windows-fast-startup-why-your-pc-never-fully-shuts-down", "buying-a-used-pc-inspection-checklist"],
  },
  {
    slug: "sfc-scannow-and-dism-which-order-read-the-results",
    lang: "en",
    traduction: "sfc-scannow-et-dism-quel-ordre-lire-le-resultat",
    title: "sfc /scannow and DISM: Which Order to Run Them In and How to Read the Results",
    seoTitle: "sfc /scannow and DISM: Which Order, What Results Mean",
    excerpt: "DISM first, then sfc. The two commands, what each message on screen means, the one Microsoft's page does not explain, and when to stop trying.",
    image: { src: "/images/blog/nyctale-sfc-dism-en.jpg", alt: "Five sfc /scannow messages and what to do next: no violations, look elsewhere; files repaired, restart; some not fixed, DISM then sfc; metadata corrupt, DISM then sfc; could not perform, Safe Mode" },
    date: "2026-12-27",
    readMin: 7,
    blocks: [
      { type: "p", text: "Run DISM first, then sfc. In a Command Prompt opened as administrator, type DISM /Online /Cleanup-Image /RestoreHealth, wait for it to finish, then type sfc /scannow. DISM repairs Windows' store of healthy files; sfc uses that store to replace damaged ones. Then read the last sentence sfc prints: it tells you whether to restart, try again, or look for the fault elsewhere." },
      { type: "p", text: "Typing two commands is easy; understanding the answer is less so. This article therefore focuses on the messages. To check them, we read the texts contained in both tools on a PC running Windows 11 26H2, along with Microsoft's official pages. We did not run a repair for the occasion, however: this PC did not need one, so we give no measured duration." },
      { type: "h2", text: "Why run DISM before sfc?" },
      { type: "p", text: "Because sfc needs a healthy model. Windows keeps a store of its own components on the drive, the “component store”. When sfc finds a damaged system file, it replaces it with a copy from that store. If the store is damaged too, it has nothing correct to put back." },
      { type: "p", text: "DISM repairs precisely that store, downloading what is missing through Windows Update. Microsoft says so plainly on [its page about sfc](https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files): run DISM before the System File Checker. Many tutorials give the opposite order. If you started with sfc, nothing is broken: run DISM, then sfc a second time." },
      { type: "h2", text: "How do you run the two commands?" },
      { type: "ol", items: [
        "Save your work, and plug the PC in if it is a laptop. Stay connected to the internet: DISM needs it.",
        "Type cmd in Windows search, right-click Command Prompt, then choose Run as administrator.",
        "Type DISM /Online /Cleanup-Image /RestoreHealth and press Enter. Keep the space before each slash.",
        "Wait for the closing message. The percentage can stay still for a long time: that does not necessarily mean it is stuck.",
        "Type sfc /scannow and press Enter. Do not close the window before it reaches 100%.",
        "Read the last sentence, write it down or take a photo, then restart the PC.",
      ] },
      { type: "p", text: "Allow 10 to 20 minutes for the whole thing; that is the order of magnitude Nyctale gives, and more on a slow PC or a mechanical drive. Without administrator rights nothing starts: sfc replies that you must be an administrator, and DISM shows error 740." },
      { type: "h2", text: "What does the sfc /scannow message mean?" },
      { type: "p", text: "Microsoft's page explains four messages. In the program installed on our PC, we counted about a dozen. Here are the ones you are most likely to meet, in the program's own words:" },
      { type: "ul", items: [
        "“did not find any integrity violations”: the protected system files are in order. If the PC still has a problem, the cause is elsewhere, and running sfc again will not change that.",
        "“found corrupt files and successfully repaired them”: it is fixed. Restart, then watch for a few days to see whether the symptoms are gone.",
        "“found corrupt files but was unable to fix some of them”: run DISM if you have not done so yet, restart, then run sfc again.",
        "“could not perform the requested operation”: Microsoft advises running the scan again in [Safe Mode](/blog/windows-safe-mode-when-to-use-it-and-how-to-enter).",
      ] },
      { type: "p", text: "A fifth message deserves attention, because it starts like good news and is not. The program says it found no violations “but cannot guarantee the integrity of the system because component metadata is corrupt”. In plain words: the store used as a reference is damaged, so the check is not worth much. The message itself asks you to run DISM with /RestoreHealth, then try again. It does not appear on the Microsoft page as we read it on 27 December 2026." },
      { type: "p", text: "The other messages are mostly about waiting. A repair is pending, or changes will take effect after the next reboot: restart. Another servicing operation is running: often an update, so let it finish. The maximum number of files has been repaired: run sfc again, after a restart if the message asks for one." },
      { type: "h2", text: "And how do you read DISM's answer?" },
      { type: "p", text: "DISM has three similar options. According to [Microsoft's documentation](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/repair-a-windows-image), /ScanHealth looks for damage and takes several minutes, /CheckHealth reports whether any damage has been detected, and /RestoreHealth repairs. For troubleshooting, the last one is enough. Here is what the tool may answer:" },
      { type: "ul", items: [
        "“No component store corruption detected”: the store is healthy, move on to sfc.",
        "“The restore operation completed successfully”: move on to sfc.",
        "“The component store is repairable”: this is the answer to a simple check. Run /RestoreHealth.",
        "“The source files could not be found”, often with code 0x800f081f: DISM found no healthy files to fetch. Check the connection and Windows Update, restart, try again.",
        "“The component store cannot be repaired”: there is no point insisting, go to the section on reinstalling.",
      ] },
      { type: "p", text: "If the source files still cannot be found, you can point DISM to another source with the /Source option, for example a Windows installation image. It must match your version and edition. This is a technician's job; on a personal PC, a reinstall that keeps your files is usually simpler." },
      { type: "h2", text: "Where are the damaged files listed?" },
      { type: "p", text: "sfc writes its details to C:\\Windows\\Logs\\CBS\\CBS.log, among thousands of other lines. Microsoft suggests keeping only its own, marked [SR], in a file placed on the desktop:" },
      { type: "ul", items: [
        "findstr /c:\"[SR]\" %windir%\\Logs\\CBS\\CBS.log >\"%userprofile%\\Desktop\\sfcdetails.txt\"",
      ] },
      { type: "p", text: "Type it in Command Prompt, not in PowerShell, which does not understand %windir%. If OneDrive syncs your desktop, the folder may be somewhere else: replace Desktop with Downloads. In the resulting file, look for “Cannot repair member file”: the name that follows is the file sfc could not repair." },
      { type: "p", text: "Do it straight away. Microsoft writes that this file holds the details of every sfc run, but Windows archives its log as time goes by. On our PC, sfc had repaired files in August. On 27 December, the current log ran to more than 46,000 lines, went back only to 23 December, and no longer held a single [SR] line. A few days of maintenance can therefore be enough to remove the visible trace." },
      { type: "p", text: "Microsoft also describes replacing a file by hand, which means changing its owner and permissions. We advise against it without experience: the wrong version of a file can stop Windows from starting." },
      { type: "h2", text: "What if both sfc and DISM fail?" },
      { type: "ol", items: [
        "Back up your personal files, before trying anything else.",
        "Check the drive. Files that get damaged again after each repair point to hardware: see [the signs of a failing drive](/blog/failing-hard-drive-signs). Faulty memory can have the same effect.",
        "Reinstall Windows over itself. In Settings, System, Recovery, Windows 11 offers to reinstall the current version through Windows Update. According to [Microsoft](https://support.microsoft.com/en-us/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5), your files, apps and settings are kept.",
        "Only then consider a full reset, after reading [what a diagnostic can save you before reformatting](/blog/before-reformatting-your-pc-what-a-diagnostic-can-save-you).",
      ] },
      { type: "h2", text: "When are these commands useless?" },
      { type: "p", text: "They repair Windows' own files, and nothing else. They do not fix a badly installed program, a faulty driver, a worn drive or too little memory, and they do not replace an antivirus. They make sense when Windows itself misbehaves: a settings window that no longer opens, [updates that keep failing](/blog/windows-updates-stuck-or-failing), some [blue screens](/blog/windows-11-blue-screen-fix), or the aftermath of a power cut. Running them every month “for maintenance” brings nothing: they are repair tools. If the PC is simply slow, start with [the causes of a slow PC](/blog/slow-computer-no-obvious-reason)." },
      { type: "h2", text: "What does Nyctale see of this problem?" },
      { type: "p", text: "Only part of it. Without administrator rights, it looks for “Cannot repair member file” in the last 4,000 lines of the log, so an old failure escapes it. With those rights, it also reads the state of the store as Windows last recorded it, without starting a full scan. If it finds nothing, it does not conclude that all is well. If it finds repairable damage and has the rights, it can start the repair once you agree, in the same order: DISM, then sfc. [The free analysis](/) also looks at the drive, memory and crashes, which often explain a slow PC better." },
      { type: "h2", text: "Conclusion: one sentence to read, then one decision" },
      { type: "p", text: "DISM, then sfc, then a restart. If sfc finds nothing, look elsewhere. If it repaired something, keep watch. If it still fails after a successful DISM, stop repeating the same commands: back up, check the drive and reinstall Windows while keeping your files." },
    ],
    faq: [
      { q: "Should I run sfc or DISM first?", r: "DISM first, as Microsoft recommends: it repairs the store of healthy files that sfc then uses. If you started with sfc, run DISM, then sfc a second time." },
      { q: "Does sfc /scannow delete personal files?", r: "No. It checks Windows' protected system files and replaces damaged ones. It does not touch your documents or photos. A backup is still wise if the PC shows other signs of failure." },
      { q: "Can I stop sfc or DISM halfway?", r: "Better not. Microsoft asks you not to close the window until the sfc check reaches 100%. A percentage that stays still for several minutes does not prove it is stuck." },
      { q: "Does DISM need the internet?", r: "Yes, in the usual case: it fetches healthy files through Windows Update. Without a connection, you must give it another source with the /Source option, for example an installation image of the same Windows version. sfc works with the copies already on the PC." },
      { q: "sfc finds nothing but my PC still misbehaves: what now?", r: "System files are probably not to blame. Look at the state of the drive, memory, drivers, temperature and startup programs rather than running the command again." },
    ],
    liens: ["windows-updates-stuck-or-failing", "windows-safe-mode-when-to-use-it-and-how-to-enter", "windows-11-blue-screen-fix", "failing-hard-drive-signs", "before-reformatting-your-pc-what-a-diagnostic-can-save-you"],
  },
  {
    slug: "svchost-exe-what-is-it-high-cpu",
    lang: "en",
    traduction: "svchost-exe-c-est-quoi-processeur-eleve",
    title: "svchost.exe: What Is It, and Is It Normal for It to Use So Much CPU?",
    seoTitle: "svchost.exe: What Is It and Why Is CPU Usage High?",
    excerpt: "svchost.exe runs Windows services, and seeing a hundred of them is normal. How to find which one is using the processor, and how to spot a fake.",
    image: { src: "/images/blog/nyctale-svchost-en.jpg", alt: "Readings on a quiet laptop over five minutes: 98 svchost processes open, 43 did some work, 1.3% of the processor in total; the inventory service peaked at 10.9%, Windows Update peaked at 9.6% during a search" },
    date: "2026-12-30",
    updated: "2026-12-31",
    readMin: 7,
    blocks: [
      { type: "p", text: "svchost.exe is part of Windows, not a virus. It acts as a shell for services: Windows Update, networking, sound, the firewall. Seeing dozens of them, even a hundred, is normal. So is a few minutes of activity. If it keeps the processor busy without stopping, the name svchost tells you nothing: the real question is which service is working inside it." },
      { type: "p", text: "This article shows how to find it in two minutes, what to do next, and how to recognise a fake svchost. The figures come from a 2017 laptop (Core i5-8250U, 16 GB of memory, up-to-date Windows 11), measured on 30 December 2026. One PC is not a standard, but it gives you a reference point." },
      { type: "h2", text: "What does svchost.exe do?" },
      { type: "p", text: "Many Windows services are not complete programs but libraries (DLL files) that cannot start on their own. svchost.exe, short for Service Host, loads them and keeps them running. In Task Manager it appears as “Service Host”, followed by the name of the service." },
      { type: "h2", text: "Why are there so many of them?" },
      { type: "p", text: "Because Windows has kept services apart since 2017. It used to group several of them in one svchost. Since Windows 10 version 1703, each one in principle gets its own if the PC has more than 3.5 GB of memory, [Microsoft explains](https://learn.microsoft.com/en-us/windows/application-management/svchost-service-refactoring). The benefit: a service that crashes no longer takes others down with it, and you can see which one is using resources." },
      { type: "p", text: "On our PC, we counted 100 svchost processes for 108 services. 96 of them held a single service. The other four grouped several, such as the firewall and its filtering engine, which Microsoft deliberately keeps together. Microsoft mentioned 67 to 74 processes when this change came out: finding more today is nothing to worry about." },
      { type: "p", text: "Some tutorials suggest editing the registry (SvcHostSplitThresholdInKB) to group them again. You would save a little memory, and lose the means of knowing which service is causing trouble. On a PC with enough memory, we do not recommend it." },
      { type: "h2", text: "How much CPU usage is normal?" },
      { type: "p", text: "We read the processor time of every svchost every five seconds. The percentages are of the whole processor." },
      { type: "ul", items: [
        "Quiet PC, over five minutes: 98 svchost processes open, 43 did at least a moment's work, and all of them together took 1.3% of the processor on average.",
        "The busiest one during that quiet spell: the inventory and compatibility service (InventorySvc), with 0.9% on average and a peak of 10.9%.",
        "Searching for updates, for 46 seconds: 4.1% on average for all of them, and a peak of 9.6% for Windows Update (wuauserv).",
      ] },
      { type: "p", text: "Short peaks around 10% are therefore nothing unusual, even when you are not doing anything. What should catch your attention is duration. A service stuck in a loop often takes up one full core, which is about 12% on a processor with 8 logical cores like ours, and 25% on one with 4. A modest figure that does not move for an hour is more suspicious than a peak at 40%." },
      { type: "h2", text: "How do you find which service is behind it?" },
      { type: "ol", items: [
        "Open Task Manager (Ctrl + Shift + Esc) while the PC is slow, and click the CPU column to sort.",
        "Find the highest “Service Host” line. Its name is often enough. If there is an arrow on the left, click it to see the services inside.",
        "For the technical name, right-click the line, then choose Go to details. The matching svchost.exe line is selected, with its number in the PID column.",
        "Right-click that line, then choose Go to service(s): the service or services concerned are highlighted.",
      ] },
      { type: "p", text: "Prefer a command? Open Command Prompt and type this one, replacing 1234 with the PID you noted. It works without administrator rights:" },
      { type: "ul", items: [
        "tasklist /svc /fi \"pid eq 1234\"",
      ] },
      { type: "h2", text: "What should you do, depending on the service?" },
      { type: "ul", items: [
        "Windows Update (wuauserv) or Delivery Optimization (DoSvc): an update is being searched for or downloaded. Leave the PC on and plugged in, then restart. If it happens every day, see [Windows updates that get stuck or fail](/blog/windows-updates-stuck-or-failing).",
        "Inventory and compatibility (InventorySvc): Windows is listing your programs and hardware. In our readings it comes in bursts. Let it finish.",
        "SysMain: Windows is preparing in memory the programs you use often. The activity mostly shows after startup.",
        "An audio, Bluetooth, network or printing service: unplug the device concerned to see whether the load drops, then look at its driver.",
        "A name you do not know: search for that exact name on the web before touching anything.",
      ] },
      { type: "p", text: "In every case, start with Restart, not Shut down: with fast startup, simply shutting down does not reset everything. If the same service climbs back to the same level after two restarts, you have a real lead, and [Event Viewer](/blog/windows-event-viewer-how-to-read-the-log) may hold its errors." },
      { type: "p", text: "On the other hand, avoid “End task” on a svchost picked at random. Some of them carry services that everything else relies on, such as Remote Procedure Call (RPC): stopping them can crash Windows or force a restart, and you would lose any unsaved work." },
      { type: "h2", text: "Could a recent Windows 11 bug be the cause?" },
      { type: "p", text: "Yes, on some PCs. Microsoft reports that since the November 2026 update ([KB5132061](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/11/kb5132061-windows-11-24h2-25h2-26h2-security-update)) and later ones, svchost.exe may use a lot of processor time, with slow startup or sign-in. The reported cases involve devices without a TPM security chip, or with certain virtual TPMs; Microsoft mentions virtual desktop environments. A recent home PC with an active TPM 2.0 is therefore not the profile described." },
      { type: "p", text: "To check, open PowerShell as administrator and type Get-Tpm. If the TpmPresent line says False, Microsoft advises enabling TPM 2.0, which is usually done in the BIOS settings. If you installed Windows 11 on an older PC by bypassing that requirement, this lead concerns you directly. Another clue: repeated KeyPreGenTask failures in Event Viewer. As of 30 December 2026, Microsoft is still investigating and has not announced a fix." },
      { type: "h2", text: "How do you recognise a fake svchost?" },
      { type: "p", text: "The name is well known, so malware imitates it. Three checks are enough to clear up most doubts:" },
      { type: "ul", items: [
        "Location: in the Details tab, right-click the line, then choose Open file location. The real one is in C:\\Windows\\System32; a second legitimate copy exists in C:\\Windows\\SysWOW64. A svchost.exe in Downloads, AppData or a temporary folder is suspicious.",
        "Signature: right-click the file, Properties, Digital Signatures tab. On our PC, both copies are signed by Microsoft.",
        "Spelling: svch0st, scvhost and svhost are not Windows files.",
      ] },
      { type: "p", text: "Do not jump to conclusions if a tool does not show the location. Without administrator rights, Windows hid the path of 92 of our 100 svchost processes, all of them legitimate: that is a protection, not a sign of infection. If you have serious doubts, run a full scan with your antivirus. And if the greedy process is called MsMpEng rather than svchost, it is the antivirus itself: see [Antimalware Service Executable at 100%](/blog/antimalware-service-executable-high-cpu)." },
      { type: "h2", text: "What does Nyctale see of svchost?" },
      { type: "p", text: "Since version 1.0.9, when run with administrator rights, the scan reports a svchost that is keeping a core busy during the measurement and gives, when Windows allows it, the name of the service involved. If it is updates, it says so and advises you to wait. Without those rights, Windows does not let it read the processor time of most svchost processes: follow the steps above in that case. Where [the free scan](/) helps more is when no service stands out and the PC is slow anyway: drive, memory, heat, startup programs. Our guide on [a slow computer with no obvious reason](/blog/slow-computer-no-obvious-reason) follows the same order." },
      { type: "h2", text: "Conclusion: look for the service, not svchost" },
      { type: "p", text: "Plenty of svchost processes is normal. So is a peak lasting a few seconds or a few minutes. If the load lasts, sort by CPU, read the name of the service, restart, and act on that service only. Everything else, such as deleting svchost.exe, blocking it or ending it at random, creates more problems than it solves." },
    ],
    faq: [
      { q: "Is svchost.exe a virus?", r: "No, it is part of Windows. The real one is in C:\\Windows\\System32 (or SysWOW64) and is signed by Microsoft. A file with the same name stored elsewhere, or an almost identical name, deserves an antivirus scan." },
      { q: "Can I delete or disable svchost.exe?", r: "No. Windows needs it to run its services: network, sound, updates, firewall. If one of them uses too much, that is the service you need to identify." },
      { q: "How many svchost.exe processes are normal?", r: "Several dozen, sometimes a hundred: we counted 100 on a healthy laptop. Since Windows 10 version 1703, almost every service has its own if the PC has more than 3.5 GB of memory." },
      { q: "Why does svchost.exe use the internet?", r: "Because it hosts services that need it, such as Windows Update, Delivery Optimization or the DNS client. The Network tab of Resource Monitor shows which process is communicating, with its PID." },
      { q: "How long should I wait before worrying?", r: "There is no official rule. Our own yardstick: if the same service still keeps the processor busy after an hour, with the PC on and plugged in, and again after a restart, look for the cause." },
    ],
    liens: ["antimalware-service-executable-high-cpu", "windows-updates-stuck-or-failing", "slow-computer-no-obvious-reason", "fan-that-never-stops-spinning", "windows-event-viewer-how-to-read-the-log"],
  },
];

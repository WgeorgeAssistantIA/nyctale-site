// Texte de l'encart « milieu d'article », adapté au problème de l'article.
// Mesure PostHog au 10/11/2026 : 1 % des lecteurs du blog cliquaient sur
// l'encart générique, contre ~9 % des visiteurs de l'accueil. L'encart
// reprend donc la question que se pose le lecteur à cet endroit.
// N'y promettre que ce que Nyctale vérifie réellement (liste des contrôles
// de la page d'accueil) ; sans entrée, l'encart garde son texte générique.

export type CtaArticle = { titre: string; texte: string };

export const CTA_ARTICLES: Record<string, CtaArticle> = {
  // --- FR ---
  "ventilateur-qui-ne-sarrete-plus": {
    titre: "Poussière ou programme qui tourne en fond ?",
    texte:
      "Nyctale fait la différence en 19 secondes : il regarde la charge réelle du processeur, ce qui la provoque et si la machine surchauffe, puis vous dit en clair si c'est un nettoyage ou un réglage qu'il faut.",
  },
  "windows-11-lent-apres-mise-a-jour": {
    titre: "Votre PC est plus lent depuis la mise à jour ?",
    texte:
      "Nyctale vérifie en 19 secondes ce qui a changé : programmes au démarrage, disque, mémoire et fichiers système de Windows. Vous savez si c'est passager ou s'il faut corriger quelque chose.",
  },
  "disque-a-100-pourcent-windows": {
    titre: "Qu'est-ce qui occupe votre disque à 100 % ?",
    texte:
      "Nyctale vous le dit en 19 secondes : le programme qui sollicite le disque, l'espace libre restant et l'état de santé du disque lui-même. Vous savez si c'est un réglage ou un disque qui fatigue.",
  },
  "memoire-ram-saturee-comment-la-lire": {
    titre: "Qui consomme votre mémoire, vraiment ?",
    texte:
      "Nyctale lit la mémoire à votre place en 19 secondes et vous montre ce qui l'occupe, navigateur compris, sans chiffres à interpréter. Vous savez si fermer des onglets suffit ou si le PC manque de RAM.",
  },
  "pc-qui-redemarre-tout-seul": {
    titre: "Pourquoi votre PC a-t-il redémarré ?",
    texte:
      "Nyctale lit pour vous le journal de Windows (événements 41, 6008 et 1001), compte les vrais redémarrages sans doublons et vérifie la surchauffe et le disque. Le tout en 19 secondes, sans ouvrir l'Observateur d'événements.",
  },
  "disque-dur-va-lacher-signes": {
    titre: "Votre disque montre-t-il des signes de fatigue ?",
    texte:
      "Nyctale lit l'état de santé du disque en 19 secondes et vous le traduit en clair : tout va bien, à surveiller, ou sauvegarde à faire maintenant.",
  },
  "pc-lent-au-demarrage": {
    titre: "Qu'est-ce qui ralentit votre démarrage ?",
    texte:
      "Nyctale liste en 19 secondes les programmes lancés au démarrage et vérifie le disque et la charge de la machine. Vous savez quoi désactiver sans risquer de toucher à l'essentiel.",
  },
  "programmes-au-demarrage-lesquels-desactiver": {
    titre: "Lesquels désactiver sur votre PC ?",
    texte:
      "Nyctale passe en revue vos programmes au démarrage en 19 secondes et vous dit lesquels pèsent vraiment, en français et sans jargon.",
  },
  "temperature-normale-processeur-carte-graphique": {
    titre: "Votre PC chauffe-t-il trop ?",
    texte:
      "Nyctale ne lit aucun capteur, mais repère en 19 secondes ce que la chaleur laisse derrière elle : un processeur qui se bride, un programme qui l'occupe. Il vous dit si c'est un réglage ou un nettoyage.",
  },
  "pc-qui-rame-sans-raison": {
    titre: "Il y a toujours une raison. Trouvez la vôtre.",
    texte:
      "Nyctale vérifie en 19 secondes la charge, la mémoire, le disque, la surchauffe et les programmes au démarrage, puis vous dit en clair ce qui ralentit votre PC.",
  },
  "pc-qui-freeze-materiel-ou-logiciel": {
    titre: "Matériel ou logiciel : tranchez en 19 secondes",
    texte:
      "Nyctale relève les plantages enregistrés par Windows, la santé du disque, la surchauffe et la mémoire. Vous savez s'il faut réparer un logiciel ou surveiller une pièce.",
  },
  "ecran-bleu-windows-11": {
    titre: "Votre écran bleu a-t-il laissé des traces ?",
    texte:
      "Nyctale retrouve en 19 secondes les plantages enregistrés par Windows, y compris les écrans bleus que le redémarrage automatique vous a cachés, et vérifie le disque et la surchauffe.",
  },

  "batterie-de-portable-qui-se-vide-vite": {
    titre: "Batterie usée ou réglage à corriger ?",
    texte:
      "Nyctale calcule en 19 secondes l'usure de la batterie de votre portable et vous dit en clair si elle est usée. Il repère aussi un programme qui occupe le processeur en continu ou trop de programmes au démarrage.",
  },

  "un-antivirus-ralentit-il-vraiment-un-pc": {
    titre: "Et si ce n'était pas l'antivirus ?",
    texte:
      "Nyctale vérifie en 19 secondes les autres suspects : mémoire saturée, disque presque plein ou fatigué, surchauffe, trop de programmes au démarrage. Vous savez où chercher avant de toucher à votre protection.",
  },
  "wifi-lent-sur-pc-est-ce-le-pc-ou-la-box": {
    titre: "Et si c'était le PC, pas la box ?",
    texte:
      "Nyctale ne mesure pas votre connexion, mais il vérifie en 19 secondes la partie PC : un programme qui tourne en arrière-plan, une mémoire saturée, un disque plein ou fatigué. Si tout est sain, vous savez qu'il faut chercher du côté du Wi-Fi.",
  },
  "mises-a-jour-windows-qui-bloquent-ou-echouent": {
    titre: "Disque trop plein ou fichiers système abîmés ?",
    texte:
      "Nyctale contrôle l'espace libre de votre disque et, en mode administrateur, l'état des fichiers système de Windows, deux causes fréquentes d'une mise à jour qui échoue. Il ne lit pas l'historique de Windows Update.",
  },

  "acheter-un-pc-d-occasion-checklist-de-controle": {
    titre: "Et si vous le testiez avant d'acheter ?",
    texte:
      "Nyctale lit en 19 secondes la santé du disque, l'usure de la batterie et les arrêts brutaux des 30 derniers jours. Il ne voit ni l'écran, ni le clavier, ni la licence : le reste de la checklist reste à faire.",
  },

  "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante": {
    titre: "Votre SSD est-il en bonne santé ?",
    texte:
      "Nyctale lit en 19 secondes l'état de santé de vos disques et les erreurs que Windows a journalisées, et l'usure du SSD quand elle peut être lue (droits administrateur). Il ne remplace ni l'outil du fabricant ni la sauvegarde.",
  },
  "observateur-d-evenements-windows-lire-le-journal": {
    titre: "Pas envie de fouiller le journal ?",
    texte:
      "Nyctale lit en 19 secondes les arrêts anormaux, les erreurs de disque et les erreurs matérielles que Windows a journalisés sur 30 jours, et les résume en clair. Il ne lit que ces événements ciblés : il ne remplace pas l'observateur pour une panne inhabituelle.",
  },
  "nettoyer-son-pc-sans-optimiseurs-douteux": {
    titre: "Un PC lent : nettoyer, ou chercher la vraie cause ?",
    texte:
      "Nyctale lit en 19 secondes la place libre sur le disque, les programmes au démarrage et l'état du disque, et vous dit si un nettoyage peut vraiment aider. Sans fausse alerte, sans promesse de « booster » votre PC."
  },
  "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer": {
    titre: "Une fois le PC revenu, que s'est-il passé ?",
    texte:
      "Nyctale lit en 19 secondes le journal de Windows (arrêts brutaux, erreurs de disque), l'état du disque et les programmes au démarrage, et vous dit en clair ce qui peut expliquer le problème. Il ne lance pas le mode sans échec et ne choisit pas de pilote fautif.",
  },
  "pilotes-quand-les-mettre-a-jour-quand-s-abstenir": {
    titre: "Votre pilote graphique plante-t-il ?",
    texte:
      "Nyctale lit en 19 secondes les plantages du pilote graphique, les arrêts brutaux et les erreurs de disque que Windows a journalisés sur 30 jours. Il ne liste pas vos pilotes et n'en installe aucun.",
  },
  "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment": {
    titre: "Votre PC a-t-il vraiment redémarré ?",
    texte:
      "Nyctale lit en 19 secondes si le démarrage rapide est actif, depuis combien de jours Windows tourne sans vrai redémarrage et combien d'arrêts ont eu lieu depuis. Il ne juge pas si c'est la cause de votre problème.",
  },
  "antimalware-service-executable-processeur-100": {
    titre: "Et si Defender n'était pas le vrai problème ?",
    texte:
      "Nyctale vérifie en 19 secondes les autres suspects : mémoire saturée, disque fatigué ou presque plein, surchauffe, programmes au démarrage. Il ne mesure pas le service de Defender sans droits d'administrateur.",
  },
  "pc-neuf-que-faire-en-premier": {
    titre: "Votre PC neuf rame encore après une nuit branché ?",
    texte:
      "En 19 secondes, Nyctale regarde la mémoire, le disque, les programmes au démarrage et les applications qui s'emballent. Il ne juge pas la solidité d'un PC tout neuf : son journal est encore presque vide.",
  },
  "sfc-scannow-et-dism-quel-ordre-lire-le-resultat": {
    titre: "sfc ne trouve rien et le PC rame toujours ?",
    texte:
      "En 19 secondes, Nyctale regarde ce que sfc ne vérifie pas : le disque, la mémoire, les arrêts brutaux et les programmes au démarrage. Il ne remplace pas DISM ni sfc.",
  },
  "svchost-exe-c-est-quoi-processeur-eleve": {
    titre: "Aucun service ne sort du lot et le PC rame ?",
    texte:
      "En 19 secondes, Nyctale regarde le disque, la mémoire, la chaleur et les programmes au démarrage. Il ne remplace pas le Gestionnaire des tâches pour nommer un service.",
  },
  // --- EN ---
  "fan-that-never-stops-spinning": {
    titre: "Dust or a program running in the background?",
    texte:
      "Nyctale tells the two apart in 19 seconds: it checks real CPU load, what is causing it and whether the machine is overheating, then tells you in plain words whether you need a clean-out or a setting change.",
  },
  "windows-11-slow-after-update": {
    titre: "Slower since the update?",
    texte:
      "Nyctale checks what changed in 19 seconds: startup programs, disk, memory and Windows system files. You will know whether it is temporary or something needs fixing.",
  },
  "disk-100-percent-windows": {
    titre: "What is keeping your disk at 100%?",
    texte:
      "Nyctale tells you in 19 seconds: the program hammering the disk, the free space left and the health of the disk itself. You will know whether it is a setting or a tiring drive.",
  },
  "ram-full-how-to-read-memory-usage": {
    titre: "What is really using your memory?",
    texte:
      "Nyctale reads memory usage for you in 19 seconds and shows what is filling it, browser included, with no numbers to decode. You will know whether closing tabs is enough or the PC is short on RAM.",
  },
  "pc-restarts-by-itself": {
    titre: "Why did your PC restart?",
    texte:
      "Nyctale reads the Windows log for you (events 41, 6008 and 1001), counts real restarts without duplicates and checks overheating and the disk. All in 19 seconds, without opening Event Viewer.",
  },
  "failing-hard-drive-signs": {
    titre: "Is your drive showing signs of wear?",
    texte:
      "Nyctale reads your disk's health in 19 seconds and translates it into plain words: all good, keep an eye on it, or back up now.",
  },
  "slow-pc-startup": {
    titre: "What is slowing down your startup?",
    texte:
      "Nyctale lists the programs launched at startup in 19 seconds and checks the disk and overall load. You will know what to disable without touching anything essential.",
  },
  "startup-programs-which-ones-to-disable": {
    titre: "Which ones should you disable on your PC?",
    texte:
      "Nyctale reviews your startup programs in 19 seconds and tells you which ones really weigh on your PC, in plain words.",
  },
  "normal-cpu-gpu-temperatures": {
    titre: "Is your PC running too hot?",
    texte:
      "Nyctale reads no sensor, but in 19 seconds it spots what heat leaves behind: a processor slowing itself down, a program keeping it busy. It tells you whether it is a setting or a clean-out.",
  },
  "slow-computer-no-obvious-reason": {
    titre: "There is always a reason. Find yours.",
    texte:
      "Nyctale checks load, memory, disk, overheating and startup programs in 19 seconds, then tells you in plain words what is slowing your PC down.",
  },
  "pc-freezes-hardware-or-software": {
    titre: "Hardware or software: settle it in 19 seconds",
    texte:
      "Nyctale reads the crashes Windows recorded, disk health, overheating and memory. You will know whether to fix a program or watch a component.",
  },
  "windows-11-blue-screen-fix": {
    titre: "Did your blue screen leave traces?",
    texte:
      "Nyctale finds the crashes Windows recorded in 19 seconds, including blue screens hidden by automatic restart, and checks the disk and overheating.",
  },
  "laptop-battery-draining-fast": {
    titre: "Worn battery or a setting to fix?",
    texte:
      "Nyctale computes your laptop battery's wear in 19 seconds and tells you plainly whether it is worn. It also spots a program keeping the processor busy or too many startup programs.",
  },
  "slow-wifi-on-pc-is-it-the-pc-or-the-router": {
    titre: "What if it's the PC, not the router?",
    texte:
      "Nyctale does not measure your connection, but it checks the PC side in 19 seconds: a program running in the background, saturated memory, a full or tired disk. If all is healthy, you know to look at the Wi-Fi.",
  },
  "windows-updates-stuck-or-failing": {
    titre: "Drive too full or damaged system files?",
    texte:
      "Nyctale checks your drive's free space and, in administrator mode, the state of Windows system files, two common causes of a failing update. It does not read the Windows Update history.",
  },
  "does-antivirus-really-slow-down-a-pc": {
    titre: "What if it isn't the antivirus?",
    texte:
      "Nyctale checks the other suspects in 19 seconds: saturated memory, a nearly full or tired disk, overheating, too many startup programs. You know where to look before touching your protection.",
  },
  "buying-a-used-pc-inspection-checklist": {
    titre: "What if you tested it before buying?",
    texte:
      "Nyctale reads disk health, battery wear and the last 30 days of abrupt shutdowns in 19 seconds. It cannot see the screen, the keyboard or the licence: the rest of the checklist is still up to you.",
  },
  "ssd-lifespan-how-to-read-wear-and-health": {
    titre: "Is your SSD healthy?",
    texte:
      "Nyctale reads disk health and the errors Windows logged in 19 seconds, plus SSD wear when it can be read (administrator rights). It does not replace the manufacturer's tool or a backup.",
  },
  "windows-event-viewer-how-to-read-the-log": {
    titre: "Would you rather not dig through the log?",
    texte:
      "Nyctale reads the abnormal shutdowns, disk errors and hardware errors Windows logged over 30 days in 19 seconds, and summarises them in plain words. It reads only these targeted events: it does not replace Event Viewer for an unusual failure.",
  },
  "clean-your-pc-without-dodgy-optimisers": {
    titre: "Slow PC: clean it, or find the real cause?",
    texte:
      "Nyctale reads free disk space, start-up programs and disk health in 19 seconds and tells you whether cleaning can really help. No false alarms, no promise to “boost” your PC."
  },
  "windows-safe-mode-when-to-use-it-and-how-to-enter": {
    titre: "Once the PC is back, what happened?",
    texte:
      "Nyctale reads, in 19 seconds, the Windows log (abrupt shutdowns, disk errors), the disk state and the startup programs, and tells you in plain words what may explain the problem. It does not launch Safe Mode and does not pick a faulty driver.",
  },
  "drivers-when-to-update-and-when-to-hold-off": {
    titre: "Is your graphics driver crashing?",
    texte:
      "In 19 seconds Nyctale reads the graphics driver crashes, abrupt shutdowns and disk errors Windows logged over 30 days. It does not list your drivers and installs none.",
  },
  "windows-fast-startup-why-your-pc-never-fully-shuts-down": {
    titre: "Has your PC really restarted?",
    texte:
      "In 19 seconds Nyctale reads whether Fast Startup is on, how many days Windows has run without a real restart and how many shutdowns happened since. It does not judge whether that is the cause of your problem.",
  },
  "antimalware-service-executable-high-cpu": {
    titre: "What if Defender isn't the real problem?",
    texte:
      "In 19 seconds Nyctale checks the other suspects: saturated memory, a tired or nearly full disk, overheating, startup programs. It cannot measure the Defender service without administrator rights.",
  },
  "new-pc-what-to-do-first": {
    titre: "Is your new PC still slow after a night plugged in?",
    texte:
      "In 19 seconds Nyctale checks memory, the drive, startup programs and applications running wild. It cannot judge how sturdy a brand-new PC is: its log is still almost empty.",
  },
  "sfc-scannow-and-dism-which-order-read-the-results": {
    titre: "sfc finds nothing and the PC is still slow?",
    texte:
      "In 19 seconds Nyctale checks what sfc does not: the drive, memory, abrupt shutdowns and startup programs. It does not replace DISM or sfc.",
  },
  "svchost-exe-what-is-it-high-cpu": {
    titre: "No service stands out and the PC is slow?",
    texte:
      "In 19 seconds Nyctale checks the drive, memory, heat and startup programs. It does not replace Task Manager for naming a service.",
  },
};

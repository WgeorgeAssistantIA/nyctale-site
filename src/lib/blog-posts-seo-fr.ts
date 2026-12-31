import type { Article } from "./blog-posts";

// Cluster « plantages / disque / outils » (FR). Versions EN dans blog-posts-seo-en.ts.
export const seoFrArticles: Article[] = [
  {
    slug: "ecran-bleu-windows-11",
    lang: "fr",
    traduction: "windows-11-blue-screen-fix",
    title: "Écran bleu Windows 11 : lire le code d'arrêt et trouver la cause (DPC Watchdog, Page Fault, IRQL…)",
    seoTitle: "Écran bleu Windows 11 : retrouver le code d'arrêt et trouver la cause",
    excerpt:
      "Écran bleu Windows 11 : comment retrouver le code d'arrêt même après le redémarrage, ce que signifient les codes les plus fréquents (DPC Watchdog, Page Fault, IRQL…) et le premier geste pour chacun.",
    date: "2026-10-01",
    updated: "2026-11-26",
    readMin: 10,
    blocks: [
      {
        type: "p",
        text: "Pour trouver la cause d'un écran bleu, il faut d'abord le code d'arrêt, et vous pouvez le retrouver après coup même si le PC a redémarré tout seul : Observateur d'événements, événement 1001 de la source BugCheck. Ce code oriente vers la famille de cause (pilote, mémoire, disque, chaleur) ; le reste de cette page dit, code par code, quoi vérifier en premier.",
      },
      {
        type: "p",
        text: "Un écran bleu est une mesure de protection : Windows s'arrête volontairement parce qu'il a rencontré une erreur qu'il ne sait pas corriger sans risque pour vos fichiers. Dans la majorité des cas la cause est un pilote, un fichier système abîmé ou une mémoire défaillante, et elle se règle sans remplacer l'ordinateur. Selon la version de Windows 11, l'écran peut aussi s'afficher en noir : c'est le même mécanisme.",
      },
      { type: "h2", text: "En bref : les 3 questions à se poser" },
      {
        type: "ol",
        items: [
          "Est-ce arrivé une seule fois ? Un écran bleu isolé n'a rien d'alarmant : redémarrez, laissez Windows se mettre à jour et surveillez.",
          "Est-ce arrivé juste après une mise à jour, un pilote ou un logiciel ? Alors la cause est presque certaine : annulez ce changement.",
          "Se répète-t-il sans rien de nouveau ? Relevez le code d'arrêt (ci-dessous) : la cause est probablement matérielle (mémoire, disque, chauffe).",
        ],
      },
      { type: "h2", text: "Retrouver le code d'arrêt, même si le PC a redémarré" },
      {
        type: "p",
        text: "Windows 11 redémarre seul après un écran bleu, ce qui vous empêche de lire le code. Quatre moyens de le récupérer :",
      },
      {
        type: "ol",
        items: [
          "Observateur d'événements (tapez « observateur d'événements » dans la recherche) > Journaux Windows > Système. Cherchez l'événement 1001, source BugCheck : le texte indique « La vérification de bogue était : 0x… », suivi du code en hexadécimal.",
          "Dans le même journal, ouvrez l'événement 41 (Kernel-Power) et l'onglet Détails : le champ BugcheckCode contient le code en décimal. S'il vaut 0, ce n'était pas un écran bleu mais une coupure ou un redémarrage forcé (alimentation, chauffe, bouton) : la piste est différente, voir plus bas.",
          "Le dossier C:\\Windows\\Minidump contient en général un petit fichier par plantage (date dans le nom). Il sert aux outils de lecture présentés plus bas.",
          "Pour le prochain plantage : Paramètres système avancés > Démarrage et récupération, puis décochez « Redémarrer automatiquement ». L'écran restera affiché et vous pourrez le photographier.",
        ],
      },
      {
        type: "p",
        text: "Le code QR affiché sur l'écran renvoie vers une page d'aide générale de Microsoft. Il est rarement plus utile que le code d'arrêt lui-même, que vous chercherez avec le modèle de votre PC.",
      },
      { type: "h2", text: "Les codes d'arrêt les plus fréquents et le premier geste" },
      {
        type: "p",
        text: "Un même code peut avoir plusieurs origines : voyez ces lignes comme des pistes à tester dans l'ordre, pas comme des verdicts.",
      },
      { type: "h3", text: "DPC_WATCHDOG_VIOLATION (0x133) et CLOCK_WATCHDOG_TIMEOUT (0x101)" },
      {
        type: "p",
        text: "Un composant ou un pilote n'a pas répondu à temps. Le suspect habituel est le pilote de stockage (SSD NVMe) ou de la carte graphique, parfois le micrologiciel (firmware) du SSD. Premier geste : mettez à jour les pilotes du chipset et de la carte graphique depuis le site du fabricant, puis le firmware du SSD si un correctif existe. Les installations de pilotes génériques récentes sont à retirer en premier.",
      },
      { type: "h3", text: "PAGE_FAULT_IN_NONPAGED_AREA (0x50) et MEMORY_MANAGEMENT (0x1A)" },
      {
        type: "p",
        text: "Windows a cherché des données en mémoire là où elles ne devaient pas manquer. C'est un pilote qui écrit au mauvais endroit, ou une barrette de mémoire défaillante. Premier geste : lancez le Diagnostic de mémoire Windows (mdsched), puis, si l'ordinateur a plusieurs barrettes, testez-les une par une. Si les codes changent d'un plantage à l'autre, la mémoire devient la première suspecte.",
      },
      { type: "h3", text: "DRIVER_IRQL_NOT_LESS_OR_EQUAL (0xD1) et IRQL_NOT_LESS_OR_EQUAL (0xA)" },
      {
        type: "p",
        text: "Un pilote a touché une zone de mémoire qu'il n'avait pas le droit d'utiliser. Le nom du fichier .sys cité sur l'écran, ou relevé dans le minidump, désigne souvent le coupable (réseau, Wi-Fi, carte graphique, antivirus). Premier geste : mettez à jour ou désinstallez le pilote cité, ou revenez à la version précédente dans le Gestionnaire de périphériques.",
      },
      { type: "h3", text: "SYSTEM_SERVICE_EXCEPTION (0x3B) et SYSTEM_THREAD_EXCEPTION_NOT_HANDLED (0x7E)" },
      {
        type: "p",
        text: "Une erreur dans un pilote ou un service système. Le fichier mentionné à côté du code (nvlddmkm.sys pour NVIDIA, atikmdag.sys ou amdkmdag.sys pour AMD, par exemple) pointe la bonne famille de pilote. Premier geste : réinstallation propre du pilote graphique, puis sfc /scannow et DISM /Online /Cleanup-Image /RestoreHealth.",
      },
      { type: "h3", text: "KERNEL_SECURITY_CHECK_FAILURE (0x139)" },
      {
        type: "p",
        text: "Windows a détecté une donnée système corrompue. Cela vient d'un pilote défectueux, de fichiers système abîmés, parfois de la mémoire ou d'un logiciel de sécurité tiers. Premier geste : [DISM, puis sfc /scannow](/blog/sfc-scannow-et-dism-quel-ordre-lire-le-resultat), puis test mémoire si le code revient.",
      },
      { type: "h3", text: "CRITICAL_PROCESS_DIED (0xEF), INACCESSIBLE_BOOT_DEVICE (0x7B) et NTFS_FILE_SYSTEM (0x24)" },
      {
        type: "p",
        text: "Famille « fichiers système et disque » : un processus essentiel s'est arrêté, ou Windows n'arrive plus à lire son disque de démarrage. Après une mise à jour, c'est souvent logiciel ; sans changement récent, l'état du disque est la première chose à vérifier (test SMART). Si l'écran bleu survient à chaque démarrage, sauvegardez vos fichiers avant tout autre essai.",
      },
      { type: "h3", text: "WHEA_UNCORRECTABLE_ERROR (0x124)" },
      {
        type: "p",
        text: "Le processeur ou la carte mère a signalé une erreur matérielle qu'il ne sait pas corriger. C'est le code qui oriente le plus vers du matériel : chauffe, alimentation, processeur poussé au-delà de ses réglages (overclocking), ou composant en fin de vie. Premier geste : revenez aux réglages d'origine du BIOS et contrôlez les températures sous charge.",
      },
      { type: "h3", text: "VIDEO_TDR_FAILURE (0x116) et VIDEO_SCHEDULER_INTERNAL_ERROR (0x119)" },
      {
        type: "p",
        text: "La carte graphique n'a pas répondu et Windows n'a pas pu la relancer. Cela survient surtout en jeu ou en montage vidéo. Premier geste : réinstallation propre du pilote graphique, puis contrôle des températures et de l'alimentation de la carte.",
      },
      { type: "h2", text: "Lire un minidump pour désigner le pilote fautif" },
      {
        type: "p",
        text: "Quand le code d'arrêt est trop vague, le fichier de C:\\Windows\\Minidump va plus loin. BlueScreenView (outil gratuit de NirSoft) liste les plantages et surligne le pilote en cause. Pour une lecture plus fine, WinDbg (Microsoft Store) ouvre le fichier, et la commande !analyze -v affiche le module probable. Gardez une réserve : si le nom cité est ntoskrnl.exe, il s'agit du noyau de Windows, ce qui ne désigne rien de précis. Un fichier tiers (.sys) est en revanche un bon indice.",
      },
      { type: "h2", text: "Écran bleu ou simple coupure ? Ne pas confondre" },
      {
        type: "p",
        text: "Si votre PC s'éteint ou redémarre sans afficher d'écran bleu, l'événement 41 Kernel-Power apparaît avec un BugcheckCode à 0 : Windows n'a pas eu le temps de réagir. Les suspects sont alors l'alimentation, la surchauffe ou un bouton enfoncé, pas un pilote. Notre page sur le [diagnostic de crash PC et Kernel-Power 41](/diagnostic-crash-pc) détaille cette piste, et l'article [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul) aussi.",
      },
      { type: "h2", text: "La méthode, dans l'ordre, quand le code ne suffit pas" },
      {
        type: "ol",
        items: [
          "Repensez au dernier changement (mise à jour, pilote, logiciel, périphérique) et annulez-le : désinstallation de la mise à jour, pilote précédent, ou Restauration du système.",
          "Débranchez les périphériques inutiles (clé USB, imprimante, disque externe) et regardez si le plantage disparaît.",
          "Lancez DISM /Online /Cleanup-Image /RestoreHealth puis sfc /scannow dans une invite de commandes en administrateur.",
          "Testez la mémoire (mdsched), puis l'état du disque. Notre guide sur les [signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes) explique le test SMART.",
          "Si le plantage empêche de démarrer, passez par le mode sans échec (maintenez Maj en cliquant sur Redémarrer), ou voyez [Windows 11 ne démarre plus](/blog/windows-11-plante-au-demarrage).",
          "Méfiez-vous des programmes qui promettent de mettre à jour tous vos pilotes en un clic : ils installent régulièrement le mauvais et créent des écrans bleus au lieu d'en réparer.",
        ],
      },
      { type: "h2", text: "Quand s'inquiéter, et quand réinstaller Windows ?" },
      {
        type: "ul",
        items: [
          "Un seul écran bleu, puis plus rien pendant des semaines : mettez Windows et les pilotes à jour, sans rien faire de particulier.",
          "Plusieurs écrans bleus par semaine avec des codes différents : testez la mémoire et le disque, c'est le profil d'un problème matériel.",
          "Écrans bleus à chaque démarrage : sauvegardez vos fichiers sans attendre, le disque peut être en cause.",
          "Réinitialiser Windows règle un problème logiciel, mais ne change rien à une barrette ou à un disque défaillant : cela ne vaut donc la peine qu'après les tests ci-dessus.",
        ],
      },
      {
        type: "p",
        text: "Dans presque aucun de ces cas l'ordinateur n'est « bon à jeter » : une barrette ou un disque se remplace pour quelques dizaines d'euros, et la majorité des écrans bleus viennent d'un pilote.",
      },
      { type: "h2", text: "Ce que Nyctale vérifie en 19 secondes" },
      {
        type: "p",
        text: "Nyctale relit à votre place le journal de Windows : combien d'arrêts brutaux et de plantages sont survenus sur les 30 derniers jours, et si l'état du disque est signalé en alerte. Il croise ces indices avec ce qui occupe l'ordinateur, puis nomme la cause probable. Il ne remplace pas la lecture d'un minidump pour désigner un pilote précis, mais il vous dit si les plantages sont réels, fréquents, et s'ils pointent plutôt vers le disque, la chaleur ou le logiciel. Quand le problème est matériel, il vous le dit franchement, plutôt que de vous faire courir après un réglage inutile.",
      },
    ],
    faq: [
      {
        q: "Un écran bleu veut-il dire que mon PC est mort ?",
        r: "Non. C'est une protection : Windows s'arrête pour ne pas abîmer vos fichiers. La plupart des écrans bleus viennent d'un pilote ou d'une mise à jour et se corrigent sans remplacer l'ordinateur.",
      },
      {
        q: "Où retrouver le code d'un écran bleu passé ?",
        r: "Dans l'Observateur d'événements, Journaux Windows > Système : l'événement 1001 (source BugCheck) indique le code d'arrêt en hexadécimal. L'événement 41 (Kernel-Power) signale le redémarrage inattendu, avec un champ BugcheckCode.",
      },
      {
        q: "Que veut dire BugcheckCode 0 dans l'événement 41 ?",
        r: "Que ce n'était pas un écran bleu : le PC a perdu son alimentation ou a été redémarré de force avant que Windows puisse réagir. Pensez à l'alimentation, à la surchauffe ou à un bouton enfoncé.",
      },
      {
        q: "Pourquoi ai-je un écran bleu sans raison apparente ?",
        r: "Sans changement récent, les suspects sont la mémoire vive, le disque et la chaleur. Si les codes d'erreur varient d'un plantage à l'autre, la mémoire est la première piste.",
      },
      {
        q: "Que faire face à DPC_WATCHDOG_VIOLATION ?",
        r: "Mettez à jour les pilotes de stockage (chipset, SSD NVMe) et de la carte graphique depuis le site du fabricant, puis le firmware du SSD s'il existe. Retirez en premier tout pilote installé juste avant les plantages.",
      },
      {
        q: "Peut-on perdre ses fichiers à cause d'un écran bleu ?",
        r: "Rarement : le principe même de l'écran bleu est de protéger les données. Le risque réel concerne un disque défaillant, d'où l'intérêt de sauvegarder dès que les plantages se répètent.",
      },
      {
        q: "Nyctale peut-il corriger un écran bleu ?",
        r: "Nyctale repère les signes dans le journal de Windows et nomme la cause probable. Quand elle est logicielle, il vous guide pour la corriger ; quand elle est matérielle, il vous le dit, car aucun logiciel ne remplace une barrette ou un disque.",
      },
    ],
    liens: ["disque-dur-va-lacher-signes", "pc-qui-rame-sans-raison", "ventilateur-qui-ne-sarrete-plus", "pc-qui-redemarre-tout-seul", "windows-11-plante-au-demarrage", "observateur-d-evenements-windows-lire-le-journal", "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer", "pilotes-quand-les-mettre-a-jour-quand-s-abstenir", "sfc-scannow-et-dism-quel-ordre-lire-le-resultat"],
  },
  {
    slug: "disque-dur-va-lacher-signes",
    lang: "fr",
    traduction: "failing-hard-drive-signs",
    title: "Comment savoir si votre disque dur va lâcher : les signes et le test SMART",
    seoTitle: "Disque dur ou SSD qui va lâcher : 7 signes d'alerte et test SMART",
    excerpt:
      "Un disque dur ou SSD prévient rarement avant la panne : les 7 signes d'alerte, comment tester l'état SMART gratuitement et sauvegarder vos données.",
    image: { src: "/images/blog/nyctale-disque-dur-signes-fr.jpg", alt: "Disque dur qui va lâcher : les signes à connaître : 7 signes qui doivent alerter — Ralentissements sans cause logicielle ; Bruits de clics ou de grincements ; Fichiers illisibles ou corrompus ; Écrans bleus, plantages au démarrage ; Une alerte SMART ; + 2 autres signes" },
    date: "2026-10-01",
    updated: "2026-11-10",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "Un disque dur ou un SSD qui va lâcher laisse presque toujours des signes avant la panne : lenteurs inexpliquées, blocages, fichiers qui ne s'ouvrent plus, bruits de clics sur un disque mécanique, ou erreurs signalées par l'outil de surveillance SMART. La bonne réaction n'est pas de réparer, mais de sauvegarder immédiatement vos fichiers.",
      },
      {
        type: "p",
        text: "Quand un disque lâche, ce ne sont pas des réglages qui sont perdus, ce sont vos photos, vos documents et des années de fichiers. Savoir repérer les signes avant-coureurs et vérifier l'état du disque en quelques minutes peut vous éviter une vraie catastrophe. Voici comment faire, sans logiciel payant.",
      },
      { type: "h2", text: "En bref : la règle d'or" },
      {
        type: "ol",
        items: [
          "Un seul signe suspect (ralentissements, bruit, fichiers illisibles) justifie de sauvegarder dès maintenant, avant tout diagnostic.",
          "L'état SMART se lit gratuitement en quelques minutes ; une alerte « Attention » ou « Mauvais » doit être prise au sérieux.",
          "Un disque défaillant ne se répare pas : on le remplace, après avoir copié vos données.",
        ],
      },
      { type: "h2", text: "Les 7 signes qui doivent alerter" },
      { type: "h3", text: "1. Des ralentissements sans cause logicielle" },
      {
        type: "p",
        text: "Le disque est lent à répondre, l'ordinateur se fige quelques secondes en ouvrant un dossier, [l'indicateur de disque du Gestionnaire des tâches reste à 100 %](/blog/disque-a-100-pourcent-windows) sans programme gourmand. Ce symptôme a de nombreuses causes, mais un disque qui peine à lire ses données en fait partie.",
      },
      { type: "h3", text: "2. Des bruits de clics, de grincements ou de ronronnements anormaux" },
      {
        type: "p",
        text: "Sur un disque dur mécanique, des clics répétés ou un grincement signalent souvent un problème de tête de lecture ou de moteur. Si vous entendez un tel bruit, arrêtez d'utiliser le disque autant que possible et copiez l'essentiel de vos données sans tarder. Les SSD, eux, sont silencieux et n'ont pas ce signal.",
      },
      { type: "h3", text: "3. Des fichiers qui deviennent illisibles ou corrompus" },
      {
        type: "p",
        text: "Un document qui ne s'ouvre plus, une photo à moitié affichée, une archive signalée comme corrompue : si cela touche plusieurs fichiers sans raison, le disque a peut-être des secteurs défectueux.",
      },
      { type: "h3", text: "4. Des écrans bleus ou des plantages au démarrage" },
      {
        type: "p",
        text: "Des écrans bleus récurrents, surtout au démarrage, peuvent venir d'un disque en difficulté. Notre article sur [l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11) explique comment distinguer ce cas d'un simple pilote défectueux.",
      },
      { type: "h3", text: "5. Un démarrage très long ou un disque qui disparaît" },
      {
        type: "p",
        text: "Un ordinateur qui met plusieurs minutes à démarrer, ou un disque secondaire qui disparaît de l'explorateur puis revient, signale souvent un problème de lecture ou de connexion. Pensez aussi au câble ou au port USB avant de condamner le disque.",
      },
      { type: "h3", text: "6. Des erreurs lors d'une vérification de disque" },
      {
        type: "p",
        text: "Si l'outil de vérification de Windows (chkdsk) signale des secteurs défectueux ou des erreurs répétées, le disque vieillit mal. Une erreur isolée sur un fichier se corrige, des erreurs qui reviennent sont un mauvais signe.",
      },
      { type: "h3", text: "7. Une alerte SMART" },
      {
        type: "p",
        text: "C'est le signe le plus objectif, expliqué dans la section suivante. Il peut apparaître avant tout symptôme visible.",
      },
      {
        type: "p",
        text: "Un détail sur la façon d'interpréter les valeurs. Les attributs SMART affichent une valeur « brute » et une valeur « normalisée » que le fabricant fait descendre à mesure que l'état se dégrade. Ce qui compte n'est pas la valeur en elle-même, mais son évolution : un compteur de secteurs réalloués qui passe de 0 à 8 puis à 40 en quelques semaines est bien plus préoccupant qu'un compteur stable à 8 depuis deux ans. Relevez donc l'état une première fois, puis revérifiez de temps en temps pour voir la tendance.",
      },
      { type: "h2", text: "Qu'est-ce que le SMART, et comment le lire gratuitement ?" },
      {
        type: "p",
        text: "SMART est un système d'auto-surveillance intégré à presque tous les disques durs et SSD. Le disque mesure en permanence son propre état (secteurs réalloués, erreurs de lecture, température, usure) et peut signaler qu'il est en mauvaise santé. Ce n'est pas infaillible : un disque peut lâcher sans alerte SMART, et une alerte ne veut pas dire panne immédiate. Mais c'est le meilleur indicateur disponible.",
      },
      {
        type: "p",
        text: "Pour le lire, la méthode la plus simple est un utilitaire gratuit comme CrystalDiskInfo : il affiche l'état global (Bon, Attention, Mauvais) et le détail de chaque attribut. Windows donne aussi un état de santé synthétique : dans PowerShell, la commande Get-PhysicalDisk indique « Healthy » (sain), « Warning » ou « Unhealthy » pour chaque disque.",
      },
      {
        type: "ul",
        items: [
          "Secteurs réalloués : le disque a dû remplacer des zones défectueuses. Quelques-uns sont normaux, une hausse rapide est inquiétante.",
          "Secteurs en attente et secteurs non corrigeables : des zones que le disque n'arrive plus à lire. C'est un signal sérieux.",
          "Température : un disque régulièrement trop chaud vieillit plus vite.",
          "Pour un SSD : le pourcentage d'usure et le niveau de réserve disponible indiquent combien de vie reste au disque.",
        ],
      },
      {
        type: "p",
        text: "Si le disque est déjà très atteint, au point de ne plus démarrer ou de ne plus être reconnu, la prudence change de nature. Évitez de le rebrancher en boucle : chaque tentative peut aggraver les choses. Un service de récupération de données en laboratoire peut parfois sauver des fichiers, mais il coûte en général plusieurs centaines d'euros, ce qui rend la sauvegarde préventive infiniment plus rentable.",
      },
      {
        type: "p",
        text: "Si le disque fait des bruits, ne le secouez pas, ne le mettez pas au congélateur (une légende tenace) et n'ouvrez jamais un disque dur mécanique : la poussière suffit à le détruire. Copiez ce que vous pouvez, en commençant par les fichiers les plus précieux plutôt que par les plus volumineux, car si le disque lâche en cours de copie, vous aurez au moins sauvé l'essentiel.",
      },
      { type: "h2", text: "Que faire si le disque donne des signes de faiblesse ?" },
      {
        type: "ol",
        items: [
          "Sauvegardez d'abord. Copiez vos fichiers importants (photos, documents, mails) vers un disque externe ou un stockage en ligne. Faites-le avant toute vérification qui sollicite le disque.",
          "Évitez les opérations lourdes : défragmentation, analyse complète, réinstallation. Elles font travailler le disque et peuvent précipiter la panne.",
          "Vérifiez le câble et le port si le disque est externe, avant de conclure à une panne.",
          "Si l'alerte est confirmée, remplacez le disque. Un SSD de 500 Go se trouve généralement entre 40 et 70 €, c'est une dépense modeste comparée à la perte de vos données.",
          "Pour changer de disque sans tout réinstaller, un outil de clonage copie l'ancien disque vers le nouveau, système compris.",
        ],
      },
      {
        type: "p",
        text: "Gardez en tête qu'une bonne sauvegarde suit la règle du 3-2-1 : trois copies de vos données, sur deux supports différents, dont une hors de la maison. Un seul exemplaire sur le disque de l'ordinateur n'est pas une sauvegarde.",
      },
      {
        type: "p",
        text: "Pour un SSD, la durée de vie annoncée par les fabricants s'exprime en quantité de données écrites. Un usage bureautique ou familial n'en approche presque jamais la limite : les pannes de SSD viennent plus souvent d'un défaut du contrôleur ou d'un micrologiciel que de l'usure des cellules. C'est la raison pour laquelle un SSD peut paraître en parfaite santé selon SMART, puis disparaître d'un coup. Là encore, la sauvegarde reste la seule vraie protection.",
      },
      {
        type: "p",
        text: "Les disques externes méritent la même attention. Un disque externe qu'on déplace souvent, qu'on débranche sans l'éjecter et qu'on laisse tomber de temps en temps vit plus dangereusement qu'un disque interne. Si vos seuls exemplaires de photos de famille se trouvent sur un tel disque, il est temps d'en faire une deuxième copie.",
      },
      { type: "h2", text: "Disque dur ou SSD : lequel vieillit le mieux ?" },
      {
        type: "p",
        text: "Un disque dur mécanique est sensible aux chocs et à l'usure des pièces mobiles. Il prévient parfois par des bruits, mais lâche aussi sans avertir. Un SSD n'a pas de pièces mobiles, il résiste mieux aux chocs, mais son usure dépend du volume de données écrites, et une panne peut être brutale. Dans les deux cas, la surveillance SMART et la sauvegarde sont indispensables.",
      },
      {
        type: "p",
        text: "Un disque mécanique de plus de quatre ou cinq ans, qui ralentit l'ordinateur, est un bon candidat au remplacement par un SSD : l'ordinateur retrouve de la vivacité, et vous réduisez le risque de panne.",
      },
      { type: "h2", text: "Ce que Nyctale vérifie en 19 secondes" },
      {
        type: "p",
        text: "Nyctale interroge Windows sur l'état de santé de vos disques et vous signale clairement si l'un d'eux est en alerte. Il le croise avec les plantages récents et l'activité du disque, pour distinguer un simple ralentissement logiciel d'un vrai problème matériel. Si le disque est en cause, il vous le dit franchement : aucun logiciel ne répare un disque qui s'use, il faut sauvegarder et le remplacer.",
      },
      {
        type: "p",
        text: "Pour aller plus loin : un clic ou un grattement ne vient pas toujours du disque. Pour reconnaître un bruit de disque dur d'un bruit de ventilateur ou d'un sifflement électronique, lisez [ce que signifie chaque bruit du PC](/blog/bruits-du-pc-ce-que-signifie-chaque-bruit).",
      },
    ],
    faq: [
      {
        q: "Comment savoir si mon disque dur est en train de mourir ?",
        r: "Surveillez les ralentissements inexpliqués, les blocages, les fichiers corrompus, les bruits de clics et les alertes SMART. Un seul signe justifie déjà de sauvegarder vos fichiers.",
      },
      {
        q: "Comment vérifier l'état SMART de mon disque gratuitement ?",
        r: "Avec un utilitaire gratuit comme CrystalDiskInfo, qui affiche l'état Bon, Attention ou Mauvais. Dans PowerShell, la commande Get-PhysicalDisk donne aussi l'état de santé (Healthy, Warning, Unhealthy).",
      },
      {
        q: "Un disque peut-il lâcher sans aucun signe ?",
        r: "Oui, notamment les SSD, dont la panne peut être brutale. C'est pourquoi la sauvegarde régulière compte plus que la surveillance.",
      },
      {
        q: "Peut-on réparer un disque dur défaillant ?",
        r: "Non, pas durablement. On peut corriger des erreurs logicielles, mais un disque qui accumule des secteurs défectueux doit être remplacé après sauvegarde de vos données.",
      },
      {
        q: "Combien coûte le remplacement d'un disque ?",
        r: "Un SSD de 500 Go se trouve généralement entre 40 et 70 €. Chez un réparateur, comptez en plus la pose et éventuellement le clonage ou la réinstallation de Windows.",
      },
    ],
    liens: ["bruits-du-pc-ce-que-signifie-chaque-bruit", "ecran-bleu-windows-11", "disque-a-100-pourcent-windows", "pc-lent-au-demarrage", "pc-qui-redemarre-tout-seul", "pc-qui-freeze-materiel-ou-logiciel", "mises-a-jour-windows-qui-bloquent-ou-echouent", "windows-11-plante-au-demarrage", "acheter-un-pc-d-occasion-checklist-de-controle", "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante"],
  },
  {
    slug: "meilleurs-logiciels-gratuits-diagnostic-pc",
    lang: "fr",
    traduction: "best-free-pc-diagnostic-tools",
    title: "Les meilleurs logiciels gratuits pour diagnostiquer un PC (et quoi en attendre)",
    seoTitle: "Top logiciels gratuits de diagnostic PC : notre sélection",
    excerpt:
      "Les meilleurs logiciels gratuits de diagnostic PC : sélection pour tester processeur, mémoire, disque et surchauffe, avec les limites de chaque outil.",
    date: "2026-10-01",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "Pour diagnostiquer un PC gratuitement, vous disposez déjà d'une bonne partie des outils dans Windows : le Gestionnaire des tâches, le Moniteur de ressources, l'Observateur d'événements et le Diagnostic de mémoire. Quelques utilitaires gratuits comme CrystalDiskInfo, HWiNFO ou Autoruns complètent la boîte à outils pour le disque, les températures et le démarrage.",
      },
      {
        type: "p",
        text: "Le choix est vaste, et beaucoup de programmes promettent d'« optimiser » ou de « réparer » votre PC en un clic. La vérité est plus modeste : un bon diagnostic consiste à poser la bonne question à chaque composant, puis à interpréter la réponse. Voici les outils qui valent le détour, ce qu'ils mesurent et leurs limites.",
      },
      { type: "h2", text: "En bref : quel outil pour quel symptôme ?" },
      {
        type: "ol",
        items: [
          "PC lent ou qui se fige : Gestionnaire des tâches, puis Moniteur de ressources.",
          "Écrans bleus ou redémarrages : Observateur d'événements et Diagnostic de mémoire Windows.",
          "Soupçon sur le disque : CrystalDiskInfo.",
          "Ventilateur bruyant ou chauffe : HWiNFO pour lire les températures.",
          "Démarrage lent : Autoruns, ou l'onglet Applications de démarrage du Gestionnaire des tâches.",
        ],
      },
      {
        type: "p",
        text: "Avant d'ouvrir le moindre outil, pensez à la méthode : un bon diagnostic va du plus simple au plus technique, et du plus fréquent au plus rare. On commence donc par regarder ce qui occupe le processeur, la mémoire et le disque, puis on consulte le journal des événements si le problème a laissé des traces, et seulement ensuite on sort les outils spécialisés pour le disque, les températures ou la mémoire. Cet ordre évite de passer une heure sur un test de mémoire alors qu'un programme bloqué était le vrai coupable.",
      },
      { type: "h2", text: "Les outils déjà intégrés à Windows" },
      { type: "h3", text: "Le Gestionnaire des tâches" },
      {
        type: "p",
        text: "Ouvert avec Ctrl + Maj + Échap, il montre en direct ce qui occupe le processeur, la mémoire, le disque et le réseau. Le tri par colonne désigne en quelques secondes le programme coupable d'un ralentissement. C'est l'outil à ouvrir en premier, et il suffit dans une grande partie des cas.",
      },
      { type: "h3", text: "Le Moniteur de ressources" },
      {
        type: "p",
        text: "Accessible depuis l'onglet Performances du Gestionnaire des tâches, il détaille l'activité du disque fichier par fichier et de la mémoire. Utile quand le disque est saturé à 100 % : il montre quel programme lit ou écrit.",
      },
      { type: "h3", text: "L'Observateur d'événements" },
      {
        type: "p",
        text: "C'est le journal de bord de Windows. Il enregistre les plantages, les arrêts brutaux, les ralentissements de protection thermique du processeur et les erreurs de disque. Il est très riche, mais austère : il faut savoir quoi chercher, par exemple l'événement 41 pour un redémarrage inattendu.",
      },
      { type: "h3", text: "Le Diagnostic de mémoire Windows" },
      {
        type: "p",
        text: "Lancé en tapant mdsched dans la recherche, il teste la mémoire vive au prochain redémarrage. Précieux face à des écrans bleus aux codes variables. Un test complet de plusieurs passes est plus fiable qu'un test rapide.",
      },
      { type: "h3", text: "La Sécurité Windows" },
      {
        type: "p",
        text: "Il intègre un antivirus et une vérification de l'état de l'appareil. Pour la majorité des particuliers, il suffit : un deuxième antivirus ralentit souvent plus qu'il ne protège.",
      },
      {
        type: "p",
        text: "Pour interpréter HWiNFO, quelques repères aident. Au repos, un processeur se situe généralement entre 35 et 60 °C selon la machine et la saison. Sous forte charge, des valeurs proches de 90 °C ou plus sont trop élevées et peuvent déclencher un ralentissement de protection. Un écart brutal entre le repos et la charge, avec une montée très rapide, évoque souvent une pâte thermique usée ou un radiateur encrassé. Ces repères sont indicatifs : la plage normale dépend du modèle.",
      },
      {
        type: "p",
        text: "Windows propose aussi un « moniteur de fiabilité », accessible en tapant perfmon /rel dans la recherche. Il affiche sur une frise chronologique les plantages d'applications, les échecs de mise à jour et les arrêts anormaux, jour par jour. C'est l'un des outils les moins connus et l'un des plus parlants pour comprendre quand un problème a commencé.",
      },
      { type: "h2", text: "Les utilitaires gratuits qui complètent la boîte à outils" },
      {
        type: "ul",
        items: [
          "CrystalDiskInfo : lit l'état SMART des disques et SSD (Bon, Attention, Mauvais). Simple et fiable pour surveiller l'usure.",
          "HWiNFO : affiche capteurs, températures, fréquences et tensions. Utile pour confirmer une surchauffe, mais dense : on y noie facilement.",
          "Autoruns (Microsoft Sysinternals) : liste tout ce qui démarre avec Windows, y compris les entrées que le Gestionnaire des tâches ne montre pas. Puissant, à manier avec prudence.",
          "Process Explorer (Sysinternals) : un Gestionnaire des tâches très détaillé, qui montre à quel programme appartient chaque processus.",
          "MemTest86 : test de mémoire très poussé, lancé depuis une clé USB, pour les cas où le test intégré ne tranche pas.",
          "CrystalDiskMark : mesure la vitesse du disque, utile pour comparer avant et après un changement de disque.",
        ],
      },
      {
        type: "p",
        text: "Une précaution : téléchargez ces outils uniquement depuis le site de leur éditeur. Les moteurs de recherche affichent parfois en tête de fausses pages de téléchargement bourrées de logiciels indésirables.",
      },
      { type: "h2", text: "Les « nettoyeurs » et « optimiseurs » : à éviter" },
      {
        type: "p",
        text: "Les programmes qui promettent de « booster » votre PC en un clic sont rarement utiles. Windows intègre déjà le nettoyage du disque et la gestion du démarrage. Beaucoup de ces logiciels tournent eux-mêmes en arrière-plan et poussent à acheter une version payante après avoir affiché des centaines de « problèmes » sans gravité. Un nettoyage de registre n'a pratiquement aucun effet mesurable sur la vitesse.",
      },
      {
        type: "p",
        text: "Le bon réflexe est inverse : d'abord comprendre la cause, ensuite agir. Un diagnostic qui nomme un coupable précis vaut mieux qu'un nettoyage à l'aveugle.",
      },
      {
        type: "p",
        text: "Certains constructeurs fournissent leurs propres outils de diagnostic (Dell, HP, Lenovo, ASUS). Ils sont utiles pour tester les composants spécifiques de votre modèle, mais ils sont souvent livrés avec des offres commerciales ou des notifications. Utilisez-les s'ils vous servent, sans leur confier plus de droits que nécessaire.",
      },
      {
        type: "p",
        text: "Gardez aussi un œil sur la confidentialité. Un outil de diagnostic lit beaucoup d'informations sur votre machine. Préférez les éditeurs connus, téléchargez-les depuis leur site officiel, et lisez ce qui est envoyé en ligne si le programme communique avec un serveur.",
      },
      { type: "h2", text: "Les limites des outils gratuits" },
      {
        type: "p",
        text: "Chaque outil répond à une question précise, mais aucun ne dit « voilà pourquoi votre PC est lent ». C'est à vous de croiser les résultats : un Gestionnaire des tâches calme avec un disque à 100 %, un journal d'événements qui signale des ralentissements thermiques, un état SMART en alerte. Savoir lire ces indices demande de l'expérience, et les outils gratuits ne la fournissent pas.",
      },
      {
        type: "p",
        text: "Le temps est l'autre limite : ouvrir cinq programmes, noter les valeurs, chercher ce que signifie un code, cela prend facilement une heure pour quelqu'un qui n'a pas l'habitude. C'est précisément ce travail de croisement que cherche à automatiser Nyctale.",
      },
      { type: "h2", text: "Ce que fait Nyctale en 19 secondes" },
      {
        type: "p",
        text: "Nyctale interroge les mêmes sources que ces outils (processus, journal de Windows, état des disques) et les croise pour nommer la cause probable, en français clair. Voir aussi notre outil de [diagnostic de crash PC et Kernel-Power 41](/diagnostic-crash-pc) en français. L'analyse est offerte ; la version complète, qui guide la correction, coûte 24,99 € une fois, sans abonnement. Quand le problème est matériel, il vous le dit plutôt que de vous faire courir après un réglage.",
      },
      {
        type: "p",
        text: "À lire aussi : [avant de formater son PC, ce qu'une analyse peut vous éviter](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter).",
      },
    ],
    faq: [
      {
        q: "Quel est le meilleur logiciel gratuit pour diagnostiquer un PC ?",
        r: "Il n'y en a pas un seul : le Gestionnaire des tâches pour le ralentissement, CrystalDiskInfo pour le disque, HWiNFO pour les températures et le Diagnostic de mémoire Windows pour la RAM. Chacun répond à une question précise.",
      },
      {
        q: "Peut-on diagnostiquer un PC sans rien installer ?",
        r: "Oui, en grande partie : le Gestionnaire des tâches, le Moniteur de ressources, l'Observateur d'événements et le Diagnostic de mémoire sont déjà dans Windows.",
      },
      {
        q: "Les logiciels de nettoyage de PC sont-ils utiles ?",
        r: "Rarement. Windows fait déjà l'essentiel, et beaucoup de ces programmes poussent à acheter une version payante après avoir exagéré les problèmes détectés.",
      },
      {
        q: "Comment tester la mémoire vive de son PC ?",
        r: "Tapez mdsched dans la recherche Windows et lancez le test au redémarrage. Pour un test plus poussé, MemTest86 se lance depuis une clé USB.",
      },
      {
        q: "En quoi Nyctale diffère-t-il de ces outils ?",
        r: "Il croise plusieurs sources (processus, journal Windows, état du disque) pour nommer une cause probable en français, au lieu de laisser interpréter chiffres et codes. L'analyse est offerte, la version complète coûte 24,99 € une fois.",
      },
    ],
    liens: ["wifi-lent-sur-pc-est-ce-le-pc-ou-la-box", "ecran-bleu-windows-11", "disque-dur-va-lacher-signes", "pc-qui-rame-sans-raison", "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter", "observateur-d-evenements-windows-lire-le-journal"],
  },
  {
    slug: "mon-pc-est-il-compatible-windows-11",
    lang: "fr",
    traduction: "is-my-pc-compatible-with-windows-11",
    title: "Mon PC est-il compatible avec Windows 11 ? Comment le vérifier",
    seoTitle: "Mon PC est-il compatible avec Windows 11 ? Comment le vérifier",
    excerpt:
      "Processeur, TPM, Secure Boot, mémoire, stockage : les exigences officielles de Windows 11 et la méthode pour vérifier votre PC en cinq minutes.",
    image: { src: "/images/blog/nyctale-compatibilite-windows-11-fr.png", alt: "Les 5 points à vérifier avant de passer à Windows 11 : processeur, TPM 2.0, Secure Boot, mémoire et stockage, démarrage UEFI" },
    date: "2026-10-14",
    readMin: 4,
    blocks: [
      {
        type: "p",
        text: "Pour savoir si votre PC est compatible avec Windows 11, comparez-le aux exigences officielles de Microsoft : processeur compatible, puce TPM 2.0, démarrage sécurisé (Secure Boot), mémoire et stockage suffisants. Microsoft propose un outil gratuit qui fait ce contrôle, et la page officielle des spécifications reste la référence, car les exigences précises sont à vérifier à la source.",
      },
      {
        type: "p",
        text: "Beaucoup de PC en parfait état se voient refuser la mise à niveau, souvent pour une raison simple à corriger, parfois pour une limite matérielle. Cet article explique ce que Windows 11 demande, comment tester votre machine et que faire selon le verdict. Les valeurs exactes se trouvent sur la [page des spécifications de Windows 11](https://www.microsoft.com/windows/windows-11-specifications), que nous vous invitons à consulter.",
      },
      { type: "h2", text: "Quelles sont les exigences à vérifier ?" },
      {
        type: "p",
        text: "Les points qui bloquent le plus souvent :",
      },
      {
        type: "ul",
        items: [
          "Le processeur : il doit figurer dans la liste de ceux que Microsoft prend en charge",
          "Le TPM 2.0 : une puce de sécurité, parfois présente mais désactivée dans le BIOS",
          "Le démarrage sécurisé (Secure Boot) : une option du micrologiciel, parfois désactivée",
          "La mémoire vive et le stockage : des minimums à respecter",
          "Le mode de démarrage UEFI : et non l'ancien mode hérité",
        ],
      },
      { type: "h2", text: "Comment tester son PC ?" },
      {
        type: "ul",
        items: [
          "Utilisez l'application Contrôle d'intégrité du PC (PC Health Check), proposée par Microsoft : elle indique si le PC est compatible et, sinon, pourquoi",
          "Regardez dans les paramètres de Windows, rubrique Windows Update : un message indique si la mise à niveau est proposée",
          "Pour le détail, consultez les informations système (msinfo32), qui indiquent le mode BIOS et l'état du démarrage sécurisé",
        ],
      },
      { type: "h2", text: "Que faire si le TPM ou Secure Boot est « absent » ?" },
      {
        type: "p",
        text: "C'est souvent un réglage désactivé plutôt qu'une absence de matériel. Dans le BIOS ou l'UEFI de votre carte mère, cherchez les options TPM (parfois nommées PTT chez Intel ou fTPM chez AMD) et Secure Boot. Les noms varient selon les marques : consultez la documentation du fabricant, et notez vos réglages avant de modifier quoi que ce soit.",
      },
      { type: "h2", text: "Que faire si le processeur n'est pas pris en charge ?" },
      {
        type: "p",
        text: "C'est la limite la plus ferme. Vous avez alors trois options : rester sur votre version actuelle de Windows aussi longtemps qu'elle est prise en charge (pour Windows 10, le support gratuit a pris fin le 14 octobre 2025 : voir [Windows 10 fin de support : que faire de son PC](/blog/windows-10-fin-de-support-que-faire-de-son-pc)), envisager un remplacement ou une évolution du matériel, ou, pour les profils avancés, étudier les contournements non officiels, qui comportent des risques et ne sont pas garantis. Notre article [avant d'acheter un PC neuf](/blog/avant-dacheter-un-pc-neuf) vous aide à décider.",
      },
      { type: "h2", text: "Avant de migrer : vérifier la santé du PC" },
      {
        type: "p",
        text: "Une mise à niveau sur un PC fragile se passe mal. Contrôlez l'état de votre disque (voir [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes)), l'espace libre et les plantages récents. Une analyse Nyctale lit le journal Windows et la santé du disque : c'est un bon point de départ avant toute migration. Si Windows 11 devient ensuite lent, lisez [Windows 11 lent après une mise à jour](/blog/windows-11-lent-apres-mise-a-jour).",
      },
      { type: "h2", text: "Conclusion : vérifier avant, sauvegarder toujours" },
      {
        type: "p",
        text: "Contrôlez la compatibilité avec l'outil officiel, corrigez ce qui n'est qu'un réglage et sauvegardez vos données avant toute mise à niveau. L'analyse de Nyctale est gratuite et vous donne un état de santé du PC en quelques minutes.",
      },
    ],
    faq: [
      {
        q: "Comment savoir si mon PC peut passer à Windows 11 ?",
        r: "Avec l'application officielle de Microsoft, ou dans les paramètres de Windows Update.",
      },
      {
        q: "Mon PC a un TPM mais il est refusé, pourquoi ?",
        r: "Il est peut-être désactivé dans le BIOS, ou le processeur n'est pas pris en charge.",
      },
      {
        q: "Peut-on passer à Windows 11 sans TPM 2.0 ?",
        r: "Officiellement non. Des contournements existent mais ne sont ni officiels ni garantis.",
      },
      {
        q: "Faut-il sauvegarder avant la mise à niveau ?",
        r: "Oui, toujours.",
      },
      {
        q: "Windows 10 reste-t-il utilisable ?",
        r: "Son support gratuit a pris fin le 14 octobre 2025. Un programme de mises à jour de sécurité étendues court jusqu'au 12 octobre 2027 pour le grand public : notre article sur la fin de support de Windows 10 détaille les options.",
      },
    ],
    liens: ["avant-dacheter-un-pc-neuf", "disque-dur-va-lacher-signes", "windows-11-lent-apres-mise-a-jour", "windows-10-fin-de-support-que-faire-de-son-pc"],
  },
  {
    slug: "windows-10-fin-de-support-que-faire-de-son-pc",
    lang: "fr",
    traduction: "windows-10-end-of-support-what-to-do-with-your-pc",
    title: "Windows 10 fin de support : que faire de son PC",
    seoTitle: "Windows 10 fin de support : que faire de son PC",
    excerpt:
      "Windows 10 n'est plus pris en charge depuis le 14 octobre 2025. Migrer, remplacer, passer à Linux ou rejoindre l'ESU jusqu'en octobre 2027 : comment décider.",
    image: { src: "/images/blog/nyctale-windows-10-fin-de-support-fr.png", alt: "Frise : fin du support gratuit de Windows 10 le 14 octobre 2025, fin de l'ESU grand public le 12 octobre 2027, et quatre options : Windows 11, remplacer le PC, Linux ou ESU" },
    date: "2026-10-14",
    readMin: 4,
    blocks: [
      {
        type: "p",
        text: "Windows 10 n'est plus pris en charge depuis le 14 octobre 2025 : il ne reçoit plus de correctifs de sécurité gratuits, et continuer à l'utiliser expose davantage votre PC. Vous avez quatre options : migrer vers Windows 11 si votre PC est compatible, remplacer le PC, passer à une distribution Linux, ou vous inscrire au programme de mises à jour de sécurité étendues (ESU) de Microsoft, qui court jusqu'au 12 octobre 2027 pour le grand public.",
      },
      {
        type: "p",
        text: "La question concerne des millions de PC en parfait état. Avant de jeter ou de remplacer quoi que ce soit, décidez en fonction de l'état réel de votre machine. Les conditions de l'ESU ont déjà évolué : relisez la [page officielle de Microsoft](https://www.microsoft.com/fr-fr/windows/extended-security-updates) avant de vous inscrire.",
      },
      { type: "h2", text: "Option 1 : migrer vers Windows 11" },
      {
        type: "p",
        text: "Si votre PC est compatible, c'est la voie la plus simple et gratuite. Vérifiez la compatibilité : voir [mon PC est-il compatible avec Windows 11 ?](/blog/mon-pc-est-il-compatible-windows-11) et la [page officielle des spécifications](https://www.microsoft.com/windows/windows-11-specifications). Sauvegardez avant.",
      },
      { type: "h2", text: "Option 2 : renseigner les mises à jour de sécurité étendues" },
      {
        type: "p",
        text: "Le programme ESU grand public donne accès aux correctifs de sécurité critiques et importants jusqu'au 12 octobre 2027, et vous pouvez vous inscrire à tout moment jusqu'à cette date. Il ne comprend ni nouveautés ni assistance technique. Pour un particulier de l'Espace économique européen, d'après la page de Microsoft consultée le 14 octobre 2026 :",
      },
      {
        type: "ul",
        items: [
          "si vous êtes connecté à Windows avec un compte Microsoft, l'inscription est sans frais supplémentaires, à condition de rester connecté avec ce compte (sinon les mises à jour s'interrompent au bout de 60 jours au plus et il faut se réinscrire) ;",
          "si vous préférez garder un compte local, un achat unique de 30 dollars américains (ou l'équivalent en monnaie locale, taxes en plus) permet de s'inscrire.",
        ],
      },
      {
        type: "p",
        text: "Il faut un PC sous Windows 10 version 22H2 (Famille ou Pro, notamment), à jour, et un compte administrateur. C'est un délai, pas une solution durable : l'ESU s'arrête en octobre 2027.",
      },
      { type: "h2", text: "Option 3 : remplacer le PC" },
      {
        type: "p",
        text: "Si le PC est trop ancien pour Windows 11 et pour vos usages, un remplacement peut se justifier. Notre article [avant d'acheter un PC neuf](/blog/avant-dacheter-un-pc-neuf) aide à décider, et un diagnostic de l'état du PC évite de remplacer un appareil encore sain.",
      },
      { type: "h2", text: "Option 4 : passer à Linux" },
      {
        type: "p",
        text: "Une distribution Linux grand public peut redonner une seconde vie à un PC ancien, pour la navigation, le courrier et la bureautique. Le changement d'habitudes est réel, et certains logiciels ou périphériques n'ont pas d'équivalent. Testez avec une clé USB avant de vous engager. Nyctale existe aussi en version Linux.",
      },
      { type: "h2", text: "Comment décider selon l'état du PC ?" },
      {
        type: "ul",
        items: [
          "PC sain et compatible : Windows 11",
          "PC sain mais incompatible, usages simples : Linux ou, un temps, la solution étendue",
          "PC fatigué (disque usé, surchauffe, lenteur) : remplacement",
        ],
      },
      {
        type: "p",
        text: "Une analyse de l'état du PC aide à trancher : l'analyse de Nyctale est gratuite.",
      },
      { type: "h2", text: "Que faire en attendant ?" },
      {
        type: "p",
        text: "Gardez Windows et vos logiciels à jour, utilisez un compte sans droits d'administrateur au quotidien, évitez les pièces jointes et sites douteux, et faites des sauvegardes régulières.",
      },
      { type: "h2", text: "Conclusion : décider selon l'état réel de la machine" },
      {
        type: "p",
        text: "Ne remplacez pas un PC sain par réflexe, ne gardez pas indéfiniment un système non pris en charge. Vous avez jusqu'au 12 octobre 2027 pour préparer la suite, si vous vous inscrivez à l'ESU.",
      },
    ],
    faq: [
      {
        q: "Que se passe-t-il quand Windows 10 n'est plus pris en charge ?",
        r: "Il ne reçoit plus de correctifs de sécurité gratuits, ce qui expose davantage le PC.",
      },
      {
        q: "Mon PC est-il obligé de passer à Windows 11 ?",
        r: "Non, d'autres options existent, mais vérifiez d'abord sa compatibilité.",
      },
      {
        q: "Linux est-il une bonne option ?",
        r: "Pour des usages simples sur un PC ancien, souvent oui ; testez avant.",
      },
      {
        q: "Faut-il sauvegarder ?",
        r: "Oui, avant toute migration.",
      },
      {
        q: "Jusqu'à quand puis-je rester sous Windows 10 en sécurité ?",
        r: "Le support gratuit s'est arrêté le 14 octobre 2025. Avec l'ESU grand public, les correctifs de sécurité continuent jusqu'au 12 octobre 2027, après inscription.",
      },
      {
        q: "L'ESU est-elle payante ?",
        r: "Pas si vous restez connecté à Windows avec un compte Microsoft. Avec un compte local, c'est un achat unique de 30 dollars américains (ou équivalent, taxes en plus), selon la page de Microsoft consultée le 14 octobre 2026.",
      },
      {
        q: "Où trouver les dates officielles ?",
        r: "Sur la page ESU de Microsoft.",
      },
    ],
    liens: ["mon-pc-est-il-compatible-windows-11", "avant-dacheter-un-pc-neuf", "disque-dur-va-lacher-signes"],
  },
  {
    slug: "programmes-au-demarrage-lesquels-desactiver",
    lang: "fr",
    traduction: "startup-programs-which-ones-to-disable",
    title: "Programmes au démarrage Windows 10 et 11 : lesquels désactiver sans risque",
    seoTitle: "Programmes au démarrage Windows 10/11 : lesquels désactiver ?",
    excerpt:
      "Quels programmes au démarrage désactiver sous Windows 10 et 11 sans risque ? Liste complète de ce qu'on peut couper dans le Gestionnaire des tâches.",
    image: { src: "/images/blog/nyctale-programmes-demarrage-fr.jpg", alt: "Programmes au démarrage triés par impact : désactiver les lanceurs de jeux, messageries, mises à jour secondaires et assistants du fabricant ; garder l'antivirus et les pilotes ; chercher le nom d'un élément inconnu avant de décider" },
    date: "2026-10-20",
    updated: "2026-11-10",
    readMin: 5,
    blocks: [
      {
        type: "p",
        text: "Pour accélérer le démarrage, désactivez les programmes de démarrage qui ne servent pas tout de suite : lanceurs de jeux, mises à jour de logiciels, applications de messagerie, assistants des fabricants. Laissez en place l'antivirus, les pilotes et tout ce que vous ne reconnaissez pas tant que vous n'avez pas vérifié. Désactiver n'est pas désinstaller : on peut revenir en arrière.",
      },
      {
        type: "p",
        text: "Plus il y a de programmes au démarrage, plus Windows met de temps à devenir utilisable. Chacun est parfois justifié, souvent superflu. Cet article complète [un PC lent au démarrage](/blog/pc-lent-au-demarrage).",
      },
      { type: "h2", text: "Où voir les programmes de démarrage ?" },
      {
        type: "p",
        text: "Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), puis l'onglet « Applications de démarrage » (« Démarrage » sur Windows 10). Chaque ligne indique le nom, l'éditeur, l'état et l'impact sur le démarrage (élevé, moyen, faible). Trier par impact fait ressortir les plus lourds.",
      },
      {
        type: "p",
        text: "La même liste existe dans Paramètres > Applications > Démarrage, avec un interrupteur par ligne. Dans le Gestionnaire des tâches, un clic droit sur une ligne puis « Désactiver » fait la même chose.",
      },
      { type: "h2", text: "Lesquels désactiver sans risque ?" },
      {
        type: "ul",
        items: [
          "Les lanceurs de jeux et plateformes que vous ouvrez rarement (Steam, Epic Games Launcher, EA App, Battle.net, Ubisoft Connect) : ils pèsent lourd au démarrage et fonctionnent très bien quand vous les lancez à la main.",
          "Les applications de messagerie, musique et visio que vous lancez vous-même (Spotify, Discord, Microsoft Teams, Skype, Zoom, WhatsApp).",
          "Les mises à jour automatiques et assistants de logiciels secondaires (Adobe Acrobat Synchronizer, Creative Cloud, Java Update Scheduler, Google Update, CCleaner).",
          "Les assistants et logiciels du fabricant dont vous n'utilisez pas les fonctions au quotidien (HP Support Assistant, Lenovo Vantage, Dell SupportAssist, MyASUS).",
          "Les synchronisations cloud dont vous n'avez pas besoin dès la première seconde (OneDrive, Dropbox, Google Drive) si vous préférez les ouvrir à la demande.",
        ],
      },
      { type: "h2", text: "Lesquels laisser activés ?" },
      {
        type: "ul",
        items: [
          "L'antivirus et les outils de sécurité (Windows Security notification icon / SecurityHealthSystray).",
          "Les pilotes et utilitaires de matériel essentiels : son (Realtek HD Audio Universal Service), pavé tactile (Synaptics, ELAN), carte graphique (Intel, AMD, NVIDIA).",
          "Tout élément système que vous ne reconnaissez pas : vérifiez toujours la colonne « Éditeur » (Microsoft Corporation, Intel, Realtek) ou cherchez son nom avant de décider.",
        ],
      },
      { type: "h2", text: "Que se passe-t-il si je me trompe ?" },
      {
        type: "p",
        text: "Rien de grave : désactiver un programme de démarrage ne le supprime pas. Il se lancera simplement à la demande, quand vous l'ouvrirez. Si un élément manque, réactivez-le dans la même liste.",
      },
      { type: "h2", text: "Combien de temps gagne-t-on ?" },
      {
        type: "p",
        text: "Cela varie énormément selon la machine et la liste. Mesurez vous-même : redémarrez, notez le temps avant que le PC soit réellement utilisable, désactivez trois éléments lourds, puis recommencez. Nyctale signale le nombre de programmes qui se lancent avec Windows parmi ses contrôles.",
      },
      { type: "h2", text: "Et si le PC reste lent ?" },
      {
        type: "p",
        text: "Les programmes de démarrage ne sont qu'une cause parmi d'autres : voir [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison). Pour les procédures officielles, consultez le [support Microsoft](https://support.microsoft.com).",
      },
      { type: "h2", text: "Conclusion : désactiver avec méthode" },
      {
        type: "p",
        text: "Triez par impact, désactivez ce qui n'est pas indispensable, gardez la sécurité et les pilotes, mesurez le gain. L'analyse gratuite de Nyctale compte vos programmes de démarrage.",
      },
    ],
    faq: [
      {
        q: "Peut-on désactiver tous les programmes de démarrage ?",
        r: "Non : gardez la sécurité et les pilotes essentiels.",
      },
      {
        q: "Désactiver supprime-t-il le programme ?",
        r: "Non, il ne se lance simplement plus au démarrage.",
      },
      {
        q: "Comment savoir si un élément est utile ?",
        r: "Cherchez son nom ; en cas de doute, laissez-le.",
      },
      {
        q: "Le gain est-il garanti ?",
        r: "Non : il dépend de la machine. Mesurez avant et après.",
      },
      {
        q: "Nyctale regarde-t-il cela ?",
        r: "Oui, c'est l'une de ses règles de diagnostic.",
      },
    ],
    liens: ["pc-lent-au-demarrage", "pc-qui-rame-sans-raison", "windows-11-lent-apres-mise-a-jour", "batterie-de-portable-qui-se-vide-vite", "un-antivirus-ralentit-il-vraiment-un-pc", "nettoyer-son-pc-sans-optimiseurs-douteux", "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer", "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment", "pc-neuf-que-faire-en-premier"],
  },
  {
    slug: "memoire-ram-saturee-comment-la-lire",
    lang: "fr",
    traduction: "ram-full-how-to-read-memory-usage",
    title: "Mémoire RAM saturée au repos sous Windows 11 et 10 : comment la lire et que faire",
    seoTitle: "Mémoire RAM saturée sans raison (Windows 10/11) : causes et solutions",
    excerpt:
      "Mémoire RAM saturée à 70-90 % au repos sur Windows 10 ou 11 ? Comment lire le Gestionnaire des tâches (cache, validée) et libérer la mémoire vive.",
    image: { src: "/images/blog/nyctale-memoire-ram-fr.jpg", alt: "Lire la mémoire dans le Gestionnaire des tâches : utilisée (compressée), disponible, validée, en cache ; c'est la mémoire disponible et la lenteur qui comptent, pas le pourcentage" },
    date: "2026-10-23",
    updated: "2026-11-10",
    readMin: 6,
    blocks: [
      {
        type: "p",
        text: "Une mémoire RAM qui paraît saturée au repos sous Windows 11 ou 10 n'est pas toujours un problème : Windows garde volontairement des données en cache dans la RAM libre et les rend dès qu'un programme en a besoin. Le vrai signal, c'est une mémoire disponible qui reste très basse alors que le PC devient lent. Pour le vérifier, ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performances, rubrique Mémoire, puis triez les processus par mémoire pour trouver les gros consommateurs.",
      },
      {
        type: "p",
        text: "La RAM est l'espace de travail de l'ordinateur. Quand elle manque vraiment, Windows compresse des données ou en déplace une partie sur le disque, bien plus lent : tout devient poussif, même si le processeur et le disque vont bien. Mais un pourcentage élevé ne veut pas dire à lui seul qu'elle manque. Cet article explique comment lire chaque chiffre, comment distinguer une mémoire bien utilisée d'une mémoire saturée, et quoi faire dans chaque cas. Si votre PC est lent sans cause évidente, voyez aussi [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison).",
      },
      { type: "h2", text: "Une mémoire « pleine » au repos, est-ce forcément un problème ?" },
      {
        type: "p",
        text: "Non. Une RAM vide ne sert à rien : Windows s'en sert pour garder en mémoire des fichiers et des programmes que vous avez ouverts récemment ou que vous ouvrez souvent, pour les relancer plus vite. Cette mémoire « en cache » apparaît comme occupée, mais elle est libérée instantanément quand une application la réclame. C'est pour cela qu'un PC peut afficher 60 ou 70 % de mémoire occupée sans rien faire, et rester parfaitement fluide.",
      },
      {
        type: "p",
        text: "Le problème commence quand la mémoire réellement disponible devient très faible et que les ralentissements suivent : fenêtres qui mettent du temps à s'afficher, onglets qui se rechargent, disque qui travaille sans arrêt. C'est ce couple « peu de mémoire disponible + lenteur » qu'il faut chercher, pas un pourcentage isolé.",
      },
      { type: "h2", text: "Comment lire la mémoire dans le Gestionnaire des tâches ?" },
      {
        type: "ol",
        items: [
          "Ouvrez le Gestionnaire des tâches avec Ctrl + Maj + Échap (cliquez sur « Plus de détails » s'il s'ouvre en version réduite).",
          "Allez dans l'onglet Performances, puis cliquez sur « Mémoire » : le graphique montre l'utilisation sur la dernière minute.",
          "Sous le graphique, lisez les compteurs ci-dessous, de préférence après quelques minutes au repos, puis pendant votre usage normal.",
          "Revenez à l'onglet Processus et cliquez sur l'en-tête de la colonne Mémoire pour trier du plus gourmand au moins gourmand.",
        ],
      },
      {
        type: "ul",
        items: [
          "En cours d'utilisation (compressée) : la mémoire occupée par les programmes et Windows. Le chiffre entre parenthèses est la part que Windows a compressée pour gagner de la place.",
          "Disponible : ce que Windows peut donner immédiatement à un programme, cache compris. C'est le chiffre le plus parlant : s'il reste confortable, la mémoire n'est pas saturée.",
          "Validée : deux nombres, par exemple 14/20 Go. Le premier est la mémoire que les programmes ont réservée, le second la limite (RAM plus fichier d'échange). Ce n'est pas de la mémoire réellement utilisée en ce moment.",
          "En cache : la mémoire gardée en réserve pour accélérer Windows, libérée dès qu'il le faut.",
        ],
      },
      { type: "h2", text: "La mémoire « validée » dépasse la RAM : le PC utilise-t-il le disque ?" },
      {
        type: "p",
        text: "Pas forcément, et c'est une confusion très fréquente. Beaucoup de programmes réservent plus de mémoire qu'ils n'en utilisent vraiment. Le total « validé » peut donc dépasser la quantité de RAM installée sans que Windows soit en train d'écrire quoi que ce soit sur le disque. Il faut le croiser avec la mémoire disponible et avec l'activité du disque, toujours dans l'onglet Performances.",
      },
      {
        type: "p",
        text: "Nous avons fait l'erreur nous-mêmes : une première version de la règle mémoire de Nyctale lisait trop vite ce chiffre comme un manque de RAM. Sur une vraie machine, elle signalait un manque alors qu'il restait 24 % de mémoire disponible. Elle exige désormais que Windows relise réellement des données depuis le disque avant de conclure. Retenez qu'un chiffre isolé ne fait pas un diagnostic : c'est leur combinaison avec la lenteur ressentie qui compte.",
      },
      { type: "h2", text: "Qui consomme la mémoire quand on ne fait rien ?" },
      {
        type: "p",
        text: "Le premier suspect est presque toujours le navigateur : chaque onglet, chaque extension et chaque application web ouverte en arrière-plan occupe sa part, et une vingtaine d'onglets peut mobiliser plusieurs gigaoctets. Viennent ensuite les messageries et outils de visioconférence restés ouverts, les logiciels de synchronisation de fichiers, les lanceurs de jeux et les utilitaires du fabricant qui se lancent avec Windows.",
      },
      {
        type: "p",
        text: "Beaucoup de ces programmes démarrent tout seuls avec l'ordinateur, ce qui explique une mémoire déjà bien remplie « au repos ». Faire le tri au démarrage règle souvent une bonne partie du problème : voyez [quels programmes de démarrage désactiver sans risque](/blog/programmes-au-demarrage-lesquels-desactiver).",
      },
      { type: "h2", text: "Que faire quand la mémoire sature vraiment ?" },
      {
        type: "ul",
        items: [
          "Fermez les onglets et les applications dont vous ne vous servez pas : c'est la seule action qui rend de la mémoire tout de suite.",
          "Activez l'économie de mémoire du navigateur (l'économiseur de mémoire de Chrome, la mise en veille des onglets d'Edge) : les onglets inactifs libèrent leur mémoire.",
          "Redémarrez : un PC resté allumé des jours, ou mis en veille sans jamais redémarrer, accumule des processus qui ne se ferment plus.",
          "Désactivez les programmes inutiles au démarrage, voir [un PC lent au démarrage](/blog/pc-lent-au-demarrage).",
          "Méfiez-vous des « nettoyeurs de RAM » : vider le cache de force oblige Windows à tout recharger et ralentit plus qu'il n'accélère.",
          "Si la mémoire disponible reste très basse pendant votre usage normal, tous les jours, ajoutez de la mémoire si votre PC le permet.",
        ],
      },
      { type: "h2", text: "Faut-il ajouter de la RAM ou changer de PC ?" },
      {
        type: "p",
        text: "Ajouter de la mémoire est souvent la réparation la plus rentable quand la saturation est réelle et quotidienne. Ce n'est pas possible partout : sur beaucoup de portables fins, la mémoire est soudée à la carte mère. Avant de décider, vérifiez aussi le disque : un manque de RAM sur un disque dur mécanique se voit d'autant plus que le disque est lent, comme l'explique notre article sur [le disque à 100 % sous Windows](/blog/disque-a-100-pourcent-windows).",
      },
      {
        type: "p",
        text: "Changer de PC se justifie plutôt quand la mémoire est soudée et insuffisante, quand le processeur et le disque sont tout aussi anciens, ou quand l'addition des réparations dépasse l'intérêt. Notre article [avant d'acheter un PC neuf](/blog/avant-dacheter-un-pc-neuf) aide à trancher.",
      },
      { type: "h2", text: "Que vérifie Nyctale côté mémoire ?" },
      {
        type: "p",
        text: "Nyctale distingue trois situations : une mémoire vive réellement saturée (il calcule la mémoire disponible en excluant le cache normal de Windows), un ordinateur qui compense sur le disque faute de mémoire vive, et une compression mémoire permanente, cause classique de chauffe quand on n'a « rien fait ». Une règle dédiée repère aussi le navigateur qui occupe une grande part de la mémoire, et vérifie si son économie de mémoire est déjà activée. Pour chaque cas, il explique la cause en clair et propose l'action adaptée.",
      },
      { type: "h2", text: "Conclusion : lire avant d'acheter" },
      {
        type: "p",
        text: "Une mémoire bien remplie au repos est souvent le signe d'un Windows qui travaille bien. Regardez la mémoire disponible et la lenteur ressentie avant le pourcentage, fermez ce qui ne sert pas, faites le tri au démarrage, et n'ajoutez de la RAM que si la saturation est réelle et quotidienne. L'analyse gratuite de Nyctale lit l'état de la mémoire et vous dit si elle est vraiment en cause.",
      },
    ],
    faq: [
      {
        q: "Est-ce normal que ma RAM soit à 70 % sans rien faire ?",
        r: "Souvent oui : Windows garde des données en cache dans la mémoire libre et les libère dès qu'un programme en a besoin. Regardez plutôt la mémoire disponible et la fluidité du PC.",
      },
      {
        q: "Comment voir ma RAM utilisée ?",
        r: "Dans le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performances, rubrique Mémoire ; l'onglet Processus, trié par la colonne Mémoire, montre les plus gourmands.",
      },
      {
        q: "La mémoire validée est plus grande que ma RAM, est-ce grave ?",
        r: "Pas forcément : c'est de la mémoire réservée, pas utilisée. Croisez-la avec la mémoire disponible et l'activité du disque.",
      },
      {
        q: "Les nettoyeurs de RAM sont-ils utiles ?",
        r: "Non : vider le cache de force oblige Windows à tout recharger. Fermer les programmes inutiles est plus efficace.",
      },
      {
        q: "Combien de RAM faut-il ?",
        r: "Cela dépend de vos usages : observez la mémoire disponible pendant une journée normale avant de décider d'en ajouter.",
      },
    ],
    liens: ["pc-qui-rame-sans-raison", "programmes-au-demarrage-lesquels-desactiver", "pc-lent-au-demarrage", "disque-a-100-pourcent-windows", "avant-dacheter-un-pc-neuf"],
  },
  {
    slug: "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter",
    lang: "fr",
    traduction: "before-reformatting-your-pc-what-a-diagnostic-can-save-you",
    title: "Avant de formater son PC : ce qu'une analyse peut vous éviter",
    seoTitle: "Formater son PC lent ? Ce qu'il faut vérifier avant (Windows 10/11)",
    excerpt:
      "Faut-il formater un PC lent ? Les causes de lenteur qui se corrigent sans réinstaller Windows, celles qu'un formatage ne règle pas et comment décider.",
    image: { src: "/images/blog/nyctale-avant-formater-fr.jpg", alt: "Deux colonnes : ce qui se corrige sans formater (programme bloqué, mémoire saturée, disque plein, démarrage chargé, navigateur, fichiers système) et ce qu'un formatage ne règle pas (disque usé, surchauffe, batterie usée, matériel trop juste)" },
    date: "2026-10-27",
    updated: "2026-11-10",
    readMin: 7,
    blocks: [
      {
        type: "p",
        text: "Avant de formater un PC lent, vérifiez d'abord la cause : beaucoup de lenteurs viennent d'un programme qui s'emballe, d'une mémoire saturée, d'un disque presque plein, de trop de programmes au démarrage ou de fichiers système abîmés, et toutes se corrigent sans réinstaller Windows. À l'inverse, un disque en fin de vie, une surchauffe ou un matériel trop ancien reviendront après le formatage. Une analyse de quelques minutes suffit à savoir dans quel cas vous êtes.",
      },
      {
        type: "p",
        text: "Le formatage est tentant parce qu'il promet un PC « comme neuf ». Mais il a un coût : des documents à sauvegarder, des logiciels à réinstaller, des comptes à reconnecter, des réglages à refaire, souvent une soirée entière ou davantage. Et il ne répare rien de matériel. Cet article fait le tri entre ce qu'un formatage règle vraiment, ce qu'il ne règle pas, et ce qu'il faut contrôler avant de décider. Si votre PC ralentit sans raison apparente, commencez par [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison).",
      },
      { type: "h2", text: "Pourquoi le formatage donne-t-il l'impression de tout régler ?" },
      {
        type: "p",
        text: "Parce qu'il remet tout à zéro d'un coup : plus de programmes au démarrage, plus d'extensions accumulées, plus de fichiers temporaires, un disque soudain très libre. Pendant quelques semaines, le PC paraît rapide. Mais si la vraie cause était l'une de ces accumulations, il suffisait de la corriger elle seule. Et si la cause était matérielle, elle revient avec le premier usage un peu lourd.",
      },
      {
        type: "p",
        text: "Il existe aussi un cas où la lenteur vient d'un faux redémarrage. Avec le « démarrage rapide » de Windows, le bouton Arrêter ne vide pas complètement la session du système : un PC éteint chaque soir peut ne pas avoir vraiment redémarré depuis des jours. Un vrai redémarrage (Démarrer > Marche/Arrêt > Redémarrer) règle parfois en une minute ce qu'on pensait régler en formatant.",
      },
      { type: "h2", text: "Quelles causes se corrigent sans formater ?" },
      {
        type: "ul",
        items: [
          "Un programme qui s'emballe : il monopolise le processeur ou la mémoire. Le Gestionnaire des tâches (Ctrl + Maj + Échap), trié par processeur puis par mémoire, le montre en quelques secondes.",
          "Une mémoire saturée : souvent le navigateur ou des applications restées ouvertes ; voyez [comment lire une mémoire RAM saturée](/blog/memoire-ram-saturee-comment-la-lire).",
          "Un disque presque plein : Windows a besoin de place libre pour travailler ; vider la corbeille, les fichiers temporaires et les anciennes mises à jour en rend souvent beaucoup.",
          "Trop de programmes au démarrage : chacun ralentit l'ouverture de session et occupe de la mémoire ; voyez [quels programmes de démarrage désactiver](/blog/programmes-au-demarrage-lesquels-desactiver).",
          "Un navigateur surchargé d'onglets et d'extensions, qui peut à lui seul occuper une grande part de la mémoire.",
          "Des fichiers système abîmés, que Windows sait vérifier et réparer lui-même avec deux commandes ([DISM puis sfc /scannow](/blog/sfc-scannow-et-dism-quel-ordre-lire-le-resultat)).",
        ],
      },
      {
        type: "p",
        text: "Ce dernier cas mérite qu'on s'y arrête, parce qu'il est invisible. Sur le PC de travail qui a servi à concevoir Nyctale, la commande sfc /scannow a trouvé et réparé des fichiers système corrompus. Aucun message n'avait prévenu, seulement des lenteurs et des comportements erratiques : exactement le genre de symptôme qui pousse à formater, alors que Windows sait le réparer gratuitement en 10 à 20 minutes.",
      },
      { type: "h2", text: "Quelles causes un formatage ne règle-t-il pas ?" },
      {
        type: "ul",
        items: [
          "Un disque en fin de vie : formater ne le rajeunit pas, et réinstaller Windows sur un disque qui lâche, c'est risquer de tout perdre une deuxième fois ; voyez [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes).",
          "Une surchauffe : la poussière dans les grilles d'aération ou une pâte thermique usée font chauffer le PC, qui se bride pour se protéger ; un PC encrassé chauffera de nouveau dès le premier jour. Voyez [un ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus).",
          "Une batterie usée sur un portable : elle se décharge vite, et aucun logiciel ne lui rend sa capacité.",
          "Un matériel trop juste pour vos usages : peu de mémoire soudée, un disque dur mécanique, un processeur ancien ; voyez [avant d'acheter un PC neuf](/blog/avant-dacheter-un-pc-neuf).",
        ],
      },
      {
        type: "p",
        text: "Formater ces PC-là, c'est perdre une journée pour retrouver le même problème. Pour la poussière, un dépoussiérage à la bombe d'air sec, appareil éteint et débranché, règle souvent l'essentiel ; un nettoyage complet avec pâte thermique neuve coûte en général 50 à 80 euros chez un réparateur. Pour un disque dur mécanique encore sain mais lent, le remplacer par un SSD change bien plus qu'une réinstallation.",
      },
      { type: "h2", text: "Que contrôler avant de décider ?" },
      {
        type: "ol",
        items: [
          "L'état du disque et l'espace libre : un disque signalé en mauvaise santé passe avant tout le reste (sauvegarde d'abord).",
          "La charge du processeur et de la mémoire au repos : un programme qui tourne alors que vous ne faites rien est une piste immédiate.",
          "Les programmes au démarrage : Paramètres > Applications > Démarrage, avec l'impact de chacun.",
          "Les signes de surchauffe : un ventilateur qui souffle fort au repos, un processeur qui ralentit pour se protéger.",
          "Les plantages et arrêts brutaux récents dans le journal Windows : ils orientent vers le matériel, l'alimentation ou un pilote.",
          "Le dernier vrai redémarrage, démarrage rapide compris.",
        ],
      },
      {
        type: "p",
        text: "Faits à la main, ces contrôles demandent de passer par plusieurs outils. Une analyse les regroupe en une fois. Pour comparer les solutions gratuites, voyez [les meilleurs logiciels gratuits de diagnostic PC](/blog/meilleurs-logiciels-gratuits-diagnostic-pc).",
      },
      { type: "h2", text: "Et si le formatage reste nécessaire ?" },
      {
        type: "p",
        text: "Il l'est parfois : système trop abîmé pour être réparé, infection sérieuse, ou envie de repartir de zéro avant de donner ou revendre le PC. Préparez-le : sauvegardez documents, photos et favoris sur un disque externe ou un espace en ligne, notez vos licences et vérifiez que vous connaissez vos mots de passe, gardez sous la main le site du fabricant pour les pilotes.",
      },
      {
        type: "p",
        text: "Avant le formatage complet, il existe une étape intermédiaire : la réinitialisation de Windows. Dans Paramètres > Système > Récupération > Réinitialiser ce PC, l'option « Conserver mes fichiers » réinstalle Windows en gardant vos documents personnels, mais retire les applications installées et remet les réglages par défaut. C'est moins lourd qu'un formatage, et cela règle les problèmes purement logiciels. Elle ne change rien, elle non plus, à un disque usé ou à une surchauffe.",
      },
      { type: "h2", text: "Que vérifie Nyctale avant que vous décidiez ?" },
      {
        type: "p",
        text: "Nyctale passe en revue 11 règles de diagnostic qui couvrent les deux colonnes de cet article : programme bloqué ou gros consommateur, mémoire saturée ou compensée par le disque, faux redémarrage lié au démarrage rapide, bridage thermique, plantages récents dans le journal Windows, disque plein et état de santé du disque, batterie usée, programmes au démarrage, refroidissement encrassé, navigateur gourmand et fichiers système abîmés. Pour chaque constat, il dit en clair si la cause se corrige par logiciel ou si elle est matérielle, donc si un formatage servirait à quelque chose.",
      },
      {
        type: "p",
        text: "Il ne promet pas qu'une analyse évite toujours le formatage : elle vous dit seulement si la cause est ailleurs. Les réparations qui modifient le système, comme la vérification des fichiers système, ne se lancent qu'avec votre accord.",
      },
      { type: "h2", text: "Conclusion : diagnostiquer avant d'effacer" },
      {
        type: "p",
        text: "Quelques minutes de diagnostic peuvent vous éviter une journée de réinstallation, ou vous éviter de réinstaller sur un disque qui va lâcher. Commencez par un vrai redémarrage, regardez ce qui consomme, faites le tri au démarrage, vérifiez le disque et la chauffe ; ne formatez qu'une fois ces causes écartées. L'[analyse de Nyctale](/) est gratuite ; la première réparation est offerte, et la version complète coûte 24,99 € en achat unique.",
      },
    ],
    faq: [
      {
        q: "Faut-il formater un PC lent ?",
        r: "Pas en premier : beaucoup de lenteurs viennent d'un programme, de la mémoire, du disque plein ou du démarrage, et se corrigent sans réinstaller.",
      },
      {
        q: "Le formatage règle-t-il tout ?",
        r: "Non. Il ne répare ni un disque usé, ni une surchauffe due à la poussière, ni une batterie fatiguée, ni un matériel trop ancien.",
      },
      {
        q: "Que sauvegarder avant de formater ?",
        r: "Documents, photos, favoris du navigateur, licences de logiciels, et vérifier que vous connaissez vos mots de passe.",
      },
      {
        q: "Existe-t-il une option moins lourde ?",
        r: "Oui : Réinitialiser ce PC avec l'option « Conserver mes fichiers », dans Paramètres > Système > Récupération. Les applications installées sont retirées, vos documents restent.",
      },
      {
        q: "Nyctale coûte-t-il quelque chose ?",
        r: "L'analyse est gratuite, la première réparation est offerte, puis la version complète coûte 24,99 € en achat unique, sans abonnement.",
      },
    ],
    liens: ["pc-qui-rame-sans-raison", "memoire-ram-saturee-comment-la-lire", "disque-dur-va-lacher-signes", "avant-dacheter-un-pc-neuf", "meilleurs-logiciels-gratuits-diagnostic-pc", "mises-a-jour-windows-qui-bloquent-ou-echouent", "nettoyer-son-pc-sans-optimiseurs-douteux"],
  },
  {
    slug: "pc-qui-redemarre-tout-seul",
    lang: "fr",
    traduction: "pc-restarts-by-itself",
    title: "PC qui redémarre tout seul sans prévenir : 5 causes et vérifications",
    seoTitle: "PC qui redémarre tout seul sans prévenir : 5 causes et solutions",
    excerpt:
      "Votre PC s'éteint ou redémarre tout seul sous Windows 10/11 ? Comment lire la trace du crash en 2 min (Kernel-Power 41, surchauffe) et corriger la cause.",
    image: { src: "/images/blog/nyctale-pc-redemarre-fr.jpg", alt: "Trois cas à distinguer : redémarrage voulu (mise à jour, message de Windows), arrêt brutal (écran noir, événements 41, 6008 et 1001 dans le journal) et écran bleu masqué par le redémarrage automatique" },
    date: "2026-10-30",
    updated: "2026-12-25",
    readMin: 7,
    blocks: [
      { type: "p", text: "Un PC qui redémarre tout seul a presque toujours une cause identifiable : une mise à jour Windows qui s'installe, une surchauffe, une alimentation ou une batterie qui faiblit, un pilote instable, ou plus rarement un disque ou une mémoire en défaut. La méthode tient en deux temps : savoir d'abord si le redémarrage est voulu par Windows ou s'il s'agit d'un arrêt brutal, puis lire les traces que Windows enregistre à chaque arrêt anormal. Ces traces existent sur tous les PC sous Windows 10 et 11, et elles évitent de changer une pièce au hasard." },
      { type: "p", text: "Réponse rapide : pour savoir pourquoi votre PC a redémarré tout seul sous Windows 10 ou 11, tapez « fiabilité » dans la recherche Windows et ouvrez « Afficher l'historique de fiabilité ». Pour plus de détails, ouvrez l'Observateur d'événements > Journaux Windows > Système et cherchez, à l'heure du redémarrage, l'événement 41 (redémarrage sans arrêt propre), 6008 (arrêt inattendu) ou 1001 (écran bleu, parfois passé inaperçu)." },
      { type: "p", text: "Rien n'est plus pénible qu'un redémarrage au milieu d'un document non enregistré, et la tentation est grande de soupçonner tout de suite le pire. Un redémarrage isolé n'a pourtant souvent rien d'inquiétant ; c'est la répétition qui doit vous faire chercher. Si votre PC affiche aussi un écran bleu avant de redémarrer, lisez en parallèle notre article sur [l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11), qui détaille les codes d'erreur." },
      { type: "h2", text: "Le redémarrage est-il voulu ou brutal ?" },
      { type: "p", text: "Un redémarrage voulu est orchestré par Windows : il suit une mise à jour, une installation de pilote, ou un clic de votre part. Windows ferme les programmes, affiche « Redémarrage » ou « Mise à jour en cours », puis repart. Après une mise à jour, il peut le faire la nuit ou à une heure où vous n'êtes pas devant l'écran, ce qui donne au matin l'impression d'un PC qui a redémarré « tout seul »." },
      { type: "p", text: "Un arrêt brutal ressemble au contraire à une coupure de courant : l'écran devient noir d'un coup, sans message, et le PC redémarre ou reste éteint. Windows n'a pas eu le temps de s'arrêter proprement. Au démarrage suivant, il le constate et l'écrit dans son journal système : l'événement 41 (« Kernel-Power », le système a redémarré sans arrêt propre), l'événement 6008 (« l'arrêt système précédent était inattendu ») et, si un écran bleu a eu lieu, l'événement 1001 qui conserve le code d'erreur." },
      { type: "p", text: "Un détail trompe souvent : par défaut, Windows redémarre automatiquement après une erreur système. L'écran bleu ne reste affiché qu'un instant, voire pas du tout, et vous ne voyez qu'un redémarrage. Si vous soupçonnez ce cas, le journal le dira : un événement 1001 à l'heure du redémarrage signe un écran bleu que vous n'avez pas vu." },
      { type: "h2", text: "Quelles sont les causes les plus fréquentes ?" },
      { type: "h3", text: "1. Une mise à jour Windows" },
      { type: "p", text: "C'est la cause la plus banale et la plus facile à vérifier. Windows Update redémarre en dehors des « heures d'activité » que vous avez définies ; si elles ne correspondent pas à vos horaires réels, le redémarrage tombe au mauvais moment. Rien de grave : c'est un redémarrage voulu, pas une panne." },
      { type: "h3", text: "2. Une surchauffe" },
      { type: "p", text: "Quand le processeur atteint une température dangereuse, il ralentit d'abord pour se protéger, puis le PC se coupe net si cela ne suffit pas. Le signe typique : un arrêt pendant un jeu, un export vidéo ou une longue session, et un ventilateur qui souffle fort même au repos. Sur un PC de plus de trois ou quatre ans, la poussière dans les grilles et une pâte thermique usée en sont la cause la plus courante." },
      { type: "p", text: "Pour savoir si votre PC est concerné, mesurez-le : notre guide sur [les températures normales du processeur et de la carte graphique](/blog/temperature-normale-processeur-carte-graphique) explique comment, et où trouver la limite de votre modèle." },
      { type: "h3", text: "3. Une alimentation ou une batterie qui faiblit" },
      { type: "p", text: "Sur un PC fixe, une alimentation fatiguée ou trop juste lâche quand la demande d'énergie monte, typiquement sous charge graphique. Sur un portable, une batterie usée peut couper la machine bien avant d'afficher 0 %. Une multiprise défaillante ou une coupure de courant produisent exactement les mêmes traces qu'une panne : c'est pourquoi un arrêt brutal seul ne prouve pas une surchauffe." },
      { type: "h3", text: "4. Un pilote ou un logiciel instable" },
      { type: "p", text: "Un pilote de carte graphique, de Wi-Fi ou de stockage défectueux provoque des écrans bleus, donc des redémarrages. Le soupçon devient fort quand les problèmes ont commencé juste après une mise à jour de pilote ou l'installation d'un logiciel qui en ajoute (antivirus, outils de surveillance, logiciels de périphériques)." },
      { type: "h3", text: "5. Un disque ou une mémoire en défaut" },
      { type: "p", text: "Une barrette de mémoire défectueuse ou un disque en fin de vie provoquent des plantages aléatoires, sans lien avec la charge ni avec une mise à jour. C'est la cause la moins fréquente, mais la plus importante à repérer, car elle menace vos données." },
      { type: "h2", text: "Comment trouver la cause, étape par étape ?" },
      { type: "p", text: "Procédez dans cet ordre, du plus simple au plus technique. La plupart du temps, la cause apparaît dès les trois premières étapes." },
      {
        type: "ol",
        items: [
          "Notez le contexte de chaque redémarrage : l'heure, ce que vous faisiez (jeu, vidéo, rien du tout), si le PC était sur batterie ou sur secteur. Un redémarrage toujours sous charge oriente vers la chaleur ou l'alimentation ; au repos, vers un pilote ou le matériel.",
          "Ouvrez Paramètres > Windows Update > Historique des mises à jour. Une mise à jour installée à l'heure du redémarrage explique tout.",
          "Tapez « fiabilité » dans la recherche Windows et ouvrez « Afficher l'historique de fiabilité ». Ce moniteur affiche, jour par jour, les arrêts incorrects et les plantages d'applications, en langage plus lisible que l'Observateur d'événements.",
          "Pour le détail, ouvrez l'Observateur d'événements (clic droit sur Démarrer), puis Journaux Windows > Système, et filtrez sur les identifiants 41, 6008 et 1001. Comparez leurs heures avec vos redémarrages.",
          "Surveillez la chaleur : un ventilateur qui souffle en permanence est un indice, voir [un ventilateur de PC qui tourne à fond](/blog/ventilateur-qui-ne-sarrete-plus).",
          "Si vous soupçonnez un écran bleu caché, désactivez le redémarrage automatique : Panneau de configuration > Système > Paramètres système avancés > Démarrage et récupération, décochez « Redémarrer automatiquement ». Au prochain plantage, l'écran bleu restera affiché avec son code.",
          "Contrôlez enfin le matériel : la santé du disque (voir [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes)) et la mémoire, avec l'outil Diagnostic de mémoire Windows (tapez mdsched dans la recherche).",
        ],
      },
      { type: "p", text: "Un piège à connaître en lisant le journal : un seul arrêt brutal écrit souvent deux ou trois événements à la fois (41 au redémarrage, 6008, et 1001 s'il y a eu un écran bleu). Compter les lignes du journal surestime donc le nombre de plantages. Nyctale a d'ailleurs eu ce défaut dans une première version : un seul incident comptait pour trois et passait pour un problème grave. Il regroupe désormais les événements écrits à moins de dix minutes d'intervalle pour compter des incidents, pas des lignes. Notre page sur le [diagnostic des plantages et de l'événement Kernel-Power 41](/diagnostic-crash-pc) compare cette lecture avec l'Observateur d'événements et les autres outils gratuits." },
      { type: "h2", text: "Que faire selon la cause ?" },
      {
        type: "ul",
        items: [
          "Mise à jour : laissez-la se terminer, puis réglez vos heures d'activité dans Paramètres > Windows Update > Options avancées, pour que les redémarrages tombent quand vous ne travaillez pas.",
          "Surchauffe : dépoussiérez les grilles d'aération avec une bombe à air sec, appareil éteint, débranché, et de préférence dehors. Ne posez pas un portable sur un lit ou un canapé. Si la chauffe persiste, un nettoyage complet avec changement de pâte thermique chez un réparateur coûte en général 50 à 80 euros. Aucun logiciel ne corrige de la poussière.",
          "Pilote : si le problème a commencé après une mise à jour de pilote, ouvrez le Gestionnaire de périphériques, faites un clic droit sur le matériel concerné > Propriétés > Pilote > « Version précédente du pilote ».",
          "Alimentation ou batterie : branchez le PC directement au mur, sans multiprise, et retirez le matériel ajouté récemment. Sur un portable, comparez le comportement sur batterie et sur secteur.",
          "Disque ou mémoire : sauvegardez vos fichiers avant toute autre manipulation, puis faites remplacer la pièce en cause.",
        ],
      },
      { type: "h2", text: "Quand faut-il consulter un professionnel ?" },
      { type: "p", text: "Faites appel à un réparateur si les arrêts brutaux se répètent sans cause trouvée après ces vérifications, si le PC s'éteint dès qu'il travaille un peu malgré un dépoussiérage, si le disque montre des signes de fatigue, ou si l'ordinateur ne redémarre plus du tout. Dans tous les cas, sauvegardez vos données d'abord : c'est la seule action qui ne peut jamais être regrettée. Et si vous hésitez à tout réinstaller, lisez avant [ce qu'une analyse peut éviter avant de formater](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter) : un formatage ne règle ni une surchauffe, ni une alimentation fatiguée." },
      { type: "p", text: "Si votre PC ne redémarre pas mais reste figé, image immobile et souris bloquée, la démarche est différente : voyez [comment savoir si un PC qui freeze a un problème matériel ou logiciel](/blog/pc-qui-freeze-materiel-ou-logiciel)." },
      { type: "h2", text: "Conclusion : lire les traces plutôt que deviner" },
      { type: "p", text: "Windows garde la trace de chaque arrêt anormal ; il suffit de savoir où regarder. L'[analyse de Nyctale](/) le fait pour vous : elle relit le journal système des trente derniers jours, compte les incidents distincts, et traite trois arrêts brutaux ou plus dans le mois comme le signe le plus sérieux de son rapport. Elle croise aussi ces arrêts avec les épisodes où le processeur a dû ralentir pour se protéger de la chaleur : quand les deux coïncident, sans programme bloqué pour l'expliquer, elle désigne le refroidissement plutôt qu'un logiciel. L'analyse est gratuite, la première réparation est offerte, et la version complète coûte 24,99 € en achat unique." },
    ],
    faq: [
      {
        q: "Pourquoi mon PC redémarre-t-il sans prévenir ?",
        r: "Le plus souvent à cause d'une mise à jour Windows, d'une surchauffe, d'une alimentation ou d'une batterie qui faiblit, d'un pilote instable, plus rarement d'un disque ou d'une mémoire en défaut. Le journal de Windows permet de trancher.",
      },
      {
        q: "Comment voir les arrêts inattendus dans Windows ?",
        r: "Le plus simple : tapez « fiabilité » dans la recherche et ouvrez l'historique de fiabilité. Pour le détail, l'Observateur d'événements, journal Système, identifiants 41, 6008 et 1001.",
      },
      {
        q: "Un PC peut-il redémarrer à cause de la chaleur ?",
        r: "Oui. Un processeur trop chaud ralentit d'abord, puis le PC se coupe pour protéger ses composants. Un arrêt sous charge avec un ventilateur bruyant est le signe typique.",
      },
      {
        q: "Pourquoi je ne vois pas l'écran bleu ?",
        r: "Parce que Windows redémarre automatiquement après une erreur système. Décochez « Redémarrer automatiquement » dans Démarrage et récupération pour garder l'écran bleu et son code affichés.",
      },
      {
        q: "Nyctale peut-il trouver la cause ?",
        r: "Son analyse gratuite lit les arrêts anormaux des trente derniers jours, l'état du disque et les signes de surchauffe, et indique en clair la cause la plus probable.",
      },
    ],
    liens: ["temperature-normale-processeur-carte-graphique", "ecran-bleu-windows-11", "ventilateur-qui-ne-sarrete-plus", "disque-dur-va-lacher-signes", "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter", "pc-qui-freeze-materiel-ou-logiciel", "windows-11-plante-au-demarrage", "acheter-un-pc-d-occasion-checklist-de-controle", "observateur-d-evenements-windows-lire-le-journal", "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment"],
  },
  {
    slug: "pc-qui-freeze-materiel-ou-logiciel",
    lang: "fr",
    traduction: "pc-freezes-hardware-or-software",
    title: "PC qui freeze : problème matériel ou logiciel ?",
    seoTitle: "PC qui freeze ou se fige (Windows 10/11) : matériel ou logiciel ?",
    excerpt: "Écran figé, souris bloquée : comment savoir si votre PC freeze à cause d'un logiciel ou d'une panne matérielle (RAM, disque, chauffe) et le débloquer.",
    image: {
      src: "/images/blog/nyctale-pc-freeze-fr.jpg",
      alt: "Trois profils de gel : logiciel probable (toujours avec le même programme, jamais en mode sans échec), chaleur probable (après un moment ou sous charge, ventilateur fort) et matériel probable (au hasard, même au repos, aussi en mode sans échec)"
    },
    date: "2026-11-03",
    readMin: 8,
    blocks: [
      {
        type: "p",
        text: "Un PC qui freeze souffre soit d'un logiciel qui monopolise le processeur, la mémoire ou le disque, soit d'un composant en difficulté : surchauffe, disque fatigué, mémoire défectueuse, pilote instable. Pour trancher, quatre indices suffisent la plupart du temps : le gel est-il total ou limité à une fenêtre, à quel moment arrive-t-il, que dit l'historique de Windows, et le PC fige-t-il encore en mode sans échec ? S'il ne fige jamais en mode sans échec, un programme ou un pilote est en cause ; s'il fige aussi, le matériel devient le suspect principal."
      },
      {
        type: "p",
        text: "Un freeze est plus déroutant qu'un plantage : pas d'écran bleu, pas de message, juste une image immobile et un bouton d'alimentation qu'on finit par maintenir enfoncé. Il laisse pourtant des indices, à condition de les noter au bon moment. Cet article donne une méthode par élimination, du test le plus simple au plus technique. Si votre PC n'est pas figé mais simplement lent, lisez plutôt [pourquoi un PC rame sans raison apparente](/blog/pc-qui-rame-sans-raison)."
      },
      {
        type: "h2",
        text: "Gel, plantage ou lenteur : de quoi parle-t-on ?"
      },
      {
        type: "p",
        text: "Trois situations se ressemblent mais n'ont pas les mêmes causes. Une lenteur, c'est un PC qui répond, mais en retard. Un plantage, c'est un arrêt : écran bleu, écran noir, redémarrage. Un gel, ou freeze, c'est un PC allumé qui ne répond plus du tout, image figée, parfois avec le son qui boucle."
      },
      {
        type: "p",
        text: "La distinction compte, car un gel que l'on interrompt en maintenant le bouton d'alimentation devient, aux yeux de Windows, un arrêt brutal : au démarrage suivant, le journal système enregistre un événement 41 (Kernel-Power). Si vous voyez ces événements s'accumuler, ce ne sont donc pas forcément des plantages, ce peuvent être vos propres redémarrages forcés après un gel. Notre article sur [le PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul) explique comment lire ces traces, et celui sur [l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11) couvre le cas où le gel se termine par une erreur système."
      },
      {
        type: "h2",
        text: "Le PC est-il vraiment figé, ou seulement très occupé ?"
      },
      {
        type: "p",
        text: "Avant de soupçonner une panne, vérifiez que le système est bien bloqué. Un PC saturé peut sembler gelé pendant une ou deux minutes puis repartir : c'est alors une surcharge, pas un gel. Quatre tests rapides, dans l'ordre :"
      },
      {
        type: "ol",
        items: [
          "Attendez deux minutes sans rien toucher. Si le PC repart, il était occupé : un programme, une mise à jour ou un disque surchargé le retenait.",
          "Appuyez sur Ctrl + Maj + Échap pour ouvrir le Gestionnaire des tâches. S'il s'ouvre, Windows tourne encore : regardez quel programme occupe le processeur, la mémoire ou le disque, et fermez-le.",
          "Appuyez sur la touche Verr Num. Si son voyant s'allume et s'éteint, sur la plupart des claviers, le système répond encore au clavier : le blocage vient plutôt de l'affichage ou d'un programme.",
          "Appuyez sur Windows + Ctrl + Maj + B. Ce raccourci relance le pilote graphique : un bip et un écran qui clignote puis revient signent un problème d'affichage, souvent lié au pilote de la carte graphique."
        ]
      },
      {
        type: "p",
        text: "Si une seule application est figée et que le reste répond, le problème est presque toujours logiciel : le programme attend une ressource, boucle ou plante. Windows ajoute alors « Pas de réponse » dans la barre de titre. Si tout est figé, souris comprise, et qu'aucun de ces tests ne répond, la cause est plus profonde : système saturé, disque, mémoire, pilote ou matériel."
      },
      {
        type: "h2",
        text: "Quand le gel arrive-t-il ?"
      },
      {
        type: "p",
        text: "Le moment du gel est l'indice le plus utile, et il ne coûte rien : notez-le pendant une semaine, avec ce que vous faisiez à cet instant."
      },
      {
        type: "h3",
        text: "Toujours avec le même programme"
      },
      {
        type: "p",
        text: "Un jeu, un logiciel de montage, un navigateur précis : le coupable est ce programme, son extension ou le pilote qu'il sollicite le plus, en général celui de la carte graphique. Mettre à jour ou réinstaller le programme est le premier essai."
      },
      {
        type: "h3",
        text: "Après un moment d'utilisation ou sous forte charge"
      },
      {
        type: "p",
        text: "Un PC qui tient vingt minutes puis fige pendant un jeu ou un export vidéo désigne la chaleur, surtout si le ventilateur souffle fort. Le processeur commence par se ralentir pour se protéger, puis le système peut se bloquer ou se couper. Notre article sur [le ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus) aide à faire la part des choses."
      },
      {
        type: "h3",
        text: "Quand beaucoup de choses sont ouvertes"
      },
      {
        type: "p",
        text: "Si les gels arrivent avec de nombreux onglets ou programmes ouverts, la mémoire vive est probablement pleine : Windows se rabat sur le disque, bien plus lent, et tout se fige par moments. Voyez [comment lire une mémoire RAM saturée](/blog/memoire-ram-saturee-comment-la-lire)."
      },
      {
        type: "h3",
        text: "Au hasard, même au repos"
      },
      {
        type: "p",
        text: "Un gel sans lien avec ce que vous faites, y compris PC inactif, oriente vers le matériel : disque en fin de vie, barrette de mémoire défectueuse, alimentation instable. C'est le cas le moins fréquent, mais celui qui mérite le plus d'attention, car vos données peuvent être en jeu."
      },
      {
        type: "h3",
        text: "Depuis une mise à jour précise"
      },
      {
        type: "p",
        text: "Si les gels ont commencé juste après une mise à jour de Windows, d'un pilote ou l'installation d'un logiciel, la coïncidence est un indice fort : revenez en arrière avant de chercher plus loin."
      },
      {
        type: "h2",
        text: "Où Windows garde-t-il la trace des gels ?"
      },
      {
        type: "p",
        text: "Un gel ne laisse pas de message à l'écran, mais il laisse souvent des traces dans les journaux, à condition de les lire juste après."
      },
      {
        type: "ul",
        items: [
          "L'historique de fiabilité : tapez « fiabilité » dans la recherche Windows et ouvrez « Afficher l'historique de fiabilité ». Il affiche jour par jour les applications qui ont cessé de répondre, les arrêts incorrects et les pannes matérielles. Un même programme qui revient tous les jours est un suspect sérieux.",
          "L'Observateur d'événements, journal Application : l'événement 1002 (« Application Hang ») nomme le programme qui ne répondait plus.",
          "L'Observateur d'événements, journal Système : des avertissements répétés de la source « disk » (événement 153, opération d'entrée-sortie réessayée) ou du contrôleur de stockage (événement 129, réinitialisation) au moment des gels désignent le disque ou sa connexion.",
          "Les événements 41 au redémarrage confirment seulement que le PC a été coupé sans arrêt propre, ce qui arrive aussi quand vous forcez l'extinction après un gel."
        ]
      },
      {
        type: "p",
        text: "Comparez les heures de ces événements avec vos notes. Un programme qui apparaît à chaque gel oriente vers le logiciel ; des erreurs de disque à chaque gel orientent vers le matériel ; aucune trace du tout, avec des gels au hasard, fait plutôt penser à la mémoire ou à l'alimentation."
      },
      {
        type: "h2",
        text: "Comment isoler la cause : logiciel ou matériel ?"
      },
      {
        type: "p",
        text: "Si les indices ne suffisent pas, procédez par élimination, du plus simple au plus technique."
      },
      {
        type: "ol",
        items: [
          "Démarrez en mode sans échec : Paramètres > Système > Récupération > Démarrage avancé > Redémarrer maintenant, puis Dépannage > Options avancées > Paramètres > Redémarrer, et touche 4. Windows ne charge alors que l'essentiel. Utilisez le PC ainsi aussi longtemps qu'il le faut pour qu'un gel se produise normalement.",
          "Si le PC ne fige jamais en mode sans échec, le fautif est un pilote ou un programme chargé au démarrage. Faites un démarrage minimal : tapez msconfig, onglet Services, cochez « Masquer tous les services Microsoft », puis « Désactiver tout », et désactivez les programmes de l'onglet Démarrage du Gestionnaire des tâches. Réactivez-les ensuite par petits groupes pour trouver le coupable. Notre guide des [programmes au démarrage à désactiver](/blog/programmes-au-demarrage-lesquels-desactiver) aide à trier.",
          "Si le PC fige aussi en mode sans échec, le matériel devient le suspect principal. Testez la mémoire avec l'outil Diagnostic de mémoire Windows (tapez mdsched dans la recherche) : il redémarre le PC et vérifie la mémoire avant Windows.",
          "Vérifiez la santé du disque et sauvegardez vos fichiers avant tout autre test : voir [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes).",
          "Débranchez le matériel ajouté récemment (clé USB, disque externe, carte) et, sur un PC fixe, branchez-le directement au mur, sans multiprise."
        ]
      },
      {
        type: "h2",
        text: "Que faire selon la réponse ?"
      },
      {
        type: "ul",
        items: [
          "Programme en cause : mettez-le à jour ou réinstallez-le, désactivez ses extensions, et limitez les programmes lancés au démarrage.",
          "Pilote en cause : si le problème a commencé après une mise à jour, Gestionnaire de périphériques, clic droit sur le matériel > Propriétés > Pilote > « Version précédente du pilote ». Sinon, installez la version du fabricant.",
          "Mémoire vive saturée : fermez les onglets et programmes inutiles ; si cela revient sans cesse, ajouter de la mémoire règle le problème durablement.",
          "Chaleur : dépoussiérez les grilles d'aération avec une bombe à air sec, appareil éteint et débranché, et ne posez pas un portable sur un lit ou un canapé. Si la chauffe persiste, un nettoyage avec changement de pâte thermique chez un réparateur coûte en général 50 à 80 euros. Aucun logiciel ne corrige de la poussière.",
          "Disque ou mémoire défectueux : sauvegardez immédiatement, puis faites remplacer la pièce. Avant de tout réinstaller, lisez [ce qu'une analyse peut éviter avant de formater](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter) : un formatage ne répare ni un disque fatigué, ni une surchauffe."
        ]
      },
      {
        type: "h2",
        text: "Conclusion : un gel se diagnostique par élimination"
      },
      {
        type: "p",
        text: "Un freeze ne donne pas sa cause, mais le moment où il arrive, les journaux de Windows et le test du mode sans échec suffisent presque toujours à choisir entre logiciel, chaleur et matériel. L'[analyse de Nyctale](/) ne voit pas le gel lui-même, puisqu'elle ne tourne pas pendant qu'il se produit ; elle lit en revanche la liste des suspects : programmes qui occupent un cœur du processeur sans raison, mémoire vive saturée ou compensée sur le disque, épisodes où le processeur a dû se ralentir à cause de la chaleur ces deux dernières semaines, arrêts brutaux du dernier mois, disque presque plein ou signalé en mauvaise santé par Windows. L'analyse est gratuite, la première réparation est offerte, et la version complète coûte 24,99 € en achat unique."
      },
      { type: "p", text: "Si le gel arrive après un moment d'utilisation, vérifiez la chaleur : [comment savoir si son PC chauffe trop](/blog/temperature-normale-processeur-carte-graphique) donne la méthode de mesure, au repos puis en charge." }
    ],
    faq: [
      {
        q: "Pourquoi mon PC freeze-t-il ?",
        r: "Le plus souvent à cause d'un programme ou d'un pilote qui bloque le système, d'une mémoire vive saturée ou d'une surchauffe, plus rarement d'un disque, d'une barrette de mémoire ou d'une alimentation en défaut."
      },
      {
        q: "Comment savoir si le problème est matériel ?",
        r: "Si le PC fige aussi en mode sans échec, ou au hasard même au repos, le matériel devient le suspect principal. Testez alors la mémoire avec mdsched et vérifiez la santé du disque."
      },
      {
        q: "Un disque peut-il figer tout l'ordinateur ?",
        r: "Oui. Un disque qui peine à lire ou à écrire bloque Windows en attendant ses réponses. Des avertissements de la source « disk » dans le journal Système au moment des gels le confirment."
      },
      {
        q: "Faut-il forcer l'extinction quand le PC est figé ?",
        r: "Seulement en dernier recours, après avoir attendu deux minutes et essayé Ctrl + Maj + Échap. Une extinction forcée peut faire perdre le travail en cours et apparaît ensuite comme un arrêt brutal (événement 41)."
      },
      {
        q: "Que lit Nyctale ?",
        r: "Son analyse gratuite lit les programmes qui s'emballent, la mémoire vive, le bridage thermique, les arrêts brutaux et la santé du disque, puis indique en clair la cause la plus probable."
      }
    ],
    liens: [
      "bruits-du-pc-ce-que-signifie-chaque-bruit",
      "temperature-normale-processeur-carte-graphique",
      "pc-qui-redemarre-tout-seul",
      "memoire-ram-saturee-comment-la-lire",
      "disque-dur-va-lacher-signes",
      "ventilateur-qui-ne-sarrete-plus",
      "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante"
    ]
  },
  {
    slug: "temperature-normale-processeur-carte-graphique",
    lang: "fr",
    traduction: "normal-cpu-gpu-temperatures",
    title: "Comment savoir si son PC chauffe trop : températures normales du processeur et de la carte graphique",
    seoTitle: "Température normale CPU et GPU : votre PC chauffe-t-il trop ?",
    excerpt: "Votre PC chauffe-t-il trop ? Comment mesurer la température CPU et GPU au repos et en charge, repérer le bridage thermique et refroidir l'ordinateur.",
    image: {
      src: "/images/blog/nyctale-temperature-pc-fr.jpg",
      alt: "Trois niveaux : normal (ventilateur qui monte sous charge puis redescend), à surveiller (ventilateur fort au repos, PC qui ralentit sous charge) et à traiter (extinctions sous charge, artefacts à l'écran)"
    },
    date: "2026-11-06",
    updated: "2026-11-26",
    readMin: 9,
    blocks: [
      {
        type: "p",
        text: "Il n'existe pas de température normale universelle : elle dépend du modèle de processeur ou de carte graphique, de la charge et de la ventilation. Pour savoir si votre PC chauffe trop, mesurez au repos puis en charge, comparez à la limite indiquée par le fabricant pour votre modèle exact, et surveillez le comportement de la machine : ventilateur à fond au repos, ralentissements sous charge, arrêts brutaux."
      },
      {
        type: "p",
        text: "Les tableaux qui circulent sur Internet donnent des fourchettes précises, mais elles ne se recoupent pas d'un site à l'autre, et ce qui est banal pour un portable fin serait anormal dans une tour bien ventilée. Plutôt qu'un chiffre à retenir, voici une méthode, et la façon de lire ce qu'elle vous donne."
      },
      {
        type: "h2",
        text: "Existe-t-il une température normale pour un PC ?"
      },
      {
        type: "p",
        text: "Non, pas une seule. Un processeur passe en quelques secondes d'une température tranquille à une température élevée dès qu'on lui demande un effort : c'est son fonctionnement ordinaire, et le ventilateur est là pour suivre. La valeur que vous lisez dépend aussi de la pièce où vous êtes, du boîtier, de l'âge de la machine et de la façon dont le fabricant a réglé le refroidissement."
      },
      {
        type: "p",
        text: "Le seul repère solide est la limite du fabricant, et elle varie elle aussi. Intel indique par exemple que la température de jonction maximale change selon le produit et se situe en général [entre 100 et 110 °C](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html). Attention à ce que ce chiffre signifie : c'est le seuil où les protections se déclenchent, pas une température de croisière à viser, ni la preuve qu'une valeur un peu en dessous est saine."
      },
      {
        type: "p",
        text: "La bonne question n'est donc pas « combien de degrés ? », mais « à quel moment, et que fait la machine à ce moment-là ? ». Une température haute pendant un rendu vidéo qui redescend ensuite n'a rien à voir avec une température haute alors que rien ne tourne."
      },
      {
        type: "h2",
        text: "Quelles températures rencontre-t-on en général ?"
      },
      {
        type: "p",
        text: "Pour vous repérer, voici des ordres de grandeur couramment observés sur des PC en bon état. Ce sont des repères indicatifs, pas des garanties : ils ne remplacent pas la limite de votre modèle exact, et un portable fin monte plus haut qu'une tour bien ventilée."
      },
      {
        type: "ul",
        items: [
          "Processeur au repos : souvent entre 30 et 50 °C, parfois un peu plus sur un portable.",
          "Processeur en charge (jeu, export vidéo) : couramment entre 60 et 85 °C. Une température qui reste au-dessus de 90 °C pendant de longues minutes mérite qu'on regarde le refroidissement, même si la limite du fabricant est plus haute.",
          "Carte graphique au repos : souvent entre 30 et 50 °C.",
          "Carte graphique en jeu : couramment entre 65 et 85 °C selon le modèle et le boîtier.",
          "Quel que soit le chiffre : une température qui retombe après l'effort et un ventilateur qui se calme sont bon signe ; une chaleur qui reste haute au repos ne l'est pas."
        ]
      },
      {
        type: "h2",
        text: "Comment mesurer la température du processeur et de la carte graphique ?"
      },
      {
        type: "p",
        text: "Il vous faut un utilitaire qui lit les capteurs. HWiNFO, présenté dans notre [sélection de logiciels de diagnostic gratuits](/blog/meilleurs-logiciels-gratuits-diagnostic-pc), affiche le processeur et la carte graphique. Pour la carte graphique seule, le Gestionnaire des tâches (onglet Performance, rubrique GPU) indique aussi la température sur beaucoup de PC équipés d'une carte dédiée. La mesure ne présente aucun risque : ces outils se contentent de lire."
      },
      {
        type: "ol",
        items: [
          "Attendez cinq à dix minutes après le démarrage : Windows travaille souvent en arrière-plan juste après l'allumage, et la mesure serait faussée.",
          "Fermez vos programmes et notez la température au repos, avec le bruit du ventilateur.",
          "Lancez ce que vous faites d'habitude quand le PC peine : un jeu, un export vidéo, une longue session de travail. Laissez tourner au moins un quart d'heure, car la chaleur s'accumule.",
          "Notez la valeur stabilisée plutôt qu'un pic d'une seconde, et regardez la fréquence du processeur : si elle chute alors que la tâche continue, c'est un indice important.",
          "Arrêtez la tâche et observez : la température doit redescendre et le ventilateur doit se calmer en quelques minutes."
        ]
      },
      {
        type: "p",
        text: "Refaites la mesure sur le PC posé à sa place habituelle. Un portable testé sur un bureau puis utilisé sur un canapé ne donne pas du tout les mêmes chiffres."
      },
      {
        type: "h2",
        text: "Comment savoir si la valeur mesurée est inquiétante ?"
      },
      {
        type: "p",
        text: "Cherchez d'abord le nom exact de votre composant, affiché par votre utilitaire ou dans le Gestionnaire des tâches, puis sa fiche sur le site du fabricant : Intel ou AMD pour le processeur, le fabricant de la puce ou de la carte pour le graphique. Le terme à repérer est la température maximale de fonctionnement, parfois notée Tjunction ou Tjmax. Comparez ensuite votre mesure à cette limite, et lisez-la avec le comportement :"
      },
      {
        type: "ul",
        items: [
          "Nettement sous la limite en charge, et retour au calme ensuite : tout va bien, même si le chiffre vous semble élevé.",
          "Proche de la limite en charge, mais sans perte de vitesse : à surveiller. Certains processeurs récents et les portables fins sont réglés pour monter haut, et cela ne prouve pas une panne.",
          "Proche de la limite avec une fréquence qui s'effondre : le PC se bride. Vous perdez des performances, et le refroidissement ne suit pas.",
          "Température qui reste haute au repos, ventilateur qui souffle alors que rien ne tourne : c'est le signe le plus parlant, quel que soit le chiffre exact."
        ]
      },
      {
        type: "h2",
        text: "Qu'est-ce que le bridage thermique ?"
      },
      {
        type: "p",
        text: "Un processeur dispose de [deux protections, selon Intel](https://www.intel.com/content/www/us/en/support/articles/000005597/processors.html) : le bridage, puis l'arrêt automatique. Quand la puce chauffe trop, elle réduit d'abord sa puissance pour rester à une température sûre : le PC ralentit, sans le moindre message d'erreur. C'est pour cela qu'une machine peut devenir lente sous charge sans que rien ne semble « planter ». Si le bridage ne suffit pas, le PC se coupe net."
      },
      {
        type: "p",
        text: "Windows garde une trace de ces épisodes : l'événement 37 de la source Kernel-Processor-Power, dans le journal Système. Mais il ne faut pas le lire trop vite. Il dit seulement que le processeur a été limité, et la chaleur n'est pas la seule raison possible : une limite de puissance, la batterie ou un profil du fabricant produisent le même événement."
      },
      {
        type: "p",
        text: "Nous nous sommes fait avoir. Sur le PC qui a servi à calibrer Nyctale, la première version de la règle concluait à de la poussière. En regardant de près les 12 événements de la période, 8 tombaient dans les dix minutes suivant un démarrage, et les 4 autres signalaient une limite continue de 33 à 48 heures, autrement dit un plafond de puissance permanent. Aucun n'était un coup de chaleur."
      },
      {
        type: "h2",
        text: "Que peut vérifier Nyctale, et que ne voit-il pas ?"
      },
      {
        type: "p",
        text: "Soyons clairs : Nyctale ne lit aucune température. Il n'utilise ni capteur ni pilote. Son analyse gratuite lit le journal de Windows sur 14 jours et écarte ce qui trompe : les limitations au démarrage, celles sur batterie, où brider est voulu, et les plafonds permanents d'une heure ou plus. Il lui faut ensuite au moins trois vrais épisodes pour signaler que le PC se ralentit afin de ne pas surchauffer."
      },
      {
        type: "p",
        text: "Il croise ce résultat avec ce qui tourne au même moment. Si la machine se bride alors qu'elle est peu chargée et qu'aucun programme bloqué n'explique la chaleur, Nyctale conclut que le problème vient très probablement du refroidissement, et dit qu'aucun logiciel ne pourra le corriger. Si un programme est en cause, il vous envoie d'abord vers lui. Il relève aussi un processeur qui tourne sous 60 % de sa vitesse normale, ce qui peut venir de la chaleur ou d'un mode d'économie d'énergie trop strict."
      },
      {
        type: "p",
        text: "Sa limite : cette lecture concerne le processeur. Pour la carte graphique, seule une mesure avec un utilitaire vous renseignera."
      },
      {
        type: "h2",
        text: "Que faire quand la température monte ?"
      },
      {
        type: "p",
        text: "Allez du plus simple au plus coûteux, en remesurant après chaque étape :"
      },
      {
        type: "ol",
        items: [
          "Cherchez un programme qui s'emballe : dans le Gestionnaire des tâches, triez par processeur. C'est la cause la plus rapide à régler, comme l'explique notre guide sur [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison).",
          "Dégagez l'aération : un portable posé sur un lit, un canapé ou un coussin a ses entrées d'air bouchées. Mettez-le sur une surface dure.",
          "Dépoussiérez les grilles avec une bombe à air sec, appareil éteint et débranché, de préférence à l'extérieur. Vérifiez aussi que le ventilateur tourne : notre article sur [un ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus) détaille les causes.",
          "Vérifiez le mode d'alimentation : Équilibré suffit au quotidien et chauffe moins que les modes de performance maximale.",
          "En jeu, limitez le nombre d'images par seconde : la carte graphique cesse de travailler plus que nécessaire.",
          "Si la chauffe persiste sur une machine de plusieurs années, la pâte thermique est probablement usée. Un nettoyage complet avec changement de pâte chez un réparateur coûte généralement 50 à 80 €."
        ]
      },
      {
        type: "p",
        text: "Méfiez-vous de tout programme qui promet de refroidir votre PC : si la cause est la poussière ou la pâte thermique, aucun logiciel n'y changera rien."
      },
      {
        type: "h2",
        text: "Quand faut-il s'inquiéter vraiment ?"
      },
      {
        type: "p",
        text: "Trois signes demandent d'agir sans attendre. Le PC s'éteint ou [redémarre tout seul](/blog/pc-qui-redemarre-tout-seul) pendant un effort : la protection finale s'est sans doute déclenchée, surtout si le ventilateur soufflait fort juste avant. Il [se fige](/blog/pc-qui-freeze-materiel-ou-logiciel) au bout d'un moment d'utilisation. Ou des artefacts apparaissent à l'écran sous charge (taches, formes colorées, lignes), ce qui oriente vers la carte graphique."
      },
      {
        type: "p",
        text: "Dans ces cas, arrêtez les tâches lourdes, sauvegardez vos fichiers importants et faites vérifier la machine si les gestes ci-dessus n'y changent rien. Gardez en tête qu'un arrêt brutal seul ne prouve pas une surchauffe : une coupure de courant, un bouton maintenu ou une batterie vide donnent le même résultat. C'est l'association avec le bridage ou la charge qui compte."
      },
      {
        type: "h2",
        text: "Conclusion : une méthode plutôt qu'un chiffre"
      },
      {
        type: "p",
        text: "Mesurez au repos et en charge, comparez à la fiche de votre modèle, observez ce que fait la machine. Si vous voulez savoir sans outil technique si votre processeur s'est bridé ces deux dernières semaines, l'[analyse gratuite de Nyctale](/) lit ces épisodes dans le journal de Windows et vous dit si le refroidissement est en cause."
      }
    ],
    faq: [
      {
        q: "Quelle est la température normale d'un processeur ?",
        r: "Il n'y a pas de valeur unique : elle dépend du modèle, de la charge et du refroidissement. Comparez votre mesure à la température maximale indiquée sur la fiche de votre modèle, et regardez surtout si la température redescend après l'effort."
      },
      {
        q: "Quelle température est normale en jeu ?",
        r: "Couramment 60 à 85 °C pour le processeur et 65 à 85 °C pour la carte graphique, selon le modèle et le boîtier. C'est un repère indicatif : regardez surtout si la température se stabilise et si la fréquence reste stable."
      },
      {
        q: "Quelle température est normale au repos ?",
        r: "Souvent 30 à 50 °C pour le processeur comme pour la carte graphique, un peu plus sur un portable. Une chaleur qui reste haute au repos, avec un ventilateur qui souffle, est le signe à prendre au sérieux."
      },
      {
        q: "Pourquoi mon PC ralentit-il quand il chauffe ?",
        r: "La puce réduit sa puissance pour rester à une température sûre : c'est le bridage thermique. Le PC devient lent sans afficher d'erreur."
      },
      {
        q: "Comment mesurer la température de son PC sans risque ?",
        r: "Avec un utilitaire de lecture des capteurs comme HWiNFO, au repos puis après au moins un quart d'heure de charge. Ces outils ne modifient rien."
      },
      {
        q: "Faut-il changer la pâte thermique ?",
        r: "Seulement si le PC chauffe encore après un bon dépoussiérage, le plus souvent sur une machine de plusieurs années. Un réparateur le fait généralement pour 50 à 80 € avec le nettoyage complet."
      },
      {
        q: "Nyctale affiche-t-il la température du PC ?",
        r: "Non. Il ne lit pas les capteurs de température. Il lit dans le journal de Windows les épisodes où le processeur a été limité, écarte les faux signaux et croise le résultat avec la charge de la machine."
      }
    ],
    liens: [
      "bruits-du-pc-ce-que-signifie-chaque-bruit",
      "ventilateur-qui-ne-sarrete-plus",
      "pc-qui-redemarre-tout-seul",
      "pc-qui-freeze-materiel-ou-logiciel",
      "pc-qui-rame-sans-raison", "batterie-de-portable-qui-se-vide-vite"]
  },
  {
    slug: "bruits-du-pc-ce-que-signifie-chaque-bruit",
    lang: "fr",
    traduction: "pc-noises-what-each-sound-means",
    title: "Bruits du PC : ce que signifie chaque bruit (disque, ventilateur, coil whine)",
    seoTitle: "Bruit bizarre du PC : clic, souffle, sifflement, que faire ?",
    excerpt: "Cliquetis, souffle, frottement, sifflement aigu ou bips : identifier le composant qui fait du bruit, juger la gravité et savoir quand sauvegarder en urgence.",
    image: {
      src: "/images/blog/nyctale-bruits-pc-fr.jpg",
      alt: "Trois niveaux de gravité des bruits du PC : normal (souffle qui monte sous charge, petits grattements du disque dur pendant une lecture), à surveiller (souffle fort au repos, frottement ou cliquetis du ventilateur, sifflement aigu en jeu) et à traiter tout de suite (clics répétés du disque, claquement ou odeur de brûlé, bips et PC qui ne démarre pas)"
    },
    date: "2026-11-10",
    readMin: 9,
    blocks: [
      { type: "p", text: "Des clics répétés qui viennent du disque dur sont le bruit le plus grave : sauvegardez vos données tout de suite. Un souffle qui monte puis redescend avec l'activité est normal ; s'il reste fort au repos, un programme ou la poussière fait chauffer la machine. Un sifflement aigu qui change avec la charge, surtout en jeu, est le plus souvent du « coil whine » : gênant, rarement dangereux. Avant de vous inquiéter, localisez la source et notez quand le bruit apparaît." },
      { type: "p", text: "Un ordinateur n'est jamais tout à fait silencieux, et un bruit nouveau inquiète d'autant plus qu'on ne sait pas d'où il vient. Ce guide vous aide à trier : comment localiser un bruit, ce que signifie chaque famille de sons (disque, ventilateur, sifflement, vibration, bips), lesquels exigent d'agir immédiatement, et ce qu'un logiciel de diagnostic peut confirmer ou non. Pour un ventilateur qui ne se calme jamais, voyez aussi [le guide du ventilateur de PC qui tourne en permanence](/blog/ventilateur-qui-ne-sarrete-plus)." },
      { type: "h2", text: "Comment localiser un bruit d'ordinateur ?" },
      { type: "p", text: "Un même bruit peut venir de plusieurs composants. Deux questions suffisent souvent à trancher : où est-il, et quand apparaît-il ?" },
      { type: "ol", items: [
        "Écoutez au repos, quelques minutes après le démarrage, puis pendant une tâche lourde (jeu, export vidéo, copie de gros fichiers). Un bruit qui suit la charge vient d'un ventilateur ou d'un sifflement électronique ; un bruit qui suit les lectures de fichiers vient du disque.",
        "Approchez l'oreille des zones du boîtier : la façade et les baies pour le disque dur, le dessus et l'arrière pour les ventilateurs du processeur et du boîtier, la carte graphique au milieu, l'alimentation en haut ou en bas à l'arrière. Sur un portable, écoutez près des grilles d'aération.",
        "Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Processus, et regardez les colonnes Processeur et Disque au moment où le bruit apparaît : un pic qui coïncide est un excellent indice.",
        "Notez le moment exact : au démarrage seulement, à la mise en veille, en jeu, en permanence. Si possible, enregistrez le bruit avec votre téléphone ; un réparateur l'identifiera plus vite.",
      ] },
      { type: "p", text: "Ne bloquez jamais un ventilateur avec le doigt ou un objet pour « tester » : vous risquez de casser une pale ou de faire chauffer la machine. Éteindre l'ordinateur et regarder s'il y a un câble ou de la poussière dans un ventilateur est plus sûr." },
      { type: "h2", text: "Le disque dur fait des clics ou gratte : est-ce grave ?" },
      { type: "p", text: "Tout dépend du type de clic. Un disque dur mécanique contient des plateaux qui tournent et une tête de lecture qui se déplace. Des petits grattements discrets pendant qu'il lit ou écrit sont normaux : c'est la tête qui se positionne. Un clic un peu plus net à l'extinction ou à la mise en veille, quand la tête se range, l'est aussi. Le fabricant Seagate détaille ces bruits sur sa page [d'identification des bruits de disque dur](https://www.seagate.com/fr/fr/support/kb/identifying-hard-drive-sounds-and-determining-what-they-mean/)." },
      { type: "p", text: "Ce qui doit alerter, c'est un bruit nouveau et régulier : un clic sec qui se répète toutes les quelques secondes, un grincement ou un frottement métallique, un disque qui démarre, s'arrête et redémarre en boucle, parfois avec un PC qui se fige au même moment. Ces symptômes signalent souvent une défaillance mécanique en cours." },
      { type: "ul", items: [
        "Sauvegardez immédiatement vos fichiers importants sur un autre support (disque externe, clé, stockage en ligne), en commençant par ce qui est irremplaçable : photos, documents.",
        "Utilisez le disque le moins possible ensuite : pas de défragmentation, pas de vérifications répétées, pas de gros transferts inutiles.",
        "Si les données sont précieuses et que le disque ne se lit plus, éteignez-le et confiez-le à un service de récupération plutôt que d'insister.",
      ] },
      { type: "p", text: "Un SSD, lui, n'a aucune pièce mobile : il ne fait pas de bruit, même quand il est en fin de vie. Un clic sur un PC équipé uniquement d'un SSD vient donc d'ailleurs, le plus souvent d'un ventilateur. L'absence de bruit ne prouve pas non plus qu'un SSD va bien : pour connaître l'état réel d'un disque, lisez [les signes d'un disque dur qui va lâcher et le test SMART](/blog/disque-dur-va-lacher-signes)." },
      { type: "h2", text: "Souffle, ronflement ou frottement : que dit le ventilateur ?" },
      { type: "p", text: "Le ventilateur produit plusieurs bruits différents, qui n'ont pas la même signification." },
      { type: "h3", text: "Un souffle qui monte puis redescend" },
      { type: "p", text: "C'est le fonctionnement normal : le processeur ou la carte graphique chauffe pendant un effort, le ventilateur accélère, puis ralentit quand la charge baisse. Rien à faire." },
      { type: "h3", text: "Un souffle fort au repos" },
      { type: "p", text: "Si le ventilateur souffle fort alors que vous ne faites rien, le processeur chauffe quand même. Deux causes dominent : un programme qui tourne en boucle en arrière-plan, ou une évacuation de la chaleur qui se fait mal (poussière dans les grilles, portable posé sur un lit ou un canapé, pâte thermique usée sur une machine de plusieurs années). Le Gestionnaire des tâches permet de trancher en quelques secondes. Si aucun programme n'explique la chaleur, un dépoussiérage s'impose ; chez un réparateur, un nettoyage complet avec changement de pâte thermique coûte généralement 50 à 80 euros. Pour aller plus loin, voyez [comment savoir si votre PC chauffe trop](/blog/temperature-normale-processeur-carte-graphique)." },
      { type: "h3", text: "Un frottement, un cliquetis rythmique ou un bruit irrégulier" },
      { type: "p", text: "Un ventilateur qui frotte, claque à chaque tour ou fait un bruit qui varie sans lien avec la charge a un problème mécanique : un câble qui touche les pales, de la poussière accumulée, un roulement usé. Éteignez, débranchez, regardez : écarter un câble ou dépoussiérer règle souvent le problème. Un roulement usé, reconnaissable à un ronflement grave ou à un grincement au démarrage qui s'atténue en chauffant, se règle par le remplacement du ventilateur, une pièce peu coûteuse sur un PC fixe. Ne tardez pas : un ventilateur qui ralentit ou s'arrête laisse la machine chauffer." },
      { type: "h2", text: "Un sifflement aigu ou un grésillement : faut-il s'inquiéter ?" },
      { type: "p", text: "Un sifflement aigu, parfois proche d'un grésillement, dont la hauteur change avec l'activité est en général du « coil whine ». Il vient des bobines des circuits d'alimentation, le plus souvent sur la carte graphique ou dans le bloc d'alimentation, qui vibrent légèrement selon le courant qui les traverse. Il est typique des jeux et des menus de jeu, où la carte graphique calcule des centaines d'images par seconde." },
      { type: "p", text: "Ce bruit est gênant mais n'est généralement pas le signe d'une panne. Son intensité varie d'un exemplaire à l'autre du même modèle. Pour le réduire, limitez la fréquence d'images (synchronisation verticale ou limiteur d'images dans le jeu ou le pilote graphique) : le sifflement baisse souvent nettement dans les menus. S'il est insupportable sur un produit neuf, la garantie du vendeur est la seule vraie solution." },
      { type: "p", text: "Exception importante : un claquement électrique sec, un grésillement accompagné d'une odeur de brûlé ou de plastique chaud, ou de la fumée ne sont pas du coil whine. Éteignez l'ordinateur, débranchez-le et ne le rallumez pas avant une vérification, en particulier du bloc d'alimentation." },
      { type: "h2", text: "Bourdonnement, vibration ou bips : comment trier le reste ?" },
      { type: "h3", text: "Un bourdonnement grave ou une vibration" },
      { type: "p", text: "Il vient souvent d'une pièce qui vibre plutôt que d'un composant malade : une vis desserrée, un panneau latéral mal fixé, un disque dur mal vissé dans sa baie, un lecteur optique qui tourne, ou un boîtier posé sur une surface qui résonne. Appuyez doucement sur le panneau pendant que le bruit est là : s'il s'arrête, resserrez les vis ou posez le PC sur une surface plus stable." },
      { type: "h3", text: "Des bips au démarrage" },
      { type: "p", text: "Des bips émis par la carte mère au démarrage sont des codes d'erreur : ils signalent un problème détecté avant même le lancement de Windows, souvent la mémoire vive ou la carte graphique. Leur signification dépend du fabricant de la carte mère ou de l'ordinateur : comptez les bips (longs et courts) et cherchez-les dans la documentation de votre modèle. Un bip unique et bref, suivi d'un démarrage normal, est en revanche le signal habituel que tout va bien sur certaines machines." },
      { type: "h3", text: "Quel bruit justifie une action immédiate ?" },
      { type: "ul", items: [
        "Clics répétés, grincement ou démarrages en boucle du disque dur : sauvegarde immédiate.",
        "Claquement électrique, odeur de brûlé ou fumée : éteindre et débrancher.",
        "Bips au démarrage avec un PC qui ne démarre pas : documentation de la carte mère ou réparateur.",
        "Ventilateur qui frotte, ralentit ou s'arrête : à traiter rapidement, avant que la chaleur ne provoque des ralentissements ou des arrêts.",
      ] },
      { type: "p", text: "Le reste, souffle au repos, sifflement en jeu ou vibration, peut attendre un nettoyage ou un réglage, à condition de surveiller que la situation ne s'aggrave pas." },
      { type: "h2", text: "Ce qu'un logiciel peut vérifier, et ce qu'il ne peut pas" },
      { type: "p", text: "Aucun logiciel n'entend votre PC. Nyctale non plus : il n'utilise pas le micro et ne lit aucun capteur de température. Il peut en revanche confirmer ou écarter les causes qui se cachent derrière un bruit, à partir de ce que Windows enregistre déjà :" },
      { type: "ul", items: [
        "Pour le disque : il lit l'état de santé que Windows rapporte pour chaque disque et le signale s'il passe en « Avertissement » ou « Défectueux ». Un état « Inconnu », fréquent sur les boîtiers USB, n'est pas traité comme une panne.",
        "Pour le ventilateur au repos : il repère un composant de Windows ou un programme qui occupe le processeur en boucle, la cause la plus fréquente d'un souffle permanent.",
        "Pour la chaleur : il compte, dans le journal de Windows, les épisodes où le processeur a dû se ralentir pour se protéger sur les 14 derniers jours, et les croise avec les arrêts brutaux. Si aucun programme n'explique cette chauffe, il conclut à un problème de refroidissement et vous le dit franchement : aucun logiciel ne remplace un dépoussiérage.",
      ] },
      { type: "p", text: "Un clic de disque dur avec un état de santé encore « Correct » reste un signal à prendre au sérieux : l'état de santé ne prévient pas toujours avant la panne. Dans le doute, sauvegardez d'abord, analysez ensuite. Si le bruit s'accompagne de gels ou de redémarrages, lisez aussi [PC qui freeze : matériel ou logiciel ?](/blog/pc-qui-freeze-materiel-ou-logiciel) et [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "h2", text: "Conclusion : écouter, localiser, trier" },
      { type: "p", text: "Un bruit de PC se juge à sa source et à son moment d'apparition. Le disque dur qui clique passe avant tout le reste : sauvegarde d'abord. Le ventilateur raconte presque toujours une histoire de chaleur, logicielle ou physique. Le sifflement aigu est le plus souvent une gêne, pas une panne, et les vibrations se règlent avec un tournevis. Pour vérifier en quelques secondes l'état de vos disques et ce qui fait chauffer votre machine, [l'analyse gratuite de Nyctale](/) lit ces signaux sans rien modifier." },
    ],
    faq: [
      { q: "Mon disque dur fait des clics, que faire ?", r: "Si ce sont des clics réguliers, nouveaux, ou un grincement, sauvegardez immédiatement vos fichiers importants puis utilisez le disque le moins possible. Les petits grattements discrets pendant une lecture sont normaux." },
      { q: "Pourquoi mon ventilateur souffle fort alors que je ne fais rien ?", r: "Parce que le processeur chauffe quand même : un programme tourne en boucle en arrière-plan, ou la chaleur s'évacue mal à cause de la poussière ou d'une aération bouchée. Le Gestionnaire des tâches permet de faire la différence." },
      { q: "Qu'est-ce que le coil whine ?", r: "Un sifflement aigu produit par les bobines des circuits d'alimentation, surtout sur la carte graphique ou l'alimentation, qui varie avec la charge. Gênant mais généralement sans danger ; limiter la fréquence d'images le réduit souvent." },
      { q: "Un SSD fait-il du bruit avant de tomber en panne ?", r: "Non. Un SSD n'a pas de pièce mobile et reste silencieux, même en fin de vie. Il faut lire son état de santé pour savoir s'il faiblit." },
      { q: "Que signifient les bips au démarrage ?", r: "Ce sont des codes d'erreur de la carte mère, souvent liés à la mémoire vive ou à la carte graphique. Leur signification dépend du fabricant : consultez la documentation de votre modèle." },
    ],
    liens: ["disque-dur-va-lacher-signes", "ventilateur-qui-ne-sarrete-plus", "temperature-normale-processeur-carte-graphique", "pc-qui-freeze-materiel-ou-logiciel"]
  },
  {
    slug: "batterie-de-portable-qui-se-vide-vite",
    lang: "fr",
    traduction: "laptop-battery-draining-fast",
    title: "Batterie de portable qui se vide vite : diagnostic et solutions",
    seoTitle: "Batterie de portable qui se vide vite : usure ou réglage ?",
    excerpt: "Usure, programmes gourmands, mode d'alimentation, luminosité : comment distinguer une batterie fatiguée d'un réglage à corriger, avec le rapport de batterie de Windows.",
    date: "2026-11-13",
    readMin: 8,
    blocks: [
      { type: "p", text: "Une batterie qui se vide vite vient soit de l'usure (sa capacité a baissé), soit de réglages et de programmes qui consomment trop. Pour trancher, générez le rapport de batterie de Windows : il compare la capacité d'origine à la capacité actuelle à pleine charge. Si l'écart est faible, le problème est logiciel et vous pouvez agir ; s'il est grand, aucun réglage ne rendra à la batterie ce qu'elle a perdu." },
      { type: "p", text: "Avant d'acheter une batterie neuve, vérifiez donc ce qui se passe réellement. Beaucoup de portables « à bout de souffle » ont surtout un écran trop lumineux, un programme qui tourne en fond ou un mode d'alimentation mal choisi. Cet article explique comment mesurer l'usure, quoi régler dans l'ordre, et ce que Nyctale lit (et ne lit pas) sur une batterie." },
      { type: "h2", text: "Comment mesurer l'usure de la batterie ?" },
      { type: "p", text: "Windows sait produire un rapport détaillé. Ouvrez une invite de commandes et tapez « powercfg /batteryreport » : la commande crée un fichier HTML, par défaut dans votre dossier utilisateur, sous le nom battery-report.html. Le paramètre /output permet de choisir un autre emplacement, ce qui évite qu'un nouveau rapport n'écrase le précédent. Ouvrez-le dans votre navigateur." },
      { type: "p", text: "Dans la section des batteries installées, deux lignes comptent : « Design capacity » (la capacité d'origine) et « Full charge capacity » (la capacité réelle à pleine charge), libellées dans la langue de Windows. Le rapport indique aussi l'historique d'utilisation et des estimations d'autonomie, plus riches après quelques jours d'usage normal." },
      { type: "p", text: "L'usure se calcule ainsi : 100 × (1 − capacité à pleine charge ÷ capacité d'origine). Une batterie dont la capacité à pleine charge est de 60 % de la capacité d'origine est donc usée à 40 %. Une capacité réduite indique une usure, mais ne prouve pas à elle seule qu'il faille remplacer la batterie : tout dépend de l'autonomie dont vous avez besoin." },
      { type: "h2", text: "Que lit Nyctale sur la batterie ?" },
      { type: "p", text: "Sur un portable, l'analyse gratuite de Nyctale calcule cette même usure à partir des données de la batterie que lit Windows. Elle signale une batterie usée à partir de 40 % d'usure, c'est-à-dire quand il ne reste plus que 60 % de la capacité d'origine ; ce seuil est un choix de l'outil, pas une norme du constructeur. Le constat est classé « rien d'urgent » : si l'autonomie vous gêne, une batterie neuve règle le problème." },
      { type: "p", text: "Quand Windows ne publie pas le détail d'usure (cela arrive sur des batteries très dégradées), Nyctale se rabat sur l'état général de la batterie. Si Windows la signale à un niveau anormalement faible ou critique, Nyctale le dit : c'est souvent le signe d'une batterie en fin de vie, surtout si l'ordinateur s'éteint quelques minutes après avoir débranché le câble. Sur un ordinateur fixe, cette règle ne s'applique pas." },
      { type: "p", text: "Nyctale ne mesure pas, en revanche, la consommation de chaque programme sur batterie. Pour savoir ce qui vide la batterie, ses constats sur le processeur et sur les programmes au démarrage donnent des pistes, mais l'affichage de l'utilisation de la batterie par application dans les Paramètres de Windows (Système > Alimentation, selon la version) reste le bon outil." },
      { type: "h2", text: "Quelles sont les causes logicielles ?" },
      { type: "h3", text: "Un programme qui travaille en permanence" },
      { type: "p", text: "Un programme bloqué ou trop actif qui occupe le processeur en continu empêche la machine de se mettre au repos, et la batterie le paie. Le Gestionnaire des tâches (Ctrl + Maj + Échap) montre ce qui occupe le processeur. Un ventilateur qui souffle sans raison apparente est un bon indice : voyez [un ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus)." },
      { type: "h3", text: "Trop de programmes au démarrage" },
      { type: "p", text: "Chaque programme lancé au démarrage reste en mémoire et se réveille régulièrement. Désactiver ceux dont vous n'avez pas besoin allège aussi le démarrage : voyez [quels programmes désactiver au démarrage](/blog/programmes-au-demarrage-lesquels-desactiver) et [un PC lent au démarrage](/blog/pc-lent-au-demarrage)." },
      { type: "h3", text: "Un mode d'alimentation mal choisi" },
      { type: "p", text: "Windows propose des modes d'alimentation, dans Paramètres > Système > Alimentation, ligne « Mode d'alimentation ». Le plus économe, « Meilleure efficacité énergétique », prolonge l'autonomie mais bride les performances ; un mode plus performant consomme davantage. Le bon choix dépend de ce que vous faites : traitement de texte ou montage vidéo." },
      { type: "h3", text: "Écran, connexions et synchronisations" },
      { type: "p", text: "L'écran est souvent le premier poste de consommation d'un portable : baisser la luminosité est le réglage qui rapporte le plus. Wi-Fi, Bluetooth et synchronisations permanentes pèsent moins, mais s'additionnent." },
      { type: "h2", text: "Que régler en priorité, dans quel ordre ?" },
      { type: "ol", items: [
        "Baissez la luminosité de l'écran : c'est le gain le plus net.",
        "Ouvrez le Gestionnaire des tâches et repérez un programme qui occupe le processeur sans raison ; fermez-le ou désinstallez-le.",
        "Choisissez un mode d'alimentation adapté à ce que vous faites quand vous êtes sur batterie.",
        "Désactivez au démarrage les programmes inutiles.",
        "Coupez le Bluetooth et le Wi-Fi quand vous n'en avez pas besoin.",
        "Installez les mises à jour des pilotes et du BIOS proposées par le fabricant de votre portable : elles corrigent parfois des problèmes de consommation.",
      ] },
      { type: "p", text: "Attention aux modes extrêmes : un mode très économe peut ralentir nettement le PC. Si votre processeur tourne bien en dessous de sa vitesse normale, Nyctale le signale et propose, avec votre accord uniquement, de repasser en mode d'alimentation équilibré ; il ne change rien sans confirmation, car cela se paie en autonomie sur un portable. Pour un PC qui ralentit sans cause évidente, voyez aussi [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison)." },
      { type: "h2", text: "Pourquoi la batterie se vide-t-elle même quand le PC est éteint ?" },
      { type: "p", text: "Un portable éteint ou en veille peut perdre quelques points de charge en quelques jours : c'est normal, la batterie se décharge naturellement et certaines fonctions restent alimentées. Si la perte est importante, deux pistes. D'abord, la veille et la veille prolongée : un PC mis en veille avec des applications actives peut se réveiller et consommer. Ensuite, le démarrage rapide de Windows, qui ne coupe pas tout à fait la machine : sur certains modèles, le désactiver arrête la décharge. Consultez le support de votre fabricant pour votre modèle précis." },
      { type: "h2", text: "Comment préserver la batterie sur la durée ?" },
      { type: "p", text: "Évitez la chaleur : une batterie qui chauffe s'use plus vite, et un portable posé sur un lit ou un canapé étouffe son ventilateur (voyez [les températures normales d'un processeur](/blog/temperature-normale-processeur-carte-graphique)). Évitez de la laisser descendre à zéro de façon répétée. Beaucoup de fabricants proposent une fonction de limitation de charge, pratique si le portable reste branché des semaines ; ses réglages varient selon les marques, consultez la documentation du vôtre." },
      { type: "h2", text: "Quand faut-il remplacer la batterie ?" },
      { type: "p", text: "Quand le rapport montre une capacité très réduite et que l'autonomie ne suffit plus malgré les réglages précédents, ou quand le portable s'éteint peu après avoir été débranché. Vérifiez si la batterie est remplaçable sur votre modèle : sur certains portables elle est vissée et accessible, sur d'autres collée à l'intérieur, et le remplacement mieux vaut alors le confier à un professionnel. Si vous hésitez entre réparer et changer de machine, lisez [avant d'acheter un PC neuf](/blog/avant-dacheter-un-pc-neuf)." },
      { type: "h2", text: "Conclusion : mesurer avant de remplacer" },
      { type: "p", text: "Le rapport de batterie tranche entre usure et réglage : comparez la capacité à pleine charge à la capacité d'origine, puis agissez dans l'ordre (luminosité, programmes, mode d'alimentation, démarrage). Si la batterie est vraiment fatiguée, ce sera la seule vraie solution. Pour savoir en 19 secondes si votre portable a une batterie usée, un processeur qui travaille sans raison ou trop de programmes au démarrage, [l'analyse gratuite de Nyctale](/) lit ces signaux sans rien modifier." },
    ],
    faq: [
      { q: "Comment savoir si ma batterie est usée ?", r: "Générez le rapport avec la commande powercfg /batteryreport, puis comparez la capacité d'origine à la capacité à pleine charge. Plus l'écart est grand, plus la batterie est usée." },
      { q: "Un logiciel peut-il vider ma batterie ?", r: "Oui : un programme qui occupe le processeur en continu, trop de programmes au démarrage, un mode d'alimentation gourmand ou un écran très lumineux." },
      { q: "Quand remplacer la batterie ?", r: "Quand la capacité est très réduite et que l'autonomie ne suffit plus malgré les réglages, ou quand le portable s'éteint peu après avoir été débranché." },
      { q: "Le mode économie d'énergie ralentit-il le PC ?", r: "Parfois : le mode le plus économe limite les performances. Choisissez le mode selon ce que vous faites." },
      { q: "Nyctale lit-il la batterie ?", r: "Oui, sur un portable : il calcule l'usure et signale une batterie usée à partir de 40 %. Il ne mesure pas la consommation de chaque programme." },
    ],
    liens: ["wifi-lent-sur-pc-est-ce-le-pc-ou-la-box", "pc-qui-rame-sans-raison", "programmes-au-demarrage-lesquels-desactiver", "temperature-normale-processeur-carte-graphique", "avant-dacheter-un-pc-neuf", "acheter-un-pc-d-occasion-checklist-de-controle"]
  },
  {
    slug: "mises-a-jour-windows-qui-bloquent-ou-echouent",
    lang: "fr",
    traduction: "windows-updates-stuck-or-failing",
    title: "Mises à jour Windows qui bloquent ou échouent : que faire",
    seoTitle: "Mise à jour Windows bloquée ou en échec : que faire ?",
    excerpt: "Mise à jour bloquée à 0 %, erreur au redémarrage, retour en arrière : les vérifications simples, l'historique des mises à jour, puis DISM et sfc, dans le bon ordre.",
    image: { src: "/images/blog/nyctale-mises-a-jour-windows-fr.jpg", alt: "Cinq étapes, du moins invasif au plus lourd, pour une mise à jour Windows qui bloque : patienter, vérifier espace disque et connexion, lire l'historique et le code d'erreur, lancer l'utilitaire de résolution des problèmes, puis DISM suivi de sfc /scannow. Une sauvegarde avant d'insister." },
    date: "2026-11-17",
    readMin: 8,
    blocks: [
      { type: "p", text: "Quand une mise à jour Windows bloque ou échoue, commencez par le plus simple : patientez, vérifiez l'espace libre sur le disque et la connexion, redémarrez, puis lancez l'utilitaire de résolution des problèmes de Windows Update. Si l'échec se répète, réparez les fichiers système avec DISM puis sfc /scannow. Et sauvegardez vos documents avant d'insister." },
      { type: "p", text: "Les mises à jour sont indispensables à la sécurité, mais quand l'une d'elles se bloque, elle bloque le PC avec elle. Voici un ordre de vérification, du moins invasif au plus lourd, pour ne pas aggraver les choses en bricolant. Si le PC ralentit après une mise à jour qui s'est bien installée, c'est un autre sujet : lisez plutôt [Windows 11 lent après une mise à jour](/blog/windows-11-lent-apres-mise-a-jour)." },
      { type: "h2", text: "La mise à jour est-elle vraiment bloquée ?" },
      { type: "p", text: "Une mise à jour peut rester longtemps au même pourcentage sans être figée : la progression affichée n'est pas linéaire, et les grosses mises à jour de Windows sont les plus lentes. Comptez au moins une heure avant de conclure à un blocage. Ce délai est un repère de bon sens, pas une règle de Microsoft." },
      { type: "p", text: "Un indice utile : si, depuis longtemps, le pourcentage ne bouge plus et que l'activité du disque est nulle, le blocage est probable. Ce n'est qu'un indice. Éteindre le PC en pleine installation peut laisser Windows dans un état à réparer : ne le faites qu'en dernier recours, après avoir sauvegardé ce qui compte." },
      { type: "h2", text: "Quelles vérifications simples faire d'abord ?" },
      { type: "ul", items: [
        "L'espace libre sur le disque système : une mise à jour a besoin de place pour télécharger, décompresser et conserver de quoi revenir en arrière. Nyctale classe un disque « presque plein » sous 10 % d'espace libre et « à surveiller » sous 18 % ; ce sont ses propres seuils, pas des exigences de Microsoft.",
        "La connexion réseau : un Wi-Fi qui décroche en plein téléchargement suffit à faire échouer l'opération. Si votre connexion est lente sur le PC seulement, voyez [Wi-Fi lent sur PC : est-ce le PC ou la box ?](/blog/wifi-lent-sur-pc-est-ce-le-pc-ou-la-box).",
        "Les périphériques inutiles : débranchez clés USB, disques externes, imprimantes et adaptateurs le temps de la mise à jour.",
        "Un redémarrage normal, puis une nouvelle recherche de mises à jour : beaucoup d'échecs ne se reproduisent pas au second essai.",
      ] },
      { type: "h2", text: "Comment retrouver le message d'erreur exact ?" },
      { type: "p", text: "Dans les paramètres de Windows, la rubrique Windows Update propose un historique des mises à jour. Il liste ce qui s'est installé et ce qui a échoué, avec le nom de la mise à jour (souvent un numéro commençant par KB) et, selon les cas, un code d'erreur. Recopiez-le tel quel : c'est ce qui permet de ne pas chercher à l'aveugle. Les libellés exacts des menus varient d'une version de Windows à l'autre." },
      { type: "p", text: "Cherchez ensuite ce code, avec le nom de la mise à jour, sur le [support Microsoft](https://support.microsoft.com/windows). Un même code peut avoir plusieurs causes ; ne suivez pas un tutoriel qui demande de supprimer des dossiers système sans savoir pourquoi." },
      { type: "h2", text: "Quel outil de Windows lancer en premier ?" },
      { type: "p", text: "Windows intègre un utilitaire de résolution des problèmes de Windows Update. Dans les paramètres, il se trouve dans la rubrique de dépannage, parmi les autres utilitaires de résolution des problèmes (le chemin exact dépend de votre version). Il détecte et corrige les blocages courants et ne touche à rien d'important : c'est l'étape la plus sûre. Lancez-le, laissez-le terminer, redémarrez, puis relancez la recherche de mises à jour." },
      { type: "h2", text: "Comment réparer les fichiers système de Windows ?" },
      { type: "p", text: "Si l'échec persiste, les fichiers de Windows eux-mêmes peuvent être abîmés. Faites un clic droit sur le bouton Démarrer, ouvrez le Terminal en administrateur, puis lancez les deux commandes dans cet ordre, en attendant la fin de la première avant de taper la seconde :" },
      { type: "ol", items: [
        "DISM /Online /Cleanup-Image /RestoreHealth : répare la réserve de pièces de rechange de Windows",
        "sfc /scannow : vérifie les fichiers système et remplace ceux qui sont endommagés à partir de cette réserve",
      ] },
      { type: "p", text: "Comptez 10 à 20 minutes pendant lesquelles l'ordinateur travaille seul, puis redémarrez. C'est l'ordre que Nyctale propose lui aussi : réparer d'abord la réserve, ensuite les fichiers. Sans administrateur, ces commandes ne peuvent pas réparer. Pour comprendre leur réponse, voyez [comment lire le résultat de sfc et DISM](/blog/sfc-scannow-et-dism-quel-ordre-lire-le-resultat)." },
      { type: "p", text: "Nyctale contrôle ce point en lecture seule, sans rien réparer par lui-même : avec les droits d'administrateur, il relit l'état de l'image Windows déjà constaté par Windows et cherche dans le journal de maintenance la trace de fichiers qu'il n'a pas su réparer. Il ne parle que sur preuve : il n'affirme jamais que tout va bien, car cette lecture peut ne rien voir. S'il trouve un problème que Windows sait réparer seul, il peut lancer la réparation avec votre confirmation. Si Windows ne sait pas remplacer ses fichiers, la réparation dépasse quelques clics : il conseille alors un réparateur ou une réinstallation de Windows en conservant vos fichiers, après sauvegarde. En revanche, Nyctale ne lit ni l'historique de Windows Update ni les codes d'erreur : il ne vous dira pas quelle mise à jour a échoué." },
      { type: "h2", text: "Que faire si Windows revient en arrière ?" },
      { type: "p", text: "Windows annule parfois une mise à jour qui échoue : le PC redémarre sur la version précédente. Ce n'est pas grave en soi, c'est même le comportement prévu pour ne pas vous laisser avec un système à moitié installé. Notez le message affiché, consultez l'historique des mises à jour, libérez de l'espace, vérifiez les fichiers système avec DISM et sfc, puis réessayez." },
      { type: "p", text: "Si la même mise à jour échoue plusieurs fois avec la même erreur, inutile de la relancer à l'identique : cherchez la cause. Parfois, un correctif publié plus tard règle le problème sans aucune action de votre part." },
      { type: "h2", text: "Quand arrêter de bricoler et demander de l'aide ?" },
      { type: "p", text: "Arrêtez-vous si le PC ne démarre plus normalement ou plante en boucle : voyez alors [l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11) et [le PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul). Un disque en mauvais état peut aussi faire échouer l'écriture des mises à jour : vérifiez [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes). Sauvegardez avant toute opération lourde, et gardez à l'esprit que [formater n'est pas le premier recours](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter)." },
      { type: "h2", text: "Conclusion : patience, espace libre, puis outils" },
      { type: "p", text: "Dans la plupart des cas, de la place sur le disque, une connexion stable et l'utilitaire de dépannage suffisent. Quand ce n'est pas le cas, DISM puis sfc règlent une bonne part des fichiers abîmés. Pour savoir en quelques secondes si votre disque est trop plein ou si des fichiers système sont endommagés, [l'analyse gratuite de Nyctale](/) les contrôle sans rien modifier." },
    ],
    faq: [
      { q: "Pourquoi ma mise à jour Windows est-elle bloquée ?", r: "Les causes fréquentes sont un disque trop plein, une connexion instable, un fichier système abîmé ou simplement une installation longue. Commencez par patienter, puis vérifiez l'espace libre et lisez l'historique des mises à jour pour trouver le code d'erreur." },
      { q: "Combien de temps attendre avant de conclure à un blocage ?", r: "Au moins une heure, sans éteindre le PC en pleine installation. Si le pourcentage ne bouge plus et que le disque est inactif depuis longtemps, le blocage est probable." },
      { q: "Dans quel ordre lancer DISM et sfc ?", r: "DISM /Online /Cleanup-Image /RestoreHealth d'abord, sfc /scannow ensuite, dans un Terminal ouvert en administrateur. C'est aussi l'ordre que propose Nyctale." },
      { q: "Windows est revenu à l'ancienne version : est-ce grave ?", r: "Non, c'est le comportement prévu quand une mise à jour échoue. Notez le message, libérez de l'espace, vérifiez les fichiers système, puis réessayez." },
      { q: "Nyctale détecte-t-il une mise à jour qui a échoué ?", r: "Non : il ne lit pas l'historique de Windows Update. Il contrôle l'espace libre du disque et, avec les droits d'administrateur, l'état des fichiers système de Windows, deux causes fréquentes d'échec." },
    ],
    liens: ["wifi-lent-sur-pc-est-ce-le-pc-ou-la-box", "windows-11-lent-apres-mise-a-jour", "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter", "disque-dur-va-lacher-signes", "ecran-bleu-windows-11", "sfc-scannow-et-dism-quel-ordre-lire-le-resultat", "svchost-exe-c-est-quoi-processeur-eleve"]
  },
  {
    slug: "wifi-lent-sur-pc-est-ce-le-pc-ou-la-box",
    lang: "fr",
    traduction: "slow-wifi-on-pc-is-it-the-pc-or-the-router",
    title: "Wi-Fi lent sur PC : est-ce le PC ou la box ?",
    seoTitle: "Wi-Fi lent sur PC mais pas sur le téléphone : PC ou box ?",
    excerpt: "Trois tests pour savoir si la lenteur vient de votre PC, du Wi-Fi ou de la box : comparer avec un autre appareil, passer en câble, tester à côté de la box. Puis quoi vérifier sur le PC.",
    image: { src: "/images/blog/nyctale-wifi-lent-pc-ou-box-fr.jpg", alt: "Trois tests pour localiser un Wi-Fi lent : un autre appareil est-il rapide au même endroit ? Le PC est-il rapide en câble ? Est-il rapide à côté de la box ? Selon les réponses : le PC, le Wi-Fi et la portée, ou la box et la ligne." },
    date: "2026-11-20",
    readMin: 8,
    blocks: [
      { type: "p", text: "Pour savoir si un Wi-Fi lent vient du PC ou de la box, faites trois tests : comparez avec un autre appareil au même endroit, branchez le PC en câble réseau, puis testez à un mètre de la box. Si les autres appareils sont rapides et le PC seul est lent, la cause est sur le PC (pilote, carte Wi-Fi, activité en arrière-plan). Si tout le monde est lent, regardez la box, la portée ou la ligne." },
      { type: "p", text: "Une connexion lente met tout le monde en cause : le PC, le Wi-Fi, la box, le fournisseur d'accès. Plutôt que de tout redémarrer au hasard, procédez par comparaison : chaque test élimine un suspect. Cet article donne l'ordre des tests, ce qu'il faut vérifier sur le PC quand il est le seul en cause, et ce que Nyctale peut (et ne peut pas) vous dire, car il ne mesure pas le réseau." },
      { type: "h2", text: "Comment mesurer le débit sans se tromper ?" },
      { type: "p", text: "Utilisez un test de débit en ligne, toujours le même, et faites-le deux ou trois fois de suite : un seul test peut tomber pendant une mise à jour ou une sauvegarde. Pendant la mesure, fermez les téléchargements en cours et mettez en pause les synchronisations (OneDrive, Dropbox, sauvegardes)." },
      { type: "p", text: "Attention aux unités. Les abonnements et les tests de débit parlent en mégabits par seconde (Mbit/s), alors que le navigateur et l'Explorateur affichent souvent des mégaoctets par seconde (Mo/s). Un octet vaut huit bits : un téléchargement à 12 Mo/s correspond à environ 100 Mbit/s. Beaucoup de « connexions lentes » sont en fait une simple confusion entre les deux." },
      { type: "h2", text: "Test 1 : le PC est-il le seul appareil lent ?" },
      { type: "p", text: "Mesurez le débit sur un téléphone ou un autre ordinateur, au même endroit et au même moment, connecté au même réseau Wi-Fi. C'est aussi le premier conseil de Microsoft : si le réseau fonctionne bien sur un autre appareil, le problème vient probablement du PC." },
      { type: "ul", items: [
        "L'autre appareil est nettement plus rapide : le problème est propre à votre PC (carte Wi-Fi, pilote, réglage, programme en arrière-plan). Passez directement à la section sur le PC.",
        "Les deux sont lents : la cause est plus générale (Wi-Fi, box, ligne). Continuez avec les tests 2 et 3.",
      ] },
      { type: "h2", text: "Test 2 : en câble, le débit revient-il ?" },
      { type: "p", text: "Un câble réseau branché directement sur la box élimine le Wi-Fi de l'équation. Si votre portable n'a pas de prise réseau, un adaptateur USB vers Ethernet fait l'affaire ; à défaut, faites le test sur un autre ordinateur qui en a une." },
      { type: "ul", items: [
        "Rapide en câble, lent en Wi-Fi : le problème est le Wi-Fi lui-même (distance, murs, interférences, bande de fréquence, pilote de la carte Wi-Fi).",
        "Lent même en câble : regardez la box, la ligne ou l'abonnement. Si un autre ordinateur est rapide sur le même câble, revenez au PC.",
      ] },
      { type: "h2", text: "Test 3 : est-il rapide à côté de la box ?" },
      { type: "p", text: "Refaites la mesure en Wi-Fi à un mètre de la box. Si le débit est bon à côté et mauvais dans la pièce où vous travaillez, c'est une question de portée et d'obstacles : murs épais, étages, box enfermée dans un meuble. Dégagez la box, rapprochez le poste, ou envisagez un répéteur ou un système Wi-Fi maillé." },
      { type: "p", text: "La bande de fréquence compte aussi. Beaucoup de box émettent en 2,4 GHz et en 5 GHz, parfois sous deux noms de réseau différents. La bande 5 GHz offre en général plus de débit mais porte moins loin et traverse moins bien les murs ; la 2,4 GHz porte plus loin mais plus lentement. Microsoft conseille d'essayer l'autre bande quand la connexion pose problème. Si votre PC ne voit pas le réseau 5 GHz alors que votre téléphone le voit, sa carte Wi-Fi ne gère peut-être pas cette bande, ou elle est désactivée dans les propriétés avancées du pilote." },
      { type: "h2", text: "Si le PC est seul en cause, que vérifier ?" },
      { type: "h3", text: "Ce qui utilise la connexion en arrière-plan" },
      { type: "p", text: "Une mise à jour Windows, une synchronisation OneDrive ou une sauvegarde dans le nuage peuvent occuper toute la bande passante sans que rien ne s'affiche. Le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performances, montre le débit de la carte Wi-Fi ; le Moniteur de ressources (tapez « resmon » dans le menu Démarrer), onglet Réseau, détaille ce que chaque programme envoie et reçoit. Si une mise à jour s'éternise, voyez [les mises à jour Windows qui bloquent](/blog/mises-a-jour-windows-qui-bloquent-ou-echouent)." },
      { type: "h3", text: "Le pilote de la carte Wi-Fi" },
      { type: "p", text: "Un pilote abîmé ou mal mis à jour suffit à brider une carte Wi-Fi. Microsoft propose de le désinstaller depuis le Gestionnaire de périphériques (Cartes réseau, clic droit sur la carte Wi-Fi, « Désinstaller le périphérique ») puis de redémarrer pour que Windows le réinstalle ; téléchargez d'abord le pilote sur le site du fabricant de votre PC, au cas où. C'est surtout pertinent si le problème a commencé après une mise à jour." },
      { type: "h3", text: "L'économie d'énergie de la carte" },
      { type: "p", text: "Dans les propriétés de la carte Wi-Fi, onglet Gestion de l'alimentation, l'option « Autoriser l'ordinateur à éteindre ce périphérique pour économiser l'énergie » peut provoquer des coupures ; Microsoft suggère de la décocher pour tester. Sur un portable, un mode d'alimentation très économe peut aussi ralentir l'ensemble du PC, voyez [la batterie qui se vide vite](/blog/batterie-de-portable-qui-se-vide-vite) pour les réglages." },
      { type: "h3", text: "Un VPN, un proxy, ou un PC simplement surchargé" },
      { type: "p", text: "Un VPN fait passer tout le trafic par un serveur distant : coupez-le le temps d'un test. Enfin, un PC dont le processeur ou le disque est saturé charge les pages lentement, même avec une bonne connexion ; dans ce cas, le test de débit est bon mais tout le reste rame. Voyez [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison) et [le disque à 100 %](/blog/disque-a-100-pourcent-windows)." },
      { type: "p", text: "En dernier recours, Windows propose une réinitialisation réseau (Paramètres, Réseau et Internet, Paramètres réseau avancés, « Réinitialisation réseau ») : elle supprime puis réinstalle les cartes réseau et leurs réglages. Vous devrez ressaisir vos mots de passe Wi-Fi, et un VPN peut devoir être réinstallé." },
      { type: "h2", text: "Ce que Nyctale peut et ne peut pas dire" },
      { type: "p", text: "Nyctale ne mesure pas votre réseau : il ne fait aucun test de débit et ne lit ni la qualité du signal Wi-Fi ni le pilote de la carte. Il ne vous dira donc pas si la box est en cause. Ce qu'il fait, c'est vérifier la partie PC de l'équation en 19 secondes : un programme qui occupe le processeur en arrière-plan, une mémoire saturée, un disque presque plein ou en mauvaise santé, trop de programmes au démarrage." },
      { type: "p", text: "Quand il voit une mise à jour Windows, une synchronisation OneDrive ou Dropbox qui travaille, il la présente comme une activité normale et passagère, en vous conseillant de patienter : c'est souvent la même activité qui occupe aussi la connexion. Si Nyctale montre un PC en bonne santé et que le PC reste le seul appareil lent, la piste la plus probable devient la carte Wi-Fi et son pilote. Pour comparer avec d'autres outils, voyez [les meilleurs logiciels gratuits de diagnostic PC](/blog/meilleurs-logiciels-gratuits-diagnostic-pc)." },
      { type: "h2", text: "Quand contacter le fournisseur d'accès ?" },
      { type: "p", text: "Quand, en câble et à côté de la box, le débit reste très inférieur à votre abonnement sur plusieurs appareils et à plusieurs moments de la journée. Avant d'appeler, redémarrez la box (débranchez-la au moins 30 secondes, comme le conseille Microsoft) et notez vos résultats : appareil, câble ou Wi-Fi, heure, débit mesuré. Un support qui reçoit des tests précis peut agir plus vite que face à « Internet est lent »." },
      { type: "h2", text: "Conclusion : comparer pour localiser" },
      { type: "p", text: "Trois tests suffisent à situer le problème : un autre appareil, un câble, la proximité de la box. Si le PC est seul en cause, regardez ce qui tourne en arrière-plan, puis le pilote de la carte Wi-Fi. Pour la procédure officielle complète, voyez la page de Microsoft [Résoudre les problèmes de connexion Wi-Fi dans Windows](https://support.microsoft.com/fr-fr/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows). Et pour écarter en quelques secondes un PC surchargé, [l'analyse gratuite de Nyctale](/) vérifie processeur, mémoire, disque et démarrage sans rien modifier." },
    ],
    faq: [
      { q: "Pourquoi mon Wi-Fi est-il lent sur mon PC mais pas sur mon téléphone ?", r: "Le problème est alors probablement propre au PC : pilote de la carte Wi-Fi, carte qui ne capte pas la même bande (5 GHz), économie d'énergie de la carte, VPN ou programme qui utilise la connexion en arrière-plan." },
      { q: "Pourquoi tester en câble ?", r: "Un câble élimine le Wi-Fi. Si le débit redevient normal en câble, la cause est le Wi-Fi (portée, obstacles, bande, pilote) ; s'il reste lent, regardez la box, la ligne ou le PC." },
      { q: "Quelle différence entre Mbit/s et Mo/s ?", r: "Un octet vaut huit bits. Un téléchargement affiché à 12 Mo/s correspond à environ 100 Mbit/s, l'unité des abonnements et des tests de débit." },
      { q: "Nyctale mesure-t-il le réseau ?", r: "Non. Il ne fait pas de test de débit et ne lit pas le signal Wi-Fi. Il vérifie le PC (processeur, mémoire, disque, démarrage), ce qui permet d'écarter un PC surchargé." },
      { q: "Quand appeler mon fournisseur d'accès ?", r: "Quand, en câble et à côté de la box, le débit reste très bas sur plusieurs appareils et à plusieurs moments, même après avoir redémarré la box." },
    ],
    liens: ["pc-qui-rame-sans-raison", "mises-a-jour-windows-qui-bloquent-ou-echouent", "meilleurs-logiciels-gratuits-diagnostic-pc", "disque-a-100-pourcent-windows"]
  },
  {
    slug: "un-antivirus-ralentit-il-vraiment-un-pc",
    lang: "fr",
    traduction: "does-antivirus-really-slow-down-a-pc",
    title: "Un antivirus ralentit-il vraiment un PC ?",
    seoTitle: "Un antivirus ralentit-il un PC ? Comment le vérifier",
    excerpt: "Oui, un peu, et surtout pendant une analyse. Comment voir si l'antivirus est en cause, pourquoi deux antivirus posent problème, et comment l'alléger sans perdre la protection.",
    date: "2026-11-24",
    readMin: 8,
    blocks: [
      { type: "p", text: "Oui, un antivirus ralentit un PC, mais sur une machine en bon état l'effet est le plus souvent imperceptible en dehors des analyses. Il devient gênant dans quatre cas : pendant une analyse complète, quand deux antivirus tournent ensemble, sur un PC ancien ou à court de mémoire, et quand le logiciel ajoute des modules dont vous ne vous servez pas. Dans tous les cas, on règle la protection, on ne la supprime pas." },
      { type: "p", text: "« C'est l'antivirus qui ralentit tout » est une explication commode, parfois juste, souvent fausse. Avant d'accuser, il faut regarder. Cet article donne la vérification à faire au moment où le PC rame, les situations où l'antivirus pèse réellement, les réglages utiles, et ce que Nyctale peut (et ne peut pas) vous en dire." },
      { type: "h2", text: "Pourquoi un antivirus consomme-t-il des ressources ?" },
      { type: "p", text: "Parce qu'il travaille de deux façons différentes, et qu'on les confond souvent." },
      { type: "ul", items: [
        "La protection en temps réel : elle contrôle les fichiers et les programmes au moment où ils sont ouverts ou lancés. C'est un petit travail, mais permanent. On le sent surtout quand on ouvre ou copie beaucoup de fichiers d'un coup, ou juste après l'allumage, quand tout se lance en même temps.",
        "L'analyse : rapide (les emplacements les plus exposés) ou complète (chaque fichier et chaque programme de l'appareil). C'est un gros travail, mais ponctuel.",
      ] },
      { type: "p", text: "Le site public français Cybermalveillance.gouv.fr le dit simplement : oui, un antivirus peut ralentir l'appareil, puisqu'il contrôle vos actions, mais ce ralentissement est « généralement imperceptible » selon la puissance de la machine ([Les antivirus, 10 questions](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/bonnes-pratiques/antivirus)). La même page ajoute que la rapidité d'analyse peut être un critère de choix sur un équipement ancien." },
      { type: "h2", text: "Comment savoir si l'antivirus est en cause ?" },
      { type: "p", text: "Une seule règle : regarder pendant que le PC est lent, pas après. Cinq minutes suffisent." },
      { type: "ol", items: [
        "Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Processus.",
        "Cliquez sur l'en-tête Processeur pour trier, attendez une trentaine de secondes, puis faites de même avec Disque et Mémoire.",
        "Cherchez un nom lié à la sécurité. Pour l'antivirus intégré à Windows, c'est le service anti-programme malveillant de Microsoft Defender : le fichier s'appelle MsMpEng.exe, et le nom affiché (« Antimalware Service Executable », par exemple) change selon les versions.",
        "Ouvrez Sécurité Windows, rubrique « Protection contre les virus et menaces » : la page indique si une analyse est en cours, quand a eu lieu la dernière et combien de temps elle a duré.",
        "Refaites la mesure une heure plus tard, sans rien toucher.",
      ] },
      { type: "ul", items: [
        "L'antivirus est en tête, puis disparaît : c'était une analyse. Rien à corriger.",
        "Il est en tête à chaque vérification, plusieurs jours de suite : il pèse vraiment, lisez la suite.",
        "Il n'apparaît pas dans le haut de la liste : ce n'est pas lui. Voyez plutôt [un PC qui rame sans raison](/blog/pc-qui-rame-sans-raison) ou [le disque à 100 %](/blog/disque-a-100-pourcent-windows).",
      ] },
      { type: "p", text: "Attention à un piège : couper la protection « pour voir » n'est pas un bon test. Vous naviguez sans filet pendant ce temps, et le résultat ne prouve pas grand-chose si une analyse était en cours et s'est arrêtée au même moment." },
      { type: "h2", text: "Dans quels cas pèse-t-il vraiment ?" },
      { type: "h3", text: "Pendant une analyse complète" },
      { type: "p", text: "C'est normal. Microsoft indique qu'une analyse complète peut durer de plusieurs heures à plusieurs jours selon la quantité et le type de fichiers : les archives et les gros conteneurs sont longs à ouvrir. Autre détail qui surprend : par défaut, Defender vise une charge moyenne de 50 % du processeur pendant une analyse planifiée, et Microsoft précise que ce n'est pas un plafond strict. Une analyse lancée à la main, elle, ignore cette limite ([bonnes pratiques d'analyse, Microsoft](https://learn.microsoft.com/fr-fr/defender-endpoint/mdav-scan-best-practices), page destinée aux entreprises, sur le même moteur). Si vous cliquez sur « Analyse complète » en pleine journée, le PC peut donc ramer franchement. Pour ce cas précis, voyez [pourquoi Antimalware Service Executable monte à 100 %](/blog/antimalware-service-executable-processeur-100)." },
      { type: "h3", text: "Quand deux antivirus cohabitent" },
      { type: "p", text: "Deux protections en temps réel contrôlent les mêmes fichiers, au même moment : la charge s'additionne et elles peuvent se gêner. Windows évite le cas le plus courant : si vous installez un antivirus compatible, Microsoft Defender se désactive de lui-même. Il reste les vrais doublons : deux antivirus tiers installés l'un après l'autre, ou une version d'essai livrée avec le PC et jamais désinstallée." },
      { type: "h3", text: "Sur un PC ancien ou à court de mémoire" },
      { type: "p", text: "Sur une machine déjà au bout de ses ressources, la moindre charge se voit. Un disque dur mécanique, en particulier, souffre quand une analyse lit des milliers de petits fichiers pendant que vous travaillez. L'antivirus est alors la goutte d'eau, pas la cause : regardez aussi [la mémoire RAM saturée](/blog/memoire-ram-saturee-comment-la-lire)." },
      { type: "h3", text: "Quand la suite de sécurité fait trop de choses" },
      { type: "p", text: "VPN, gestionnaire de mots de passe, nettoyeur, optimiseur, extension de navigateur : certaines suites empilent des modules qui démarrent avec Windows. Chacun prend sa part. Ceux que vous n'utilisez pas peuvent en général être désactivés un par un dans les réglages du logiciel, sans toucher à la protection elle-même." },
      { type: "h2", text: "Comment l'alléger sans baisser la garde ?" },
      { type: "ul", items: [
        "Gardez un seul antivirus actif. Désinstallez l'autre par les paramètres de Windows, puis redémarrez (un vrai redémarrage, pas un arrêt).",
        "Vérifiez ensuite dans Sécurité Windows qu'une protection est bien active : après la désinstallation d'un antivirus tiers, Defender doit reprendre la main.",
        "Laissez l'ordinateur allumé de temps en temps quand vous ne vous en servez pas : Microsoft indique que Defender essaie d'analyser l'appareil pendant ces moments-là. Un PC toujours éteint ou toujours utilisé ne lui en laisse pas.",
        "Si les analyses tombent au mauvais moment, choisissez l'heure : Planificateur de tâches, puis Microsoft, Windows, Windows Defender, tâche d'analyse planifiée, onglet Déclencheurs ([procédure Microsoft](https://support.microsoft.com/fr-fr/windows/experience/schedule-a-scan-in-microsoft-defender-antivirus)).",
        "Préférez l'analyse rapide au quotidien. Microsoft juge que la plupart des utilisateurs n'ont jamais besoin de lancer une analyse complète à la main ; Cybermalveillance conseille de son côté une analyse approfondie régulière. Les deux se concilient : une complète de temps en temps, quand le PC est libre.",
        "Désactivez les modules annexes inutiles, et faites le tri dans [les programmes au démarrage](/blog/programmes-au-demarrage-lesquels-desactiver), sans toucher à l'antivirus lui-même.",
        "Tenez Windows et l'antivirus à jour.",
      ] },
      { type: "p", text: "Et les exclusions ? Windows permet d'exclure un fichier ou un dossier de l'analyse, et Microsoft rappelle que c'est plus sûr que de couper toute la protection ([Sécurité Windows](https://support.microsoft.com/fr-fr/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app)). C'est une solution de dernier recours pour un cas précis et connu, par exemple un dossier de travail volumineux que vous êtes seul à remplir. N'excluez jamais le dossier Téléchargements, un disque entier ou l'antivirus lui-même parce qu'un tutoriel le conseille : ce qui est exclu n'est plus contrôlé." },
      { type: "h2", text: "Faut-il se passer d'antivirus pour gagner en vitesse ?" },
      { type: "p", text: "Non. Le gain serait faible sur un PC en bon état, et le risque bien réel : un logiciel malveillant ralentit beaucoup plus une machine qu'un antivirus, sans parler de vos données. Windows intègre déjà une protection, sans rien à acheter ni à installer. Les interrupteurs trouvés en ligne pour la « désactiver définitivement » échangent une lenteur supposée contre un vrai problème." },
      { type: "p", text: "Méfiez-vous aussi de l'inverse : les « optimiseurs » et « nettoyeurs » vendus pour rendre sa vitesse au PC ajoutent souvent leur propre programme au démarrage. Diagnostiquer d'abord, installer ensuite, et seulement si c'est utile." },
      { type: "h2", text: "Ce que Nyctale peut et ne peut pas dire" },
      { type: "p", text: "Nyctale n'est pas un antivirus : il ne cherche pas de virus, ne dit pas quel antivirus est installé et ne compte pas combien il y en a. Il mesure pendant quelques secondes l'activité du processeur, programme par programme. Quand il voit travailler le moteur de Microsoft Defender, il le présente comme une activité normale et vous conseille de patienter, car cela se termine généralement en 20 à 40 minutes. Il n'alerte que pour un programme sans fenêtre qui occupe près de la moitié d'un cœur ou davantage." },
      { type: "p", text: "Une limite à connaître : sans droits d'administrateur, ce qui est le cas de la version du Microsoft Store, Windows ne laisse pas lire le temps processeur des services protégés, dont celui de Defender. Si Nyctale ne signale rien, cela n'innocente donc pas l'antivirus : c'est le Gestionnaire des tâches qui tranche. En revanche, Nyctale vérifie en 19 secondes les autres suspects : mémoire saturée, disque presque plein ou fatigué, surchauffe, trop de programmes au démarrage. Si l'un d'eux ressort, l'antivirus n'était probablement que la goutte d'eau." },
      { type: "h2", text: "Conclusion : régler plutôt que supprimer" },
      { type: "p", text: "Regardez le Gestionnaire des tâches pendant que le PC rame. Si l'antivirus est en tête puis disparaît, c'était une analyse : laissez-la finir. S'il y reste, gardez un seul antivirus, allégez ses modules et déplacez ses analyses. S'il n'y est pas, cherchez ailleurs : [l'analyse gratuite de Nyctale](/) passe en revue processeur, mémoire, disque et démarrage sans rien modifier." },
    ],
    faq: [
      { q: "L'antivirus ralentit-il le PC ?", r: "Un peu, car il contrôle les fichiers au moment où vous les ouvrez. Sur un PC en bon état, l'effet est le plus souvent imperceptible en dehors des analyses complètes." },
      { q: "Pourquoi MsMpEng.exe utilise-t-il autant de processeur ?", r: "C'est le moteur de Microsoft Defender. Une forte activité correspond le plus souvent à une analyse en cours : laissez le PC allumé et vérifiez plus tard. Si cela dure plusieurs jours, cherchez un doublon d'antivirus ou une analyse planifiée au mauvais moment." },
      { q: "Peut-on avoir deux antivirus sur le même PC ?", r: "C'est déconseillé : deux protections en temps réel contrôlent les mêmes fichiers et peuvent se gêner. Microsoft Defender se désactive de lui-même quand un antivirus compatible est installé ; désinstallez les autres doublons." },
      { q: "Faut-il désactiver l'antivirus pour aller plus vite ?", r: "Non. Le gain est faible sur un PC en bon état et vous perdez la protection. Réglez plutôt l'heure des analyses et désactivez les modules annexes inutiles." },
      { q: "Nyctale détecte-t-il un antivirus trop lourd ?", r: "Pas toujours. Il signale un programme qui occupe beaucoup le processeur en arrière-plan, mais sans droits d'administrateur Windows ne lui laisse pas mesurer le service de Microsoft Defender. Pour l'antivirus, vérifiez avec le Gestionnaire des tâches." },
    ],
    liens: ["pc-qui-rame-sans-raison", "pc-lent-au-demarrage", "programmes-au-demarrage-lesquels-desactiver", "disque-a-100-pourcent-windows", "memoire-ram-saturee-comment-la-lire", "antimalware-service-executable-processeur-100"]
  },
  {
    slug: "windows-11-plante-au-demarrage",
    lang: "fr",
    traduction: "windows-11-crashes-at-startup",
    title: "Windows 11 ne démarre plus ou plante au démarrage : par où commencer",
    seoTitle: "Windows 11 ne démarre plus : par où commencer",
    excerpt: "Windows 11 ne démarre plus : écran noir, boucle de redémarrage, blocage sur le logo. L'ordre des vérifications, du plus simple au plus lourd, sans risquer vos données.",
    date: "2026-11-27",
    readMin: 5,
    blocks: [
      { type: "p", text: "Quand Windows 11 ne démarre plus ou plante au démarrage, commencez par le plus simple : débranchez les périphériques inutiles, attendez que le disque cesse de travailler, puis essayez un redémarrage complet et le mode sans échec. Ensuite seulement, tentez la réparation du démarrage et la vérification des fichiers système. Sauvegardez vos données dès que le PC démarre, même en mode sans échec." },
      { type: "p", text: "Un PC qui ne démarre pas correctement est angoissant, mais la cause est souvent bénigne : une mise à jour interrompue, un périphérique défaillant, un fichier système abîmé. Cet article propose un ordre, du moins risqué au plus lourd. Si le plantage prend la forme d'un écran bleu, lisez [écran bleu sous Windows 11](/blog/ecran-bleu-windows-11)." },
      { type: "h2", text: "Étape 1 : éliminer les causes simples" },
      { type: "ul", items: [
        "Débranchez clés USB, disques externes, imprimantes et tout accessoire inutile",
        "Attendez quelques minutes : après une mise à jour, Windows peut finir des opérations en arrière-plan",
        "Coupez complètement le PC (appui long sur le bouton) puis rallumez",
      ] },
      { type: "h2", text: "Étape 2 : essayer le mode sans échec" },
      { type: "p", text: "Le mode sans échec démarre Windows avec le strict minimum. S'il fonctionne, le problème vient probablement d'un pilote ou d'un programme. Depuis l'environnement de récupération de Windows, qui s'ouvre automatiquement après plusieurs échecs de démarrage, choisissez les options avancées puis le mode sans échec. Les libellés exacts peuvent varier : consultez le [support Microsoft](https://support.microsoft.com) pour votre version." },
      { type: "h2", text: "Étape 3 : la réparation du démarrage" },
      { type: "p", text: "Toujours depuis l'environnement de récupération, l'option de réparation du démarrage tente de corriger les problèmes de chargement. Elle ne touche pas à vos fichiers personnels." },
      { type: "h2", text: "Étape 4 : vérifier les fichiers système" },
      { type: "p", text: "Si Windows démarre, même en mode sans échec, ouvrez une invite de commandes en administrateur et lancez la vérification des fichiers système (`sfc /scannow`). Si elle signale des fichiers impossibles à réparer, la commande DISM de réparation de l'image système est l'étape suivante. Nyctale contrôle d'ailleurs l'intégrité des fichiers système de Windows dans l'une de ses règles." },
      { type: "h2", text: "Étape 5 : écarter un problème de disque" },
      { type: "p", text: "Un disque défaillant provoque des blocages au démarrage : voir [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes). Si le disque est en cause, sauvegardez en priorité." },
      { type: "h2", text: "Étape 6 : les options lourdes" },
      { type: "p", text: "La restauration du système (si un point de restauration existe), puis la réinitialisation de Windows en conservant les fichiers, puis la réinstallation. Chaque étape est plus lourde : ne les tentez qu'après avoir sauvegardé ce qui peut l'être." },
      { type: "h2", text: "Quand demander de l'aide ?" },
      { type: "p", text: "Si rien ne fonctionne, si vous entendez des bruits de disque anormaux ou si vos données sont précieuses : un professionnel peut récupérer les fichiers avant toute réinstallation. Voyez aussi [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "h2", text: "Conclusion : du simple au lourd, sauvegarde d'abord" },
      { type: "p", text: "Procédez par ordre croissant de risque. Une fois le PC revenu, [l'analyse gratuite de Nyctale](/) lit le journal Windows et la santé du disque pour comprendre ce qui s'est passé." },
    ],
    faq: [
      { q: "Windows 11 ne démarre plus, que faire en premier ?", r: "Débrancher les périphériques, attendre, redémarrer complètement, puis essayer le mode sans échec." },
      { q: "La réparation du démarrage efface-t-elle mes fichiers ?", r: "Non, elle ne touche pas à vos fichiers personnels." },
      { q: "Que fait sfc /scannow ?", r: "Il vérifie les fichiers système de Windows et répare ceux qui sont abîmés." },
      { q: "Dois-je réinstaller Windows ?", r: "En dernier recours, après avoir sauvegardé ce qui peut l'être." },
      { q: "Le problème peut-il venir du disque ?", r: "Oui, un disque défaillant provoque des blocages au démarrage." },
    ],
    liens: ["ecran-bleu-windows-11", "pc-qui-redemarre-tout-seul", "disque-dur-va-lacher-signes", "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante", "observateur-d-evenements-windows-lire-le-journal", "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer", "pilotes-quand-les-mettre-a-jour-quand-s-abstenir", "sfc-scannow-et-dism-quel-ordre-lire-le-resultat"]
  },
  {
    slug: "acheter-un-pc-d-occasion-checklist-de-controle",
    lang: "fr",
    traduction: "buying-a-used-pc-inspection-checklist",
    title: "Acheter un PC d'occasion : la checklist de contrôle",
    seoTitle: "Acheter un PC d'occasion : checklist de contrôle",
    excerpt: "Disque, batterie, arrêts brutaux, écran, ports, Windows : les contrôles à faire avant de payer un PC d'occasion, dans quel ordre, et les signes qui justifient de renoncer.",
    date: "2026-12-01",
    readMin: 8,
    blocks: [
      { type: "p", text: "Avant d'acheter un PC d'occasion, contrôlez dans cet ordre : l'état de santé du disque, l'usure de la batterie, les arrêts brutaux des dernières semaines, la chauffe sous charge, puis l'écran, le clavier, les ports et le statut de Windows. Renoncez si le disque est signalé en mauvais état, si le vendeur refuse tout essai ou si le PC est encore verrouillé par l'ancien propriétaire." },
      { type: "p", text: "Un PC d'occasion peut être une très bonne affaire comme un achat qu'on regrette au bout de deux mois. La différence tient à une dizaine de minutes de contrôle, à faire avant de payer et non après. Si vous hésitez encore avec le neuf, lisez d'abord [changer de PC ou le réparer](/blog/avant-dacheter-un-pc-neuf). Cet article donne l'ordre des vérifications, ce que chacune vous apprend, et ce que Nyctale peut ou ne peut pas contrôler à votre place." },
      { type: "h2", text: "Que contrôler avant même d'allumer le PC ?" },
      { type: "ul", items: [
        "Le châssis : fissures aux coins, vis manquantes, charnières qui jouent ou qui grincent, traces de chute.",
        "Le chargeur : d'origine si possible, câble non écaillé. Un chargeur générique n'est pas un défaut, mais cela se négocie.",
        "Les ports : branchez une clé USB dans chacun, un casque dans la prise audio, le chargeur dans sa prise. Rien ne doit bouger ni chauffer.",
        "L'annonce : le modèle, la mémoire et le processeur annoncés doivent correspondre à ce que Windows affiche (Paramètres, Système, Informations système).",
      ] },
      { type: "p", text: "Demandez aussi à voir le PC démarrer à froid, éteint depuis un moment. Une machine déjà allumée et chaude cache la lenteur du démarrage, et un ventilateur qui s'emballe dès l'allumage." },
      { type: "h2", text: "Comment vérifier l'écran, le clavier et le reste à l'usage ?" },
      { type: "ul", items: [
        "L'écran : affichez tour à tour un fond blanc, noir, rouge, vert et bleu (une image plein écran de chaque couleur suffit). Cherchez les pixels morts, les taches, un rétroéclairage inégal sur les bords, et testez la luminosité maximale.",
        "Le clavier : ouvrez un bloc-notes et tapez chaque touche, sans oublier Maj, Alt Gr et les touches de fonction. Une touche qui ne répond pas une fois sur deux est un vrai défaut.",
        "Le pavé tactile : déplacement, clic gauche, clic droit, défilement à deux doigts.",
        "La caméra, le micro, les haut-parleurs et le Wi-Fi : ouvrez l'application Caméra, enregistrez quelques secondes de voix, lancez un son, puis connectez-vous au Wi-Fi du vendeur.",
      ] },
      { type: "h2", text: "Comment savoir si le disque est en bon état ?" },
      { type: "p", text: "C'est le contrôle le plus important : le disque contient tout, et c'est lui dont la panne coûte le plus cher en données. Commencez par ce que vous voyez : dans le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performance, le disque indique sa capacité et son type, SSD ou disque mécanique. Un disque mécanique sur un PC vendu pour sa rapidité est un écart avec l'annonce, et il explique à lui seul bien des lenteurs." },
      { type: "p", text: "Pour la santé proprement dite, Windows s'en occupe. Nyctale lit l'état de santé que Windows attribue à chaque disque : un disque en « avertissement » ou « défaillant » déclenche l'alerte la plus urgente de l'analyse. Il compte aussi, sur les 30 derniers jours, les fois où Windows a rencontré une zone illisible sur un disque interne et les opérations qu'il a dû relancer ou abandonner. Les clés USB et disques externes sont écartés de ce décompte. Avec les droits d'administrateur, il lit en plus les compteurs du disque lui-même : usure d'un SSD et erreurs non corrigées. Ce n'est pas le cas de la version du Microsoft Store, qui n'a pas ces droits." },
      { type: "p", text: "Un disque qui montre l'un de ces signes est une raison de renoncer ou de renégocier fortement. Pour le détail des signes, voyez [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes)." },
      { type: "h2", text: "Comment juger la batterie d'un portable ?" },
      { type: "p", text: "L'usure d'une batterie se calcule en comparant sa capacité à pleine charge avec sa capacité d'origine. Windows sait la fournir sans rien installer : dans une invite de commandes, la commande `powercfg /batteryreport` crée un rapport au format HTML, à l'emplacement qu'elle indique, où figurent la capacité de conception et la capacité à pleine charge. Nyctale fait le même calcul (un moins le rapport entre les deux) et ne parle de batterie « usée » qu'à partir de 40 % d'usure : ce seuil est un choix de l'outil, pas une norme." },
      { type: "p", text: "À l'achat, une batterie usée n'est pas forcément rédhibitoire : elle réduit l'autonomie, et une batterie neuve se remplace. Mais elle se déduit du prix. Débranchez aussi le chargeur pendant le test : un portable qui s'éteint quelques minutes après le débranchement a une batterie en fin de vie. Sur un PC fixe, il n'y a pas de batterie à contrôler. Plus de détails dans [batterie de portable qui se vide vite](/blog/batterie-de-portable-qui-se-vide-vite)." },
      { type: "h2", text: "Que dit l'historique des plantages et de la chauffe ?" },
      { type: "p", text: "Windows garde un journal. Nyctale y lit, sur 30 jours, les arrêts brutaux : les événements 41, 6008 et 1001. Les événements rapprochés de moins de dix minutes comptent pour un seul incident, et trois incidents ou plus sont le signe le plus sérieux de l'analyse. Il lit aussi, sur 14 jours, les moments où le processeur a été bridé par la chaleur, et il croise ces éléments pour conclure à un problème de refroidissement. Détail dans [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "p", text: "Attention à une limite qui compte beaucoup pour un PC d'occasion : si Windows vient d'être réinstallé, le journal repart presque vide. Un historique sans incident ne prouve alors presque rien. Demandez au vendeur quand Windows a été réinstallé, et méfiez-vous d'un PC « remis à neuf » la veille de la vente sans explication." },
      { type: "p", text: "Nyctale ne lit aucune température et n'entend rien. Faites donc le test à la main : lancez une vidéo en plein écran pendant cinq à dix minutes. Un ventilateur qui hurle sans s'arrêter ou un dessous brûlant sont des signaux, et [les bruits du PC](/blog/bruits-du-pc-ce-que-signifie-chaque-bruit) indiquent ce que chacun peut signifier." },
      { type: "h2", text: "Comment lancer l'analyse chez le vendeur ?" },
      { type: "p", text: "L'analyse gratuite de Nyctale dure environ 19 secondes et ne modifie rien. Mais c'est un programme à installer : ne l'installez sur le PC d'un vendeur qu'avec son accord, et demandez-vous si vous êtes prêt à le faire sur la machine d'un inconnu. Il existe une version portable, sur clé USB, sans installation, mais elle relève de l'offre Pro destinée aux dépanneurs : ce n'est pas la version gratuite." },
      { type: "p", text: "Alternatives plus simples : demander au vendeur de lancer l'analyse lui-même et de vous montrer le résultat, ou vous contenter des contrôles de Windows décrits plus haut (type du disque, rapport de batterie, test à la main). Dans tous les cas, gardez en tête ce que l'analyse ne voit pas : elle ne regarde ni l'écran, ni le clavier, ni les ports, ni les charnières, ni l'activation de Windows, ni les comptes liés à la machine." },
      { type: "h2", text: "Windows, comptes et papiers : que vérifier avant de payer ?" },
      { type: "ul", items: [
        "Windows activé : Paramètres, Système, Activation. L'état doit être « actif ».",
        "Un Windows propre : ouvrez Paramètres, Comptes. Aucun compte de l'ancien propriétaire ne doit rester, et aucun mot de passe ne doit être demandé avant même le démarrage de Windows. Dans ce cas, renoncez.",
        "Une réinitialisation faite devant vous, ou faite par vous dès la maison, si le vendeur n'a pas déjà préparé la machine. Vous ne devez pas hériter de ses fichiers ni de ses comptes.",
        "Une preuve d'achat : facture si le vendeur est un professionnel, au minimum un écrit qui décrit le PC, son numéro de série et son état, daté et signé par les deux parties.",
      ] },
      { type: "p", text: "Vos droits dépendent de qui vend. D'après la fiche de Service-Public (vérifiée le 17 août 2026), la garantie légale de conformité s'applique entre un vendeur professionnel et un acheteur non professionnel, pour un bien neuf comme d'occasion : le défaut doit alors apparaître dans un délai de 2 ans à compter de la délivrance. Elle ne s'applique pas aux biens vendus par un particulier ([garantie légale de conformité, Service-Public](https://www.service-public.fr/particuliers/vosdroits/F11094)). Chez un particulier, vous ne pouvez compter que sur ce qui est écrit : décrivez donc l'état du PC dans l'annonce et sur le reçu." },
      { type: "h2", text: "Quels signaux justifient de renoncer ?" },
      { type: "ul", items: [
        "Un disque signalé en mauvais état, ou des zones illisibles dans les dernières semaines.",
        "Des arrêts brutaux répétés sur un historique qui n'est pas vierge.",
        "Un PC encore lié à un ancien compte, ou qui demande un mot de passe avant Windows.",
        "Un vendeur qui refuse tout essai, ne veut pas montrer le démarrage à froid ou ne donne aucune preuve d'achat.",
        "Une annonce qui ne correspond pas : mémoire, processeur, SSD annoncé alors qu'il s'agit d'un disque mécanique.",
        "Un prix proche de celui d'un PC neuf, ou une batterie quasi morte sans aucune baisse de prix.",
      ] },
      { type: "h2", text: "Conclusion : dix minutes de contrôle valent une garantie" },
      { type: "p", text: "Contrôlez le disque d'abord, puis la batterie, l'historique et le reste, et gardez toujours le droit de dire non. Pour la partie que Windows enregistre, [l'analyse gratuite de Nyctale](/) lit en quelques secondes la santé du disque, l'usure de la batterie et les arrêts brutaux des 30 derniers jours : c'est un bon complément, pas un test complet." },
    ],
    faq: [
      { q: "Quel est le contrôle le plus important sur un PC d'occasion ?", r: "L'état de santé du disque : il contient toutes les données et sa panne coûte le plus cher. Contrôlez ensuite la batterie, les arrêts brutaux de l'historique, puis l'écran, le clavier et les ports." },
      { q: "Peut-on tester un PC d'occasion avant de l'acheter ?", r: "Oui, demandez à l'allumer à froid, à tester l'écran, le clavier, les ports et à regarder le disque et la batterie. Un vendeur qui refuse tout essai est un mauvais signe." },
      { q: "Comment savoir si la batterie d'un portable d'occasion est usée ?", r: "Comparez sa capacité à pleine charge avec sa capacité d'origine. La commande `powercfg /batteryreport` de Windows crée un rapport qui donne les deux. Nyctale parle de batterie usée à partir de 40 % d'usure." },
      { q: "Un PC réinitialisé est-il un bon signe ?", r: "C'est nécessaire pour effacer les données du vendeur, mais cela vide aussi l'historique des plantages : l'absence d'incident ne prouve alors presque rien. Demandez la date de la réinstallation." },
      { q: "Quels sont mes droits si le PC tombe en panne après l'achat ?", r: "Chez un vendeur professionnel, la garantie légale de conformité s'applique, y compris à l'occasion (délai de 2 ans selon Service-Public). Chez un particulier, elle ne s'applique pas : gardez un écrit qui décrit l'état du PC." },
    ],
    liens: ["avant-dacheter-un-pc-neuf", "disque-dur-va-lacher-signes", "batterie-de-portable-qui-se-vide-vite", "pc-qui-redemarre-tout-seul", "bruits-du-pc-ce-que-signifie-chaque-bruit", "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante"]
  },
  {
    slug: "duree-de-vie-d-un-ssd-lire-l-usure-et-la-sante",
    lang: "fr",
    traduction: "ssd-lifespan-how-to-read-wear-and-health",
    title: "Durée de vie d'un SSD : comment lire l'usure et la santé",
    seoTitle: "Durée de vie d'un SSD : lire l'usure et la santé",
    excerpt: "Un SSD s'use à l'écriture, pas au temps. Où lire son usure dans Windows 11, ce que Windows ne surveille pas, ce que Nyctale lit (et ce qu'il ne lit pas), et les signes qui doivent déclencher une sauvegarde.",
    date: "2026-12-04",
    readMin: 8,
    blocks: [
      { type: "p", text: "Un SSD ne s'use pas avec le temps mais avec les données qu'on y écrit : chaque cellule mémoire supporte un nombre limité d'écritures. Pour lire son état, Windows 11 affiche l'intégrité du lecteur, mais seulement pour les SSD NVMe ; pour les autres, il faut l'outil du fabricant ou une commande PowerShell. Dans tous les cas, un SSD peut s'arrêter sans prévenir : l'usure se surveille, la sauvegarde ne se remplace pas." },
      { type: "p", text: "On entend à la fois qu'un SSD est éternel et qu'il va mourir demain. Ni l'un ni l'autre. Cet article dit où trouver les indicateurs, comment les interpréter sans les surinterpréter, et ce que [l'analyse gratuite de Nyctale](/) en lit à votre place. Pour un disque dur mécanique, qui prévient autrement (bruits, lenteurs), voyez plutôt [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes)." },
      { type: "h2", text: "Comment un SSD s'use-t-il vraiment ?" },
      { type: "p", text: "Un SSD stocke vos données dans des cellules de mémoire flash. Effacer puis réécrire une cellule l'abîme un peu, et elle finit par ne plus retenir l'information. Le contrôleur du disque répartit donc les écritures sur toutes les cellules, et garde en réserve des blocs de remplacement pour remplacer celles qui lâchent. Lire des données ne l'use pas ; ce sont les écritures qui comptent." },
      { type: "p", text: "Conséquence pratique : un PC de bureautique, qui écrit peu, use très lentement son SSD, alors qu'un usage qui écrit en continu (montage vidéo, très gros fichiers temporaires, machine qui sert de serveur) le consomme plus vite. Nous ne donnons volontairement pas de durée en années ni de volume d'écriture garanti : ces valeurs varient d'un modèle à l'autre et se lisent dans la fiche du fabricant, pas dans un article." },
      { type: "h2", text: "Où lire l'usure de son SSD dans Windows 11 ?" },
      { type: "p", text: "Windows 11 a un indicateur intégré : Paramètres, Système, Stockage, Paramètres de stockage avancés, Disques et volumes, puis Propriétés du disque concerné. D'après la page de support de Microsoft, on y trouve la durée de vie restante estimée (une estimation fondée sur la prévision du fabricant), la réserve disponible (le pourcentage de blocs de remplacement encore libres) et la température du disque." },
      { type: "p", text: "La limite est importante : toujours d'après Microsoft, Windows ne surveille que les SSD NVMe, pas les SSD SATA ni les disques durs. Si votre SSD est de type SATA, cette section peut être absente ; cela ne veut pas dire que le disque est sain, seulement que Windows ne le suit pas à cet endroit. Microsoft précise aussi que l'indicateur peut descendre à 0 % sans que le disque tombe aussitôt en panne : c'est une estimation, pas une date." },
      { type: "h2", text: "Que signifient les alertes critiques de Windows ?" },
      { type: "p", text: "Pour un SSD NVMe, Windows peut afficher une alerte dans trois cas, selon la même page Microsoft :" },
      { type: "ul", items: [
        "Capacité de réserve faible : les blocs de remplacement sont passés sous le seuil de sécurité du fabricant.",
        "Fiabilité dégradée : le disque a rencontré des erreurs importantes liées à la mémoire ou à son contrôleur interne.",
        "Disque en lecture seule : vos données restent lisibles, mais on ne peut plus rien y écrire.",
      ] },
      { type: "p", text: "Microsoft recommande de prendre ces alertes au sérieux et de sauvegarder ses données. Elle cite aussi des symptômes qui peuvent les accompagner : lenteurs ou blocages, démarrage plus long, mises à jour de Windows qui échouent. Si vous reconnaissez ces symptômes, voyez [un PC qui freeze, matériel ou logiciel](/blog/pc-qui-freeze-materiel-ou-logiciel) et [Windows 11 qui plante au démarrage](/blog/windows-11-plante-au-demarrage)." },
      { type: "h2", text: "Que lit Nyctale sur votre SSD, et que ne lit-il pas ?" },
      { type: "p", text: "Nyctale ne remplace pas l'outil du fabricant. Voici, d'après son code, ce qu'il contrôle :" },
      { type: "ul", items: [
        "L'état de santé que Windows attribue à chaque disque. Seuls « avertissement » et « défaillant » déclenchent l'alerte, la plus urgente de l'analyse. L'état « inconnu », fréquent avec certains boîtiers USB ou contrôleurs, est ignoré : il signifie « pas d'information », pas « malade ».",
        "Dans le journal de Windows, sur 30 jours, les zones illisibles rencontrées sur un disque interne et les opérations que Windows a dû relancer ou abandonner. Les clés USB et disques externes sont écartés de ce décompte.",
        "Avec les droits d'administrateur, les compteurs du disque lui-même : les erreurs de lecture ou d'écriture non corrigées et le pourcentage d'usure. L'alerte d'usure se déclenche à partir de 80 % ; ce seuil est un choix de l'outil, pas une norme du fabricant.",
      ] },
      { type: "p", text: "Les limites, maintenant. La version du Microsoft Store n'a pas les droits d'administrateur : elle ne lit donc pas les compteurs d'usure, seulement l'état de santé et le journal. Un SSD qui ne publie pas son usure (cela dépend des modèles) ne peut pas non plus être jugé là-dessus. Et la lecture de l'usure fait partie des évolutions les plus récentes de l'outil : si votre version est plus ancienne, vérifiez ce que votre rapport affiche. Nyctale n'alerte pas sur la température du disque et ne remplace pas un test complet de la surface." },
      { type: "h2", text: "Comment lire l'usure soi-même avec PowerShell ?" },
      { type: "p", text: "Dans une fenêtre PowerShell ouverte en administrateur, la commande `Get-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object Wear, Temperature, ReadErrorsUncorrected` affiche les compteurs. D'après la documentation de Microsoft, `Wear` est un pourcentage d'usure, et 100 signifie que la limite d'usure estimée est atteinte. La valeur peut être vide : certains disques ne la publient pas." },
      { type: "p", text: "Test fait le 4 décembre 2026 sur un PC Windows 11 équipé d'un SSD NVMe : `Get-PhysicalDisk` indiquait l'état « Healthy », mais la commande des compteurs, lancée sans droits d'administrateur, a refusé de répondre (accès CIM indisponible). C'est la raison pour laquelle Nyctale ne lit ces compteurs qu'en administrateur. Pour un affichage plus lisible, le fabricant du SSD propose en général son propre utilitaire, et des logiciels tiers affichent les mêmes indicateurs." },
      { type: "h2", text: "Quels signes d'alerte surveiller au quotidien ?" },
      { type: "ul", items: [
        "Des lenteurs soudaines ou des fichiers qui mettent longtemps à s'ouvrir.",
        "Des erreurs de lecture ou d'écriture, des fichiers corrompus qui ne s'ouvrent plus.",
        "Des blocages ou des plantages répétés, surtout au démarrage.",
        "Un disque qui passe en lecture seule : copiez tout immédiatement, avant de chercher la cause.",
        "Un état « avertissement » ou « défaillant » dans Windows.",
      ] },
      { type: "p", text: "Un SSD ne fait aucun bruit : contrairement à un disque dur, aucun cliquetis ne prévient. Un SSD en fin de vie ou défaillant peut aussi tomber d'un coup, sans symptôme préalable, et la récupération de données y est souvent plus difficile. Si vous achetez un PC d'occasion, ce contrôle est le premier à faire : voyez [la checklist d'achat d'un PC d'occasion](/blog/acheter-un-pc-d-occasion-checklist-de-controle)." },
      { type: "h2", text: "Comment ménager un SSD, et que faire avant qu'il lâche ?" },
      { type: "ul", items: [
        "Gardez de l'espace libre : un SSD presque plein a moins de marge pour répartir les écritures et ralentit.",
        "Évitez les écritures inutiles sur le disque système : téléchargements massifs temporaires, fichiers de travail volumineux qui peuvent aller sur un autre disque.",
        "Ne défragmentez pas à la main : Windows applique à un SSD une optimisation adaptée à ce type de disque.",
        "Installez les mises à jour de micrologiciel proposées par le fabricant, en lisant ses instructions et après une sauvegarde.",
      ] },
      { type: "p", text: "Surtout, appliquez la règle des deux copies au moins, dont une hors du PC. L'usure se lit, mais une panne brutale ne se prévoit pas : la sauvegarde est la seule vraie assurance." },
      { type: "h2", text: "Conclusion : lire l'usure, mais sauvegarder d'abord" },
      { type: "p", text: "Regardez l'intégrité du lecteur dans Windows 11 si votre SSD est NVMe, lisez les compteurs avec PowerShell ou l'outil du fabricant sinon, et traitez toute alerte comme un signal pour sauvegarder. [L'analyse gratuite de Nyctale](/) vérifie en quelques secondes l'état de santé des disques et les erreurs journalisées par Windows, et l'usure du SSD quand elle peut être lue ; elle complète l'outil du fabricant sans le remplacer. Source citée : [page de support Microsoft sur les alertes de stockage](https://support.microsoft.com/en-us/help/4564625/what-to-do-about-a-critical-warning-for-a-storage-device)." },
    ],
    faq: [
      { q: "Un SSD dure-t-il éternellement ?", r: "Non. Ses cellules supportent un nombre limité d'écritures, mais pour un usage courant la limite est rarement atteinte avant le remplacement du PC. La durée dépend du modèle et de ce que vous écrivez dessus." },
      { q: "Où voir l'usure de mon SSD dans Windows 11 ?", r: "Dans Paramètres, Système, Stockage, Paramètres de stockage avancés, Disques et volumes, puis Propriétés du disque. Windows ne surveille toutefois que les SSD NVMe, pas les SATA ni les disques durs." },
      { q: "Que se passe-t-il quand l'usure atteint 100 % ?", r: "Cela signifie que la limite d'usure estimée est atteinte, pas que le disque tombe aussitôt en panne : c'est une estimation. Sauvegardez et prévoyez son remplacement." },
      { q: "Faut-il défragmenter un SSD ?", r: "Non, pas à la main. Windows applique à un SSD une optimisation adaptée, et une défragmentation classique n'a pas d'intérêt sur ce type de disque." },
      { q: "Nyctale lit-il l'usure du SSD ?", r: "Oui, quand le disque la publie et que l'analyse a les droits d'administrateur : l'alerte se déclenche à 80 % d'usure. La version du Microsoft Store n'a pas ces droits ; elle lit l'état de santé et le journal de Windows." },
    ],
    liens: ["disque-dur-va-lacher-signes", "acheter-un-pc-d-occasion-checklist-de-controle", "pc-qui-freeze-materiel-ou-logiciel", "windows-11-plante-au-demarrage"]
  },
  {
    slug: "observateur-d-evenements-windows-lire-le-journal",
    lang: "fr",
    traduction: "windows-event-viewer-how-to-read-the-log",
    title: "Observateur d'événements Windows : lire le journal sans être technicien",
    seoTitle: "Observateur d'événements Windows : lire le journal",
    excerpt: "Le journal d'événements raconte ce qui s'est passé sur votre PC. Comment l'ouvrir, filtrer l'essentiel, repérer les événements 41, 6008 et 1001, et savoir quand une erreur est sans gravité.",
    date: "2026-12-08",
    readMin: 8,
    blocks: [
      { type: "p", text: "L'observateur d'événements est le journal de bord de Windows : il note les démarrages, les arrêts, les erreurs et les mises à jour. Pour y trouver la cause d'une panne, ne lisez pas tout : ouvrez le journal Système, filtrez sur les niveaux Critique et Erreur, et regardez ce qui s'est passé juste avant l'heure du problème. Trois événements reviennent sans cesse dans les pannes brutales : l'événement 41 (redémarrage sans arrêt propre), le 6008 (arrêt précédent inattendu) et le 1001 (rapport de plantage)." },
      { type: "p", text: "L'outil a mauvaise réputation : des milliers de lignes, un vocabulaire technique, des erreurs rouges qui font peur alors qu'elles sont presque toutes anodines. Cet article donne une méthode pour ne pas s'y noyer, ce que veulent dire les événements les plus utiles, et ce que [l'analyse gratuite de Nyctale](/) en lit à votre place. Si votre PC redémarre ou plante, il complète [l'article sur l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11) et celui sur [le PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "h2", text: "Comment ouvrir l'observateur d'événements ?" },
      { type: "p", text: "Le plus simple : tapez « observateur d'événements » dans la recherche de Windows, ou appuyez sur les touches Windows et R, tapez `eventvwr.msc` puis validez. La fenêtre s'ouvre avec trois zones : l'arborescence à gauche, la liste des événements au centre, les actions à droite. Un clic sur un événement affiche son détail dans le volet du bas." },
      { type: "p", text: "Dans l'arborescence, ouvrez « Journaux Windows ». Deux journaux nous intéressent. Le journal Système contient ce qui concerne Windows lui-même : démarrages, arrêts, pilotes, disques, matériel. Le journal Application contient les messages des programmes. Pour comprendre un redémarrage, un plantage ou un disque qui rame, commencez par Système. Windows limite la taille de chaque journal : quand il est plein, les plus anciens événements sont écrasés, donc un incident d'il y a très longtemps peut avoir disparu." },
      { type: "h2", text: "Quels niveaux regarder, et comment filtrer ?" },
      { type: "p", text: "Chaque événement a un niveau de gravité :" },
      { type: "ul", items: [
        "Information : le fonctionnement normal. C'est de très loin la majorité des lignes.",
        "Avertissement : quelque chose d'inhabituel, rarement grave à lui seul.",
        "Erreur : une opération a échoué.",
        "Critique : un événement grave, comme un arrêt inattendu du système.",
      ] },
      { type: "p", text: "Pour ne pas lire des milliers de lignes d'information, filtrez. Faites un clic droit sur « Système », choisissez « Filtrer le journal actuel », puis cochez Critique et Erreur dans « Niveau d'événement » et réglez la période (par exemple les dernières 24 heures, ou les sept derniers jours). La liste se réduit souvent à quelques dizaines de lignes, voire à rien sur un PC sain. Windows propose aussi une vue toute prête : dans « Affichages personnalisés », « Événements d'administration » regroupe les événements critiques, les erreurs et les avertissements de tous les journaux." },
      { type: "p", text: "Un réflexe utile : repérez l'heure du symptôme (le plantage, le gel, le redémarrage) et regardez les événements juste avant et juste après. La cause se trouve presque toujours dans les minutes qui précèdent, pas à l'heure où le PC a redémarré." },
      { type: "h2", text: "Quels événements valent vraiment le détour ?" },
      { type: "p", text: "Parmi les milliers d'identifiants possibles, quelques-uns reviennent dans la plupart des pannes. Voici ceux que Nyctale cherche, d'après son code, ainsi que quelques autres." },
      { type: "ul", items: [
        "Kernel-Power, événement 41 (critique) : le système a redémarré sans s'être d'abord arrêté proprement. C'est la signature d'une coupure de courant, d'un plantage, d'un gel suivi d'un bouton d'arrêt maintenu. Dans le détail de l'événement, une ligne « BugcheckCode » à 0 indique en général qu'il n'y a pas eu d'écran bleu ; une autre valeur désigne le code d'un écran bleu.",
        "Événement 6008 (erreur) : « l'arrêt système précédent était inattendu ». Il est écrit au démarrage suivant et donne l'heure du dernier arrêt connu. Il double souvent le 41.",
        "Événement 1001 (journal Système) : un rapport de plantage a été enregistré, par exemple après un écran bleu. Il contient le code d'arrêt, utile pour chercher la cause sur le site de Microsoft.",
        "Événement 4101 (Display) : le pilote d'affichage a cessé de répondre et Windows l'a relancé. Un cas isolé est banal ; des cas répétés pointent vers le pilote graphique ou la carte.",
        "Source « disk », événements 7, 11, 51 et 153 : zones illisibles, erreurs de contrôleur, opérations que Windows a dû relancer. Plusieurs de ces événements sur le même disque interne justifient une sauvegarde sans attendre.",
        "Source WHEA-Logger : erreurs matérielles signalées par le processeur ou le chipset. Les erreurs corrigées sont fréquentes et souvent sans conséquence ; ce sont les erreurs non corrigées qui comptent.",
      ] },
      { type: "p", text: "Un seul arrêt brutal écrit souvent deux ou trois de ces événements à quelques secondes d'intervalle : le 41 au redémarrage, le 6008, et le 1001 s'il y a eu un écran bleu. Il s'agit d'un incident, pas de trois pannes. C'est pourquoi Nyctale regroupe les événements espacés de moins de dix minutes avant de compter." },
      { type: "h2", text: "Comment lire un événement et repérer un motif ?" },
      { type: "p", text: "Cliquez sur un événement : l'onglet « Général » donne une phrase de description, l'onglet « Détails » les données brutes. Le message est parfois obscur, mais trois informations suffisent : la source (qui a écrit l'événement), l'identifiant et l'heure. Les motifs sont plus parlants qu'un événement isolé : la même source qui revient chaque jour à la même heure, plusieurs erreurs groupées dans la même minute, ou une série qui commence juste après une mise à jour ou l'installation d'un pilote." },
      { type: "p", text: "Pour chercher une explication, recopiez le nom de la source et l'identifiant dans un moteur de recherche (par exemple « Kernel-Power 41 »), plutôt que tout le message. La documentation officielle se trouve sur [Microsoft Learn](https://learn.microsoft.com/windows/). Méfiez-vous des sites qui proposent de « réparer » l'événement : une ligne dans le journal décrit un symptôme, elle n'est pas un défaut à corriger." },
      { type: "p", text: "Si vous préférez la ligne de commande, PowerShell sait interroger le journal. La commande `Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 41, 6008, 1001; StartTime = (Get-Date).AddDays(-30) }` liste les trois événements ci-dessus sur trente jours. Nous l'avons lancée le 8 décembre 2026 sur un PC Windows 11 sain : elle fonctionne, et ne renvoie rien quand aucun de ces événements n'existe (le message « aucun événement » n'est pas une erreur, c'est un vrai zéro)." },
      { type: "h2", text: "Quand s'inquiéter, et quand ne pas s'inquiéter ?" },
      { type: "p", text: "Un PC sain affiche quelques erreurs et avertissements, surtout au démarrage : un service qui s'initialise trop tôt, un pilote qui se recharge. Ne vous inquiétez pas d'une erreur isolée, même rouge, si le PC fonctionne normalement. Ce qui doit retenir l'attention :" },
      { type: "ul", items: [
        "des erreurs répétées de la même source, jour après jour ;",
        "des événements qui coïncident avec le symptôme que vous observez (gel, plantage, lenteur) ;",
        "des événements critiques, surtout le 41 et le 1001 ;",
        "des erreurs de disque, qui justifient de sauvegarder d'abord et de chercher la cause ensuite.",
      ] },
      { type: "p", text: "Un PC qui a été réinitialisé ou dont le journal a été vidé semble « propre » sans l'être : l'absence d'événements ne prouve alors presque rien, ce qui compte aussi quand on [achète un PC d'occasion](/blog/acheter-un-pc-d-occasion-checklist-de-controle). Pour un démarrage qui échoue, voyez plutôt [Windows 11 qui ne démarre plus](/blog/windows-11-plante-au-demarrage)." },
      { type: "h2", text: "Que lit Nyctale dans ce journal à votre place ?" },
      { type: "p", text: "Si vous ne voulez pas fouiller le journal, [l'analyse gratuite de Nyctale](/) le fait en quelques secondes et le résume en clair. D'après son code, elle lit dans le journal Système, sur les 30 derniers jours, les événements 41, 6008 et 1001 (arrêts anormaux et plantages), les erreurs de disque (7, 11, 51, 153) en écartant les clés USB et disques externes, les erreurs matérielles WHEA, les réinitialisations du pilote graphique (4101) et, sur 14 jours, les événements de bridage du processeur." },
      { type: "p", text: "Pour les arrêts anormaux, elle regroupe les événements proches et compte des incidents : de un à deux sur trente jours, elle signale un point à surveiller ; à partir de trois, elle le classe parmi les alertes les plus sérieuses. Ces seuils sont des choix de l'outil, pas une norme de Microsoft." },
      { type: "p", text: "Ses limites : Nyctale ne lit pas tout le journal, seulement ces événements ciblés, et il ne remplace pas l'observateur pour une panne inhabituelle. Si Windows refuse l'accès au journal, il ne conclut pas à tort qu'il n'y a rien : il distingue « aucun événement » de « lecture impossible ». Et comme le journal est limité en taille, un incident très ancien n'y figure plus. [Les meilleurs logiciels gratuits de diagnostic PC](/blog/meilleurs-logiciels-gratuits-diagnostic-pc) comparent les autres outils qui lisent ces informations." },
      { type: "h2", text: "Conclusion : un journal est une chronologie" },
      { type: "p", text: "Ouvrez le journal Système, filtrez sur Critique et Erreur, repérez l'heure du symptôme et cherchez les événements 41, 6008 et 1001 : vous n'avez pas besoin de tout comprendre pour trouver l'indice utile. Une erreur seule est rarement un verdict ; une série qui coïncide avec votre problème est une piste. Et si vous préférez qu'un outil fasse ce tri, [l'analyse gratuite de Nyctale](/) est là pour ça." },
    ],
    faq: [
      { q: "Où trouver le journal d'événements de Windows ?", r: "Tapez « observateur d'événements » dans la recherche de Windows, ou lancez eventvwr.msc. Le journal utile pour les pannes est Journaux Windows, puis Système." },
      { q: "Quels niveaux faut-il regarder ?", r: "Critique et Erreur, sur la période autour du problème. Les événements d'information sont la plupart du temps normaux et noient le reste." },
      { q: "Que signifie l'événement 41 Kernel-Power ?", r: "Le système a redémarré sans s'être arrêté proprement : coupure de courant, plantage ou gel suivi d'un arrêt forcé. Le détail de l'événement indique un code d'écran bleu s'il y en a eu un." },
      { q: "Toutes les erreurs du journal sont-elles graves ?", r: "Non. Un PC sain en affiche quelques-unes, surtout au démarrage. Ce qui compte, ce sont les erreurs répétées, celles qui coïncident avec votre symptôme, et les événements critiques." },
      { q: "Nyctale lit-il le journal d'événements ?", r: "Oui, il lit dans le journal Système, sur 30 jours, les arrêts anormaux (41, 6008, 1001), les erreurs de disque et les erreurs matérielles, puis les résume en clair. Il ne remplace pas l'observateur pour une panne inhabituelle." },
    ],
    liens: ["ecran-bleu-windows-11", "pc-qui-redemarre-tout-seul", "meilleurs-logiciels-gratuits-diagnostic-pc", "windows-11-plante-au-demarrage", "pilotes-quand-les-mettre-a-jour-quand-s-abstenir"]
  },
  {
    slug: "nettoyer-son-pc-sans-optimiseurs-douteux",
    lang: "fr",
    traduction: "clean-your-pc-without-dodgy-optimisers",
    title: "Nettoyer son PC sans optimiseurs douteux : ce que Windows fait déjà",
    seoTitle: "Nettoyer son PC sans optimiseur douteux",
    excerpt: "Windows contient déjà de quoi libérer de l'espace et alléger un PC. Comment nettoyer avec les outils intégrés, ce qu'il ne faut pas toucher et pourquoi se méfier des « boosters ».",
    date: "2026-12-11",
    readMin: 8,
    blocks: [
      { type: "p", text: "Windows contient déjà ce qu'il faut pour nettoyer un PC : la rubrique Stockage, le Nettoyage de disque, la désinstallation des applications et la liste des programmes qui se lancent au démarrage. Un « optimiseur » tiers n'apporte presque rien de plus et ajoute du risque. La bonne méthode tient en deux temps : diagnostiquer d'abord, nettoyer ensuite, et seulement ce que vous comprenez." },
      { type: "p", text: "Vous avez sûrement déjà vu cette fenêtre qui annonce que votre PC a des centaines de « problèmes » et propose de tout réparer d'un clic. Le discours est rodé : il joue sur la peur pour vendre ou installer quelque chose. Cet article donne la voie sobre : ce que les outils de Windows savent faire, ce qu'il vaut mieux ne jamais faire, comment savoir ce qui ralentit vraiment votre machine, et ce qu'un outil de diagnostic honnête peut faire pour vous." },
      { type: "h2", text: "Pourquoi se méfier des optimiseurs et des « boosters » ?" },
      { type: "p", text: "Le problème n'est pas l'idée de nettoyer, c'est la façon de la vendre. Beaucoup de ces programmes affichent un compteur alarmant de « problèmes » qui n'en sont pas : des fichiers temporaires comptés comme des erreurs, des entrées de registre jugées « obsolètes » qui ne gênent personne. Plus le chiffre est gros, plus l'achat paraît urgent. Un diagnostic sérieux fait l'inverse : il dit quand tout va bien." },
      { type: "p", text: "Certains modifient le registre sans nécessité, ce qui peut déstabiliser Windows pour un gain que personne ne mesure. D'autres s'installent avec des modules publicitaires ou des programmes qui se lancent à chaque démarrage : l'outil censé alléger le PC finit alors dans la liste de ce qui le ralentit. Et il existe des programmes franchement malveillants qui se présentent comme des nettoyeurs. Pour reconnaître ce schéma, Cybermalveillance.gouv.fr décrit l'arnaque au faux support technique : un message qui fait peur et pousse à installer un outil ou à appeler un numéro. Sa fiche destinée aux seniors recommande, d'après l'extrait que nous en avons lu, de désinstaller sans attendre toute application suspecte installée à la demande d'un faux technicien." },
      { type: "h2", text: "Que peut-on faire avec les outils de Windows ?" },
      { type: "p", text: "Windows couvre l'essentiel du nettoyage utile. Les intitulés exacts varient un peu selon les versions : repérez-les dans les Paramètres (les chemins ci-dessous sont ceux de Windows 11, tels que les décrivent plusieurs guides et le texte de Nyctale)." },
      { type: "ul", items: [
        "Le stockage : Paramètres > Système > Stockage montre ce qui occupe la place, par catégorie, et propose de supprimer les fichiers temporaires avec un récapitulatif de l'espace à récupérer ;",
        "Le Nettoyage de disque : il supprime les fichiers temporaires et, via « Nettoyer les fichiers système », les restes d'anciennes mises à jour de Windows. Microsoft met plutôt en avant l'Assistant de stockage, mais l'ancien outil reste disponible ;",
        "Les applications : Paramètres > Applications, pour désinstaller celles que vous n'utilisez plus. C'est souvent là que se gagnent le plus de gigaoctets ;",
        "Le démarrage : Paramètres > Applications > Démarrage, où chaque programme a un interrupteur. Désactiver un démarrage n'efface rien : le programme reste installé et fonctionne quand vous l'ouvrez vous-même. Voir [les programmes au démarrage à désactiver](/blog/programmes-au-demarrage-lesquels-desactiver) ;",
        "La Corbeille et le dossier Téléchargements : deux endroits où des gigaoctets dorment sans que personne s'en souvienne.",
      ] },
      { type: "p", text: "Ces opérations sont lentes à décrire mais rapides à faire, et elles sont réversibles ou sans danger. Le seul point d'attention est le tri : un fichier que vous ne reconnaissez pas dans un dossier personnel n'est pas un « déchet » par définition." },
      { type: "h2", text: "Que ne faut-il surtout pas faire ?" },
      { type: "ul", items: [
        "nettoyer le registre à l'aveugle : le gain est minime, le risque est réel, et on ne le voit qu'après le redémarrage ;",
        "supprimer à la main des fichiers système « inutiles » dont on a lu le nom sur un forum ;",
        "installer plusieurs nettoyeurs « pour être sûr » : ils se gênent entre eux et chacun s'ajoute au démarrage ;",
        "désactiver des services Windows dont on ignore le rôle, parce qu'un tutoriel promettait un PC plus rapide ;",
        "payer pour « réparer » un problème annoncé par une fenêtre publicitaire ou un appel téléphonique.",
      ] },
      { type: "h2", text: "Comment savoir ce qui ralentit vraiment votre PC ?" },
      { type: "p", text: "Nettoyer sans diagnostic, c'est ranger un placard quand le problème est dans le moteur. Les causes d'un PC lent sont peu nombreuses : un disque presque plein, une mémoire saturée, un programme qui s'emballe, trop de programmes au démarrage, une machine qui chauffe ou un disque en fin de vie. Chacune se vérifie, et [l'article sur le PC qui rame sans raison](/blog/pc-qui-rame-sans-raison) donne la marche à suivre." },
      { type: "p", text: "Quelques repères, ceux que Nyctale utilise (ce sont des choix de l'outil, pas des normes officielles) : sur le disque du système, moins de 10 % de place libre est signalé comme un problème sérieux, parce que Windows n'a plus la place de travailler ; moins de 18 % comme un point à surveiller. Pour le démarrage, l'outil signale à partir de 12 programmes lancés automatiquement. Si vous êtes en dessous, désactiver des démarrages ne changera pas grand-chose, et le nettoyage non plus." },
      { type: "h2", text: "Que fait Nyctale, exactement, côté nettoyage ?" },
      { type: "p", text: "La réponse mérite d'être précise, parce que Nyctale n'est ni un optimiseur ni un simple « diagnostic sans action ». Son rôle est de lire l'état de la machine (disque, mémoire, démarrage, journal Windows) et de dire ce qui ne va pas, sans fausse alerte. L'analyse est gratuite. Quand le disque est trop plein, la version de bureau propose une correction, avec confirmation :" },
      { type: "ul", items: [
        "vider les dossiers temporaires de Windows, en les envoyant d'abord à la Corbeille ; un fichier utilisé par un programme ouvert est simplement ignoré ;",
        "puis vider la Corbeille ;",
        "ne jamais toucher à un dossier personnel dans ce nettoyage automatique ;",
        "pour les gros fichiers, lister les plus volumineux dans Téléchargements, Bureau, Documents, Images et Vidéos et vous laisser choisir : ce que vous cochez part à la Corbeille, rien n'est effacé définitivement ;",
        "pour le démarrage, désactiver une entrée sans la supprimer.",
      ] },
      { type: "p", text: "Nyctale ne fait pas de « nettoyage du registre » et ne vous annonce pas des centaines de problèmes. Son texte d'alerte pour un disque presque plein tient en une idée : faire de la place en vidant la Corbeille, en supprimant ce qui ne sert plus ou en déplaçant photos et vidéos vers un disque externe. Autrement dit, la même chose que ce que vous pouvez faire à la main avec Windows. Ce que l'outil apporte, c'est le diagnostic qui dit si c'est bien cela, et pas autre chose, qui pose problème. Voir aussi [ce que Nyctale lit dans votre PC](/blog/meilleurs-logiciels-gratuits-diagnostic-pc)." },
      { type: "h2", text: "Quand le nettoyage ne suffit-il pas ?" },
      { type: "p", text: "Quand la cause n'est pas du désordre logiciel. Trois cas reviennent :" },
      { type: "ul", items: [
        "un disque usé ou en mauvaise santé : aucun nettoyage ne ralentit la dégradation, il faut sauvegarder puis remplacer ; voyez [les signes d'un disque dur qui va lâcher](/blog/disque-dur-va-lacher-signes) ;",
        "une machine qui chauffe : si la cause est la poussière, aucun logiciel, aucun nettoyeur, aucune optimisation ne peut la corriger, et se méfier de tout programme qui promettrait le contraire est une bonne règle ; voir [le ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus) ;",
        "une machine trop ancienne pour vos usages : c'est une question de matériel, pas de rangement.",
      ] },
      { type: "p", text: "Si après avoir tout essayé le PC reste lent, lisez [avant de formater son PC](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter) : une analyse peut vous éviter une réinstallation inutile, ou au contraire vous confirmer qu'elle est la bonne solution." },
      { type: "h2", text: "Et si vous avez déjà installé un optimiseur douteux ?" },
      { type: "p", text: "Ne payez rien et ne rappelez aucun numéro affiché à l'écran. Ouvrez Paramètres > Applications, repérez le programme (et tout ce qui a été installé en même temps ou à la même date), puis désinstallez-le. Vérifiez ensuite le PC avec l'antivirus de Windows (Sécurité Windows) ou celui que vous utilisez déjà, et regardez la liste des programmes au démarrage. Si vous avez donné vos coordonnées bancaires ou laissé quelqu'un prendre la main sur votre PC, la fiche de Cybermalveillance.gouv.fr sur le faux support technique indique les démarches à suivre, dont l'opposition auprès de votre banque." },
      { type: "h2", text: "Conclusion : les outils intégrés suffisent presque toujours" },
      { type: "p", text: "Diagnostiquez, libérez de l'espace avec le Stockage de Windows, désinstallez ce qui ne sert plus, désactivez les démarrages inutiles : voilà l'essentiel, sans rien installer. Si vous voulez savoir en quelques secondes ce qui pèse vraiment sur votre PC, [l'analyse gratuite de Nyctale](/) le dit sans fausse alerte." },
    ],
    faq: [
      { q: "Faut-il un logiciel de nettoyage pour son PC ?", r: "Non, dans la grande majorité des cas. La rubrique Stockage, le Nettoyage de disque, la désinstallation des applications et la gestion du démarrage de Windows font l'essentiel du travail utile." },
      { q: "Les optimiseurs de PC sont-ils dangereux ?", r: "Certains le sont : fausses alertes pour pousser à l'achat, publicités, programmes qui s'ajoutent au démarrage, modifications inutiles du système, voire logiciels malveillants. Ce n'est pas le cas de tous, mais l'intérêt réel est faible." },
      { q: "Faut-il nettoyer le registre de Windows ?", r: "Pas à l'aveugle. Le gain de vitesse est minime et une mauvaise suppression peut déstabiliser Windows. Ce n'est pas ce qui ralentit un PC." },
      { q: "Comment libérer de l'espace sur son disque sans rien installer ?", r: "Par Paramètres > Système > Stockage, le Nettoyage de disque, la désinstallation des applications inutiles, et en vidant la Corbeille et le dossier Téléchargements." },
      { q: "Nyctale est-il un logiciel de nettoyage ?", r: "Non, c'est avant tout un outil de diagnostic. Quand le disque est trop plein, la version de bureau propose, avec confirmation, de vider les fichiers temporaires et la Corbeille, mais elle ne nettoie pas le registre et n'annonce pas de faux problèmes." },
    ],
    liens: ["pc-qui-rame-sans-raison", "programmes-au-demarrage-lesquels-desactiver", "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter", "disque-a-100-pourcent-windows"]
  },
  {
    slug: "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer",
    lang: "fr",
    traduction: "windows-safe-mode-when-to-use-it-and-how-to-enter",
    title: "Mode sans échec de Windows : quand l'utiliser et comment y entrer",
    seoTitle: "Mode sans échec Windows 11 : quand et comment y entrer",
    excerpt: "Le mode sans échec démarre Windows avec le strict minimum. À quoi il sert, comment y entrer même quand Windows ne démarre plus, quelle variante choisir, et comment en sortir sans rester coincé.",
    date: "2026-12-15",
    readMin: 8,
    blocks: [
      { type: "p", text: "Le mode sans échec démarre Windows avec seulement les fichiers et pilotes indispensables. Il sert à savoir si un problème vient de Windows lui-même ou d'un pilote, d'un programme ou d'un service ajouté après coup : si le PC fonctionne normalement en mode sans échec, le coupable est presque toujours parmi les éléments qui n'y sont pas chargés. Pour y entrer, passez par l'environnement de récupération : Dépannage, Options avancées, Paramètres de démarrage, Redémarrer, puis la touche 4 (ou F4)." },
      { type: "p", text: "Ce mode a une réputation de « dernier recours de technicien ». C'est en fait un outil de tri, aussi utile pour un écran noir au démarrage que pour un programme qui bloque tout. Cet article explique ce qu'il change, comment y entrer dans les trois situations courantes (Windows démarre, Windows ne démarre plus, vous êtes bloqué sur l'écran de connexion), quelle variante choisir, et comment en sortir. Si votre PC ne démarre plus du tout, lisez aussi [Windows 11 qui ne démarre plus ou plante au démarrage](/blog/windows-11-plante-au-demarrage)." },
      { type: "h2", text: "Que change le mode sans échec, concrètement ?" },
      { type: "p", text: "D'après la page de support de Microsoft, le mode sans échec démarre Windows « dans un état de base », avec un ensemble limité de fichiers et de pilotes : seuls les services et pilotes essentiels sont lancés. Les programmes qui se lancent au démarrage, les pilotes tiers non indispensables et la plupart des utilitaires ne sont pas chargés. L'affichage est souvent en basse résolution, avec une apparence dépouillée, et certaines fonctions manquent : c'est normal, ce n'est pas le signe d'une panne supplémentaire." },
      { type: "p", text: "Le raisonnement de Microsoft est un raisonnement par élimination : si le problème n'apparaît pas en mode sans échec, les paramètres par défaut et les pilotes de base ne sont probablement pas en cause, ce qui réduit la recherche. Si le problème apparaît aussi en mode sans échec, il vient plutôt de Windows lui-même, d'un fichier système abîmé ou du matériel : disque, mémoire, composant." },
      { type: "h2", text: "Quand utiliser le mode sans échec, et quand s'en passer ?" },
      { type: "p", text: "Il est utile quand Windows démarre mal ou plante dès qu'un élément se charge :" },
      { type: "ul", items: [
        "un écran noir ou un plantage juste après l'installation d'un pilote (carte graphique, imprimante, accessoire) ;",
        "une boucle de redémarrage ou un écran bleu qui revient à chaque démarrage, voir [l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11) ;",
        "un programme qui se lance au démarrage et fige tout : en mode sans échec, vous pouvez le désinstaller ou le désactiver ;",
        "un logiciel indésirable qui se rouvre ou se protège quand Windows fonctionne normalement ;",
        "un pilote ou une mise à jour récente à retirer, quand Windows normal ne tient plus assez longtemps pour le faire.",
      ] },
      { type: "p", text: "Il est inutile, voire trompeur, dans d'autres cas : un PC simplement lent n'a pas besoin de mode sans échec, et le fait qu'il soit rapide dans ce mode ne prouve rien puisque presque rien n'y est chargé. Pour la lenteur au démarrage, regardez plutôt [les programmes au démarrage](/blog/programmes-au-demarrage-lesquels-desactiver). Un problème qui ne se produit que sous une charge précise (jeu, montage, gros fichier) ne se reproduira pas non plus dans un mode aussi dépouillé." },
      { type: "h2", text: "Comment entrer en mode sans échec quand Windows démarre ?" },
      { type: "p", text: "Les trois chemins ci-dessous mènent au même écran. Les libellés exacts varient selon la version de Windows : suivez ce que votre écran affiche." },
      { type: "ul", items: [
        "Depuis l'écran de connexion ou le menu Démarrer : maintenez la touche Maj enfoncée en cliquant sur Redémarrer. Le PC redémarre sur un menu bleu : choisissez Dépannage, puis Options avancées, puis Paramètres de démarrage, puis Redémarrer.",
        "Depuis les Paramètres de Windows 11 : l'option « Redémarrer maintenant » du démarrage avancé se trouve dans la rubrique Système, puis Récupération (libellé vu dans des guides, à vérifier sur votre version). Le menu bleu s'ouvre de la même façon.",
        "Avec Configuration système (la commande msconfig, onglet Démarrer, case « Démarrage sécurisé ») : c'est une méthode décrite par des guides tiers, qui force le PC à redémarrer en mode sans échec. Attention : tant que la case est cochée, le PC y redémarrera à chaque fois.",
      ] },
      { type: "p", text: "Au redémarrage, l'écran Paramètres de démarrage liste des options numérotées. Appuyez sur la touche numérique ou la touche de fonction correspondante : 4 ou F4 pour le mode sans échec, 5 ou F5 pour le mode sans échec avec prise en charge réseau, 6 ou F6 pour le mode sans échec avec invite de commandes. Appuyer sur Entrée démarre Windows normalement. Si votre disque est chiffré avec BitLocker, Microsoft précise que la clé de récupération est nécessaire pour mener cette opération à bout : cherchez-la avant de commencer (compte Microsoft, notamment)." },
      { type: "h2", text: "Comment y entrer quand Windows ne démarre plus ?" },
      { type: "p", text: "Quand Windows échoue plusieurs fois à démarrer, il ouvre en général tout seul l'environnement de récupération : le même menu bleu que ci-dessus. Les guides conseillent, sinon, de provoquer cet affichage en coupant le PC par un appui long sur le bouton d'alimentation pendant le démarrage, deux ou trois fois de suite, jusqu'à voir apparaître l'écran de réparation. C'est une méthode brutale : une coupure en pleine écriture peut abîmer des fichiers, et elle laisse une trace dans le journal de Windows (l'événement 41, voir [l'observateur d'événements](/blog/observateur-d-evenements-windows-lire-le-journal)). Tentez-la seulement quand rien d'autre ne marche, et sans toucher au PC pendant les opérations de disque." },
      { type: "p", text: "Depuis ce menu, le chemin est le même : Dépannage, Options avancées, Paramètres de démarrage, Redémarrer. Si l'option Paramètres de démarrage n'apparaît pas, regardez dans « Voir plus d'options de récupération » ; si Windows RE ne se lance pas du tout, un support d'installation de Windows sur clé USB, créé depuis un autre PC, ouvre le même environnement de réparation." },
      { type: "h2", text: "Quelle variante choisir : 4, 5 ou 6 ?" },
      { type: "ul", items: [
        "Mode sans échec (4 ou F4) : le choix par défaut. Windows démarre sans pilote réseau, ce qui isole encore mieux le problème. À préférer pour désinstaller un pilote ou un programme.",
        "Mode sans échec avec prise en charge réseau (5 ou F5) : ajoute les pilotes et services réseau. À choisir si vous avez besoin d'Internet : télécharger un pilote, lancer une analyse antivirus en ligne, chercher une solution.",
        "Mode sans échec avec invite de commandes (6 ou F6) : ouvre une fenêtre de commandes au lieu du bureau habituel. Pour les commandes de réparation comme `sfc /scannow` ou DISM, qui se lancent aussi depuis le mode 4 ; l'invite sert surtout quand le bureau ne s'affiche pas.",
      ] },
      { type: "p", text: "Dans le même écran, trois autres options sont utiles à connaître : « Désactiver le redémarrage automatique en cas d'échec du système » (la 9), qui laisse l'écran bleu affiché au lieu de redémarrer ; « Activer la journalisation du démarrage » (la 2), qui écrit la liste des pilotes chargés dans un fichier ntbtlog.txt ; et « Activer la vidéo à faible résolution » (la 3), quand l'écran reste noir ou illisible après un changement d'affichage." },
      { type: "h2", text: "Que faire une fois en mode sans échec ?" },
      { type: "ul", items: [
        "Sauvegardez d'abord vos fichiers importants si le doute est sérieux (disque, symptômes inquiétants), vers un disque externe.",
        "Désinstallez le dernier pilote ou programme installé avant le problème : Paramètres, Applications, Applications installées, ou le Gestionnaire de périphériques pour un pilote (Propriétés, onglet Pilote, Version précédente du pilote).",
        "Désactivez les programmes au démarrage récents : Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Applications au démarrage.",
        "Lancez la vérification des fichiers système : `sfc /scannow` dans une invite de commandes ouverte en administrateur, puis DISM si elle trouve des fichiers qu'elle ne peut pas réparer.",
        "Lisez le journal : l'observateur d'événements fonctionne en mode sans échec, et les erreurs critiques à l'heure du problème donnent la piste.",
      ] },
      { type: "p", text: "Redémarrez ensuite normalement pour tester. Si le PC démarre bien, le problème était lié à ce que vous venez de retirer ou de désactiver ; sinon, il vient d'ailleurs, et c'est une information utile en soi." },
      { type: "h2", text: "Comment en sortir, et que faire si le PC reste en mode sans échec ?" },
      { type: "p", text: "En général, un simple redémarrage suffit pour retrouver Windows normal. Si le PC revient en mode sans échec à chaque démarrage, Microsoft indique la procédure : touches Windows + R, tapez `msconfig`, validez, ouvrez l'onglet Démarrer, décochez « Démarrage sécurisé » dans les options de démarrage, puis redémarrez. Cela arrive surtout quand le mode avait été forcé par cette même case." },
      { type: "h2", text: "Mode sans échec ou démarrage minimal : quelle différence ?" },
      { type: "p", text: "Les deux servent à isoler un conflit, mais ce n'est pas la même chose. Le mode sans échec est une option de démarrage qui charge un jeu fixe et réduit de pilotes et de services. Le démarrage minimal (clean boot en anglais) est un démarrage normal où vous désactivez vous-même, avec msconfig, les services non Microsoft et les programmes au démarrage, puis les réactivez par moitiés pour trouver lequel pose problème. Microsoft le présente comme plus fin, mais il suppose que Windows démarre : si le PC ne démarre pas, c'est l'environnement de récupération qu'il faut utiliser. Microsoft prévient aussi que modifier les options avancées de la Configuration système sans guidance « peut rendre l'ordinateur inutilisable » : notez ce que vous changez, et remettez tout en démarrage normal après le test." },
      { type: "h2", text: "Que fait Nyctale dans tout cela ?" },
      { type: "p", text: "Nyctale ne lance pas le mode sans échec et ne dit pas s'il faut y aller : c'est un choix que l'on fait avant, au démarrage, quand Windows ne fonctionne pas. Son rôle commence quand le PC fonctionne à nouveau. [L'analyse gratuite](/) lit en une vingtaine de secondes le journal de Windows (arrêts brutaux, erreurs de disque, redémarrages), l'état du disque et les programmes au démarrage, ce qui donne souvent la piste qu'on cherchait en mode sans échec : un programme qui bloque le démarrage, un disque qui fatigue, des arrêts répétés. Elle n'identifie pas, en revanche, un pilote précis fautif, et ne répare pas à votre place un démarrage impossible." },
      { type: "h2", text: "Conclusion : un outil de tri, pas une panne de plus" },
      { type: "p", text: "Retenez l'essentiel : le mode sans échec charge le minimum, il permet de savoir si le coupable est un pilote ou un programme, on y entre par Dépannage, Options avancées, Paramètres de démarrage puis la touche 4, et on en sort en redémarrant. Une fois le PC revenu, [lancez l'analyse gratuite de Nyctale](/) pour comprendre ce qui s'est passé et éviter que cela se reproduise." },
    ],
    faq: [
      { q: "À quoi sert le mode sans échec de Windows ?", r: "À démarrer Windows avec le strict minimum de fichiers et de pilotes, pour savoir si un problème vient d'un pilote, d'un programme ou de Windows lui-même, et pour retirer ce qui bloque le démarrage normal." },
      { q: "Comment entrer en mode sans échec sous Windows 11 ?", r: "Maintenez Maj en cliquant sur Redémarrer, puis Dépannage, Options avancées, Paramètres de démarrage, Redémarrer, et appuyez sur 4 ou F4. Sur un PC qui ne démarre plus, l'environnement de récupération s'ouvre souvent seul après plusieurs échecs." },
      { q: "Quelle différence entre les touches 4, 5 et 6 ?", r: "4 ou F4 : mode sans échec simple. 5 ou F5 : avec prise en charge réseau, pour accéder à Internet. 6 ou F6 : avec invite de commandes, au lieu du bureau." },
      { q: "Le mode sans échec efface-t-il mes fichiers ?", r: "Non, il ne supprime rien : c'est seulement une autre façon de démarrer Windows. Sauvegardez quand même vos fichiers si le disque ou le démarrage vous inquiète." },
      { q: "Mon PC reste en mode sans échec à chaque démarrage, que faire ?", r: "Ouvrez msconfig (Windows + R), onglet Démarrer, décochez « Démarrage sécurisé », validez et redémarrez." },
    ],
    liens: ["windows-11-plante-au-demarrage", "ecran-bleu-windows-11", "programmes-au-demarrage-lesquels-desactiver", "observateur-d-evenements-windows-lire-le-journal", "pilotes-quand-les-mettre-a-jour-quand-s-abstenir", "sfc-scannow-et-dism-quel-ordre-lire-le-resultat"]
  },
  {
    slug: "pilotes-quand-les-mettre-a-jour-quand-s-abstenir",
    lang: "fr",
    traduction: "drivers-when-to-update-and-when-to-hold-off",
    title: "Pilotes : quand les mettre à jour, quand s'abstenir",
    seoTitle: "Mettre à jour ses pilotes Windows : quand et comment",
    excerpt: "Faut-il mettre à jour tous ses pilotes ? Rarement. Les cas où c'est utile, comment le faire sans risque avec les outils de Windows, et comment revenir au pilote précédent si le problème empire.",
    date: "2026-12-18",
    readMin: 8,
    blocks: [
      { type: "p", text: "Mettez un pilote à jour quand une raison précise le justifie : un problème que la nouvelle version corrige, un correctif de sécurité annoncé par le fabricant, ou un matériel ou un jeu qui exige une version récente. Quand tout fonctionne, laissez-le tranquille : une mise à jour peut aussi introduire un défaut, et Windows Update s'occupe déjà de la plupart des pilotes courants. Avant tout changement, notez la version actuelle et sachez comment revenir en arrière." },
      { type: "p", text: "Les programmes qui promettent de « mettre à jour tous vos pilotes en un clic » séduisent, mais ils répondent à un besoin que la plupart des PC n'ont pas. Cet article donne une méthode : qui met déjà vos pilotes à jour, dans quels cas agir, comment le faire proprement avec les outils de Windows, comment annuler, et ce que Nyctale peut (et ne peut pas) vous dire sur le sujet." },
      { type: "h2", text: "Qu'est-ce qu'un pilote, et qui met déjà les vôtres à jour ?" },
      { type: "p", text: "Un pilote est le petit logiciel qui permet à Windows de dialoguer avec un composant ou un périphérique : carte graphique, carte son, Wi-Fi, imprimante, pavé tactile. Quand il fonctionne mal, les symptômes vont du simple défaut d'affichage au plantage, voire à l'écran bleu : un pilote figure parmi les causes les plus courantes, comme l'explique [la page sur l'écran bleu sous Windows 11](/blog/ecran-bleu-windows-11)." },
      { type: "p", text: "Selon la [page de support de Microsoft sur la mise à jour des pilotes](https://support.microsoft.com/fr-fr/windows/mettre-%C3%A0-jour-les-pilotes-manuellement-dans-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6), la meilleure façon d'obtenir des mises à jour de pilotes est de passer automatiquement par Windows Update. Il couvre notamment les cartes réseau, les imprimantes, les scanners et les cartes vidéo, et ses pilotes sont normalement récents. Le Gestionnaire de périphériques et le site du fabricant sont les deux autres voies, utiles pour un cas précis. Autrement dit : si Windows Update est à jour, vous n'avez en général rien de plus à faire." },
      { type: "h2", text: "Quand faut-il mettre à jour un pilote ?" },
      { type: "ul", items: [
        "Un problème précis que la nouvelle version corrige : les notes de version du fabricant le disent. Si vos symptômes n'y figurent pas, rien ne prouve que la mise à jour les réglera.",
        "Un composant qui se comporte mal juste après une mise à jour de Windows. Microsoft précise que, si le problème est apparu après une mise à jour par Windows Update, réinstaller le pilote précédent le résout souvent : le bon geste peut donc être de revenir en arrière plutôt que d'avancer.",
        "Un correctif de sécurité ou de stabilité annoncé par le fabricant de l'appareil ou du composant.",
        "Un matériel neuf, ou un jeu dont la page indique une version minimale du pilote graphique.",
        "Un pilote graphique qui plante à répétition : c'est le seul cas que Nyctale repère lui-même (voir plus bas).",
      ] },
      { type: "h2", text: "Quand vaut-il mieux s'abstenir ?" },
      { type: "ul", items: [
        "Quand tout fonctionne : une mise à jour apporte un risque sans bénéfice visible.",
        "Quand un outil tiers propose de tout mettre à jour d'un coup. Microsoft demande d'éviter de télécharger des pilotes ailleurs que sur le site officiel du fabricant ; un programme qui va les chercher ailleurs sort de ce cadre. Même réflexe de prudence pour les « optimiseurs » : voir [nettoyer son PC sans optimiseurs douteux](/blog/nettoyer-son-pc-sans-optimiseurs-douteux).",
        "Juste avant un travail important, un examen ou une présentation : si la mise à jour se passe mal, vous perdez du temps au pire moment.",
        "Quand le problème n'est probablement pas un pilote : un PC simplement lent n'a presque jamais besoin d'un autre pilote, voir [pourquoi un PC rame sans raison](/blog/pc-qui-rame-sans-raison).",
      ] },
      { type: "h2", text: "Comment mettre à jour un pilote sans prendre de risque ?" },
      { type: "p", text: "L'ordre compte plus que l'outil :" },
      { type: "ol", items: [
        "Notez la version actuelle. Faites un clic droit sur le menu Démarrer, ouvrez le Gestionnaire de périphériques, développez la catégorie du composant, faites un clic droit sur l'appareil, Propriétés, onglet Pilote : la date et la version s'y affichent en général. Une capture d'écran suffit.",
        "Prévoyez le filet de sécurité. Si la protection du système est activée sur votre PC, créez un point de restauration ; sinon, sauvegardez au moins vos fichiers importants.",
        "Essayez d'abord la voie automatique : clic droit sur l'appareil, Mettre à jour le pilote, puis « Rechercher automatiquement un pilote logiciel mis à jour ». Si Windows n'en trouve pas, Microsoft indique qu'il propose de chercher dans Windows Update.",
        "Sinon, passez par le fabricant. Téléchargez le pilote sur son site officiel, en vérifiant qu'il correspond à votre version et à l'architecture de Windows (Microsoft insiste sur ce point), décompressez-le si besoin, puis dans Mettre à jour le pilote choisissez « Rechercher des pilotes sur mon ordinateur » et indiquez le dossier. Si le pilote installé est déjà le plus récent, Windows l'affiche.",
        "Un seul pilote à la fois, puis redémarrez et testez : si un problème apparaît, vous savez lequel est en cause.",
      ] },
      { type: "h2", text: "Comment revenir en arrière si le problème empire ?" },
      { type: "p", text: "Trois niveaux, du plus léger au plus lourd :" },
      { type: "ul", items: [
        "Version précédente du pilote : Gestionnaire de périphériques, clic droit sur l'appareil, Propriétés, onglet Pilote, bouton « Version précédente du pilote ». Il faut être connecté avec des droits d'administrateur, et le bouton ne sert que s'il existe un pilote précédent à rétablir.",
        "Désinstaller l'appareil, puis redémarrer : Microsoft indique que Windows tente alors de réinstaller le pilote tout seul (certains appareils, comme les imprimantes, demandent une réinstallation manuelle).",
        "Restauration du système, si vous avez créé un point avant l'installation : elle ramène Windows à l'état d'avant.",
      ] },
      { type: "p", text: "Si le PC ne démarre plus normalement après l'installation, le [mode sans échec](/blog/mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer) permet de retirer le pilote ; la page [Windows 11 plante au démarrage](/blog/windows-11-plante-au-demarrage) détaille les autres pistes." },
      { type: "h2", text: "Que voit Nyctale, et que ne voit-il pas ?" },
      { type: "p", text: "Nyctale ne liste pas vos pilotes, ne compare pas leur version à celle d'un fabricant, ne dit pas qu'un pilote est « périmé » et n'en installe aucun : cette information n'est pas dans ce qu'il lit. Un seul cas est surveillé. [L'analyse gratuite](/) cherche dans le journal de Windows, sur 30 jours, l'événement 4101 de la source Display, qui signifie que le pilote d'affichage a cessé de répondre et que Windows a dû le relancer (écran noir quelques secondes, jeu ou vidéo qui se fige ou se ferme)." },
      { type: "p", text: "Un incident isolé est banal. À partir de deux incidents distincts, Nyctale le signale et conseille d'installer le dernier pilote depuis le site du fabricant (NVIDIA, AMD ou Intel) ; si les plantages continuent avec un pilote propre, il invite à faire vérifier la carte graphique, son refroidissement et son alimentation. Pour tout autre composant, ce sont les symptômes et les outils de Windows qui guident. Pour lire ces événements vous-même, voir [l'observateur d'événements de Windows](/blog/observateur-d-evenements-windows-lire-le-journal)." },
      { type: "h2", text: "Que faire si le problème persiste après le changement ?" },
      { type: "p", text: "Un défaut qui commence juste après la mise à jour pointe vers elle : revenez en arrière et regardez si le symptôme disparaît. S'il ne change pas, le pilote n'était sans doute pas en cause. Cherchez alors ailleurs, par exemple avec [PC qui freeze : matériel ou logiciel ?](/blog/pc-qui-freeze-materiel-ou-logiciel) ou, après des redémarrages inexpliqués, [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "h2", text: "Conclusion : une raison, un filet de sécurité" },
      { type: "p", text: "Un pilote se met à jour pour une raison précise, après avoir noté la version et prévu le retour en arrière, par Windows Update ou le site du fabricant, un composant à la fois. Si vous voulez d'abord savoir ce que Windows a journalisé sur votre PC (arrêts brutaux, erreurs de disque, pilote graphique), [lancez l'analyse gratuite de Nyctale](/)." },
    ],
    faq: [
      { q: "Faut-il mettre à jour tous ses pilotes ?", r: "Non. Seulement quand une raison précise le justifie : un problème corrigé, un correctif de sécurité, un matériel ou un jeu qui l'exige. Windows Update gère déjà la plupart des pilotes courants." },
      { q: "Où télécharger un pilote en sécurité ?", r: "Via Windows Update, le Gestionnaire de périphériques ou le site officiel du fabricant. Microsoft demande d'éviter les autres sites." },
      { q: "Comment revenir à l'ancien pilote ?", r: "Gestionnaire de périphériques, Propriétés de l'appareil, onglet Pilote, « Version précédente du pilote » (droits d'administrateur requis). Sinon, désinstallez l'appareil et redémarrez, ou utilisez une restauration du système." },
      { q: "Les logiciels de mise à jour de pilotes sont-ils sûrs ?", r: "Nous ne les avons pas testés. Microsoft recommande de ne télécharger les pilotes que sur le site officiel du fabricant : un outil qui les récupère ailleurs sort de ce conseil." },
      { q: "Nyctale met-il à jour les pilotes ?", r: "Non. Il ne les liste ni ne les installe. Il signale seulement des plantages répétés du pilote graphique lus dans le journal de Windows." },
    ],
    liens: ["ecran-bleu-windows-11", "windows-11-plante-au-demarrage", "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer", "observateur-d-evenements-windows-lire-le-journal"]
  },
  {
    slug: "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment",
    lang: "fr",
    traduction: "windows-fast-startup-why-your-pc-never-fully-shuts-down",
    title: "Démarrage rapide de Windows : pourquoi votre PC ne s'éteint pas vraiment",
    seoTitle: "Démarrage rapide Windows 11 : pourquoi le PC ne s'éteint pas vraiment",
    excerpt: "Sous Windows, « Arrêter » n'est pas un arrêt complet : c'est le démarrage rapide. Ce que cela change, comment voir si votre PC est concerné, quand le désactiver et comment faire.",
    date: "2026-12-22",
    readMin: 7,
    blocks: [
      { type: "p", text: "Oui : sous Windows, cliquer sur Arrêter n'éteint pas complètement l'ordinateur. Par défaut, Windows applique le démarrage rapide : il ferme votre session, puis enregistre l'état du système dans le fichier d'hibernation, ce qui accélère le démarrage suivant. Conséquence : un PC que vous « éteignez » chaque soir peut afficher plusieurs jours de fonctionnement sans interruption, et un problème logiciel qui persiste d'un arrêt à l'autre n'a rien de mystérieux. Le vrai redémarrage, lui, passe par le bouton Redémarrer." },
      { type: "p", text: "Ce n'est pas un défaut : c'est une fonction voulue, utile pour la rapidité. Mais elle explique une situation que beaucoup vivent sans la comprendre : « j'ai éteint et rallumé, le problème est toujours là ». Cet article explique ce que fait le démarrage rapide, comment vérifier si votre PC est concerné, quand il vaut mieux le désactiver et comment faire. Si votre problème est plutôt un PC lent dès l'allumage, lisez aussi [PC lent au démarrage](/blog/pc-lent-au-demarrage)." },
      { type: "h2", text: "Qu'est-ce que le démarrage rapide, concrètement ?" },
      { type: "p", text: "Windows a trois façons de démarrer : à froid (le démarrage classique), en sortie d'hibernation, et le démarrage rapide, qui combine les deux et existe depuis Windows 8. D'après la documentation de Microsoft pour les développeurs de pilotes, Windows effectue d'abord une séquence d'arrêt complète puis enregistre un fichier d'hibernation ; au démarrage suivant, il recharge simplement ce fichier au lieu de tout reconstruire. Microsoft indique qu'un démarrage rapide demande en général nettement moins de temps qu'un démarrage à froid." },
      { type: "p", text: "Vu de l'utilisateur, tout ressemble à un arrêt complet : l'écran s'éteint, les ventilateurs s'arrêtent. La documentation de Microsoft précise pourtant que le système est en réalité passé par l'état d'hibernation (S4) tout en donnant l'apparence d'un arrêt complet (S5). Autre précision de la même page : avec le démarrage rapide, la session utilisateur est fermée avant l'enregistrement du fichier, ce qui le distingue d'une hibernation classique, où la session est conservée. Enfin, Microsoft note que c'est la transition par défaut quand on demande l'arrêt du système." },
      { type: "p", text: "Le fichier d'hibernation (hiberfil.sys) occupe de la place : selon Microsoft, une version réduite, utilisable seulement par le démarrage rapide, représente environ 20 % de la mémoire physique, contre 40 % pour un fichier complet (hibernation, veille hybride). Détail pratique : sans hibernation, pas de démarrage rapide. Désactiver l'hibernation avec `powercfg /hibernate off` supprime donc aussi le démarrage rapide, même si Windows peut continuer à indiquer qu'il est activé dans la base de registre." },
      { type: "h2", text: "Pourquoi Arrêter ne règle-t-il pas un problème ?" },
      { type: "p", text: "Parce que l'arrêt ne remet pas tout à zéro. La session utilisateur est fermée, mais ce que Windows sauvegarde pour accélérer le démarrage suivant (le noyau, les pilotes et leur état) est restauré plutôt que reconstruit. Un pilote ou un service qui s'est mis dans un mauvais état peut donc réapparaître dans le même état après un arrêt suivi d'un rallumage. C'est pourquoi les dépanneurs répètent : « essayez Redémarrer, pas Arrêter »." },
      { type: "p", text: "Le bouton Redémarrer, lui, déclenche un arrêt complet puis un démarrage à froid : c'est la différence avec Arrêter quand le démarrage rapide est actif. D'après Microsoft, un arrêt complet (S5) se produit notamment quand un redémarrage est demandé. Et si le démarrage rapide est désactivé, arrêt et redémarrage deviennent tous deux de vrais redémarrages complets." },
      { type: "p", text: "Les symptômes typiques d'un démarrage rapide qui masque un problème : un programme qui se bloque toujours de la même façon après plusieurs arrêts, un périphérique (Wi-Fi, Bluetooth, imprimante) qui ne revient pas tant qu'on n'a pas redémarré, une lenteur qui s'accentue au fil des jours, une mise à jour qui semble « ne pas s'appliquer ». Ces cas ne prouvent pas que le démarrage rapide est en cause, mais ils justifient de tester un vrai redémarrage avant d'aller plus loin. Après des plantages ou des arrêts brusques, voir plutôt [PC qui redémarre tout seul](/blog/pc-qui-redemarre-tout-seul)." },
      { type: "h2", text: "Comment savoir si votre PC est concerné ?" },
      { type: "p", text: "Le plus simple : ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performances, puis Processeur. Le champ « Durée de fonctionnement » (le libellé varie selon la version) affiche depuis combien de temps Windows tourne sans vrai redémarrage. Si vous éteignez votre PC chaque soir mais que ce compteur affiche plusieurs jours, le démarrage rapide est actif : l'arrêt n'a pas remis le compteur à zéro. Un redémarrage (bouton Redémarrer) le ramène à zéro." },
      { type: "p", text: "Cela ne dit pas pour autant que c'est un problème. Un PC qui tourne sans souci depuis cinq jours n'a besoin de rien. Le compteur devient intéressant quand un bug revient d'un arrêt à l'autre, ou quand l'ordinateur ralentit au fil de la semaine : un redémarrage complet libère la mémoire et débloque les programmes coincés. Pour comprendre ce qui occupe la machine entre-temps, voir [mémoire RAM saturée](/blog/memoire-ram-saturee-comment-la-lire)." },
      { type: "h2", text: "Faut-il désactiver le démarrage rapide ?" },
      { type: "p", text: "Pas systématiquement. Le démarrage rapide fait gagner du temps à chaque allumage, et si votre PC se comporte bien, rien ne l'impose. Il vaut mieux le désactiver dans ces situations :" },
      { type: "ul", items: [
        "un même problème revient après chaque arrêt et ne disparaît qu'avec Redémarrer ;",
        "votre compteur de fonctionnement indique plusieurs jours alors que vous éteignez chaque soir, avec une machine qui ralentit ;",
        "vous avez installé un pilote ou un périphérique et voulez un démarrage à froid à chaque fois pour tester proprement ;",
        "vous utilisez la fonction de réveil par le réseau (Wake-on-LAN) : Microsoft indique qu'elle n'est pas prise en charge depuis l'état de démarrage rapide, ni depuis l'arrêt complet « soft off », mais depuis la veille (S3) ou l'hibernation (S4).",
      ] },
      { type: "p", text: "Le prix à payer est un démarrage un peu plus long, dont la durée dépend de votre disque : sur un SSD, la différence est souvent modeste, mais nous ne l'avons pas mesurée et ne donnons donc pas de chiffre. Si vous hésitez, essayez d'abord quelques jours d'utilisation avec Redémarrer à la place d'Arrêter : cela donne la même remise à zéro, sans rien modifier." },
      { type: "h2", text: "Comment le désactiver, étape par étape ?" },
      { type: "ol", items: [
        "Ouvrez le Panneau de configuration, puis Matériel et audio, puis Options d'alimentation.",
        "Cliquez sur « Choisir l'action des boutons d'alimentation ».",
        "Cliquez sur « Modifier des paramètres actuellement non disponibles » (droits d'administrateur requis) : sans cela, la case reste grisée.",
        "Décochez « Activer le démarrage rapide (recommandé) », puis « Enregistrer les modifications ».",
        "Redémarrez : le prochain arrêt sera un vrai arrêt complet.",
      ] },
      { type: "p", text: "Si la case n'apparaît pas du tout, l'hibernation est probablement désactivée sur votre PC : dans ce cas, le démarrage rapide n'existe déjà plus, puisqu'il repose sur le fichier d'hibernation. Pour le réactiver plus tard, il faut réactiver l'hibernation puis recocher la case. Les libellés peuvent différer légèrement selon la version de Windows : suivez ce que votre écran affiche." },
      { type: "h2", text: "Que fait Nyctale à ce sujet ?" },
      { type: "p", text: "C'est l'une des vérifications de Nyctale (la règle R3, « redémarrages qui n'en sont pas »). Il lit dans le registre si le démarrage rapide est activé, vérifie que l'hibernation existe bien (sans elle, il n'accuse pas le démarrage rapide), puis compte dans le journal de Windows les arrêts (événement 6006) survenus depuis le dernier vrai démarrage. Si vous avez éteint le PC alors qu'il fonctionne sans interruption, il vous le dit clairement ; s'il tourne depuis quatre jours ou plus avec le démarrage rapide actif, ou depuis dix jours sans, il vous suggère simplement de redémarrer." },
      { type: "p", text: "Il peut aussi, avec votre confirmation, désactiver le démarrage rapide ou lancer le redémarrage à votre place. Ce qu'il ne fait pas : il ne juge pas si le démarrage rapide est la cause de votre problème, il constate seulement que vos arrêts n'ont pas remis la machine à zéro. [L'analyse gratuite](/) prend une vingtaine de secondes." },
      { type: "h2", text: "Conclusion : Redémarrer remet à zéro, Arrêter pas forcément" },
      { type: "p", text: "Retenez l'essentiel : sous Windows, Arrêter active le démarrage rapide, qui ressemble à un arrêt mais n'en est pas un ; seul Redémarrer garantit un démarrage à froid. Ce n'est pas un défaut, mais c'est une explication fréquente quand un bug survit à plusieurs arrêts. Vous pouvez simplement prendre l'habitude de redémarrer de temps en temps, ou désactiver la fonction si vous préférez un vrai arrêt. Pour vérifier d'un coup la durée sans vrai redémarrage, la mémoire, le disque et les programmes au démarrage, [lancez l'analyse gratuite de Nyctale](/)." },
    ],
    faq: [
      { q: "Arrêter et Redémarrer, est-ce la même chose sous Windows ?", r: "Non. Avec le démarrage rapide actif (le réglage par défaut), Arrêter enregistre l'état du système dans le fichier d'hibernation pour accélérer le démarrage suivant, alors que Redémarrer fait un arrêt complet puis un démarrage à froid." },
      { q: "Comment savoir si le démarrage rapide est activé ?", r: "Panneau de configuration, Options d'alimentation, « Choisir l'action des boutons d'alimentation » : la case « Activer le démarrage rapide » est cochée ou non. Le Gestionnaire des tâches (Performances, Processeur) montre aussi la durée de fonctionnement." },
      { q: "Désactiver le démarrage rapide abîme-t-il le PC ?", r: "Non, c'est un réglage de Windows. La seule conséquence attendue est un démarrage un peu plus long." },
      { q: "Pourquoi la case « Activer le démarrage rapide » est-elle grisée ou absente ?", r: "Elle est grisée tant que vous n'avez pas cliqué sur « Modifier des paramètres actuellement non disponibles ». Si elle n'apparaît pas du tout, l'hibernation est sans doute désactivée, et le démarrage rapide avec elle." },
      { q: "Nyctale désactive-t-il le démarrage rapide tout seul ?", r: "Non : il le propose et demande votre confirmation avant de modifier le réglage ou de redémarrer l'ordinateur." },
    ],
    liens: ["pc-lent-au-demarrage", "pc-qui-redemarre-tout-seul", "memoire-ram-saturee-comment-la-lire", "programmes-au-demarrage-lesquels-desactiver"]
  },
  {
    slug: "antimalware-service-executable-processeur-100",
    lang: "fr",
    traduction: "antimalware-service-executable-high-cpu",
    title: "Antimalware Service Executable à 100 % du processeur : pourquoi, et que faire",
    seoTitle: "Antimalware Service Executable à 100 % du CPU : que faire ?",
    excerpt: "MsMpEng.exe est le moteur de Microsoft Defender, pas un virus. Pourquoi il monte si haut, surtout quand vous ne touchez à rien, comment savoir ce qu'il analyse, et le conseil très répandu à ne pas suivre.",
    image: { src: "/images/blog/nyctale-antimalware-fr.jpg", alt: "Charge mesurée de MsMpEng, en pourcentage du processeur entier : 1,8 % en moyenne au calme, 12,1 % pendant la copie de 38 343 petits fichiers, 12,3 % pendant une analyse rapide lancée à la main, avec des pointes proches de 40 %" },
    date: "2026-12-24",
    readMin: 8,
    blocks: [
      { type: "p", text: "Antimalware Service Executable (fichier MsMpEng.exe) est le moteur de Microsoft Defender, l'antivirus intégré à Windows. Quand il occupe beaucoup le processeur, c'est le plus souvent qu'il analyse des fichiers : une analyse planifiée pendant que le PC ne sert pas, une analyse que vous avez lancée, ou beaucoup de fichiers ouverts ou copiés d'un coup. Ce n'est ni un virus ni une panne, et la charge retombe une fois le travail fini. Ce qui mérite votre attention, c'est une charge forte qui revient chaque jour pendant que vous travaillez." },
      { type: "p", text: "Cet article s'en tient à ce service précis. Nous avons lu ce que Microsoft documente sur son moteur, puis mesuré sa charge sur un vrai portable. Vous trouverez comment vérifier que le fichier est authentique, ce qui le fait monter, comment retrouver l'heure de ses analyses, et ce qu'il vaut mieux ne pas faire. Pour la question plus large du choix et du poids d'un antivirus, voyez [un antivirus ralentit-il vraiment un PC ?](/blog/un-antivirus-ralentit-il-vraiment-un-pc)" },
      { type: "h2", text: "Antimalware Service Executable est-il un virus ?" },
      { type: "p", text: "Non, c'est un composant de Windows. Il tourne en permanence, car la protection en temps réel contrôle les fichiers et les programmes au moment où ils sont ouverts ou lancés. Son nom affiché change selon les versions : sur notre PC de test (Windows 11, Defender 4.18.26110), le fichier se présente comme « Microsoft Defender Antimalware Service ». C'est bien le même programme, MsMpEng.exe." },
      { type: "p", text: "Un logiciel malveillant peut en revanche emprunter ce nom. La vérification prend une minute, sans rien installer :" },
      { type: "ol", items: [
        "Appuyez sur Windows + R, tapez services.msc et validez.",
        "Dans la liste, double-cliquez sur « Service Microsoft Defender Antivirus ».",
        "Lisez le chemin du fichier exécutable. Il doit pointer vers C:\\ProgramData\\Microsoft\\Windows Defender\\Platform\\, suivi d'un numéro de version, puis MsMpEng.exe. Une copie d'origine se trouve aussi dans C:\\Program Files\\Windows Defender.",
        "Ouvrez ce dossier (copiez le chemin dans la barre d'adresse de l'Explorateur), faites un clic droit sur MsMpEng.exe, puis Propriétés, onglet Signatures numériques : le signataire doit être Microsoft.",
      ] },
      { type: "p", text: "Un MsMpEng.exe lancé depuis Téléchargements, AppData ou un dossier temporaire n'a rien à faire là. Dans ce cas, lancez une analyse hors ligne : Sécurité Windows, Protection contre les virus et menaces, Options d'analyse, Microsoft Defender Antivirus (analyse hors ligne). Le PC redémarre et l'analyse se fait avant le chargement de Windows : enregistrez votre travail d'abord." },
      { type: "h2", text: "Pourquoi monte-t-il jusqu'à 100 % du processeur ?" },
      { type: "p", text: "Voici cinq situations que la documentation de Microsoft permet d'expliquer, en commençant par la plus surprenante." },
      { type: "ul", items: [
        "Une analyse planifiée pendant que le PC est inactif. On lit partout que Defender se limite à 50 % du processeur. C'est la valeur par défaut, mais Microsoft précise qu'elle est ignorée quand l'analyse tourne sur un ordinateur inactif, ce qui est aussi le réglage par défaut ([description des réglages de Defender](https://learn.microsoft.com/fr-fr/powershell/module/defender/set-mppreference)). Vous revenez devant l'écran, le ventilateur souffle et le chiffre est énorme : c'est prévu ainsi.",
        "Une analyse lancée à la main. Elle ignore elle aussi cette limite ([bonnes pratiques d'analyse](https://learn.microsoft.com/fr-fr/defender-endpoint/mdav-scan-best-practices)).",
        "Beaucoup de fichiers d'un coup : installer un jeu, décompresser une archive, copier un dossier de projet, ou transférer tous ses fichiers sur [un PC neuf](/blog/pc-neuf-que-faire-en-premier). Chaque fichier est contrôlé au passage. Microsoft cite aussi les programmes non signés et les formats complexes, longs à ouvrir ([causes d'une forte charge](https://learn.microsoft.com/fr-fr/defender-endpoint/troubleshoot-performance-issues)).",
        "Une mise à jour des définitions. Selon la même page, Defender analyse par défaut l'appareil après avoir reçu de nouvelles définitions : une analyse peut donc partir en dehors de l'heure prévue.",
        "Un autre logiciel de sécurité. Deux outils qui contrôlent les mêmes fichiers se gênent ; Microsoft range ces conflits parmi les pistes à vérifier.",
      ] },
      { type: "p", text: "Sur un PC ancien ou peu puissant, chacune de ces situations se remarque davantage, d'abord à l'oreille : voyez [le ventilateur qui ne s'arrête plus](/blog/ventilateur-qui-ne-sarrete-plus)." },
      { type: "h2", text: "Quelle charge est normale ? Ce que nous avons mesuré" },
      { type: "p", text: "Nous avons relevé toutes les trois secondes le temps processeur de MsMpEng.exe sur un portable de 2017 (Core i5-8250U, 8 cœurs logiques, Windows 11), le 24 décembre 2026. Les pourcentages portent sur le processeur entier, comme dans le Gestionnaire des tâches." },
      { type: "ul", items: [
        "PC allumé, sans tâche lourde : 1,8 % en moyenne, avec une pointe à 14,9 %.",
        "Copie d'un dossier de 38 343 petits fichiers (322 Mo) : 12,1 % en moyenne pendant 2 min 10, avec une pointe à 39,9 %.",
        "Analyse rapide lancée à la main : 12,3 % en moyenne pendant 2 min 21, avec une pointe à 39,8 %.",
      ] },
      { type: "p", text: "Deux enseignements. D'abord, copier beaucoup de petits fichiers a coûté presque autant qu'une analyse rapide : « il travaille alors qu'aucune analyse n'est lancée » n'a donc rien d'anormal. Ensuite, 12 % ici, c'est l'équivalent d'un cœur sur huit occupé en continu ; sur un processeur qui en a moins, le même travail prend mécaniquement une part plus grande. Ce sont les chiffres d'une seule machine, un seul jour : ils donnent un ordre de grandeur, pas une norme. Nous n'avons mesuré ni une analyse complète, ni une analyse planifiée sur PC inactif, les deux cas où la charge peut être la plus forte." },
      { type: "h2", text: "Comment savoir ce qui le fait travailler ?" },
      { type: "p", text: "Defender tient un journal de ses analyses, et on peut le lire sans droits d'administrateur. C'est la vérification la plus utile, parce qu'elle remplace une impression par une heure précise." },
      { type: "ol", items: [
        "Clic droit sur le bouton Démarrer, puis Observateur d'événements.",
        "Dépliez Journaux des applications et des services, Microsoft, Windows, Windows Defender, puis cliquez sur Operational.",
        "Repérez les numéros 1000 (analyse démarrée), 1001 (analyse terminée) et 1002 (analyse arrêtée avant la fin).",
        "Comparez ces heures avec le moment où le PC ramait.",
      ] },
      { type: "p", text: "Exemple sur notre PC de test : une analyse démarrée le 23 décembre à 21 h 14 et terminée à 21 h 21, soit un peu moins de huit minutes. Si le PC avait ramé à ce moment-là, l'explication était trouvée. Pour aller plus loin dans cet outil, voyez [lire l'Observateur d'événements](/blog/observateur-d-evenements-windows-lire-le-journal)." },
      { type: "p", text: "Aucune analyse à l'heure du ralentissement ? C'est alors probablement la protection en temps réel qui réagit à un autre programme. Dans le Gestionnaire des tâches (Ctrl + Maj + Échap), triez par Processeur puis par Disque pendant que cela rame : le programme qui travaille juste à côté de Defender est votre meilleur suspect (sauvegarde, synchronisation, lanceur de jeux, outil de développement). Si c'est une ligne « Hôte de service », voyez [quel service se cache derrière svchost.exe](/blog/svchost-exe-c-est-quoi-processeur-eleve)." },
      { type: "p", text: "Pour les plus à l'aise, Microsoft fournit un [analyseur de performances](https://learn.microsoft.com/fr-fr/defender-endpoint/tune-performance-defender-antivirus). Dans un PowerShell ouvert en administrateur, New-MpPerformanceRecording -RecordTo C:\\defender.etl enregistre l'activité ; reproduisez le ralentissement, appuyez sur Entrée, puis Get-MpPerformanceReport -Path C:\\defender.etl -TopFiles 5 -TopProcesses 5 affiche les fichiers et les programmes qui coûtent le plus de temps d'analyse." },
      { type: "h2", text: "Que faire, et que vaut-il mieux éviter ?" },
      { type: "h3", text: "Ce qui aide" },
      { type: "ul", items: [
        "Laisser finir. Gardez le PC allumé et branché, puis vérifiez dans le journal qu'un événement 1001 est apparu.",
        "Redémarrer vraiment, si la charge reste haute sans analyse en cours : avec le bouton Redémarrer, car [Arrêter n'éteint pas tout à fait Windows](/blog/demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment).",
        "Installer les mises à jour de Windows, qui apportent aussi celles de Defender.",
        "Garder un seul antivirus, et déplacer l'heure des analyses si elles tombent mal : la marche à suivre est dans [notre article sur les antivirus](/blog/un-antivirus-ralentit-il-vraiment-un-pc).",
        "Exclure un dossier précis, si l'analyseur ou vos observations le désignent et que vous êtes seul à le remplir. Microsoft rappelle que [c'est plus sûr que de couper la protection](https://support.microsoft.com/fr-fr/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app), mais que ce qui est exclu n'est plus contrôlé. Jamais Téléchargements, ni un dossier temporaire, ni le disque entier.",
      ] },
      { type: "p", text: "Peut-on baisser la limite de 50 % ? Oui, en administrateur, avec Set-MpPreference -ScanAvgCPULoadFactor 30. L'effet est limité : le réglage ne joue ni sur les analyses lancées à la main, ni sur celles qui tournent quand le PC est inactif, et l'analyse dure plus longtemps. Pour les analyses complètes, Microsoft recommande de garder la valeur par défaut." },
      { type: "h3", text: "Ce qu'il vaut mieux éviter" },
      { type: "ul", items: [
        "Exclure MsMpEng.exe lui-même. De nombreux guides le proposent, mais une exclusion de processus ne fait pas ce qu'on croit : d'après Microsoft, elle dit à Defender de ne plus contrôler les fichiers ouverts par ce processus. Elle n'allège donc pas le contrôle des fichiers ouverts par vos autres programmes. Pire, si vous n'indiquez que le nom sans le chemin, elle vaut pour tout programme portant ce nom, où qu'il se trouve : exactement ce qu'espère un logiciel malveillant qui se ferait appeler MsMpEng.exe.",
        "Couper la protection en temps réel. Microsoft indique qu'elle se réactive seule après un court moment, et que les analyses planifiées continuent pendant ce temps. Vous perdez la protection sans supprimer la cause.",
        "Désactiver Defender par le registre, ou installer un « optimiseur » qui le promet. Voyez [nettoyer son PC sans optimiseurs douteux](/blog/nettoyer-son-pc-sans-optimiseurs-douteux).",
      ] },
      { type: "h2", text: "Ce que Nyctale peut dire de ce service" },
      { type: "p", text: "Peu de chose, autant être clair. Sans droits d'administrateur, ce qui est le cas de la version du Microsoft Store, Windows ne laisse pas l'analyse de Nyctale lire le temps processeur de MsMpEng.exe. Si Nyctale ne signale rien, cela n'innocente donc pas Defender : le Gestionnaire des tâches et le journal décrit plus haut tranchent mieux. Quant à la surveillance continue, elle ignore volontairement les tâches de maintenance de Windows, Defender compris, pour ne pas vous alerter à tort." },
      { type: "p", text: "Nyctale sert à l'étape d'après, quand Defender n'est pas en cause ou qu'il n'est que la goutte d'eau. En 19 secondes, [l'analyse gratuite](/) regarde la mémoire, le disque, la surchauffe, les programmes au démarrage et les autres programmes qui s'emballent, sans rien modifier." },
      { type: "h2", text: "Conclusion : regardez l'heure avant de toucher aux réglages" },
      { type: "p", text: "Antimalware Service Executable à 100 %, c'est le plus souvent une analyse qui profite d'un moment où vous n'êtes pas là. Vérifiez une fois que le fichier est bien celui de Microsoft, comparez l'heure du ralentissement avec le journal de Defender, et laissez finir l'analyse si les deux coïncident. Si la charge revient chaque jour pendant que vous travaillez, cherchez le programme qui ouvre tous ces fichiers plutôt que de désarmer l'antivirus. Et si Defender n'est pas en tête de liste, le problème est ailleurs : voyez [pourquoi un PC rame sans raison](/blog/pc-qui-rame-sans-raison)." },
    ],
    faq: [
      { q: "Peut-on arrêter Antimalware Service Executable ?", r: "Ce n'est pas conseillé : c'est la protection de Windows. La protection en temps réel peut être coupée un court moment dans Sécurité Windows, mais elle se réactive seule et les analyses planifiées continuent. Seule l'installation d'un autre antivirus compatible met Defender en retrait." },
      { q: "MsMpEng.exe est-il un virus ?", r: "Non, c'est le moteur de Microsoft Defender. Vérifiez son emplacement, C:\\ProgramData\\Microsoft\\Windows Defender\\Platform, et sa signature Microsoft. Un fichier du même nom placé ailleurs, dans Téléchargements par exemple, est suspect." },
      { q: "Pourquoi monte-t-il quand je ne touche pas à l'ordinateur ?", r: "Par défaut, Defender lance ses analyses planifiées quand le PC ne sert pas, et la limite de 50 % du processeur ne s'applique pas dans ce cas. C'est voulu : l'analyse finit plus vite, au moment où elle gêne le moins." },
      { q: "Combien de temps cela dure-t-il ?", r: "Sur notre PC de test, une analyse rapide a duré 2 min 21 lancée à la main, et près de 8 minutes la veille au soir. Une analyse complète peut prendre de plusieurs heures à plusieurs jours selon Microsoft, d'après la quantité et le type de fichiers." },
      { q: "Faut-il exclure MsMpEng.exe de l'analyse ?", r: "Non. Une exclusion de processus porte sur les fichiers que ce processus ouvre, pas sur la charge qu'il crée, et elle peut profiter à un logiciel malveillant qui porterait le même nom." },
    ],
    liens: ["un-antivirus-ralentit-il-vraiment-un-pc", "ventilateur-qui-ne-sarrete-plus", "pc-qui-rame-sans-raison", "disque-a-100-pourcent-windows", "observateur-d-evenements-windows-lire-le-journal", "pc-neuf-que-faire-en-premier", "svchost-exe-c-est-quoi-processeur-eleve"]
  },
  {
    slug: "pc-neuf-que-faire-en-premier",
    lang: "fr",
    traduction: "new-pc-what-to-do-first",
    title: "PC neuf : que faire en premier, et pourquoi il rame les premiers jours",
    seoTitle: "PC neuf : que faire en premier (et pourquoi il rame)",
    excerpt: "Un PC neuf lent les premiers jours est souvent un PC qui travaille : mises à jour, indexation, antivirus. L'ordre à suivre, les réglages à vérifier, et le moment où la lenteur n'est plus normale.",
    image: { src: "/images/blog/nyctale-pc-neuf-fr.jpg", alt: "Courbe mesurée : 3 000 fichiers copiés en 40 secondes, environ 200 catalogués par Windows à la fin de la copie, tous catalogués 2 min 20 plus tard" },
    date: "2026-12-25",
    readMin: 8,
    blocks: [
      { type: "p", text: "Un PC neuf qui rame les premiers jours est le plus souvent un PC qui travaille : il installe ses mises à jour, catalogue vos fichiers pour la recherche et les contrôle avec l'antivirus. Procédez dans cet ordre : mises à jour, redémarrage, clé de récupération, un seul antivirus, tri des programmes préinstallés, puis vos fichiers. Laissez-le ensuite allumé et branché une nuit. S'il rame encore une fois tout cela terminé, la cause est ailleurs, et mieux vaut la chercher tant que vous pouvez rendre le PC." },
      { type: "p", text: "Cet article concerne l'après-achat. Si vous hésitez encore à remplacer votre ordinateur, lisez [changer de PC ou le réparer](/blog/avant-dacheter-un-pc-neuf) ; si le vôtre a déjà servi, prenez plutôt [la checklist du PC d'occasion](/blog/acheter-un-pc-d-occasion-checklist-de-controle). Une précision honnête : nous n'avions pas de PC neuf sous la main. Nous nous appuyons sur la documentation de Microsoft et sur une mesure faite sur notre portable de test." },
      { type: "h2", text: "Pourquoi un PC neuf rame-t-il les premiers jours ?" },
      { type: "p", text: "Parce que plusieurs travaux d'installation se superposent, au moment précis où vous avez envie de l'essayer :" },
      { type: "ul", items: [
        "Les mises à jour. Des semaines ou des mois séparent l'usine de votre bureau. Microsoft indique que la mise à jour proposée pendant la première configuration [peut prendre 30 minutes ou plus](https://learn.microsoft.com/fr-fr/windows-hardware/customize/desktop/windows-updates-during-oobe-in-windows-11), redémarrage compris. D'autres suivent souvent : pilotes, applications du Microsoft Store, antivirus.",
        "L'indexation. Windows dresse un catalogue de vos fichiers pour accélérer la recherche. Selon Microsoft, [la première indexation peut prendre quelques heures](https://support.microsoft.com/fr-fr/windows/experience/performance-optimization/search-indexing-in-windows).",
        "L'antivirus. Il contrôle les fichiers à mesure que vous les copiez sur le PC. Nous l'avons mesuré plus bas.",
        "La synchronisation. Si la sauvegarde OneDrive de vos dossiers est activée, ce que vous copiez dans Documents ou Images repart aussi vers Internet.",
        "Les programmes ajoutés par le fabricant : assistant, boutique, antivirus d'essai. Certains se lancent à chaque démarrage.",
      ] },
      { type: "p", text: "Windows réserve en plus une partie de l'entretien aux moments où vous ne faites rien. D'après [la documentation de Microsoft sur la maintenance automatique](https://learn.microsoft.com/fr-fr/windows/win32/taskschd/task-maintenence), ces tâches se lancent quand le PC est inactif et branché sur secteur, et se mettent en pause quand vous revenez. Un portable utilisé une heure sur batterie puis refermé leur laisse donc peu d'occasions de finir." },
      { type: "h2", text: "Que se passe-t-il après la copie de vos fichiers ?" },
      { type: "p", text: "Le 25 décembre 2026, nous avons copié 3 000 fichiers (images, pages web et documents, 1,2 Go) dans le dossier Documents d'un portable de 2017 (Core i5-8250U, 8 cœurs logiques, 16 Go de mémoire, Windows 11). Toutes les quelques secondes, nous avons relevé la charge de l'antivirus et de l'indexation, en pourcentage du processeur entier, puis le nombre de fichiers entrés dans le catalogue de Windows." },
      { type: "ul", items: [
        "La copie a duré une quarantaine de secondes. L'antivirus a occupé pendant ce temps 5,5 % du processeur en moyenne, avec une pointe à 17,6 %.",
        "À la fin de la copie, Windows n'avait catalogué qu'environ 200 fichiers sur 3 000.",
        "Il lui a fallu encore 2 min 20 pour finir. L'indexation occupait alors 8,7 % du processeur en moyenne, soit environ les deux tiers d'un cœur, avec une pointe à 14,5 %.",
      ] },
      { type: "p", text: "Autrement dit, la partie invisible a duré plus de trois fois plus longtemps que la copie. Avec 3 000 fichiers, on ne remarque rien. Avec des années de photos et de documents, sur un PC qui installe aussi ses mises à jour, cela se sent. Ce sont les chiffres d'une seule machine, un seul jour ; elle n'était pas neuve et servait à autre chose en même temps. Prenez-les comme un ordre de grandeur, pas comme une norme." },
      { type: "h2", text: "Que faire en premier, et dans quel ordre ?" },
      { type: "ol", items: [
        "Branchez le PC sur secteur et connectez-le à Internet. Si Windows propose une mise à jour pendant la configuration, acceptez-la, sauf si vous êtes pressé.",
        "Ouvrez Paramètres, Windows Update, et recherchez les mises à jour. Installez, redémarrez, recommencez, jusqu'à ce que Windows n'en trouve plus. Laissez de côté les pilotes facultatifs si tout fonctionne : voyez [quand mettre un pilote à jour](/blog/pilotes-quand-les-mettre-a-jour-quand-s-abstenir).",
        "Utilisez Redémarrer, pas Arrêter : avec les réglages d'origine, [Arrêter n'éteint pas tout à fait Windows](/blog/demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment).",
        "Retrouvez votre clé de récupération (section suivante) avant d'y mettre la moindre photo.",
        "Gardez un seul antivirus. Si une version d'essai est installée et que vous ne comptez pas la payer, désinstallez-la : Microsoft précise que son antivirus Defender [peut se réactiver automatiquement](https://learn.microsoft.com/fr-fr/defender-endpoint/microsoft-defender-antivirus-compatibility) quand l'autre expire ou est désinstallé. Vérifiez-le ensuite dans Sécurité Windows.",
        "Désinstallez les essais et les jeux dont vous ne voulez pas (Paramètres, Applications, Applications installées). Gardez l'outil de mise à jour du fabricant et tout ce dont vous doutez, puis réduisez [les programmes au démarrage](/blog/programmes-au-demarrage-lesquels-desactiver).",
        "Copiez vos fichiers en une seule fois, de préférence le soir, et laissez le PC allumé et branché toute la nuit, sans mise en veille.",
        "Mettez une sauvegarde en place avant d'effacer l'ancien PC. Un disque neuf peut tomber en panne lui aussi.",
      ] },
      { type: "p", text: "Ce qui peut attendre : les logiciels de nettoyage, les « optimiseurs » et les guides qui font désactiver des services. Sur un PC qui sort du carton, il n'y a presque rien à nettoyer. Voyez [nettoyer son PC sans optimiseurs douteux](/blog/nettoyer-son-pc-sans-optimiseurs-douteux)." },
      { type: "h2", text: "Quels réglages vérifier avant d'y mettre vos fichiers ?" },
      { type: "ul", items: [
        "Le chiffrement et sa clé. À la première connexion avec un compte Microsoft, sur un PC compatible, [le chiffrement de l'appareil est activé et une clé de récupération est attachée à ce compte](https://support.microsoft.com/fr-fr/windows/security/encryption/device-encryption-in-windows). Windows peut la réclamer un jour, par exemple après une réparation. Sans elle, vos fichiers sont perdus : [Microsoft ne peut ni la retrouver ni la recréer](https://support.microsoft.com/fr-fr/windows/security/encryption/find-your-bitlocker-recovery-key). Ouvrez aka.ms/myrecoverykey, vérifiez qu'elle y figure et notez-la ailleurs que sur ce PC. Si quelqu'un a configuré le PC pour vous, la clé est peut-être sur son compte.",
        "La sauvegarde OneDrive. Cliquez sur le nuage près de l'horloge, puis Paramètres, Synchronisation et sauvegarde, [Gérer la sauvegarde](https://support.microsoft.com/fr-fr/onedrive/back-up-your-folders-with-onedrive). Choisissez vous-même les dossiers concernés, plutôt que de le découvrir plus tard.",
        "Le mode S. Si Windows refuse d'installer un programme venu d'ailleurs que du Microsoft Store, le PC est peut-être en mode S. En sortir est [gratuit, mais définitif](https://support.microsoft.com/fr-fr/windows/experience/platform-variants/windows-10-and-windows-11-in-s-mode-faq).",
        "Le mode d'alimentation. Dans Paramètres, Système, Alimentation, un portable réglé sur l'autonomie privilégie la batterie à la vitesse. C'est un choix, pas une panne.",
      ] },
      { type: "h2", text: "Comment vérifier que le PC livré est le bon ?" },
      { type: "p", text: "Faites-le dès les premiers jours, pendant que le retour est simple." },
      { type: "ul", items: [
        "La fiche technique : Gestionnaire des tâches (Ctrl + Maj + Échap), Performances. Processeur, mémoire, type et capacité du disque doivent correspondre à la facture.",
        "L'écran, le clavier, les ports, la caméra, le son et le Wi-Fi : essayez tout une fois, comme pour [un PC d'occasion](/blog/acheter-un-pc-d-occasion-checklist-de-controle).",
        "La batterie : dans une invite de commandes, powercfg /batteryreport crée un rapport. Sur un PC neuf, la capacité à pleine charge doit être proche de la capacité de conception. Gardez ce fichier : il servira de point de comparaison dans deux ans.",
      ] },
      { type: "p", text: "En France, un achat à distance peut être [annulé pendant 14 jours](https://www.service-public.gouv.fr/particuliers/vosdroits/F10485) après la réception. En magasin, cela dépend de l'enseigne : regardez le ticket. Ensuite, [la garantie légale de conformité](https://www.service-public.gouv.fr/particuliers/vosdroits/F11094) couvre pendant 2 ans les défauts d'un bien vendu par un professionnel à un particulier, et sur un bien neuf ce n'est pas à vous de prouver que le défaut existait à l'achat. Si le PC est un cadeau, demandez dès maintenant la facture à la personne qui l'a acheté." },
      { type: "h2", text: "Quand la lenteur n'est-elle plus normale ?" },
      { type: "p", text: "Notre repère, qui n'a rien d'officiel : le PC est à jour, il a été redémarré, il a passé une nuit allumé et branché après la copie de vos fichiers, et il rame encore. Ouvrez alors le Gestionnaire des tâches pendant que cela rame, triez par Processeur, puis par Disque, et lisez le premier nom :" },
      { type: "ul", items: [
        "TiWorker ou Programme d'installation des modules Windows, SearchIndexer, OneDrive : un travail est encore en cours. Laissez-le finir.",
        "Antimalware Service Executable : l'antivirus contrôle des fichiers. Voyez [pourquoi il monte si haut](/blog/antimalware-service-executable-processeur-100).",
        "Un programme du fabricant ou un antivirus d'essai : désinstallez-le s'il ne vous sert pas.",
        "Rien de particulier, mais une mémoire presque pleine sans grand-chose d'ouvert : trop de programmes au démarrage, ou trop peu de mémoire pour votre usage. Voyez [comment lire une mémoire saturée](/blog/memoire-ram-saturee-comment-la-lire).",
        "Un disque qui reste à 100 % : suivez [les causes d'un disque à 100 %](/blog/disque-a-100-pourcent-windows).",
      ] },
      { type: "p", text: "Un écran bleu, des arrêts brutaux ou un redémarrage tout seul ne font pas partie du rodage. Notez la date, photographiez l'écran et contactez le vendeur sans attendre." },
      { type: "h2", text: "Que peut dire Nyctale d'un PC neuf ?" },
      { type: "p", text: "Moins que d'un PC qui a vécu. Nyctale lit le journal de Windows : 30 jours pour les arrêts brutaux, 14 jours pour le bridage par la chaleur. Sur un PC allumé hier, ce journal est presque vide. Une analyse sans alerte ne prouve donc rien sur la solidité de la machine ; refaites-la au bout d'un mois. Autre limite : sans droits d'administrateur, Windows ne laisse pas l'analyse lire le temps processeur de l'indexation, de l'antivirus ou de l'installation des mises à jour. Pour ces travaux-là, le Gestionnaire des tâches tranche mieux." },
      { type: "p", text: "Ce qu'il voit dès le premier jour : une mémoire saturée, un disque presque plein, trop de programmes au démarrage, une application qui s'emballe. [L'analyse gratuite](/) prend 19 secondes et ne modifie rien." },
      { type: "h2", text: "Conclusion : laissez-le finir avant de le juger" },
      { type: "p", text: "Un PC neuf se juge une fois ses travaux terminés, pas pendant. Mettez-le à jour, redémarrez-le, retrouvez la clé de récupération, copiez vos fichiers un soir et laissez-le travailler la nuit. S'il est encore lent le lendemain, cherchez le nom du programme responsable, et gardez un œil sur la date limite de retour." },
    ],
    faq: [
      { q: "Combien de temps un PC neuf reste-t-il lent ?", r: "Microsoft annonce 30 minutes ou plus pour la mise à jour proposée à la première configuration, et quelques heures pour la première indexation. Aucune durée officielle ne couvre l'ensemble. Notre repère : une nuit allumé et branché après la copie de vos fichiers." },
      { q: "Faut-il installer un antivirus sur un PC neuf ?", r: "Windows inclut déjà Microsoft Defender. Un seul antivirus actif suffit. Si une version d'essai d'un autre produit est installée, gardez-la et payez-la, ou désinstallez-la, puis vérifiez dans Sécurité Windows que la protection en temps réel est active." },
      { q: "Faut-il mettre à jour Windows avant de copier ses fichiers ?", r: "Oui, de préférence. Les mises à jour demandent des redémarrages, et la copie déclenche l'antivirus puis l'indexation. En séparant les deux, vous évitez que tout se superpose." },
      { q: "Faut-il formater un PC neuf pour enlever les logiciels préinstallés ?", r: "Rarement. Désinstaller ce qui ne sert pas suffit dans la plupart des cas, et vous gardez les pilotes et l'outil de mise à jour choisis par le fabricant." },
      { q: "Est-ce normal que mon PC neuf chauffe et ventile ?", r: "Oui, tant que des travaux tournent en arrière-plan : mises à jour, antivirus, indexation. Si le ventilateur souffle encore fort au repos après une nuit allumé et branché, cherchez quel programme occupe le processeur." },
    ],
    liens: ["avant-dacheter-un-pc-neuf", "programmes-au-demarrage-lesquels-desactiver", "antimalware-service-executable-processeur-100", "demarrage-rapide-windows-pc-qui-ne-s-eteint-pas-vraiment", "acheter-un-pc-d-occasion-checklist-de-controle"],
  },
  {
    slug: "sfc-scannow-et-dism-quel-ordre-lire-le-resultat",
    lang: "fr",
    traduction: "sfc-scannow-and-dism-which-order-read-the-results",
    title: "sfc /scannow et DISM : dans quel ordre les lancer et comment lire le résultat",
    seoTitle: "sfc /scannow et DISM : quel ordre, quel résultat ?",
    excerpt: "DISM d'abord, sfc ensuite. Les deux commandes, ce que signifie chaque message affiché, le message que la page de Microsoft n'explique pas, et quand s'arrêter.",
    image: { src: "/images/blog/nyctale-sfc-dism-fr.jpg", alt: "Cinq messages de sfc /scannow et la suite à donner : aucune violation, chercher ailleurs ; fichiers réparés, redémarrer ; certains non réparés, DISM puis sfc ; métadonnées endommagées, DISM puis sfc ; opération impossible, mode sans échec" },
    date: "2026-12-27",
    readMin: 8,
    blocks: [
      { type: "p", text: "Lancez DISM d'abord, sfc ensuite. Dans une invite de commandes ouverte en administrateur, tapez DISM /Online /Cleanup-Image /RestoreHealth, attendez la fin, puis tapez sfc /scannow. DISM répare la réserve de fichiers sains de Windows ; sfc s'en sert pour remplacer les fichiers abîmés. Lisez ensuite la dernière phrase affichée par sfc : c'est elle qui dit s'il faut redémarrer, recommencer, ou chercher la panne ailleurs." },
      { type: "p", text: "Taper deux commandes est facile ; comprendre la réponse l'est moins. Cet article s'attarde donc sur les messages. Pour les vérifier, nous avons lu les textes contenus dans les deux outils sur un PC sous Windows 11 26H2, et les pages officielles de Microsoft. En revanche, nous n'avons pas lancé de réparation pour l'occasion : ce PC n'en avait pas besoin, et nous ne donnons donc aucune durée mesurée." },
      { type: "h2", text: "Pourquoi lancer DISM avant sfc ?" },
      { type: "p", text: "Parce que sfc a besoin d'un modèle sain. Windows garde sur le disque une réserve de ses propres composants, le « magasin de composants ». Quand sfc trouve un fichier système abîmé, il le remplace par une copie issue de cette réserve. Si la réserve est abîmée elle aussi, il n'a rien de correct à remettre en place." },
      { type: "p", text: "DISM répare justement cette réserve, en téléchargeant ce qui manque par Windows Update. Microsoft l'écrit clairement sur [sa page consacrée à sfc](https://support.microsoft.com/fr-fr/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files) : il faut exécuter DISM avant le vérificateur de fichiers système. De nombreux tutoriels donnent l'ordre inverse. Si vous avez commencé par sfc, rien n'est cassé : lancez DISM, puis sfc une seconde fois." },
      { type: "h2", text: "Comment lancer les deux commandes ?" },
      { type: "ol", items: [
        "Enregistrez votre travail, et branchez le PC sur secteur si c'est un portable. Restez connecté à Internet : DISM en a besoin.",
        "Tapez cmd dans la recherche de Windows, faites un clic droit sur Invite de commandes, puis Exécuter en tant qu'administrateur.",
        "Tapez DISM /Online /Cleanup-Image /RestoreHealth et validez. Respectez les espaces avant chaque barre oblique.",
        "Attendez le message de fin. Le pourcentage peut rester longtemps immobile : ce n'est pas forcément un blocage.",
        "Tapez sfc /scannow et validez. Ne fermez pas la fenêtre avant les 100 %.",
        "Lisez la dernière phrase, notez-la ou photographiez-la, puis redémarrez le PC.",
      ] },
      { type: "p", text: "Prévoyez 10 à 20 minutes pour l'ensemble ; c'est l'ordre de grandeur que Nyctale annonce, davantage sur un PC lent ou un disque mécanique. Sans droits d'administrateur, rien ne démarre : sfc répond qu'il faut être administrateur, et DISM affiche l'erreur 740." },
      { type: "h2", text: "Que signifie le message de sfc /scannow ?" },
      { type: "p", text: "La page de Microsoft explique quatre messages. Dans le programme installé sur notre PC, nous en avons compté une douzaine. Voici ceux que vous avez le plus de chances de rencontrer, avec les mots du programme :" },
      { type: "ul", items: [
        "« n'a trouvé aucune violation d'intégrité » : les fichiers système protégés sont en ordre. Si le PC a toujours un problème, la cause est ailleurs, et relancer sfc n'y changera rien.",
        "« a détecté des fichiers corrompus et les a réparés » : c'est réglé. Redémarrez, puis voyez pendant quelques jours si les symptômes ont disparu.",
        "« a détecté des fichiers corrompus, mais n'a pas pu réparer certains d'entre eux » : lancez DISM si ce n'est pas déjà fait, redémarrez, puis relancez sfc.",
        "« n'a pas réussi à effectuer l'opération demandée » : Microsoft conseille de relancer l'analyse en [mode sans échec](/blog/mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer).",
      ] },
      { type: "p", text: "Un cinquième message mérite l'attention, car il commence comme une bonne nouvelle et n'en est pas une. Le programme dit ne pas avoir détecté de violations, « mais ne peut pas garantir l'intégrité du système, car les métadonnées des composants sont endommagées ». En clair : la réserve qui sert de référence est abîmée, donc la vérification ne vaut pas grand-chose. Le message demande lui-même de lancer DISM avec /RestoreHealth, puis de réessayer. Il ne figure pas sur la page de Microsoft que nous avons consultée le 27 décembre 2026." },
      { type: "p", text: "Les autres messages parlent surtout d'attente. Une réparation est en suspens, ou les changements prendront effet au prochain démarrage : redémarrez. Une autre opération de maintenance est en cours : souvent une mise à jour, laissez-la finir. Le nombre maximal de fichiers a été réparé : relancez sfc, après un redémarrage si le message le demande." },
      { type: "h2", text: "Et comment lire la réponse de DISM ?" },
      { type: "p", text: "DISM a trois options voisines. D'après [la documentation de Microsoft](https://learn.microsoft.com/fr-fr/windows-hardware/manufacture/desktop/repair-a-windows-image), /ScanHealth cherche des dégâts et prend plusieurs minutes, /CheckHealth indique si un dégât a été détecté, et /RestoreHealth répare. Pour un dépannage, la dernière suffit. Voici ce que l'outil peut répondre :" },
      { type: "ul", items: [
        "« Aucun endommagement du magasin de composants n'a été détecté » : la réserve est saine, passez à sfc.",
        "« La restauration a été effectuée » : passez à sfc.",
        "« Le magasin de composants est réparable » : c'est la réponse d'un simple contrôle. Lancez /RestoreHealth.",
        "« Les fichiers sources sont introuvables », souvent avec le code 0x800f081f : DISM n'a pas trouvé de fichiers sains à récupérer. Vérifiez la connexion et Windows Update, redémarrez, réessayez.",
        "« Le magasin de composants est irréparable » : inutile d'insister, passez à la section sur la réinstallation.",
      ] },
      { type: "p", text: "Si les fichiers sources restent introuvables, on peut indiquer à DISM une autre source avec l'option /Source, par exemple une image d'installation de Windows. Elle doit correspondre à votre version et à votre édition. C'est une manipulation de technicien ; pour un PC personnel, la réinstallation qui conserve les fichiers est en général plus simple." },
      { type: "h2", text: "Où trouver le détail des fichiers abîmés ?" },
      { type: "p", text: "sfc écrit son détail dans C:\\Windows\\Logs\\CBS\\CBS.log, au milieu de milliers d'autres lignes. Microsoft propose de ne garder que les siennes, marquées [SR], dans un fichier placé sur le Bureau :" },
      { type: "ul", items: [
        "findstr /c:\"[SR]\" %windir%\\Logs\\CBS\\CBS.log >\"%userprofile%\\Desktop\\sfcdetails.txt\"",
      ] },
      { type: "p", text: "Tapez-la dans l'invite de commandes, pas dans PowerShell, qui ne comprend pas %windir%. Si votre Bureau est synchronisé par OneDrive, le dossier peut se trouver ailleurs : remplacez alors Desktop par Downloads. Dans le fichier obtenu, cherchez « Cannot repair member file » : le nom qui suit est celui du fichier que sfc n'a pas su réparer." },
      { type: "p", text: "Faites-le tout de suite. Microsoft écrit que ce fichier contient le détail de chaque passage de sfc, mais Windows archive son journal au fil du temps. Sur notre PC, sfc avait réparé des fichiers en août. Le 27 décembre, le journal en cours dépassait 46 000 lignes, ne remontait qu'au 23 décembre, et ne contenait plus une seule ligne [SR]. Quelques jours de maintenance peuvent donc suffire à effacer la trace visible." },
      { type: "p", text: "Microsoft décrit aussi le remplacement d'un fichier à la main, avec changement de propriétaire et de droits. Nous le déconseillons sans expérience : une mauvaise version du fichier peut empêcher Windows de démarrer." },
      { type: "h2", text: "Que faire si sfc et DISM échouent tous les deux ?" },
      { type: "ol", items: [
        "Sauvegardez vos fichiers personnels, avant toute autre tentative.",
        "Vérifiez le disque. Des fichiers qui s'abîment de nouveau après chaque réparation font penser au matériel : voyez [les signes d'un disque qui va lâcher](/blog/disque-dur-va-lacher-signes). Une mémoire défectueuse peut produire le même effet.",
        "Réinstallez Windows par-dessus lui-même. Dans Paramètres, Système, Récupération, Windows 11 propose de réinstaller la version actuelle par Windows Update. Selon [Microsoft](https://support.microsoft.com/fr-fr/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5), vos fichiers, vos applications et vos réglages sont conservés.",
        "Ne passez à la réinitialisation complète qu'ensuite, après avoir lu [ce qu'une analyse peut éviter avant de formater](/blog/avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter).",
      ] },
      { type: "h2", text: "Quand ces commandes ne servent-elles à rien ?" },
      { type: "p", text: "Elles réparent les fichiers de Windows, et rien d'autre. Elles ne corrigent ni un programme mal installé, ni un pilote défectueux, ni un disque usé, ni une mémoire trop petite, et ne remplacent pas un antivirus. Elles se justifient quand Windows lui-même se comporte mal : une fenêtre de réglages qui ne s'ouvre plus, [des mises à jour qui échouent en boucle](/blog/mises-a-jour-windows-qui-bloquent-ou-echouent), certains [écrans bleus](/blog/ecran-bleu-windows-11), ou la suite d'une coupure de courant. Les lancer chaque mois « pour l'entretien » n'apporte rien : ce sont des outils de réparation. Pour un PC simplement lent, commencez par [les causes d'un PC qui rame](/blog/pc-qui-rame-sans-raison)." },
      { type: "h2", text: "Que voit Nyctale de ce problème ?" },
      { type: "p", text: "Une partie seulement. Sans droits d'administrateur, il cherche « Cannot repair member file » dans les 4 000 dernières lignes du journal : un échec ancien lui échappe donc. Avec ces droits, il relit en plus l'état de la réserve déjà constaté par Windows, sans lancer d'analyse complète. S'il ne trouve rien, il ne conclut pas que tout va bien. S'il trouve un dégât réparable et qu'il a les droits, il peut lancer la réparation après votre accord, dans le même ordre : DISM, puis sfc. [L'analyse gratuite](/) regarde aussi le disque, la mémoire et les plantages, qui expliquent souvent mieux un PC lent." },
      { type: "h2", text: "Conclusion : une phrase à lire, puis une décision" },
      { type: "p", text: "DISM, puis sfc, puis un redémarrage. Si sfc ne trouve rien, cherchez ailleurs. S'il a réparé, surveillez. S'il échoue encore après un DISM réussi, arrêtez de relancer les mêmes commandes : sauvegardez, contrôlez le disque et réinstallez Windows en gardant vos fichiers." },
    ],
    faq: [
      { q: "Faut-il lancer sfc ou DISM en premier ?", r: "DISM en premier, comme le recommande Microsoft : il répare la réserve de fichiers sains dont sfc se sert ensuite. Si vous avez commencé par sfc, lancez DISM, puis sfc une seconde fois." },
      { q: "sfc /scannow efface-t-il des fichiers personnels ?", r: "Non. Il vérifie les fichiers système protégés de Windows et remplace ceux qui sont abîmés. Il ne touche ni à vos documents, ni à vos photos. Une sauvegarde reste prudente si le PC montre d'autres signes de panne." },
      { q: "Peut-on arrêter sfc ou DISM en cours de route ?", r: "Mieux vaut l'éviter. Microsoft demande de ne pas fermer la fenêtre avant que la vérification de sfc atteigne 100 %. Un pourcentage immobile pendant plusieurs minutes ne prouve pas un blocage." },
      { q: "DISM a-t-il besoin d'Internet ?", r: "Oui, dans le cas courant : il récupère les fichiers sains par Windows Update. Sans connexion, il faut lui indiquer une autre source avec l'option /Source, par exemple une image d'installation de la même version de Windows. sfc, lui, travaille avec les copies déjà présentes sur le PC." },
      { q: "sfc ne trouve rien, mais mon PC bugue toujours : que faire ?", r: "Les fichiers système ne sont probablement pas en cause. Regardez l'état du disque, la mémoire, les pilotes, la température et les programmes au démarrage plutôt que de relancer la commande." },
    ],
    liens: ["mises-a-jour-windows-qui-bloquent-ou-echouent", "mode-sans-echec-windows-quand-l-utiliser-et-comment-y-entrer", "ecran-bleu-windows-11", "disque-dur-va-lacher-signes", "avant-de-formater-son-pc-ce-qu-une-analyse-peut-eviter"],
  },
  {
    slug: "svchost-exe-c-est-quoi-processeur-eleve",
    lang: "fr",
    traduction: "svchost-exe-what-is-it-high-cpu",
    title: "svchost.exe : c'est quoi, et est-il normal qu'il consomme du processeur ?",
    seoTitle: "svchost.exe : c'est quoi, pourquoi il prend du CPU ?",
    excerpt: "svchost.exe fait tourner les services de Windows : en voir une centaine est normal. Comment trouver lequel occupe le processeur, et reconnaître un faux.",
    image: { src: "/images/blog/nyctale-svchost-fr.jpg", alt: "Relevé sur un portable au calme pendant cinq minutes : 98 processus svchost ouverts, 43 ont travaillé, 1,3 % du processeur au total ; pointe du service d'inventaire à 10,9 %, pointe de Windows Update à 9,6 % pendant une recherche" },
    date: "2026-12-30",
    updated: "2026-12-31",
    readMin: 7,
    blocks: [
      { type: "p", text: "svchost.exe est un programme de Windows, pas un virus. Il sert d'enveloppe aux services : Windows Update, le réseau, le son, le pare-feu. En voir des dizaines, voire une centaine, est normal. Une consommation de quelques minutes l'est aussi. S'il occupe le processeur sans s'arrêter, le nom svchost ne vous apprend rien : la vraie question est de savoir quel service travaille à l'intérieur." },
      { type: "p", text: "Cet article montre comment le trouver en deux minutes, quoi faire ensuite, et comment reconnaître un faux svchost. Les chiffres viennent d'un portable de 2017 (Core i5-8250U, 16 Go de mémoire, Windows 11 à jour), relevé le 30 décembre 2026. Un seul PC ne fait pas une norme, mais il donne un repère." },
      { type: "h2", text: "À quoi sert svchost.exe ?" },
      { type: "p", text: "Beaucoup de services de Windows ne sont pas des programmes complets, mais des bibliothèques (des fichiers DLL) qui ne peuvent pas démarrer seules. svchost.exe, « Service Host » en anglais, les charge et les fait tourner. Dans le Gestionnaire des tâches, il apparaît sous le nom « Hôte de service », suivi du nom du service." },
      { type: "h2", text: "Pourquoi y en a-t-il autant ?" },
      { type: "p", text: "Parce que Windows sépare les services depuis 2017. Avant, il en regroupait plusieurs dans un même svchost. Depuis Windows 10 version 1703, chacun a en principe le sien si le PC a plus de 3,5 Go de mémoire, explique [Microsoft](https://learn.microsoft.com/en-us/windows/application-management/svchost-service-refactoring). L'intérêt : un service qui plante n'entraîne plus les autres, et l'on voit lequel consomme." },
      { type: "p", text: "Sur notre PC, nous avons compté 100 svchost pour 108 services. 96 n'en contenaient qu'un seul. Les quatre autres en regroupaient plusieurs, comme le pare-feu et son moteur de filtrage, que Microsoft garde volontairement ensemble. Microsoft parlait de 67 à 74 processus à la sortie de cette nouveauté : en trouver davantage aujourd'hui n'a rien d'inquiétant." },
      { type: "p", text: "Des tutoriels proposent de modifier le registre (SvcHostSplitThresholdInKB) pour les regrouper à nouveau. Vous y gagneriez un peu de mémoire, et vous perdriez le moyen de savoir quel service pose problème. Sur un PC qui a assez de mémoire, nous ne le conseillons pas." },
      { type: "h2", text: "Quelle consommation est normale ?" },
      { type: "p", text: "Nous avons relevé toutes les cinq secondes le temps processeur de chaque svchost. Les pourcentages portent sur le processeur entier." },
      { type: "ul", items: [
        "PC au calme, pendant cinq minutes : 98 svchost ouverts, 43 ont travaillé au moins un instant, et tous ensemble ont pris 1,3 % du processeur en moyenne.",
        "Le plus actif, dans ce calme : le service d'inventaire et de compatibilité (InventorySvc), avec 0,9 % en moyenne et une pointe à 10,9 %.",
        "Recherche de mises à jour, pendant 46 secondes : 4,1 % en moyenne pour l'ensemble, et une pointe à 9,6 % pour Windows Update (wuauserv).",
      ] },
      { type: "p", text: "Des pointes brèves autour de 10 % n'ont donc rien d'anormal, même quand vous ne faites rien. Ce qui doit attirer l'attention, c'est la durée. Un service bloqué dans une boucle occupe souvent un cœur entier, soit environ 12 % sur un processeur à 8 cœurs logiques comme le nôtre, et 25 % sur un processeur à 4. Un chiffre modeste mais immobile pendant une heure est plus suspect qu'une pointe à 40 %." },
      { type: "h2", text: "Comment savoir quel service se cache derrière ?" },
      { type: "ol", items: [
        "Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap) pendant que le PC rame, et cliquez sur la colonne Processeur pour trier.",
        "Repérez la ligne « Hôte de service » la plus haute. Son nom suffit souvent. S'il y a une flèche à gauche, cliquez dessus pour voir les services qu'elle contient.",
        "Pour le nom technique, faites un clic droit sur la ligne, puis Accéder aux détails. La ligne svchost.exe correspondante est sélectionnée, avec son numéro dans la colonne PID.",
        "Faites un clic droit sur cette ligne, puis Accéder aux services : le ou les services concernés sont surlignés.",
      ] },
      { type: "p", text: "Vous préférez une commande ? Ouvrez l'invite de commandes et tapez celle-ci, en remplaçant 1234 par le numéro PID relevé. Elle fonctionne sans droits d'administrateur :" },
      { type: "ul", items: [
        "tasklist /svc /fi \"pid eq 1234\"",
      ] },
      { type: "h2", text: "Que faire selon le service trouvé ?" },
      { type: "ul", items: [
        "Windows Update (wuauserv) ou Optimisation de livraison (DoSvc) : une mise à jour se cherche ou se télécharge. Laissez le PC allumé et branché, puis redémarrez. Si cela recommence chaque jour, voyez [les mises à jour qui bloquent ou échouent](/blog/mises-a-jour-windows-qui-bloquent-ou-echouent).",
        "Inventaire et compatibilité (InventorySvc) : Windows recense vos programmes et votre matériel. Dans nos relevés, cela vient par à-coups. Laissez finir.",
        "SysMain : Windows prépare en mémoire les programmes que vous utilisez souvent. L'activité est surtout visible après le démarrage.",
        "Un service audio, Bluetooth, réseau ou d'impression : débranchez l'appareil concerné pour voir si la charge retombe, puis regardez du côté de son pilote.",
        "Un nom que vous ne connaissez pas : cherchez-le exactement sur le Web avant de toucher à quoi que ce soit.",
      ] },
      { type: "p", text: "Dans tous les cas, commencez par Redémarrer, et non Arrêter : avec le démarrage rapide, un simple arrêt ne remet pas tout à zéro. Si le même service reprend au même niveau après deux redémarrages, vous tenez une vraie piste, et [l'observateur d'événements](/blog/observateur-d-evenements-windows-lire-le-journal) peut contenir ses erreurs." },
      { type: "p", text: "Évitez en revanche « Fin de tâche » sur un svchost pris au hasard. Certains portent des services dont tout le reste dépend, comme l'appel de procédure distante (RPC) : les arrêter peut faire planter Windows ou forcer un redémarrage, et vous perdriez le travail non enregistré." },
      { type: "h2", text: "Un bug récent de Windows 11 peut-il être en cause ?" },
      { type: "p", text: "Oui, sur certains PC. Microsoft signale que depuis la mise à jour de novembre 2026 ([KB5132061](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/11/kb5132061-windows-11-24h2-25h2-26h2-security-update)) et les suivantes, svchost.exe peut occuper fortement le processeur, avec un démarrage ou une ouverture de session lents. Les cas signalés concernent des appareils sans puce de sécurité TPM, ou avec certains TPM virtuels ; Microsoft cite des environnements de bureaux virtuels. Un PC familial récent, équipé d'un TPM 2.0 actif, n'est donc pas le profil décrit." },
      { type: "p", text: "Pour vérifier, ouvrez PowerShell en administrateur et tapez Get-Tpm. Si la ligne TpmPresent indique False, Microsoft conseille d'activer le TPM 2.0, ce qui se fait en général dans les réglages du BIOS. Si vous avez installé Windows 11 en contournant cette exigence sur un ancien PC, la piste vous concerne directement. Autre indice : des échecs KeyPreGenTask répétés dans l'observateur d'événements. Au 30 décembre 2026, Microsoft enquête encore et n'annonce pas de correctif." },
      { type: "h2", text: "Comment reconnaître un faux svchost ?" },
      { type: "p", text: "Le nom est connu, donc des logiciels malveillants l'imitent. Trois contrôles suffisent à écarter la plupart des doutes :" },
      { type: "ul", items: [
        "L'emplacement : dans l'onglet Détails, clic droit sur la ligne, puis Ouvrir l'emplacement du fichier. Le vrai se trouve dans C:\\Windows\\System32 ; une seconde copie légitime existe dans C:\\Windows\\SysWOW64. Un svchost.exe dans Téléchargements, AppData ou un dossier temporaire est suspect.",
        "La signature : clic droit sur le fichier, Propriétés, onglet Signatures numériques. Sur notre PC, les deux copies sont signées par Microsoft.",
        "L'orthographe : svch0st, scvhost ou svhost ne sont pas des fichiers de Windows.",
      ] },
      { type: "p", text: "Ne concluez pas trop vite si un outil n'affiche pas l'emplacement. Sans droits d'administrateur, Windows nous a caché le chemin de 92 de nos 100 svchost, tous légitimes : c'est une protection, pas un signe d'infection. En cas de doute sérieux, lancez une analyse complète avec votre antivirus. Et si le gourmand s'appelle MsMpEng et non svchost, c'est l'antivirus lui-même : voyez [Antimalware Service Executable à 100 %](/blog/antimalware-service-executable-processeur-100)." },
      { type: "h2", text: "Que voit Nyctale de svchost ?" },
      { type: "p", text: "Depuis la version 1.0.9, lancée avec les droits d'administrateur, l'analyse signale un svchost qui occupe beaucoup un cœur pendant la mesure et donne, quand Windows le permet, le nom du service concerné. Si ce sont des mises à jour, elle le dit et conseille de patienter. Sans ces droits, Windows ne laisse pas lire le temps processeur de la plupart des svchost : suivez alors les étapes ci-dessus. Là où [l'analyse gratuite](/) aide davantage, c'est quand aucun service ne sort du lot et que le PC rame quand même : disque, mémoire, chaleur, programmes au démarrage. Notre guide [pourquoi un PC rame sans raison](/blog/pc-qui-rame-sans-raison) suit le même ordre." },
      { type: "h2", text: "Conclusion : cherchez le service, pas svchost" },
      { type: "p", text: "Beaucoup de svchost, c'est normal. Une pointe de quelques secondes ou de quelques minutes aussi. Si la charge dure, triez par processeur, lisez le nom du service, redémarrez, et n'agissez que sur ce service. Le reste, supprimer svchost.exe, le bloquer ou l'arrêter au hasard, crée plus de problèmes qu'il n'en règle." },
    ],
    faq: [
      { q: "svchost.exe est-il un virus ?", r: "Non, c'est un programme de Windows. Le vrai se trouve dans C:\\Windows\\System32 (ou SysWOW64) et il est signé par Microsoft. Un fichier du même nom rangé ailleurs, ou un nom presque identique, mérite une analyse antivirus." },
      { q: "Peut-on supprimer ou désactiver svchost.exe ?", r: "Non. Windows en a besoin pour faire tourner ses services : réseau, son, mises à jour, pare-feu. Si l'un d'eux consomme trop, c'est ce service qu'il faut identifier." },
      { q: "Combien de svchost.exe est-il normal de voir ?", r: "Plusieurs dizaines, et parfois une centaine : nous en avons compté 100 sur un portable sain. Depuis Windows 10 version 1703, presque chaque service a le sien si le PC a plus de 3,5 Go de mémoire." },
      { q: "Pourquoi svchost.exe utilise-t-il Internet ?", r: "Parce qu'il héberge des services qui s'en servent, comme Windows Update, l'optimisation de livraison ou le client DNS. L'onglet Réseau du Moniteur de ressources montre quel processus communique, avec son numéro PID." },
      { q: "Combien de temps attendre avant de s'inquiéter ?", r: "Il n'y a pas de règle officielle. Notre repère : si le même service occupe toujours le processeur après une heure, PC allumé et branché, puis de nouveau après un redémarrage, cherchez la cause." },
    ],
    liens: ["antimalware-service-executable-processeur-100", "mises-a-jour-windows-qui-bloquent-ou-echouent", "pc-qui-rame-sans-raison", "ventilateur-qui-ne-sarrete-plus", "observateur-d-evenements-windows-lire-le-journal"],
  },
];

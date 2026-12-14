const fr = {
  translation: {
    head: {
      desktop: 'Bureau à distance',
      login: 'Connexion',
      changePassword: 'Changer le mot de passe',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Images et partage de fichiers'
    },
    auth: {
      login: 'Connexion',
      placeholderUsername: "Veuillez entrer votre nom d'utilisateur",
      placeholderPassword: 'Veuillez entrer votre mot de passe',
      placeholderPassword2: 'Veuillez entrer votre mot de passe à nouveau',
      noEmptyUsername: "Le nom d'utilisateur ne peut pas être vide",
      noEmptyPassword: 'Le mot de passe ne peut pas être vide',
      noAccount:
        "Impossible de récupérer les informations de l'utilisateur, veuillez rafraîchir la page ou réinitialiser le mot de passe",
      invalidUser: "Nom d'utilisateur ou mot de passe invalide",
      locked: 'Trop de connexions, veuillez réessayer plus tard',
      globalLocked: 'Système sous protection, veuillez réessayer plus tard',
      error: 'Erreur inattendue',
      changePassword: 'Changer le mot de passe',
      changePasswordDesc:
        'Pour la sécurité de votre appareil, veuillez modifier le mot de passe de connexion Web.',
      differentPassword: 'Les mots de passe ne correspondent pas',
      illegalUsername: "Le nom d'utilisateur contient des caractères illégaux",
      illegalPassword: 'Le mot de passe contient des caractères illégaux',
      forgetPassword: 'Mot de passe oublié',
      ok: 'Se connecter',
      cancel: 'Annuler',
      loginButtonText: 'Connexion',
      tips: {
        reset1:
          'Pour réinitialiser les mots de passe, appuyez et maintenez enfoncé le bouton BOOT sur le NanoKVM pendant 10 secondes.',
        reset2: 'Pour les étapes détaillées, veuillez consulter ce document :',
        reset3: 'Compte Web par défaut :',
        reset4: 'Compte SSH par défaut :',
        change1: 'Veuillez noter que cette action modifiera les mots de passe suivants :',
        change2: 'Mot de passe de connexion Web',
        change3: 'Mot de passe racine du système (mot de passe de connexion SSH)',
        change4:
          'Pour réinitialiser les mots de passe, appuyez et maintenez enfoncé le bouton BOOT sur le NanoKVM.'
      },
      placeholderCurrentPassword: 'Mot de passe actuel',
      passwordLength: 'Le mot de passe doit contenir entre 8 et 72 caractères',
      invalidCurrentPassword: 'Le mot de passe actuel est incorrect'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Configurez le Wi-Fi pour le NanoKVM',
      success:
        'Veuillez vérifier le statut du réseau du NanoKVM et visitez la nouvelle adresse IP.',
      failed: "L'opération a échoué, veuillez réessayer.",
      invalidMode:
        'Le mode actuel ne prend pas en charge la configuration réseau. Veuillez accéder à votre appareil et activer le mode de configuration Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Terminé',
      ap: {
        authTitle: 'Authentification requise',
        authDescription: 'Veuillez saisir le mot de passe AP pour continuer',
        authFailed: 'Mot de passe AP invalide',
        passPlaceholder: 'AP mot de passe',
        verifyBtn: 'Vérifier'
      }
    },
    desktop: {
      readOnly: 'Lecture seule',
      readOnlyTip:
        "Ce compte ne peut pas envoyer de saisie clavier ou souris vers la machine cible ; la console affiche donc uniquement l'écran."
    },
    noConsole: {
      title: 'Ce compte n’a pas accès à la console',
      description:
        'D’autres capacités lui ont été accordées. Ouvrez l’une des pages qu’il peut utiliser ou demandez à un administrateur l’accès à la console.',
      nothing:
        'Ce compte n’a encore aucune autorisation. Demandez à un administrateur de lui en accorder.'
    },
    screen: {
      scale: 'Échelle',
      title: 'Écran',
      video: 'Mode vidéo',
      videoDirectTips: 'Activez HTTPS dans "Paramètres > Appareil" pour utiliser ce mode',
      resolution: 'Résolution',
      controlRegion: {
        title: 'Étalonnage de la souris',
        description:
          "Utilisez ce réglage lorsque l'appareil contrôlé utilise une résolution autre que 16:9 et que le curseur est décalé horizontalement ou verticalement.",
        off: 'Désactivé',
        auto: 'Automatique',
        autoWarning:
          "L'étalonnage peut échouer si l'application utilisateur présente un arrière-plan entièrement noir.",
        manual: 'Manuel',
        selectedResolution: 'Résolution de la zone sélectionnée',
        unused: 'Non utilisée',
        originalResolution: "Résolution d'origine",
        selectResolution: "Sélectionner la résolution d'origine",
        addResolution: 'Ajouter une résolution personnalisée',
        add: 'Ajouter',
        duplicateResolution: 'Cette résolution existe déjà.',
        width: 'Largeur',
        height: 'Hauteur',
        apply: 'Calculer et appliquer',
        invalidResolution: "Saisissez une résolution d'origine valide une fois la vidéo prête.",
        select: 'Sélectionner une zone',
        clear: 'Rétablir la détection automatique',
        saveFailed: "Échec de l'enregistrement de la zone d'entrée.",
        tooSmall: 'La zone sélectionnée est trop petite.',
        previewUnavailable: 'Aperçu indisponible',
        clearConfirm: 'Rétablir la détection automatique des bordures noires ?',
        dragHint: 'Faites glisser pour sélectionner la zone du bureau distant',
        finish: 'Terminé',
        confirm: 'Confirmer',
        cancel: 'Annuler'
      },
      auto: 'Automatique',
      autoTips:
        "Sous certaines résolutions, il peut y avoir des artefacts visuels ou un décalage de la souris. Veuillez ajuster la résolution de l'hôte distant ou désactiver le mode automatique.",
      fps: 'FPS',
      customizeFps: 'Personnaliser',
      quality: 'Qualité',
      qualityLossless: 'Sans perte',
      qualityHigh: 'Élevé',
      qualityMedium: 'Moyen',
      qualityLow: 'Bas',
      frameDetect: 'Détection de trame',
      frameDetectTip:
        "Calcule la différence entre les images. Arrête la transmission du flux vidéo lorsqu'aucun changement n'est détecté sur l'écran de l'hôte distant",
      resetHdmi: 'Réinitialiser le HDMI',
      mixedH264: {
        title: 'Conflit de flux H.264',
        description:
          'Les modes H.264 Direct et H.264 WebRTC sont utilisés simultanément. Cela peut provoquer des déchirures d’écran ou une vidéo corrompue. Veuillez n’utiliser qu’un seul mode H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Échec de la connexion WebRTC',
        description: 'Vérifiez la connexion réseau ou changez de mode vidéo.'
      },
      captureStatus: {
        hdmiError: 'Erreur d’image HDMI',
        unsupportedResolution: 'La résolution actuelle n’est pas prise en charge',
        retrieving: 'Récupération de l’image...',
        changingResolution: 'Changement de résolution...',
        updateFailed: 'L’image ne peut pas être mise à jour pour le moment',
        videoError: 'Erreur d’affichage vidéo',
        noHdmi: 'Aucun signal HDMI détecté',
        unavailable: 'L’image ne peut pas être affichée pour le moment'
      }
    },
    keyboard: {
      title: 'Clavier',
      paste: 'Coller',
      tips: 'Seuls les caractères et symboles standard du clavier sont pris en charge',
      placeholder: 'Veuillez saisir',
      submit: 'Soumettre',
      virtual: 'Clavier',
      readClipboard: 'Lire le presse-papiers',
      clipboardPermissionDenied:
        "Accès au presse-papiers refusé. Veuillez autoriser l'accès dans votre navigateur.",
      clipboardReadError: 'Échec de la lecture du presse-papiers',
      dropdownEnglish: 'Anglais',
      dropdownGerman: 'Allemand',
      dropdownFrench: 'Français',
      dropdownRussian: 'Russe',
      dropdownSpanish: 'Espagnol',
      shortcut: {
        title: 'Raccourcis',
        custom: 'Personnalisé',
        capture: 'Cliquez ici pour capturer le raccourci',
        clear: 'Effacer',
        save: 'Enregistrer',
        captureTips:
          'La capture de touches système (comme la touche Windows) nécessite l’autorisation du plein écran.',
        enterFullScreen: 'Basculer en mode plein écran.'
      },
      leaderKey: {
        title: 'Touche Leader',
        desc: "Contournez les restrictions du navigateur et envoyez les raccourcis système directement à l'hôte distant.",
        howToUse: 'Comment utiliser',
        simultaneous: {
          title: 'Mode simultané',
          desc1: 'Maintenez la touche Leader enfoncée, puis appuyez sur le raccourci.',
          desc2: 'Intuitif, mais peut entrer en conflit avec les raccourcis système.'
        },
        sequential: {
          title: 'Mode séquentiel',
          desc1:
            'Appuyez sur la touche Leader → appuyez sur le raccourci dans l’ordre → appuyez à nouveau sur la touche Leader.',
          desc2: "Nécessite plus d'étapes, mais évite complètement les conflits système."
        },
        enable: 'Activer la touche Leader',
        tip: 'Lorsqu’elle est définie comme touche Leader, cette touche sert uniquement de déclencheur de raccourci et perd son comportement par défaut.',
        placeholder: 'Appuyez sur la touche Leader',
        shiftRight: 'Shift droit',
        ctrlRight: 'Ctrl droit',
        metaRight: 'Win droit',
        submit: 'Soumettre',
        recorder: {
          rec: 'REC',
          activate: 'Activer les touches',
          input: 'Veuillez appuyer sur le raccourci...'
        }
      }
    },
    mouse: {
      title: 'Souris',
      cursor: 'Style de curseur',
      default: 'Curseur par défaut',
      pointer: 'Curseur de la souris',
      cell: 'Curseur de cellule',
      text: 'Curseur de texte',
      grab: 'Curseur de poignée',
      hide: 'Cacher le curseur',
      mode: 'Mode de la souris',
      absolute: 'Mode absolu',
      relative: 'Mode relatif',
      direction: 'Sens de la molette',
      scrollUp: 'Faire défiler vers le haut',
      scrollDown: 'Faites défiler vers le bas',
      speed: 'Vitesse de la molette',
      fast: 'Rapide',
      slow: 'Lent',
      requestPointer:
        'Pour utiliser le mode relatif, cliquez sur le bureau pour capturer le pointeur de la souris.',
      resetHid: 'Réinitialiser le périphérique HID',
      hidOnly: {
        title: 'Mode HID uniquement',
        desc: "Si votre souris et votre clavier ne répondent plus et que la réinitialisation de HID ne vous aide pas, il peut s'agir d'un problème de compatibilité entre le NanoKVM et l'appareil. Essayez d'activer le mode HID-Only pour une meilleure compatibilité.",
        tip1: "L'activation du mode HID-Only démontera le disque U virtuel et le réseau virtuel",
        tip2: "En mode HID-Only, le montage d'image est désactivé",
        tip3: 'NanoKVM redémarrera automatiquement après avoir changé de mode',
        enable: 'Activer le mode HID uniquement',
        disable: 'Désactiver le mode HID uniquement'
      }
    },
    storage: {
      cards: {
        mount: 'Montage du disque',
        share: 'Partage de fichiers'
      },
      close: 'Fermer',
      title: 'Images et partage de fichiers',
      empty:
        "Aucune image pour l'instant. Envoyez une ISO ou une IMG, ou copiez-en une sur le disque depuis la machine distante.",
      notAttached: 'Rien de monté',
      attached: 'Monté : {{name}}',
      eject: 'Éjecter',
      mount: 'Monter',
      mountMode: 'Mode de montage',
      mountModeDisk: 'Stockage de masse',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Ouvrir le gestionnaire de fichiers',
      refresh: 'Actualiser',
      delete: 'Supprimer',
      deleteTitle: 'Supprimer le support',
      deleteConfirm: "Supprimer {{name}} ? Les fichiers qu'il contient seront perdus.",
      downloadImage: "Télécharger l'image",
      typePartition: 'Fichiers partagés',
      volumeLabel: 'Disque amovible',
      groups: {
        share: 'Partage de fichiers',
        images: 'Images'
      },
      failed: "L'opération a échoué",
      hidOnly: 'Mode HID uniquement : le disque virtuel est indisponible',
      disabled: 'Le disque virtuel est désactivé (Paramètres - Appareil)',
      force: {
        title: 'Reprendre le support de force ?',
        desc: "La machine distante utilise encore ce support. Le reprendre réénumère le périphérique USB et peut perdre tout ce qu'elle n'a pas encore écrit sur le disque.",
        menuHint:
          'La machine distante utilise ce support. Ouvrez le gestionnaire de fichiers pour le reprendre de force.'
      },
      tips: {
        title: 'Comment télécharger',
        usb1: 'Connectez le NanoKVM à votre ordinateur via USB.',
        usb2: 'Sur cette page, montez les fichiers partagés en mode stockage de masse.',
        usb3: 'Ouvrez le disque virtuel sur votre ordinateur et copiez le fichier image dans le répertoire racine du disque virtuel.',
        usb4: "Éjectez le disque une fois la copie terminée : l'image apparaît alors dans la liste.",
        scp1: 'Assurez-vous que le NanoKVM et votre ordinateur sont sur le même réseau local.',
        scp2: 'Ouvrez un terminal sur votre ordinateur et utilisez la commande SCP pour copier le fichier image dans le répertoire /data du NanoKVM.',
        scp3: 'Exemple : scp chemin-de-votre-image root@ip-de-votre-nanokvm:/data',
        tfCard: 'Carte TF',
        tf1: 'Cette méthode est adaptée aux systèmes Linux.',
        tf2: 'Retirez la carte TF du NanoKVM (Pour la version FULL, il est nécessaire de retirer le boîtier).',
        tf3: 'Insérez la carte TF dans un lecteur de carte et connectez-la à votre ordinateur.',
        tf4: 'Copiez le fichier image dans le répertoire /data de la carte TF sur votre ordinateur.',
        tf5: 'Réinsérez la carte TF dans le NanoKVM.'
      },
      job: {
        running: 'Traitement de {{name}}'
      },
      enableDisk: {
        title: 'Activer le disque virtuel ?',
        desc: "Monter un support nécessite le disque virtuel, actuellement désactivé. L'activer maintenant ? Le clavier et la souris de la machine distante seront brièvement déconnectés.",
        menuHint: 'Le disque virtuel est désactivé. Activez-le dans Paramètres - Appareil.',
        askDevice:
          "Le disque virtuel est désactivé. Un compte disposant de l'autorisation appareil doit d'abord l'activer."
      },
      add: {
        title: 'Ajouter un support',
        upload: 'Envoyer une ISO ou une IMG',
        fromUrl: 'Télécharger depuis une URL',
        url: "URL de l'image",
        urlRequired: 'Veuillez saisir une URL',
        onlyImages: 'Seuls les fichiers .iso et .img peuvent être montés',
        dropHint: 'Glissez une ISO ou IMG ici, ou cliquez pour choisir un fichier',
        cdromOnlyIso: 'Un CD-ROM ne peut contenir qu’une image ISO 9660',
        uploadFailed: "Échec de l'envoi",
        downloadFailed: 'Échec du téléchargement',
        uploading: 'Envoi de {{name}}',
        downloading: 'Téléchargement de {{name}}',
        done: '{{name}} est prêt',
        checksumFailed: "L'image ne correspond pas à la somme de contrôle SHA-256.",
        blocked:
          'La machine distante utilise le disque. Éjectez en toute sécurité le lecteur USB virtuel sur cette machine, puis désactivez le commutateur Disque virtuel dans Paramètres > Appareil.',
        copyHint:
          'Vous pouvez aussi copier une image dans la partition de données via SCP, ou depuis la machine distante.'
      },
      files: {
        selectMedium: "Sélectionnez un support pour parcourir les fichiers qu'il contient.",
        reasonAttached: 'Ce support est connecté à la machine distante.',
        reasonAttachedHint:
          "Éjectez-le d'abord : la machine distante doit libérer le disque avant que ses fichiers puissent être lus.",
        reasonNotBrowsable:
          'Ce support contient un système de fichiers que le gestionnaire ne peut pas ouvrir.',
        reasonNoLoop:
          "Cet appareil ne peut pas monter d'images disque (pas de prise en charge de loop).",
        empty: 'Ce dossier est vide',
        reasonISOImage:
          'Une image ISO 9660 ne peut pas être parcourue ici. Elle peut toujours être montée sur la machine distante.',
        noMatch: 'Aucun fichier ne correspond à la recherche.',
        free: '{{size}} libres',
        search: 'Rechercher dans ce dossier',
        sort: {
          name: 'Nom',
          size: 'Taille',
          type: 'Type',
          asc: 'Croissant',
          desc: 'Décroissant',
          modified: 'Modifié'
        },
        upload: 'Envoyer un fichier sur le support',
        deleteFolderTitle: 'Supprimer le dossier',
        deleteFolderConfirm:
          'Supprimer le dossier {{name}} et tout son contenu ? Cette action est irréversible.',
        uploading: 'Envoi…',
        uploadFailed: "Échec de l'envoi",
        exists: '{{name}} existe déjà',
        download: 'Télécharger',
        delete: 'Supprimer',
        deleteTitle: 'Supprimer le fichier',
        deleteConfirm: 'Supprimer {{name}} du support ?',
        folder: 'Dossier',
        itemCount: 'Éléments : {{count}}',
        up: 'Accéder au dossier parent',
        uploadButton: 'Importer',
        uploadFolder: 'Téléverser un dossier',
        newFolder: 'Nouveau dossier',
        newFolderPlaceholder: 'Nom du dossier',
        create: 'Créer',
        dropHint: 'Déposez des fichiers ici pour les importer dans ce dossier',
        view: {
          list: 'Vue en liste',
          grid: 'Vue en icônes'
        }
      },
      yes: 'Oui',
      no: 'Non'
    },
    script: {
      title: 'Script',
      upload: 'Téléverser',
      run: 'Exécuter',
      runBackground: 'Exécuter en arrière-plan',
      runFailed: "Échec de l'exécution",
      attention: 'Attention',
      delDesc: 'Êtes-vous sûr de vouloir supprimer ce fichier ?',
      confirm: 'Oui',
      cancel: 'Non',
      delete: 'Supprimer',
      close: 'Fermer'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'Terminal NanoKVM',
      serial: 'Terminal Port Série',
      serialPort: 'Port série',
      serialPortPlaceholder: 'Veuillez entrer le port série',
      baudrate: 'Débit en bauds',
      parity: 'Parité',
      parityNone: 'Aucun',
      parityEven: 'Paire',
      parityOdd: 'Impaire',
      flowControl: 'Contrôle de débit',
      flowControlNone: 'Aucun',
      flowControlSoft: 'Logiciel',
      flowControlHard: 'Matériel',
      dataBits: 'Bits de données',
      stopBits: "Bits d'arrêt",
      confirm: 'Ok',
      sessionUnavailable: "Cette session de terminal est terminée ou n'existe pas",
      sessionLimit: 'La limite de sessions du terminal est atteinte',
      sessionLimitHint: "Fermez une session de terminal existante avant d'en ouvrir une autre.",
      newTerminal: 'Ouvrir un nouveau terminal',
      selectSession: 'Sélectionner une session de terminal',
      newSession: 'Nouvelle session',
      noSessions: 'Aucune session précédente',
      reuseHint: 'Réutiliser une session connectée la reprend à sa page.',
      takenOver: 'Cette session de terminal a été ouverte dans une autre page',
      takenOverHint: 'Une session ne peut être utilisée que par une page à la fois.',
      unresponsive: 'Le terminal ne répond pas',
      lastResponse:
        'Le terminal a répondu pour la dernière fois à {{time}} (il y a {{seconds}} secondes)',
      reconnect: 'Reconnecter',
      refreshPage: 'Actualiser la page',
      closedRemotely: 'Cette session de terminal a été fermée depuis la page des paramètres',
      closedRemotelyHint:
        'La session a été fermée à distance. Ouvrez un nouveau terminal pour continuer.',
      sessionEnded: 'La session de terminal est terminée',
      sessionEndedHint:
        "La session a été terminée sur l'appareil. Ouvrez un nouveau terminal pour continuer.",
      remoteClosed: "Déconnecté par l'appareil distant",
      remoteClosedHint:
        'La connexion a été fermée à distance. Reconnectez-vous ou ouvrez un nouveau terminal pour continuer.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Envoi de la commande...',
      sent: 'Commande envoyée',
      input: "Veuillez entrer l'adresse MAC",
      ok: 'Ok'
    },
    download: {
      disabled:
        'La partition de données est en lecture seule pendant que la machine distante l’utilise : impossible d’y écrire de nouvelles images, mais les fichiers existants restent téléchargeables.',
      sha256: 'SHA-256 (facultatif)',
      sha256Placeholder: 'Saisissez une somme de contrôle SHA-256 de 64 caractères',
      invalidSHA256: 'SHA-256 doit être une chaîne hexadécimale de 64 caractères',
      cancel: 'Annuler',
      cancelFailed: 'Impossible d’annuler le téléchargement'
    },
    power: {
      title: 'Power',
      showConfirm: 'Confirmation',
      showConfirmTip: 'Les opérations électriques nécessitent une confirmation supplémentaire',
      reset: 'Réinitialiser',
      power: 'Power',
      powerShort: 'Power (appui court)',
      powerLong: 'Power (appui long)',
      resetConfirm: "Procéder à l'opération de réinitialisation?",
      powerConfirm: 'Continuer le fonctionnement électrique?',
      okBtn: 'Oui',
      cancelBtn: 'Non'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Définissez le nombre maximal de sessions ; 0 signifie illimité.',
        sessionLimit: 'Limite des sessions du terminal',
        maxSessions: 'Nombre maximal de sessions',
        sessionsUnit: 'sessions',
        saveSessionLimit: 'Enregistrer',
        sessionLimitSaved: 'Limite des sessions du terminal enregistrée',
        title: 'Terminal',
        description:
          "Gérez les terminaux web ouverts depuis n'importe quelle page ou navigateur. La fermeture d'une session déconnecte immédiatement sa page de terminal.",
        refresh: 'Actualiser',
        empty: "Aucune session de terminal n'est actuellement ouverte",
        shell: 'Terminal NanoKVM',
        serial: 'Terminal série',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Fermer',
        closeTitle: 'Fermer ce terminal ?',
        closeDesc: 'La page du terminal sera déconnectée immédiatement.',
        closeOk: 'Fermer',
        closeCancel: 'Annuler',
        failed: "L'opération a échoué",
        startedAt: 'Session démarrée {{time}} (il y a {{duration}})',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} h {{minutes}} min',
        reconnect: 'Reconnecter',
        attached: 'Connectée',
        detached: 'Déconnectée',
        reconnectTitle: 'Prendre le contrôle de ce terminal ?',
        reconnectDesc:
          'Cette session est connectée dans une autre page. La reconnexion déconnectera cette page.',
        reconnectOk: 'Reconnecter',
        reconnectCancel: 'Annuler',
        rename: 'Renommer',
        renameTitle: 'Renommer le terminal',
        renamePlaceholder: 'Laissez vide pour utiliser le nom par défaut',
        renameOk: 'Enregistrer',
        renameCancel: 'Annuler'
      },
      title: 'Paramètres',
      mcp: {
        title: 'Service MCP',
        service: 'Contrôle à distance MCP',
        serviceDesc:
          'Autoriser les clients MCP de confiance à contrôler le clavier et la souris et à prendre des captures d’écran',
        securityWarning:
          'Toute personne possédant cette clé API peut contrôler l’hôte distant et voir son écran. Utilisez HTTPS et activez ce service uniquement sur des réseaux de confiance.',
        endpoint: 'Point de terminaison',
        apiKey: 'Clé API',
        regenerateConfirmTitle: 'Régénérer la clé API MCP ?',
        regenerateConfirmDesc: 'La clé actuelle cessera immédiatement de fonctionner.',
        enableConfirmTitle: 'Activer le contrôle MCP externe ?',
        enableConfirmDesc:
          'L’activation de MCP arrêtera PicoClaw et fermera toute session PicoClaw active.',
        failed: 'Échec de l’opération MCP',
        copyFailed: 'La copie a échoué. Copiez manuellement.',
        okBtn: 'Confirmer',
        cancelBtn: 'Annuler'
      },
      about: {
        title: 'A propos de NanoKVM',
        information: 'Informations',
        ip: 'IP',
        mdns: 'mDNS',
        application: "Version de l'application",
        applicationTip: "Version de l'application Web NanoKVM",
        image: "Version de l'image",
        imageTip: "Version de l'image système NanoKVM",
        deviceKey: "Clé de l'appareil",
        community: 'Communauté',
        hostname: "Nom d'hôte",
        hostnameUpdated: "Nom d'hôte mis à jour. Redémarrez pour appliquer.",
        ipType: {
          Wired: 'Filaire',
          Wireless: 'Sans fil',
          Other: 'Autre'
        }
      },
      appearance: {
        title: 'Apparence',
        display: 'Affichage',
        language: 'Langue',
        languageDesc: "Sélectionnez la langue de l'interface",
        webTitle: 'Titre Web',
        webTitleDesc: 'Personnaliser le titre de la page Web',
        menuBar: {
          title: 'Barre de menus',
          mode: "Mode d'affichage",
          modeDesc: "Afficher la barre de menu sur l'écran",
          modeOff: 'Désactivé',
          modeAuto: 'Masquer automatiquement',
          modeAlways: 'Toujours visible',
          keyboardLedStatus: 'Indicateurs de verrouillage du clavier',
          keyboardLedStatusDesc:
            'Afficher l’état de Verr Num, Verr Maj et Arrêt défil du poste distant',
          icons: 'Icônes du sous-menu',
          iconsDesc: 'Afficher les icônes des sous-menus dans la barre de menus'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'État des verrouillages du clavier distant',
        indicatorLabel: '{{label}} : {{state}}',
        numLock: 'Verr Num',
        numLockShort: 'Num',
        capsLock: 'Verr Maj',
        capsLockShort: 'Maj',
        scrollLock: 'Arrêt défil',
        scrollLockShort: 'Défil',
        on: 'Activé',
        off: 'Désactivé',
        unknown: 'Inconnu'
      },
      device: {
        title: 'Appareil',
        oled: {
          title: 'OLED',
          description: "Écran OLED s'éteint automatiquement",
          0: 'Jamais',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 heure'
        },
        ssh: {
          description: "Activer l'accès à distance SSH",
          tip: "Définissez un mot de passe fort avant d'activer (Compte - Modifier le mot de passe)"
        },
        advanced: 'Paramètres avancés',
        swap: {
          title: 'Échange',
          disable: 'Désactiver',
          description: "Définir la taille du fichier d'échange",
          tip: "L'activation de cette fonctionnalité pourrait réduire la durée de vie de votre carte SD!"
        },
        mouseJiggler: {
          title: 'Souris Jiggler',
          description: "Empêcher l'hôte distant de dormir",
          disable: 'Désactiver',
          absolute: 'Mode absolu',
          relative: 'Mode relatif'
        },
        mdns: {
          description: 'Activer le service de découverte mDNS',
          tip: "L'éteindre si ce n'est pas nécessaire"
        },
        hdmi: {
          description: 'Activer HDMI/sortie moniteur',
          idleTimeoutTitle: "Délai d'inactivité de la capture",
          idleTimeoutDescription:
            "Arrêter la capture HDMI lorsqu'il n'y a aucun spectateur actif pendant",
          minutes: 'min'
        },
        autostart: {
          title: 'Paramètres des scripts de démarrage automatique',
          description: "Gérer les scripts qui s'exécutent automatiquement au démarrage du système",
          new: 'Nouveau',
          deleteConfirm: 'Êtes-vous sûr de vouloir supprimer ce fichier ?',
          yes: 'Oui',
          no: 'Non',
          scriptName: 'Nom du script de démarrage automatique',
          scriptContent: 'Contenu du script de démarrage automatique',
          settings: 'Paramètres'
        },
        hidOnly: 'HID-Mode uniquement',
        hidOnlyDesc:
          "Arrêtez d'émuler des périphériques virtuels, en ne conservant que le contrôle de base HID",
        disk: 'Disque virtuel',
        diskDesc: "Monter le disque virtuel U sur l'hôte distant",
        network: 'Réseau virtuel',
        networkDesc: "Monter la carte réseau virtuelle sur l'hôte distant",
        reboot: 'Redémarrer',
        rebootDesc: 'Êtes-vous sûr de vouloir redémarrer NanoKVM?',
        okBtn: 'Oui',
        cancelBtn: 'Non',
        diskLocked: "Désactivé tant qu'une image est montée (l'activer annule le montage)",
        diskCancelMount:
          "Activer le disque virtuel annule l'image montée et interrompt un téléchargement ou un envoi d'image en cours. Continuer ?",
        diskBreakDownload:
          "Activer le disque virtuel interrompt le téléchargement d'images. Continuer ?",
        attention: 'Attention',
        updateFailed: 'Échec de la mise à jour du périphérique virtuel'
      },
      network: {
        title: 'Réseau',
        wifi: {
          title: 'Wi-Fi',
          description: 'Configurez le Wi-Fi',
          apMode: 'Le mode AP est activé, connectez-vous au Wi-Fi en scannant le code QR',
          connect: 'Connecter le Wi-Fi',
          connectDesc1: 'Veuillez saisir le SSID du réseau et le mot de passe',
          connectDesc2: 'Veuillez saisir le mot de passe pour rejoindre ce réseau',
          disconnect: 'Voulez-vous vraiment déconnecter le réseau ?',
          failed: 'Échec de la connexion, veuillez réessayer.',
          ssid: 'Nom',
          password: 'Mot de passe',
          joinBtn: 'Rejoindre',
          confirmBtn: 'OK',
          cancelBtn: 'Annuler'
        },
        tls: {
          description: 'Activer le protocole HTTPS',
          tip: "Attention : l'utilisation de HTTPS peut augmenter la latence, surtout en mode vidéo MJPEG."
        },
        dns: {
          title: 'DNS',
          description: 'Configurer les serveurs DNS pour NanoKVM',
          mode: 'Mode',
          dhcp: 'DHCP',
          manual: 'Manuel',
          add: 'Ajouter un DNS',
          save: 'Enregistrer',
          invalid: 'Veuillez saisir une adresse IP valide',
          noDhcp: "Aucun DNS DHCP n'est actuellement disponible",
          saved: 'Paramètres DNS enregistrés',
          saveFailed: "Échec de l'enregistrement des paramètres DNS",
          unsaved: 'Modifications non enregistrées',
          maxServers: '{{count}} serveurs DNS maximum autorisés',
          dnsServers: 'Serveurs DNS',
          dhcpServersDescription: 'Les serveurs DNS sont obtenus automatiquement par DHCP',
          manualServersDescription: 'Les serveurs DNS peuvent être modifiés manuellement',
          networkDetails: 'Détails du réseau',
          interface: 'Interface',
          ipAddress: 'Adresse IP',
          subnetMask: 'Masque de sous-réseau',
          router: 'Routeur',
          none: 'Aucun'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Optimisation de la mémoire',
          tip: "Lorsque l'utilisation de la mémoire dépasse la limite, la collecte des ordures est effectuée plus agressivement pour essayer de libérer de la mémoire. Il est recommandé de définir à 50MB si vous utilisez Tailscale. Un redémarrage de Tailscale est nécessaire pour que le changement prenne effet."
        },
        swap: {
          title: 'Échanger la mémoire',
          tip: "Si les problèmes persistent après l'activation de l'optimisation de la mémoire, essayez d'activer la mémoire d'échange. Cela définit la taille du fichier d'échange sur 256MB par défaut, qui peut être ajustée dans « Paramètres > Appareil »."
        },
        restart: 'Êtes-vous sûr de vouloir redémarrer Tailscale ?',
        stop: 'Êtes-vous sûr de vouloir arrêter Tailscale ?',
        stopDesc: 'Arrêtez Tailscale et désactivez son démarrage automatique.',
        loading: 'Chargement...',
        notInstall: "Tailscale non trouvé ! Veuillez l'installer.",
        install: 'Installer',
        installing: 'Installation',
        failed: 'Installation échouée',
        retry: "Veuillez rafraîchir et réessayer. Ou essayez d'installer manuellement",
        download: 'Télécharger le',
        package: "paquet d'installation",
        unzip: 'et décompressez-le',
        upTailscale: 'Téléverser tailscale dans le répertoire NanoKVM /usr/sbin/',
        upTailscaled: 'Téléverser tailscaled dans le répertoire NanoKVM /usr/sbin/',
        refresh: 'Rafraîchir la page courante',
        notRunning:
          "Tailscale n'est pas en cours d'exécution. Veuillez le démarrer pour continuer.",
        run: 'Début',
        notLogin: "L'appareil n'est pas relié. Connectez-vous et liez cet appareil à votre compte.",
        urlPeriod: "L'URL est valide pendant 10 minutes",
        login: 'Connexion',
        loginSuccess: 'Connexion réussie',
        enable: 'Démarrer Tailscale',
        deviceName: "Nom de l'appareil",
        deviceIP: "IP de l'appareil",
        account: 'Compte',
        logout: 'Déconnexion',
        logoutDesc: 'Êtes-vous sûr de vouloir vous déconnecter?',
        uninstall: 'Désinstaller Tailscale',
        uninstallDesc: 'Êtes-vous sûr de vouloir désinstaller Tailscale?',
        okBtn: 'Oui',
        cancelBtn: 'Non'
      },
      update: {
        title: 'Vérifier les mises à jour',
        queryFailed: 'Impossible de vérifier les mises à jour. Veuillez réessayer.',
        updateFailed: 'Mise à jour échouée. Veuillez réessayer.',
        isLatest: 'Vous avez déjà la dernière version.',
        available: 'Une mise à jour est disponible. Voulez-vous vraiment mettre à jour?',
        updating: 'Mise à jour en cours. Veuillez patienter...',
        confirm: 'Confirmer',
        cancel: 'Annuler',
        preview: 'Aperçu des mises à jour',
        previewDesc:
          "Bénéficiez d'un accès anticipé aux nouvelles fonctionnalités et améliorations",
        previewTip:
          'Veuillez noter que les versions préliminaires peuvent contenir des bugs ou des fonctionnalités incomplètes!',
        customServer: {
          title: 'Serveur de mise à jour personnalisé',
          desc: 'Rechercher et télécharger les mises à jour en ligne depuis un serveur spécifié',
          invalidUrl:
            'Saisissez un répertoire de serveur HTTP ou HTTPS valide, sans paramètres de requête, fragment ni latest.json.',
          loadFailed: 'Impossible de charger la configuration du serveur de mise à jour.',
          saveFailed: 'Impossible d’enregistrer la configuration du serveur de mise à jour.',
          saved: 'Configuration du serveur de mise à jour enregistrée.',
          save: 'Enregistrer',
          confirmTitle: 'Utiliser un serveur de mise à jour personnalisé ?',
          confirmDesc:
            'SHA-512 vérifie uniquement que le paquet correspond au manifeste fourni par ce serveur. Cela ne prouve pas que le paquet est une version officielle de NanoKVM. Un serveur défectueux ou malveillant peut rendre l’appareil inutilisable, entraîner une perte de données ou compromettre le système.',
          confirm: 'Utiliser quand même',
          previewDisabled:
            'Les mises à jour en préversion ne sont pas disponibles lorsqu’un serveur de mise à jour personnalisé est activé.'
        },
        offline: {
          title: 'Mises à jour hors ligne',
          desc: "Mise à jour via le package d'installation local",
          upload: 'Téléverser',
          checksumPlaceholder: 'Somme de contrôle SHA-256 (facultative)',
          invalidChecksum: 'La somme de contrôle SHA-256 doit contenir 64 caractères hexadécimaux.',
          checksumMismatch: 'La vérification SHA-256 a échoué. Le paquet est peut-être endommagé.',
          invalidName:
            'Format de nom de fichier invalide. Veuillez télécharger à partir des versions de GitHub.',
          updateFailed: 'Mise à jour échouée. Veuillez réessayer.'
        }
      },
      account: {
        title: 'Compte',
        webAccount: 'Nom du compte Web',
        password: 'Mot de passe',
        updateBtn: 'Mettre à jour',
        logoutBtn: 'Déconnexion',
        logoutDesc: 'Êtes-vous sûr de vouloir vous déconnecter?',
        okBtn: 'Oui',
        cancelBtn: 'Non',
        role: 'Rôle',
        roles: {
          admin: 'Administrateur',
          user: 'Utilisateur'
        },
        users: {
          title: 'Utilisateurs',
          create: 'Créer un utilisateur',
          enabled: 'Activé',
          disabled: 'Désactivé',
          deviceOwner: "Propriétaire de l'appareil",
          resetPassword: 'Réinitialiser le mot de passe',
          delete: 'Supprimer',
          deleteConfirm: 'Supprimer cet utilisateur et révoquer toutes ses sessions ?',
          created: 'Utilisateur créé',
          deleted: 'Utilisateur supprimé',
          passwordUpdated: 'Mot de passe mis à jour',
          loadFailed: 'Échec du chargement des utilisateurs',
          saveFailed: "Échec de l'enregistrement de l'utilisateur",
          deleteFailed: "Échec de la suppression de l'utilisateur",
          editPermissions: 'Autorisations',
          mcpLossTitle: 'Retirer l’accès MCP',
          mcpLossDesc:
            '{{name}} perdra l’accès MCP. La clé API MCP est partagée par tout l’appareil : une copie reste valide jusqu’à sa régénération. La régénérer déconnecte tous les clients MCP jusqu’à ce qu’ils reçoivent la nouvelle clé.',
          mcpLossRotate: 'Régénérer la clé API MCP',
          mcpLossKeep:
            'La clé actuelle reste valide et toute personne qui en a une copie peut encore contrôler le clavier et la souris. Vous pourrez la régénérer plus tard dans les réglages MCP.',
          mcpKeyRotated: 'Clé API MCP régénérée. Les clients MCP ont besoin de la nouvelle clé.'
        },
        permissions: {
          title: 'Autorisations',
          editTitle: 'Modifier les autorisations',
          save: 'Enregistrer',
          saved: 'Enregistré',
          close: 'Fermer',
          groupConsole: 'Console',
          groupTarget: 'Machine cible',
          groupLibrary: 'Bibliothèque de médias',
          groupHost: 'Cet appareil',
          groupServices: 'Services',
          consoleView: 'Voir l’écran',
          consoleControl: 'Clavier et souris',
          power: 'Alimentation et réveil',
          mediumAttach: 'Attacher un média',
          libraryRead: 'Parcourir la bibliothèque',
          libraryWrite: 'Gérer la bibliothèque',
          terminal: 'Terminal et scripts',
          device: 'Réglages de l’appareil',
          network: 'Réglages réseau',
          update: 'Mise à jour système',
          mcp: 'Service MCP',
          tailscale: 'Tailscale',
          ai: 'Assistant IA',
          effectConsoleView:
            'Affiche l’écran cible et définit le mode vidéo, la résolution, la cadence et la qualité partagés par tous les spectateurs.',
          effectConsoleControl: 'Envoie les saisies clavier et souris à la machine cible.',
          effectPower:
            'Allume, éteint et redémarre la machine cible, et gère la liste des appareils Wake-on-LAN.',
          effectMediumAttach:
            'Monte et éjecte des médias sur la machine cible, et échange des fichiers avec elle via la partition partagée.',
          effectLibraryRead: 'Liste et télécharge les images et les fichiers qu’elles contiennent.',
          effectLibraryWrite:
            'Envoie, crée et supprime des images, et modifie les fichiers qu’elles contiennent.',
          effectTerminal: 'Donne un shell root sur cet appareil, sans passer par la session web.',
          effectDevice:
            'Permet d’activer SSH (root également), de redémarrer l’appareil, de livrer la partition de données brute à la machine cible et de modifier OLED, HDMI, mDNS, mémoire et swap.',
          effectNetwork:
            'Modifie le Wi-Fi, le DNS et TLS, ce qui peut couper cet appareil du réseau.',
          effectUpdate: 'Installe des micrologiciels et des paquets d’application.',
          effectMcp:
            'Émet une clé API valable pour tout l’appareil qui pilote clavier, souris et captures hors de la session web ; une copie reste valide après révocation tant que la clé n’est pas régénérée, ce qui est proposé lors du retrait de l’autorisation.',
          effectTailscale: 'Rejoint cet appareil à un maillage VPN.',
          effectAi:
            'Pilote l’appareil via une interface locale que les autres autorisations ne limitent pas : cela équivaut au contrôle total de l’appareil.',
          fullControlWarning: 'Ces autorisations équivalent au contrôle total de l’appareil :',
          emptyWarning: 'Ce compte n’aura aucune fonction et pourra seulement se connecter.',
          impliedBy: 'Inclus par {{name}}',
          grantCount_one: '{{count}} autorisation',
          grantCount: '{{count}} autorisations',
          adminAll: 'Les administrateurs détiennent toutes les autorisations',
          catalogFailed:
            'Impossible de charger la liste des autorisations. Fermez ce dialogue et réessayez.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Assistante',
      empty: 'Ouvrez le panneau et démarrez une tâche pour commencer.',
      inputPlaceholder: 'Décrivez ce que vous voulez que le PicoClaw fasse',
      newConversation: 'Nouvelle conversation',
      processing: 'Traitement...',
      agent: {
        defaultTitle: 'Assistant général',
        defaultDescription: "Aide générale sur le chat, la recherche et l'espace de travail.",
        kvmTitle: 'Contrôle à distance',
        kvmDescription: "Faites fonctionner l'hôte distant via NanoKVM.",
        switched: "Rôle d'agent modifié",
        switchFailed: "Échec du changement de rôle d'agent"
      },
      send: 'Envoyer',
      cancel: 'Annuler',
      status: {
        connecting: 'Connexion à la passerelle...',
        connected: 'Session PicoClaw connectée',
        disconnected: 'Session PicoClaw fermée',
        stopped: "Demande d'arrêt envoyée",
        runtimeStarted: 'Runtime PicoClaw démarré',
        runtimeStartFailed: 'Échec du démarrage du runtime PicoClaw',
        runtimeStopped: 'Runtime PicoClaw arrêté',
        runtimeStopFailed: "Échec de l'arrêt du runtime PicoClaw",
        controlSwitchedToMCP: 'Contrôle transféré au service MCP externe'
      },
      connection: {
        runtime: {
          checking: 'Vérification',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime prêt',
          stopped: 'Runtime arrêté',
          blockedByMCP: 'Le contrôle MCP externe est actif',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime indisponible',
          configError: 'Erreur de configuration'
        },
        transport: {
          connecting: 'Connexion',
          connected: 'Connecté',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inactif',
          busy: 'Occupé'
        }
      },
      message: {
        toolAction: 'Action',
        observation: 'Observation',
        screenshot: "Capture d'écran"
      },
      overlay: {
        locked: "PicoClaw contrôle l'appareil. La saisie manuelle est suspendue."
      },
      control: {
        picoclaw: "Contrôle de l'appareil : PicoClaw",
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: "Contrôle de l'appareil : MCP externe",
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: "Contrôle de l'appareil : désactivé",
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Accorder le contrôle',
        release: 'Libérer',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Contrôle PicoClaw accordé',
        released: 'Contrôle PicoClaw libéré',
        grantFailed: "Échec de l'octroi du contrôle PicoClaw",
        releaseFailed: 'Échec de la libération du contrôle PicoClaw',
        grantConfirmTitle: "Basculer le contrôle de l'appareil vers PicoClaw ?",
        grantConfirmDesc: "Les écritures d'appareil du MCP externe seront interrompues."
      },
      install: {
        install: 'Installer PicoClaw',
        installing: 'Installation de PicoClaw',
        success: 'PicoClaw installé avec succès',
        failed: "Échec de l'installation de PicoClaw",
        uninstalling: 'Désinstallation du runtime...',
        uninstalled: 'Runtime désinstallé avec succès.',
        uninstallFailed: 'Échec de la désinstallation.',
        requiredTitle: "PicoClaw n'est pas installé",
        requiredDescription: 'Installez PicoClaw avant de démarrer le runtime PicoClaw.',
        progressDescription: "PicoClaw est en cours de téléchargement et d'installation.",
        stages: {
          preparing: 'Préparation',
          downloading: 'Téléchargement',
          extracting: 'Extraction',
          verifying: 'Vérification',
          installing: 'Installation',
          installed: 'Installé',
          install_timeout: 'Délai expiré',
          install_failed: 'Échec'
        }
      },
      model: {
        requiredTitle: 'La configuration du modèle est requise',
        requiredDescription: "Configurez le modèle PicoClaw avant d'utiliser le chat PicoClaw.",
        docsTitle: 'Guide de configuration',
        docsDesc: 'Modèles et protocoles pris en charge',
        menuLabel: 'Configurer le modèle',
        modelIdentifier: 'Identifiant du modèle',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Clé API',
        apiKeyPlaceholder: 'Saisissez la clé API du modèle',
        save: 'Enregistrer',
        saving: 'Enregistrement',
        saved: 'Configuration du modèle enregistrée',
        saveFailed: "Échec de l'enregistrement de la configuration du modèle",
        invalid: 'L’identifiant du modèle, l’API Base URL et la clé API sont requis'
      },
      uninstall: {
        menuLabel: 'Désinstaller',
        confirmTitle: 'Désinstaller PicoClaw',
        confirmContent:
          "Êtes-vous sûr de vouloir désinstaller PicoClaw? Cela supprimera l'exécutable et tous les fichiers de configuration.",
        confirmOk: 'Désinstaller',
        confirmCancel: 'Annuler'
      },
      history: {
        title: 'Historique',
        loading: 'Chargement des sessions...',
        emptyTitle: "Pas encore d'historique",
        emptyDescription: 'Les sessions précédentes PicoClaw apparaîtront ici.',
        loadFailed: "Échec du chargement de l'historique de la session",
        deleteFailed: 'Échec de la suppression de la session',
        deleteConfirmTitle: 'Supprimer la session',
        deleteConfirmContent: 'Etes-vous sûr de vouloir supprimer « {{title}} »?',
        deleteConfirmOk: 'Supprimer',
        deleteConfirmCancel: 'Annuler',
        messageCount_one: '{{count}} message',
        messageCount_other: '{{count}} messages',
        messageCount: '{{count}} messages'
      },
      config: {
        startRuntime: 'Démarrer PicoClaw',
        stopRuntime: 'Arrêter PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Transférer le contrôle à PicoClaw ?',
        enableConfirmDesc: 'Le démarrage de PicoClaw désactivera le service MCP externe.',
        enableConfirmOk: 'Démarrer PicoClaw',
        enableConfirmCancel: 'Annuler',
        title: 'Démarrer PicoClaw',
        description: "Démarrez le runtime pour commencer à utiliser l'assistant PicoClaw.",
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Nous avons rencontré un problème',
      refresh: 'Actualiser'
    },
    fullscreen: {
      toggle: 'Basculer vers le plein écran'
    },
    menu: {
      collapse: 'Réduire le menu',
      expand: 'Développer le menu'
    }
  }
};

export default fr;

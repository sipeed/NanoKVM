const it = {
  translation: {
    head: {
      desktop: 'Desktop Remoto',
      login: 'Accesso',
      changePassword: 'Cambia Password',
      terminal: 'Terminale',
      wifi: 'Wi-Fi',
      storage: 'Immagini e condivisione file'
    },
    auth: {
      login: 'Accesso',
      placeholderUsername: 'Inserisci il nome utente',
      placeholderPassword: 'Inserisci la password',
      placeholderPassword2: 'Inserisci nuovamente la password',
      noEmptyUsername: 'Il nome utente non può essere vuoto',
      noEmptyPassword: 'La password non può essere vuota',
      noAccount:
        'Impossibile ottenere informazioni utente, aggiorna la pagina o reimposta la password',
      invalidUser: 'Nome utente o password non validi',
      locked: 'Troppi accessi, riprova più tardi',
      globalLocked: 'Sistema sotto protezione, riprova più tardi',
      error: 'Errore imprevisto',
      changePassword: 'Cambia Password',
      changePasswordDesc:
        'Per la sicurezza del tuo dispositivo, modifica la password di accesso web.',
      differentPassword: 'Le password non corrispondono',
      illegalUsername: 'Il nome utente contiene caratteri non validi',
      illegalPassword: 'La password contiene caratteri non validi',
      forgetPassword: 'Hai dimenticato la password',
      ok: 'Ok',
      cancel: 'Annulla',
      loginButtonText: 'Accedi',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'Per i passaggi dettagliati, consulta questo documento:',
        reset3: 'Account web predefinito:',
        reset4: 'Account SSH predefinito:',
        change1: 'Tieni presente che questa azione modificherà le seguenti password:',
        change2: 'Password di accesso web',
        change3: 'Password root di sistema (password di accesso SSH)',
        change4: 'Per reimpostare le password, tieni premuto il pulsante BOOT sul NanoKVM.'
      },
      placeholderCurrentPassword: 'Password attuale',
      passwordLength: 'La password deve contenere da 8 a 72 caratteri',
      invalidCurrentPassword: 'La password attuale non è corretta'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Configura il Wi-Fi per NanoKVM',
      success: 'Please check the network status of NanoKVM and visit the new IP address.',
      failed: 'Operazione non riuscita, riprova.',
      invalidMode:
        'La modalità corrente non supporta la configurazione di rete. Vai al tuo dispositivo e abilita la modalità di configurazione Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Completato',
      ap: {
        authTitle: 'Autenticazione richiesta',
        authDescription: 'Inserisci la password AP per continuare',
        authFailed: 'Password AP non valida',
        passPlaceholder: 'AP password',
        verifyBtn: 'Verifica'
      }
    },
    desktop: {
      readOnly: 'Solo visualizzazione',
      readOnlyTip:
        'Questo account non può inviare input da tastiera o mouse al computer di destinazione, quindi la console mostra solo lo schermo.'
    },
    noConsole: {
      title: 'Questo account non ha accesso alla console',
      description:
        'Gli sono state concesse altre capacità. Apri una delle pagine che può usare o chiedi a un amministratore l’accesso alla console.',
      nothing: 'Questo account non ha ancora permessi. Chiedi a un amministratore di concederne.'
    },
    screen: {
      scale: 'Scala',
      title: 'Schermo',
      video: 'Modalità video',
      videoDirectTips:
        'Abilita HTTPS in "Impostazioni > Dispositivo" per utilizzare questa modalità',
      resolution: 'Risoluzione',
      controlRegion: {
        title: 'Calibrazione del mouse',
        description:
          'Utilizza questa impostazione quando il dispositivo controllato usa una risoluzione diversa da 16:9 e il cursore risulta disallineato orizzontalmente o verticalmente.',
        off: 'Disattivata',
        auto: 'Automatica',
        autoWarning:
          "La calibrazione potrebbe non riuscire se l'applicazione utente ha uno sfondo completamente nero.",
        manual: 'Manuale',
        selectedResolution: 'Risoluzione area selezionata',
        unused: 'Non utilizzata',
        originalResolution: 'Risoluzione originale',
        selectResolution: 'Seleziona la risoluzione originale',
        addResolution: 'Aggiungi una risoluzione personalizzata',
        add: 'Aggiungi',
        duplicateResolution: 'Questa risoluzione esiste già.',
        width: 'Larghezza',
        height: 'Altezza',
        apply: 'Calcola e applica',
        invalidResolution: 'Inserisci una risoluzione originale valida quando il video è pronto.',
        select: 'Seleziona area',
        clear: 'Ripristina il rilevamento automatico',
        saveFailed: "Impossibile salvare l'area di input.",
        tooSmall: "L'area selezionata è troppo piccola.",
        previewUnavailable: 'Anteprima non disponibile',
        clearConfirm: 'Ripristinare il rilevamento automatico dei bordi neri?',
        dragHint: "Trascina per selezionare l'area del desktop remoto",
        finish: 'Fine',
        confirm: 'Conferma',
        cancel: 'Annulla'
      },
      auto: 'Automatico',
      autoTips:
        'Potrebbero verificarsi tearing dello schermo o spostamento del mouse a risoluzioni specifiche. Considera di regolare la risoluzione del dispositivo remoto o disabilitare la modalità automatica.',
      fps: 'FPS',
      customizeFps: 'Personalizza',
      quality: 'Qualità',
      qualityLossless: 'Senza perdita',
      qualityHigh: 'Alto',
      qualityMedium: 'Medio',
      qualityLow: 'Basso',
      frameDetect: 'Rilevamento Frame',
      frameDetectTip:
        'Calcola la differenza tra i frame. Interrompe la trasmissione del flusso video quando non vengono rilevate modifiche sullo schermo del dispositivo remoto.',
      resetHdmi: 'Reimposta HDMI',
      mixedH264: {
        title: 'Conflitto del flusso H.264',
        description:
          'I flussi H.264 Direct e H.264 WebRTC sono utilizzati contemporaneamente. Ciò può causare tearing dello schermo o video danneggiato. Utilizzare una sola modalità H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Connessione WebRTC non riuscita',
        description: 'Controlla la connessione di rete o cambia la modalità video.'
      },
      captureStatus: {
        hdmiError: 'Errore schermata HDMI',
        unsupportedResolution: 'La risoluzione attuale non è supportata',
        retrieving: 'Acquisizione schermata...',
        changingResolution: 'Cambio risoluzione...',
        updateFailed: 'Lo schermo non può aggiornarsi al momento',
        videoError: 'Errore di visualizzazione video',
        noHdmi: 'Nessun segnale HDMI rilevato',
        unavailable: 'Lo schermo non può essere visualizzato al momento'
      }
    },
    keyboard: {
      title: 'Tastiera',
      paste: 'Incolla',
      tips: 'Sono supportati solo lettere e simboli standard della tastiera',
      placeholder: 'Inserisci testo',
      submit: 'Invia',
      virtual: 'Tastiera',
      readClipboard: 'Leggi dagli Appunti',
      clipboardPermissionDenied:
        "Autorizzazione Appunti negata. Consenti l'accesso agli appunti nel tuo browser.",
      clipboardReadError: 'Impossibile leggere gli appunti',
      dropdownEnglish: 'Inglese',
      dropdownGerman: 'Tedesco',
      dropdownFrench: 'Francese',
      dropdownRussian: 'Russo',
      dropdownSpanish: 'Spagnolo',
      shortcut: {
        title: 'Scorciatoie',
        custom: 'Personalizzato',
        capture: 'Fai clic qui per acquisire il collegamento',
        clear: 'Cancella',
        save: 'Salva',
        captureTips:
          'La cattura dei tasti di sistema (come il tasto Windows) richiede l’autorizzazione a schermo intero.',
        enterFullScreen: 'Attiva/disattiva la modalità a schermo intero.'
      },
      leaderKey: {
        title: 'Tasto Leader',
        desc: "Ignora le restrizioni del browser e invia collegamenti di sistema direttamente all'host remoto.",
        howToUse: 'Come usare',
        simultaneous: {
          title: 'Modalità simultanea',
          desc1: 'Tieni premuto il tasto Leader, quindi premi la scorciatoia.',
          desc2: 'Intuitivo, ma potrebbe entrare in conflitto con le scorciatoie di sistema.'
        },
        sequential: {
          title: 'Modalità sequenziale',
          desc1:
            'Premi il tasto Leader → premi la scorciatoia in sequenza → premi di nuovo il tasto Leader.',
          desc2: 'Richiede più passaggi, ma evita completamente i conflitti di sistema.'
        },
        enable: 'Abilita tasto Leader',
        tip: 'Quando assegnato come tasto Leader, questo tasto funziona solo come attivatore di scorciatoie e perde il comportamento predefinito.',
        placeholder: 'Premi il tasto Leader',
        shiftRight: 'Shift destro',
        ctrlRight: 'Ctrl destro',
        metaRight: 'Win destro',
        submit: 'Invia',
        recorder: {
          rec: 'REC',
          activate: 'Attiva i tasti',
          input: 'Premi la scorciatoia...'
        }
      }
    },
    mouse: {
      title: 'Mouse',
      cursor: 'Stile cursore',
      default: 'Cursore predefinito',
      pointer: 'Cursore a puntatore',
      cell: 'Cursore a cella',
      text: 'Cursore testo',
      grab: 'Cursore di presa',
      hide: 'Nascondi cursore',
      mode: 'Modalità mouse',
      absolute: 'Modalità assoluta',
      relative: 'Modalità relativa',
      direction: 'Direzione della rotellina',
      scrollUp: "Scorri verso l'alto",
      scrollDown: 'Scorri verso il basso',
      speed: 'Velocità della rotellina',
      fast: 'Veloce',
      slow: 'Lento',
      requestPointer:
        'Usando la modalità relativa. Clicca sul desktop per ottenere il puntatore del mouse.',
      resetHid: 'Reimposta HID',
      hidOnly: {
        title: 'Modalità solo HID',
        desc: 'Se il mouse e la tastiera smettono di rispondere e il ripristino di HID non aiuta, potrebbe trattarsi di un problema di compatibilità tra NanoKVM e il dispositivo. Prova ad abilitare la modalità HID-Only per una migliore compatibilità.',
        tip1: "L'abilitazione della modalità HID-Solo smonterà il disco U virtuale e la rete virtuale",
        tip2: "Nella modalità HID-Only, il montaggio dell'immagine è disabilitato",
        tip3: 'NanoKVM si riavvierà automaticamente dopo aver cambiato modalità',
        enable: 'Abilita la modalità HID-Solo',
        disable: 'Disabilita la modalità HID-Solo'
      }
    },
    storage: {
      cards: {
        mount: 'Monta disco',
        share: 'Condivisione file'
      },
      close: 'Chiudi',
      title: 'Immagini e condivisione file',
      empty:
        'Nessuna immagine. Carica un file ISO o IMG oppure copiane uno sul disco dalla macchina remota.',
      notAttached: 'Niente montato',
      attached: 'Montato: {{name}}',
      eject: 'Espelli',
      mount: 'Monta',
      mountMode: 'Modalità di montaggio',
      mountModeDisk: 'Archiviazione di massa',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Apri il gestore file',
      refresh: 'Aggiorna',
      delete: 'Elimina',
      deleteTitle: 'Elimina supporto',
      deleteConfirm: 'Eliminare {{name}}? I file che contiene andranno persi.',
      downloadImage: "Scarica l'immagine",
      typePartition: 'File condivisi',
      volumeLabel: 'Disco rimovibile',
      groups: {
        share: 'Condivisione file',
        images: 'Immagini'
      },
      failed: 'Operazione non riuscita',
      hidOnly: 'Modalità solo HID: il disco virtuale non è disponibile',
      disabled: 'Il disco virtuale è disattivato (Impostazioni - Dispositivo)',
      force: {
        title: 'Riprendere il supporto con la forza?',
        desc: 'La macchina remota sta ancora usando questo supporto. Riprenderlo rienumera il dispositivo USB e può perdere tutto ciò che non ha ancora scritto sul disco.',
        menuHint:
          'La macchina remota sta usando questo supporto. Apri il gestore file per riprenderlo con la forza.'
      },
      tips: {
        title: 'Come caricare',
        usb1: 'Collega il NanoKVM al tuo computer tramite USB.',
        usb2: 'In questa pagina, monta i file condivisi in modalità archiviazione di massa.',
        usb3: 'Apri il disk virtuale sul tuo computer e copia il file immagine nella directory principale del disk.',
        usb4: "Espelli il disco al termine della copia: l'immagine comparirà nell'elenco.",
        scp1: 'Assicurati che il NanoKVM e il tuo computer siano sulla stessa rete locale.',
        scp2: 'Apri un terminale sul tuo computer e usa il comando SCP per caricare il file immagine nella directory /data del NanoKVM.',
        scp3: 'Esempio: scp il-tuo-percorso-immagine root@il-tuo-ip-nanokvm:/data',
        tfCard: 'Scheda TF',
        tf1: 'Questo metodo è supportato su sistemi Linux',
        tf2: 'Recupera la scheda TF dal NanoKVM (per la versione FULL, smonta prima il case).',
        tf3: 'Inserisci la scheda TF in un lettore di schede e collegala al tuo computer.',
        tf4: 'Copia il file immagine nella directory /data sulla scheda TF.',
        tf5: 'Inserisci la scheda TF nel NanoKVM.'
      },
      job: {
        running: 'Elaborazione di {{name}}'
      },
      enableDisk: {
        title: 'Attivare il disco virtuale?',
        desc: 'Per montare un supporto occorre il disco virtuale, che al momento è disattivato. Attivarlo ora? La tastiera e il mouse della macchina remota si disconnetteranno per un istante.',
        menuHint: 'Il disco virtuale è disattivato. Attivalo in Impostazioni - Dispositivo.',
        askDevice:
          "Il disco virtuale è disattivato. Un account con l'autorizzazione dispositivo deve attivarlo prima."
      },
      add: {
        title: 'Aggiungi supporto',
        upload: 'Carica un file ISO o IMG',
        fromUrl: 'Scarica da un URL',
        url: "URL dell'immagine",
        urlRequired: 'Inserisci un URL',
        onlyImages: 'Si possono montare solo file .iso e .img',
        dropHint: 'Trascina qui un file ISO o IMG, oppure fai clic per scegliere un file',
        cdromOnlyIso: 'Un CD-ROM può contenere solo un’immagine ISO 9660',
        uploadFailed: 'Caricamento non riuscito',
        downloadFailed: 'Download non riuscito',
        uploading: 'Caricamento di {{name}}',
        downloading: 'Download di {{name}}',
        done: '{{name}} è pronto',
        checksumFailed: "L'immagine non corrisponde al checksum SHA-256.",
        blocked:
          'La macchina remota sta usando il disco. Espelli in modo sicuro l’unità USB virtuale sul computer remoto, poi disattiva l’interruttore Disco virtuale in Impostazioni > Dispositivo.',
        copyHint:
          "Puoi anche copiare un'immagine nella partizione dati via SCP, o dalla macchina remota."
      },
      files: {
        selectMedium: 'Seleziona un supporto per sfogliare i file che contiene.',
        reasonAttached: 'Questo supporto è collegato alla macchina remota.',
        reasonAttachedHint:
          'Espellilo prima: la macchina remota deve rilasciare il disco prima che i suoi file possano essere letti.',
        reasonNotBrowsable:
          'Questo supporto contiene un filesystem che il gestore file non può aprire.',
        reasonNoLoop: 'Questo dispositivo non può montare immagini disco (nessun supporto loop).',
        reasonISOImage:
          "Un'immagine ISO 9660 non può essere sfogliata qui. Può comunque essere montata sulla macchina remota.",
        empty: 'Questa cartella è vuota',
        noMatch: 'Nessun file corrisponde alla ricerca.',
        free: '{{size}} liberi',
        search: 'Cerca in questa cartella',
        sort: {
          name: 'Nome',
          size: 'Dimensione',
          type: 'Tipo',
          asc: 'Crescente',
          desc: 'Decrescente',
          modified: 'Modificato'
        },
        upload: 'Carica un file nel supporto',
        deleteFolderTitle: 'Elimina cartella',
        deleteFolderConfirm:
          "Eliminare la cartella {{name}} e tutto il suo contenuto? L'operazione non può essere annullata.",
        uploading: 'Caricamento…',
        uploadFailed: 'Caricamento non riuscito',
        exists: '{{name}} esiste già',
        download: 'Scarica',
        delete: 'Elimina',
        deleteTitle: 'Elimina file',
        deleteConfirm: 'Eliminare {{name}} dal supporto?',
        folder: 'Cartella',
        itemCount: 'Elementi: {{count}}',
        up: 'Vai alla cartella superiore',
        uploadButton: 'Carica',
        uploadFolder: 'Carica cartella',
        newFolder: 'Nuova cartella',
        newFolderPlaceholder: 'Nome della cartella',
        create: 'Crea',
        dropHint: 'Trascina qui i file per caricarli in questa cartella',
        view: {
          list: 'Vista elenco',
          grid: 'Vista icone'
        }
      },
      yes: 'Sì',
      no: 'No'
    },
    script: {
      title: 'Script',
      upload: 'Carica',
      run: 'Esegui',
      runBackground: 'Esegui in Background',
      runFailed: 'Esecuzione fallita',
      attention: 'Attenzione',
      delDesc: 'Sei sicuro di voler eliminare questo file?',
      confirm: 'Sì',
      cancel: 'No',
      delete: 'Elimina',
      close: 'Chiudi'
    },
    terminal: {
      title: 'Terminale',
      nanokvm: 'Terminale NanoKVM',
      serial: 'Terminale Porta Seriale',
      serialPort: 'Porta Seriale',
      serialPortPlaceholder: 'Inserisci la porta seriale',
      baudrate: 'Baud rate',
      parity: 'Parità',
      parityNone: 'Nessuno',
      parityEven: 'Pari',
      parityOdd: 'Dispari',
      flowControl: 'Controllo del flusso',
      flowControlNone: 'Nessuno',
      flowControlSoft: 'Software',
      flowControlHard: 'Hardware',
      dataBits: 'Bit di dati',
      stopBits: 'Bit di stop',
      confirm: 'Ok',
      sessionUnavailable: 'Questa sessione del terminale è terminata o non esiste',
      sessionLimit: 'È stato raggiunto il limite di sessioni del terminale',
      sessionLimitHint: "Chiudi una sessione del terminale esistente prima di aprirne un'altra.",
      newTerminal: 'Apri un nuovo terminale',
      selectSession: 'Seleziona una sessione del terminale',
      newSession: 'Nuova sessione',
      noSessions: 'Nessuna sessione precedente',
      reuseHint: 'Riutilizzare una sessione connessa la rileva dalla sua pagina.',
      takenOver: "Questa sessione del terminale è stata aperta in un'altra pagina",
      takenOverHint: 'Una sessione può essere usata da una sola pagina alla volta.',
      unresponsive: 'Il terminale non risponde',
      lastResponse:
        "Il terminale ha risposto l'ultima volta alle {{time}} ({{seconds}} secondi fa)",
      reconnect: 'Riconnetti',
      refreshPage: 'Aggiorna pagina',
      closedRemotely:
        'Questa sessione del terminale è stata chiusa dalla pagina delle impostazioni',
      closedRemotelyHint:
        'La sessione è stata chiusa in remoto. Apri un nuovo terminale per continuare.',
      sessionEnded: 'La sessione del terminale è terminata',
      sessionEndedHint:
        'La sessione è terminata sul dispositivo. Apri un nuovo terminale per continuare.',
      remoteClosed: 'Disconnesso dal dispositivo remoto',
      remoteClosedHint:
        'La connessione è stata chiusa in remoto. Riconnettiti o apri un nuovo terminale per continuare.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Invio comando...',
      sent: 'Comando inviato',
      input: 'Inserisci il MAC',
      ok: 'Ok'
    },
    download: {
      disabled:
        'La partizione dati è in sola lettura mentre la usa la macchina remota: non si possono scrivere nuove immagini, ma i file esistenti si scaricano comunque.',
      sha256: 'SHA-256 (facoltativo)',
      sha256Placeholder: 'Inserisci un checksum SHA-256 di 64 caratteri',
      invalidSHA256: 'SHA-256 deve essere una stringa esadecimale di 64 caratteri',
      cancel: 'Annulla',
      cancelFailed: 'Impossibile annullare il download'
    },
    power: {
      title: 'Accensione',
      showConfirm: 'Conferma',
      showConfirmTip: 'Le operazioni di alimentazione richiedono una conferma aggiuntiva',
      reset: 'Reimposta',
      power: 'Accensione',
      powerShort: 'Accensione (clic breve)',
      powerLong: 'Accensione (clic lungo)',
      resetConfirm: "Procedere con l'operazione di ripristino?",
      powerConfirm: "Procedere con l'operazione di accensione?",
      okBtn: 'Sì',
      cancelBtn: 'No'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Imposta il numero massimo di sessioni; 0 significa illimitato.',
        sessionLimit: 'Limite delle sessioni del terminale',
        maxSessions: 'Numero massimo di sessioni',
        sessionsUnit: 'sessioni',
        saveSessionLimit: 'Salva',
        sessionLimitSaved: 'Limite delle sessioni del terminale salvato',
        title: 'Terminale',
        description:
          'Gestisci i terminali web aperti da qualsiasi pagina o browser. La chiusura di una sessione disconnette immediatamente la relativa pagina del terminale.',
        refresh: 'Aggiorna',
        empty: 'Non è attualmente aperta alcuna sessione del terminale',
        shell: 'Terminale NanoKVM',
        serial: 'Terminale seriale',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Chiudi',
        closeTitle: 'Chiudere questo terminale?',
        closeDesc: 'La pagina del terminale verrà disconnessa immediatamente.',
        closeOk: 'Chiudi',
        closeCancel: 'Annulla',
        failed: 'Operazione non riuscita',
        startedAt: 'Sessione avviata {{time}} ({{duration}} fa)',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} h {{minutes}} min',
        reconnect: 'Riconnetti',
        attached: 'Connessa',
        detached: 'Disconnessa',
        reconnectTitle: 'Rilevare questo terminale?',
        reconnectDesc:
          "Questa sessione è connessa in un'altra pagina. La riconnessione disconnetterà quella pagina.",
        reconnectOk: 'Riconnetti',
        reconnectCancel: 'Annulla',
        rename: 'Rinomina',
        renameTitle: 'Rinomina terminale',
        renamePlaceholder: 'Lascia vuoto per usare il nome predefinito',
        renameOk: 'Salva',
        renameCancel: 'Annulla'
      },
      title: 'Impostazioni',
      mcp: {
        title: 'Servizio MCP',
        service: 'Controllo remoto MCP',
        serviceDesc:
          'Consenti ai client MCP attendibili di controllare tastiera e mouse e acquisire schermate',
        securityWarning:
          'Chiunque disponga di questa chiave API può controllare l’host remoto e visualizzarne lo schermo. Usa HTTPS e abilita il servizio solo su reti attendibili.',
        endpoint: 'Endpoint',
        apiKey: 'Chiave API',
        regenerateConfirmTitle: 'Rigenerare la chiave API MCP?',
        regenerateConfirmDesc: 'La chiave attuale smetterà immediatamente di funzionare.',
        enableConfirmTitle: 'Abilitare il controllo MCP esterno?',
        enableConfirmDesc:
          'L’abilitazione di MCP arresterà PicoClaw e chiuderà tutte le sessioni PicoClaw attive.',
        failed: 'Operazione MCP non riuscita',
        copyFailed: 'Copia non riuscita. Copia manualmente.',
        okBtn: 'Conferma',
        cancelBtn: 'Annulla'
      },
      about: {
        title: 'Informazioni su NanoKVM',
        information: 'Informazioni',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Versione Applicazione',
        applicationTip: 'Versione dell’applicazione web NanoKVM',
        image: 'Versione Immagine',
        imageTip: 'Versione dell’immagine di sistema NanoKVM',
        deviceKey: 'Chiave Dispositivo',
        community: 'Comunità',
        hostname: 'Nome host',
        hostnameUpdated: 'Nome host aggiornato. Riavviare per applicare.',
        ipType: {
          Wired: 'Cablato',
          Wireless: 'Senza fili',
          Other: 'Altro'
        }
      },
      appearance: {
        title: 'Aspetto',
        display: 'Schermo',
        language: 'Lingua',
        languageDesc: "Seleziona la lingua per l'interfaccia",
        webTitle: 'Titolo web',
        webTitleDesc: 'Personalizza il titolo della pagina web',
        menuBar: {
          title: 'Barra dei menu',
          mode: 'Modalità di visualizzazione',
          modeDesc: 'Visualizza la barra dei menu sullo schermo',
          modeOff: 'Spento',
          modeAuto: 'Nascondi automaticamente',
          modeAlways: 'Sempre visibile',
          keyboardLedStatus: 'Indicatori di blocco della tastiera',
          keyboardLedStatusDesc:
            'Mostra lo stato di Bloc Num, Bloc Maiusc e Bloc Scorr del computer remoto',
          icons: 'Icone dei sottomenu',
          iconsDesc: 'Visualizza le icone dei sottomenu nella barra dei menu'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Stato dei blocchi della tastiera remota',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Bloc Num',
        numLockShort: 'Num',
        capsLock: 'Bloc Maiusc',
        capsLockShort: 'Mai',
        scrollLock: 'Bloc Scorr',
        scrollLockShort: 'Scorr',
        on: 'Attivo',
        off: 'Disattivo',
        unknown: 'Sconosciuto'
      },
      device: {
        title: 'Dispositivo',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Mai',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 ora'
        },
        ssh: {
          description: 'Abilita SSH accesso remoto',
          tip: "Imposta una password complessa prima dell'abilitazione (Account - Modifica password)"
        },
        advanced: 'Impostazioni avanzate',
        swap: {
          title: 'Scambia',
          disable: 'Disabilita',
          description: 'Imposta la dimensione del file di scambio',
          tip: 'Abilitare questa funzione potrebbe ridurre la durata utile della tua scheda SD!'
        },
        mouseJiggler: {
          title: 'Muovi il mouse',
          description: "Impedisce la sospensione dell'host remoto",
          disable: 'Disabilita',
          absolute: 'Modalità assoluta',
          relative: 'Modalità relativa'
        },
        mdns: {
          description: 'Abilita il servizio di rilevamento mDNS',
          tip: 'Spegnerlo se non è necessario'
        },
        hdmi: {
          description: 'Abilita HDMI/monitora uscita',
          idleTimeoutTitle: 'Timeout cattura inattiva',
          idleTimeoutDescription:
            'Interrompi la cattura HDMI dopo che non ci sono visualizzatori attivi per',
          minutes: 'min'
        },
        autostart: {
          title: 'Impostazioni script di avvio automatico',
          description:
            "Gestisce gli script che vengono eseguiti automaticamente all'avvio del sistema",
          new: 'Nuovo',
          deleteConfirm: 'Sei sicuro di voler eliminare questo file?',
          yes: 'Sì',
          no: 'No',
          scriptName: 'Nome script di avvio automatico',
          scriptContent: 'Contenuto script di avvio automatico',
          settings: 'Impostazioni'
        },
        hidOnly: 'HID-Solo modalità',
        hidOnlyDesc:
          'Smette di emulare i dispositivi virtuali, mantenendo solo il controllo di base HID',
        disk: 'Disco virtuale',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Rete virtuale',
        networkDesc: 'Monta la scheda di rete virtuale sull’host remoto',
        reboot: 'Riavvia',
        rebootDesc: 'Sei sicuro di voler riavviare NanoKVM?',
        okBtn: 'Sì',
        cancelBtn: 'No',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Attenzione',
        updateFailed: 'Aggiornamento del dispositivo virtuale non riuscito'
      },
      network: {
        title: 'Rete',
        wifi: {
          title: 'Wi-Fi',
          description: 'Configura Wi-Fi',
          apMode: 'La modalità AP è attiva, connettiti al Wi-Fi scansionando il codice QR',
          connect: 'Connetti Wi-Fi',
          connectDesc1: 'Inserisci SSID e password della rete',
          connectDesc2: 'Inserisci la password per unirti a questa rete',
          disconnect: 'Vuoi davvero disconnettere la rete?',
          failed: 'Connessione non riuscita, riprova.',
          ssid: 'Nome',
          password: 'Password',
          joinBtn: 'Connetti',
          confirmBtn: 'OK',
          cancelBtn: 'Annulla'
        },
        tls: {
          description: 'Abilita protocollo HTTPS',
          tip: "Attenzione: l'uso di HTTPS può aumentare la latenza, soprattutto in modalità video MJPEG."
        },
        dns: {
          title: 'DNS',
          description: 'Configura i server DNS per NanoKVM',
          mode: 'Modalità',
          dhcp: 'DHCP',
          manual: 'Manuale',
          add: 'Aggiungi DNS',
          save: 'Salva',
          invalid: 'Inserisci un indirizzo IP valido',
          noDhcp: 'Nessun DNS DHCP è attualmente disponibile',
          saved: 'Impostazioni DNS salvate',
          saveFailed: 'Impossibile salvare le impostazioni DNS',
          unsaved: 'Modifiche non salvate',
          maxServers: 'Sono consentiti al massimo {{count}} server DNS',
          dnsServers: 'Server DNS',
          dhcpServersDescription: 'I server DNS vengono ottenuti automaticamente da DHCP',
          manualServersDescription: 'I server DNS possono essere modificati manualmente',
          networkDetails: 'Dettagli rete',
          interface: 'Interfaccia',
          ipAddress: 'Indirizzo IP',
          subnetMask: 'Subnet mask',
          router: 'Router',
          none: 'Nessuno'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Ottimizzazione memoria',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Scambia memoria',
          tip: 'Se i problemi persistono dopo aver abilitato l\'ottimizzazione della memoria, provare ad abilitare la memoria di scambio. Ciò imposta la dimensione del file di scambio su 256MB per impostazione predefinita, che può essere regolata in "Impostazioni > Dispositivo".'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Caricamento...',
        notInstall: 'Tailscale non trovato! Per favore, installa.',
        install: 'Installa',
        installing: 'Installazione in corso',
        failed: 'Installazione fallita',
        retry: 'Riprova aggiornando la pagina o installa manualmente',
        download: 'Scarica il',
        package: 'pacchetto di installazione',
        unzip: 'e decomprimilo',
        upTailscale: 'Carica tailscale nella directory /usr/bin/ del NanoKVM',
        upTailscaled: 'Carica tailscaled nella directory /usr/sbin/ del NanoKVM',
        refresh: 'Aggiorna la pagina corrente',
        notRunning: 'Tailscale non è in esecuzione. Per favore avvialo per continuare.',
        run: 'Inizio',
        notLogin:
          'Il dispositivo non è ancora stato associato. Effettua il login e associa questo dispositivo al tuo account.',
        urlPeriod: 'Questo URL è valido per 10 minuti',
        login: 'Accedi',
        loginSuccess: 'Accesso riuscito',
        enable: 'Abilita Tailscale',
        deviceName: 'Nome Dispositivo',
        deviceIP: 'IP Dispositivo',
        account: 'Account',
        logout: 'Disconnetti',
        logoutDesc: 'Sei sicuro di voler uscire?',
        uninstall: 'Disinstalla Tailscale',
        uninstallDesc: 'Sei sicuro di voler disinstallare Tailscale?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Controlla Aggiornamenti',
        queryFailed: 'Impossibile ottenere la versione',
        updateFailed: 'Aggiornamento fallito. Riprova.',
        isLatest: 'Hai già la versione più recente.',
        available: 'Un aggiornamento è disponibile. Sei sicuro di voler aggiornare?',
        updating: 'Aggiornamento avviato. Attendere prego...',
        confirm: 'Conferma',
        cancel: 'Annulla',
        preview: 'Anteprima aggiornamenti',
        previewDesc: "Ottieni l'accesso anticipato a nuove funzionalità e miglioramenti",
        previewTip:
          'Tieni presente che le versioni di anteprima possono contenere bug o funzionalità incomplete!',
        customServer: {
          title: 'Server di aggiornamento personalizzato',
          desc: 'Cerca e scarica gli aggiornamenti online da un server specificato',
          invalidUrl:
            'Inserisci una directory server HTTP o HTTPS valida, senza parametri di query, frammenti o latest.json.',
          loadFailed: 'Impossibile caricare la configurazione del server di aggiornamento.',
          saveFailed: 'Impossibile salvare la configurazione del server di aggiornamento.',
          saved: 'Configurazione del server di aggiornamento salvata.',
          save: 'Salva',
          confirmTitle: 'Utilizzare un server di aggiornamento personalizzato?',
          confirmDesc:
            'SHA-512 verifica soltanto che il pacchetto corrisponda al manifesto fornito da questo server. Non garantisce che il pacchetto sia una versione ufficiale di NanoKVM. Un server difettoso o dannoso può rendere inutilizzabile il dispositivo, causare la perdita di dati o compromettere il sistema.',
          confirm: 'Utilizza comunque',
          previewDisabled:
            'Gli aggiornamenti in anteprima non sono disponibili quando è attivo un server di aggiornamento personalizzato.'
        },
        offline: {
          title: 'Aggiornamenti offline',
          desc: 'Aggiornamento tramite pacchetto di installazione locale',
          upload: 'Carica',
          checksumPlaceholder: 'Checksum SHA-256 (facoltativo)',
          invalidChecksum: 'Il checksum SHA-256 deve contenere 64 caratteri esadecimali.',
          checksumMismatch:
            'La verifica SHA-256 non è riuscita. Il pacchetto potrebbe essere danneggiato.',
          invalidName: 'Formato nome file non valido. Si prega di scaricare dalle versioni GitHub.',
          updateFailed: 'Aggiornamento fallito. Riprova.'
        }
      },
      account: {
        title: 'Account',
        webAccount: 'Nome account web',
        password: 'Password',
        updateBtn: 'Update',
        logoutBtn: 'Esci',
        logoutDesc: 'Sei sicuro di voler uscire?',
        okBtn: 'Sì',
        cancelBtn: 'No',
        role: 'Ruolo',
        roles: {
          admin: 'Amministratore',
          user: 'Utente'
        },
        users: {
          title: 'Utenti',
          create: 'Crea utente',
          enabled: 'Attivato',
          disabled: 'Disattivato',
          deviceOwner: 'Proprietario del dispositivo',
          resetPassword: 'Reimposta password',
          delete: 'Elimina',
          deleteConfirm: 'Eliminare questo utente e revocare tutte le sue sessioni?',
          created: 'Utente creato',
          deleted: 'Utente eliminato',
          passwordUpdated: 'Password aggiornata',
          loadFailed: 'Impossibile caricare gli utenti',
          saveFailed: "Impossibile salvare l'utente",
          deleteFailed: "Impossibile eliminare l'utente",
          editPermissions: 'Autorizzazioni',
          mcpLossTitle: 'Revoca accesso MCP',
          mcpLossDesc:
            '{{name}} perderà l’accesso MCP. La chiave API MCP è condivisa da tutto il dispositivo, quindi una copia continua a funzionare finché la chiave non viene rigenerata. Rigenerarla disconnette tutti i client MCP finché non ricevono la nuova chiave.',
          mcpLossRotate: 'Rigenera la chiave API MCP',
          mcpLossKeep:
            'La chiave attuale resta valida e chi ne ha una copia può ancora controllare tastiera e mouse. Potrai rigenerarla in seguito nelle impostazioni MCP.',
          mcpKeyRotated: 'Chiave API MCP rigenerata. I client MCP hanno bisogno della nuova chiave.'
        },
        permissions: {
          title: 'Permessi',
          editTitle: 'Modifica i permessi',
          save: 'Salva',
          saved: 'Salvato',
          close: 'Chiudi',
          groupConsole: 'Console',
          groupTarget: 'Macchina di destinazione',
          groupLibrary: 'Libreria dei supporti',
          groupHost: 'Questo dispositivo',
          groupServices: 'Servizi',
          consoleView: 'Vedi lo schermo',
          consoleControl: 'Tastiera e mouse',
          power: 'Alimentazione e risveglio',
          mediumAttach: 'Collega un supporto',
          libraryRead: 'Sfoglia la libreria',
          libraryWrite: 'Gestisci la libreria',
          terminal: 'Terminale e script',
          device: 'Impostazioni dispositivo',
          network: 'Impostazioni di rete',
          update: 'Aggiornamento di sistema',
          mcp: 'Servizio MCP',
          tailscale: 'Tailscale',
          ai: 'Assistente IA',
          effectConsoleView:
            'Mostra lo schermo di destinazione e imposta modalità video, risoluzione, frame rate e qualità condivisi da tutti gli spettatori.',
          effectConsoleControl: 'Invia input di tastiera e mouse alla macchina di destinazione.',
          effectPower:
            'Accende, spegne e riavvia la macchina di destinazione e gestisce l’elenco dei dispositivi Wake-on-LAN.',
          effectMediumAttach:
            'Monta ed espelle supporti sulla macchina di destinazione e scambia file con essa tramite la partizione condivisa.',
          effectLibraryRead: 'Elenca e scarica le immagini e i file che contengono.',
          effectLibraryWrite: 'Carica, crea ed elimina immagini e modifica i file che contengono.',
          effectTerminal:
            'Fornisce una shell root su questo dispositivo, senza passare dalla sessione web.',
          effectDevice:
            'Consente di attivare SSH (anch’esso root), riavviare il dispositivo, consegnare la partizione dati grezza alla macchina di destinazione e modificare OLED, HDMI, mDNS, memoria e swap.',
          effectNetwork:
            'Modifica Wi-Fi, DNS e TLS, il che può isolare questo dispositivo dalla rete.',
          effectUpdate: 'Installa firmware e pacchetti applicativi.',
          effectMcp:
            'Emette una chiave API valida per tutto il dispositivo che pilota tastiera, mouse e screenshot fuori dalla sessione web; una copia continua a funzionare dopo la revoca se la chiave non viene rigenerata, cosa proposta quando si rimuove il permesso.',
          effectTailscale: 'Unisce questo dispositivo a una rete mesh VPN.',
          effectAi:
            'Pilota il dispositivo tramite un’interfaccia locale che gli altri permessi non limitano, quindi equivale al controllo totale del dispositivo.',
          fullControlWarning: 'Questi permessi equivalgono al controllo totale del dispositivo:',
          emptyWarning: 'Questo account non avrà alcuna funzione e potrà solo accedere.',
          impliedBy: 'Incluso da {{name}}',
          grantCount_one: '{{count}} permesso',
          grantCount: '{{count}} permessi',
          adminAll: 'Gli amministratori hanno tutti i permessi',
          catalogFailed:
            'Impossibile caricare l’elenco dei permessi. Chiudi questa finestra e riprova.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Assistente',
      empty: "Apri il pannello e avvia un'attività da iniziare.",
      inputPlaceholder: 'Descrivi cosa vuoi che PicoClaw faccia',
      newConversation: 'Nuova conversazione',
      processing: 'In elaborazione...',
      agent: {
        defaultTitle: 'Assistente generale',
        defaultDescription: "Chat generale, ricerca e aiuto nell'area di lavoro.",
        kvmTitle: 'Controllo remoto',
        kvmDescription: "Gestisci l'host remoto tramite NanoKVM.",
        switched: "Ruolo dell'agente cambiato",
        switchFailed: "Impossibile cambiare il ruolo dell'agente"
      },
      send: 'Invia',
      cancel: 'Annulla',
      status: {
        connecting: 'Connessione al gateway...',
        connected: 'Sessione PicoClaw connessa',
        disconnected: 'Sessione PicoClaw chiusa',
        stopped: 'Richiesta di interruzione inviata',
        runtimeStarted: 'Runtime PicoClaw avviato',
        runtimeStartFailed: 'Impossibile avviare il runtime PicoClaw',
        runtimeStopped: 'Runtime PicoClaw interrotto',
        runtimeStopFailed: 'Impossibile arrestare il runtime di PicoClaw',
        controlSwitchedToMCP: 'Controllo trasferito al servizio MCP esterno'
      },
      connection: {
        runtime: {
          checking: 'Controllo',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime pronto',
          stopped: 'Runtime interrotto',
          blockedByMCP: 'Il controllo MCP esterno è attivo',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime non disponibile',
          configError: 'Errore di configurazione'
        },
        transport: {
          connecting: 'Connessione',
          connected: 'Connesso',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inattivo',
          busy: 'Occupato'
        }
      },
      message: {
        toolAction: 'Azione',
        observation: 'Osservazione',
        screenshot: 'Schermata'
      },
      overlay: {
        locked: "PicoClaw sta controllando il dispositivo. L'immissione manuale è in pausa."
      },
      control: {
        picoclaw: 'Controllo dispositivo: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Controllo dispositivo: MCP esterno',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Controllo dispositivo: disattivato',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Concedi controllo',
        release: 'Rilascia',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Controllo PicoClaw concesso',
        released: 'Controllo PicoClaw rilasciato',
        grantFailed: 'Impossibile concedere il controllo PicoClaw',
        releaseFailed: 'Impossibile rilasciare il controllo PicoClaw',
        grantConfirmTitle: 'Passare il controllo del dispositivo a PicoClaw?',
        grantConfirmDesc: 'Le scritture del dispositivo MCP esterno saranno interrotte.'
      },
      install: {
        install: 'Installa PicoClaw',
        installing: 'Installazione PicoClaw',
        success: 'PicoClaw installato correttamente',
        failed: 'Impossibile installare PicoClaw',
        uninstalling: 'Disinstallazione del runtime in corso...',
        uninstalled: 'Runtime disinstallato correttamente.',
        uninstallFailed: 'Disinstallazione non riuscita.',
        requiredTitle: 'PicoClaw non è installato',
        requiredDescription: 'Installa PicoClaw prima di avviare il runtime PicoClaw.',
        progressDescription: 'PicoClaw è in fase di download e installazione.',
        stages: {
          preparing: 'Preparazione',
          downloading: 'Download in corso',
          extracting: 'Estrazione',
          verifying: 'Verifica in corso',
          installing: 'Installazione in corso',
          installed: 'Installato',
          install_timeout: 'Timeout',
          install_failed: 'Non riuscito'
        }
      },
      model: {
        requiredTitle: 'È richiesta la configurazione del modello',
        requiredDescription:
          'Configura il modello PicoClaw prima di utilizzare la chat di PicoClaw.',
        docsTitle: 'Guida alla configurazione',
        docsDesc: 'Modelli e protocolli supportati',
        menuLabel: 'Configura modello',
        modelIdentifier: 'Identificatore del modello',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Chiave API',
        apiKeyPlaceholder: 'Inserisci la chiave API del modello',
        save: 'Salva',
        saving: 'Salvataggio',
        saved: 'Configurazione del modello salvata',
        saveFailed: 'Impossibile salvare la configurazione del modello',
        invalid: 'Identificatore del modello, API Base URL e chiave API sono obbligatori'
      },
      uninstall: {
        menuLabel: 'Disinstalla',
        confirmTitle: 'Disinstalla PicoClaw',
        confirmContent:
          "Sei sicuro di voler disinstallare PicoClaw? Ciò eliminerà l'eseguibile e tutti i file di configurazione.",
        confirmOk: 'Disinstalla',
        confirmCancel: 'Annulla'
      },
      history: {
        title: 'Cronologia',
        loading: 'Caricamento sessioni...',
        emptyTitle: 'Nessuna cronologia ancora',
        emptyDescription: 'Le sessioni PicoClaw precedenti verranno visualizzate qui.',
        loadFailed: 'Impossibile caricare la cronologia della sessione',
        deleteFailed: 'Impossibile eliminare la sessione',
        deleteConfirmTitle: 'Elimina sessione',
        deleteConfirmContent: 'Sei sicuro di voler eliminare "{{title}}"?',
        deleteConfirmOk: 'Elimina',
        deleteConfirmCancel: 'Annulla',
        messageCount_one: '{{count}} messaggio',
        messageCount_other: '{{count}} messaggi',
        messageCount: '{{count}} messaggi'
      },
      config: {
        startRuntime: 'Avvia PicoClaw',
        stopRuntime: 'Arresta PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Trasferire il controllo a PicoClaw?',
        enableConfirmDesc: 'L’avvio di PicoClaw disabiliterà il servizio MCP esterno.',
        enableConfirmOk: 'Avvia PicoClaw',
        enableConfirmCancel: 'Annulla',
        title: 'Avvia PicoClaw',
        description: "Avvia il runtime per iniziare a utilizzare l'assistente PicoClaw.",
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Si è verificato un problema',
      refresh: 'Aggiorna'
    },
    fullscreen: {
      toggle: 'Attiva/disattiva schermo intero'
    },
    menu: {
      collapse: 'Comprimi menu',
      expand: 'Espandi il menu'
    }
  }
};

export default it;

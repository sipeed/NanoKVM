const nb = {
  translation: {
    head: {
      desktop: 'Eksternt skrivebord',
      login: 'Logg inn',
      changePassword: 'Endre passord',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Diskbilder og fildeling'
    },
    auth: {
      login: 'Logg inn',
      placeholderUsername: 'Brukernavn',
      placeholderPassword: 'Passord',
      placeholderPassword2: 'Oppgi passord igjen',
      noEmptyUsername: 'Brukernavn påkrevd',
      noEmptyPassword: 'Passord påkrevd',
      noAccount:
        'Kunne ikke hente brukerinformasjon. Vennligst last inn siden på nytt eller gjenopprett passord',
      invalidUser: 'Ugyldig brukernavn eller passord',
      locked: 'For mange pålogginger, vennligst prøv igjen senere',
      globalLocked: 'System under beskyttelse, prøv igjen senere',
      error: 'Uventet feil',
      changePassword: 'Endre passord',
      changePasswordDesc:
        'For sikkerheten til enheten, vennligst endre passordet ditt for web-innlogging.',
      differentPassword: 'Passordene er ikke like',
      illegalUsername: 'Brukernavn inneholder tegn som ikke er tillat',
      illegalPassword: 'Passord inneholder tegn som ikke er tillat',
      forgetPassword: 'Glemt passord',
      ok: 'Ok',
      cancel: 'Avbryt',
      loginButtonText: 'Logg inn',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'Se dette dokumentet for detaljerte trinn:',
        reset3: 'Standard webkonto:',
        reset4: 'Standard SSH-konto:',
        change1: 'Merk at denne handlingen endrer følgende passord:',
        change2: 'Passord for webinnlogging',
        change3: 'Systemets root-passord (SSH-innloggingspassord)',
        change4: 'For å tilbakestille passordene holder du BOOT-knappen på NanoKVM inne.'
      },
      placeholderCurrentPassword: 'Nåværende passord',
      passwordLength: 'Passordet må være mellom 8 og 72 tegn',
      invalidCurrentPassword: 'Det nåværende passordet er feil'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Konfigurer Wi-Fi for NanoKVM',
      success: 'Please check the network status of NanoKVM and visit the new IP address.',
      failed: 'Operasjonen mislyktes, prøv igjen.',
      invalidMode:
        'Gjeldende modus støtter ikke nettverksoppsett. Gå til enheten din og aktiver Wi-Fi konfigurasjonsmodus.',
      confirmBtn: 'Ok',
      finishBtn: 'Ferdig',
      ap: {
        authTitle: 'Autentisering kreves',
        authDescription: 'Vennligst skriv inn AP passordet for å fortsette',
        authFailed: 'Ugyldig AP passord',
        passPlaceholder: 'AP passord',
        verifyBtn: 'Bekreft'
      }
    },
    desktop: {
      readOnly: 'Kun visning',
      readOnlyTip:
        'Denne kontoen kan ikke sende tastatur- eller musinndata til målmaskinen, så konsollen viser bare skjermen.'
    },
    noConsole: {
      title: 'Denne kontoen har ikke konsoltilgang',
      description:
        'Den har fått andre tillatelser. Åpne en av sidene den kan bruke, eller be en administrator om konsoltilgang.',
      nothing: 'Denne kontoen har ingen tillatelser ennå. Be en administrator om å gi noen.'
    },
    screen: {
      scale: 'Skala',
      title: 'Skjerm',
      video: 'Video-kodek',
      videoDirectTips: 'Aktiver HTTPS i "Innstillinger > Enhet" for å bruke denne modusen',
      resolution: 'Oppløsning',
      controlRegion: {
        title: 'Musekalibrering',
        description:
          'Bruk denne innstillingen når den kontrollerte enheten bruker en oppløsning som ikke er 16:9, og markøren er forskjøvet vannrett eller loddrett.',
        off: 'Av',
        auto: 'Automatisk',
        autoWarning:
          'Kalibreringen kan mislykkes hvis brukerprogrammet har en helt svart bakgrunn.',
        manual: 'Manuell',
        selectedResolution: 'Oppløsning for valgt område',
        unused: 'Ikke i bruk',
        originalResolution: 'Opprinnelig oppløsning',
        selectResolution: 'Velg opprinnelig oppløsning',
        addResolution: 'Legg til egendefinert oppløsning',
        add: 'Legg til',
        duplicateResolution: 'Denne oppløsningen finnes allerede.',
        width: 'Bredde',
        height: 'Høyde',
        apply: 'Beregn og bruk',
        invalidResolution: 'Angi en gyldig opprinnelig oppløsning når videoen er klar.',
        select: 'Velg område',
        clear: 'Gjenopprett automatisk registrering',
        saveFailed: 'Kunne ikke lagre inndataområdet.',
        tooSmall: 'Det valgte området er for lite.',
        previewUnavailable: 'Forhåndsvisning er utilgjengelig',
        clearConfirm: 'Gjenopprette automatisk registrering av svarte kanter?',
        dragHint: 'Dra for å velge området på det eksterne skrivebordet',
        finish: 'Ferdig',
        confirm: 'Bekreft',
        cancel: 'Avbryt'
      },
      auto: 'Automatisk',
      autoTips:
        'Skjermriving eller peker-forskyvning kan oppstå ved enkelte oppløsninger. Prøv å justere den eksterne vertens oppløsning eller skru av automatisk modus.',
      fps: 'FPS',
      customizeFps: 'Tilpass',
      quality: 'Kvalitet',
      qualityLossless: 'Tapsfri',
      qualityHigh: 'Høy',
      qualityMedium: 'Middels',
      qualityLow: 'Lav',
      frameDetect: 'Bildefrekvensoppdagelse',
      frameDetectTip:
        'Kalkuler forskjellen mellom bilder. Stopper overføring av video når det ikke oppdages forskjell på den eksterne vertens skjerm.',
      resetHdmi: 'Tilbakestill HDMI',
      mixedH264: {
        title: 'H.264-strømmekonflikt',
        description:
          'H.264 Direct og H.264 WebRTC brukes samtidig. Dette kan føre til skjermriving eller ødelagt video. Bruk bare én H.264-modus.'
      },
      webrtcConnectionFailed: {
        title: 'WebRTC-tilkobling mislyktes',
        description: 'Kontroller nettverkstilkoblingen eller bytt videomodus.'
      },
      captureStatus: {
        hdmiError: 'HDMI-skjermfeil',
        unsupportedResolution: 'Gjeldende oppløsning støttes ikke',
        retrieving: 'Henter skjermbilde...',
        changingResolution: 'Bytter oppløsning...',
        updateFailed: 'Skjermen kan ikke oppdateres akkurat nå',
        videoError: 'Feil ved videovisning',
        noHdmi: 'Ingen HDMI-signal oppdaget',
        unavailable: 'Skjermen kan ikke vises akkurat nå'
      }
    },
    keyboard: {
      title: 'Åpne tastatur',
      paste: 'Lim inn',
      tips: 'Kun vanlige tegn på tastatur er støttet',
      placeholder: 'Vennligst angi teksten du vil lime inn',
      submit: 'Lim inn',
      virtual: 'Åpne tastatur',
      readClipboard: 'Les fra utklippstavlen',
      clipboardPermissionDenied:
        'Utklippstavle tillatelse nektet. Tillat utklippstavletilgang i nettleseren din.',
      clipboardReadError: 'Kunne ikke lese utklippstavlen',
      dropdownEnglish: 'Engelsk',
      dropdownGerman: 'tysk',
      dropdownFrench: 'Fransk',
      dropdownRussian: 'russisk',
      dropdownSpanish: 'Spansk',
      shortcut: {
        title: 'Snarveier',
        custom: 'Egendefinert',
        capture: 'Klikk her for å ta en snarvei',
        clear: 'Tøm',
        save: 'Lagre',
        captureTips:
          'Registrering av systemtaster (som Windows-tasten) krever fullskjermtillatelse.',
        enterFullScreen: 'Veksle fullskjermmodus.'
      },
      leaderKey: {
        title: 'Leader-tast',
        desc: 'Omgå nettleserrestriksjoner og send systemsnarveier direkte til den eksterne verten.',
        howToUse: 'Hvordan bruke',
        simultaneous: {
          title: 'Samtidig modus',
          desc1: 'Hold Leader-tasten inne, og trykk deretter på snarveien.',
          desc2: 'Intuitivt, men kan komme i konflikt med systemsnarveier.'
        },
        sequential: {
          title: 'Sekvensiell modus',
          desc1:
            'Trykk på Leader-tasten → trykk på snarveien i rekkefølge → trykk på Leader-tasten igjen.',
          desc2: 'Krever flere trinn, men unngår fullstendig systemkonflikter.'
        },
        enable: 'Aktiver Leader-tast',
        tip: 'Når denne tasten er tilordnet som Leader-tast, fungerer den bare som snarveisutløser og mister standardoppførselen.',
        placeholder: 'Trykk på Leader-tasten',
        shiftRight: 'Høyre Shift',
        ctrlRight: 'Høyre Ctrl',
        metaRight: 'Høyre Win',
        submit: 'Lim inn',
        recorder: {
          rec: 'REC',
          activate: 'Aktiver taster',
          input: 'Trykk snarveien...'
        }
      }
    },
    mouse: {
      title: 'Mus',
      cursor: 'Markørstil',
      default: 'Vanlig',
      pointer: 'Hånd',
      cell: 'Celle',
      text: 'Tekst',
      grab: 'Grip',
      hide: 'Skjul',
      mode: 'Modus',
      absolute: 'Absolutt',
      relative: 'Relativ',
      direction: 'Rullehjulretning',
      scrollUp: 'Rull opp',
      scrollDown: 'Rull ned',
      speed: 'Rullehjulhastighet',
      fast: 'Rask',
      slow: 'Sakte',
      requestPointer: 'Bruker relativ modus. Vennligsk klikk på skrivebordet for vise musepeker.',
      resetHid: 'Gjenopprett HID',
      hidOnly: {
        title: 'Kun HID-modus',
        desc: 'Hvis musen og tastaturet slutter å svare og tilbakestilling av HID ikke hjelper, kan det være et kompatibilitetsproblem mellom NanoKVM og enheten. Prøv å aktivere HID-Only-modus for bedre kompatibilitet.',
        tip1: 'Aktivering av HID-Only-modus vil demontere den virtuelle U-disken og det virtuelle nettverket',
        tip2: 'I HID-Only-modus er bildemontering deaktivert',
        tip3: 'NanoKVM vil automatisk starte på nytt etter bytte av modus',
        enable: 'Aktiver HID-Only-modus',
        disable: 'Deaktiver HID-bare-modus'
      }
    },
    storage: {
      cards: {
        mount: 'Diskmontering',
        share: 'Fildeling'
      },
      close: 'Lukk',
      title: 'Diskbilder og fildeling',
      empty:
        'Ingen bilder ennå. Last opp en ISO eller IMG, eller kopier en over til disken fra målmaskinen.',
      notAttached: 'Ingenting montert',
      attached: 'Montert: {{name}}',
      eject: 'Løs ut',
      mount: 'Monter',
      mountMode: 'Monteringsmodus',
      mountModeDisk: 'Masselagring',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Åpne filbehandler',
      refresh: 'Oppdater',
      delete: 'Slett',
      deleteTitle: 'Slett medium',
      deleteConfirm: 'Vil du slette {{name}}? Filene i den går tapt.',
      downloadImage: 'Last ned bildet',
      typePartition: 'Delte filer',
      volumeLabel: 'Flyttbar disk',
      groups: {
        share: 'Fildeling',
        images: 'Diskbilder'
      },
      failed: 'Handlingen mislyktes',
      hidOnly: 'Kun HID-modus: den virtuelle disken er utilgjengelig',
      disabled: 'Den virtuelle disken er slått av (Innstillinger - Enhet)',
      force: {
        title: 'Ta mediet tilbake med makt?',
        desc: 'Målmaskinen bruker fortsatt dette mediet. Å ta det tilbake registrerer USB-enheten på nytt og kan miste alt den ennå ikke har skrevet til disken.',
        menuHint:
          'Målmaskinen bruker dette mediet. Åpne filbehandleren for å ta det tilbake med makt.'
      },
      tips: {
        title: 'Hvordan laste opp',
        usb1: 'Koble til NanoKVM-enheten til din datamaskin med USB.',
        usb2: 'Monter de delte filene i masselagringsmodus på denne siden.',
        usb3: 'Åpne den virtuelle disken på datamaskinen din og kopier arkivfilen til rot-mappen på den virtuelle disken.',
        usb4: 'Løs ut disken når kopieringen er ferdig: bildet vises da i listen.',
        scp1: 'Sikre at NanoKVM-enheten og datamaskinen din er tilkoblet det samme lokale nettverket.',
        scp2: 'Åpne en terminal på datamaskinen din og bruk SCP-kommandoen til å laste opp arkivfilen til mappen /data på NanoKVM-enheten.',
        scp3: 'Eksempel: scp sti-til-din-arkivfil root@din-nanokvm-ip:/data',
        tfCard: 'TF-kort',
        tf1: 'Denne metoden er støttet på datamskiner med Linux',
        tf2: 'Ta TF-kortet ut av NanoKVM-enheten (hvis du har FULL-versjonen, demonter kabinettet først).',
        tf3: 'Sett inn TF-kortet i en kortleser og koble den til datamaskinen din.',
        tf4: 'Kopiér arkivfilen til mappen /data på TF-kortet.',
        tf5: 'Sett inn TF-kortet i NanoKVM-enheten.'
      },
      job: {
        running: 'Arbeider med {{name}}'
      },
      enableDisk: {
        title: 'Slå på den virtuelle disken?',
        desc: 'For å montere et medium trengs den virtuelle disken, som er slått av nå. Slå den på? Tastaturet og musen til målmaskinen kobles fra et øyeblikk.',
        menuHint: 'Den virtuelle disken er slått av. Slå den på under Innstillinger - Enhet.',
        askDevice:
          'Den virtuelle disken er slått av. En konto med enhetstillatelse må aktivere den først.'
      },
      add: {
        title: 'Legg til medium',
        upload: 'Last opp en ISO eller IMG',
        fromUrl: 'Last ned fra en URL',
        url: 'URL til bildet',
        urlRequired: 'Skriv inn en URL',
        onlyImages: 'Bare .iso- og .img-filer kan monteres',
        dropHint: 'Dra en ISO eller IMG hit, eller klikk for å velge en fil',
        cdromOnlyIso: 'En CD-ROM kan bare inneholde et ISO 9660-bilde',
        uploadFailed: 'Opplasting mislyktes',
        downloadFailed: 'Nedlasting mislyktes',
        uploading: 'Laster opp {{name}}',
        downloading: 'Laster ned {{name}}',
        done: '{{name}} er klar',
        checksumFailed: 'Bildet samsvarer ikke med SHA-256-kontrollsummen.',
        blocked:
          'Målmaskinen bruker disken. Løs ut den virtuelle USB-disken på målmaskinen på en trygg måte, og slå deretter av Virtuell disk-bryteren under Innstillinger > Enhet.',
        copyHint: 'Du kan også kopiere et bilde til datapartisjonen via SCP, eller fra målmaskinen.'
      },
      files: {
        selectMedium: 'Velg et medium for å se filene på det.',
        reasonAttached: 'Dette mediet er koblet til målmaskinen.',
        reasonAttachedHint:
          'Løs det ut først: målmaskinen må frigjøre disken før filene kan leses.',
        reasonNotBrowsable:
          'Dette mediet inneholder et filsystem som filbehandleren ikke kan åpne.',
        reasonNoLoop: 'Denne enheten kan ikke montere diskbilder (ingen loop-støtte).',
        reasonISOImage:
          'Et ISO 9660-bilde kan ikke utforskes her. Det kan fortsatt monteres på målmaskinen.',
        empty: 'Denne mappen er tom',
        noMatch: 'Ingen filer samsvarer med søket.',
        free: '{{size}} ledige',
        search: 'Søk i denne mappen',
        sort: {
          name: 'Navn',
          size: 'Størrelse',
          type: 'Type',
          asc: 'Stigende',
          desc: 'Synkende',
          modified: 'Endret'
        },
        upload: 'Last opp en fil til mediet',
        deleteFolderTitle: 'Slett mappe',
        deleteFolderConfirm: 'Slette mappen {{name}} og alt innholdet? Dette kan ikke angres.',
        uploading: 'Laster opp…',
        uploadFailed: 'Opplasting mislyktes',
        exists: '{{name}} finnes allerede',
        download: 'Last ned',
        delete: 'Slett',
        deleteTitle: 'Slett fil',
        deleteConfirm: 'Vil du slette {{name}} fra mediet?',
        folder: 'Mappe',
        itemCount: 'Antall elementer: {{count}}',
        up: 'Gå til overordnet mappe',
        uploadButton: 'Last opp',
        uploadFolder: 'Last opp mappe',
        newFolder: 'Ny mappe',
        newFolderPlaceholder: 'Mappenavn',
        create: 'Opprett',
        dropHint: 'Slipp filer her for å laste dem opp til denne mappen',
        view: {
          list: 'Listevisning',
          grid: 'Ikonvisning'
        }
      },
      yes: 'Ja',
      no: 'Nei'
    },
    script: {
      title: 'Skript',
      upload: 'Last opp',
      run: 'Kjør',
      runBackground: 'Kjør i bakgrunnen',
      runFailed: 'Kjøring feilet',
      attention: 'Merknad',
      delDesc: 'Er du sikker på at du vil slette denne filen?',
      confirm: 'Ja',
      cancel: 'Nei',
      delete: 'Slett',
      close: 'Lukk'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'NanoKVM',
      serial: 'Seriell port',
      serialPort: 'Seriell port',
      serialPortPlaceholder: 'Vennligst angi den serielle porten',
      baudrate: 'Baud-rate',
      parity: 'Paritet',
      parityNone: 'Ingen',
      parityEven: 'Lik',
      parityOdd: 'Ulik',
      flowControl: 'Strømningskontroll',
      flowControlNone: 'Ingen',
      flowControlSoft: 'Programvare',
      flowControlHard: 'Maskinvare',
      dataBits: 'Databiter',
      stopBits: 'Stoppbiter',
      confirm: 'Ok',
      sessionUnavailable: 'Denne terminaløkten er avsluttet eller finnes ikke',
      sessionLimit: 'Grensen for terminaløkter er nådd',
      sessionLimitHint: 'Lukk en eksisterende terminaløkt før du åpner en ny.',
      newTerminal: 'Åpne en ny terminal',
      selectSession: 'Velg en terminaløkt',
      newSession: 'Ny økt',
      noSessions: 'Ingen tidligere økter',
      reuseHint: 'Gjenbruk av en tilkoblet økt overtar den fra siden dens.',
      takenOver: 'Denne terminaløkten ble åpnet på en annen side',
      takenOverHint: 'En økt kan bare brukes av én side om gangen.',
      unresponsive: 'Terminalen svarer ikke',
      lastResponse: 'Terminalen svarte sist {{time}} (for {{seconds}} sekunder siden)',
      reconnect: 'Koble til igjen',
      refreshPage: 'Oppdater siden',
      closedRemotely: 'Denne terminaløkten ble lukket fra innstillingssiden',
      closedRemotelyHint: 'Økten ble lukket eksternt. Åpne en ny terminal for å fortsette.',
      sessionEnded: 'Terminaløkten er avsluttet',
      sessionEndedHint: 'Økten ble avsluttet på enheten. Åpne en ny terminal for å fortsette.',
      remoteClosed: 'Koblet fra av den eksterne enheten',
      remoteClosedHint:
        'Tilkoblingen ble lukket eksternt. Koble til igjen eller åpne en ny terminal for å fortsette.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Sender kommando...',
      sent: 'Kommando sendt',
      input: 'Vennligst angi MAC-adressen',
      ok: 'Ok'
    },
    download: {
      disabled:
        'Datapartisjonen er skrivebeskyttet mens målmaskinen bruker den: nye bilder kan ikke skrives, men eksisterende filer kan fortsatt lastes ned.',
      sha256: 'SHA-256 (valgfritt)',
      sha256Placeholder: 'Skriv inn en SHA-256-kontrollsum på 64 tegn',
      invalidSHA256: 'SHA-256 må være en heksadesimal streng på 64 tegn',
      cancel: 'Avbryt',
      cancelFailed: 'Kunne ikke avbryte nedlastingen'
    },
    power: {
      title: 'På-knapp',
      showConfirm: 'Bekreftelse',
      showConfirmTip: 'Strømdrift krever en ekstra bekreftelse',
      reset: 'Reset-knapp',
      power: 'På-knapp',
      powerShort: 'På-knapp (kort trykk)',
      powerLong: 'På-knapp (langt trykk)',
      resetConfirm: 'Fortsette tilbakestilling?',
      powerConfirm: 'Fortsette strømdrift?',
      okBtn: 'Ja',
      cancelBtn: 'Nei'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Angi maksimalt antall økter. 0 betyr ubegrenset.',
        sessionLimit: 'Grense for terminaløkter',
        maxSessions: 'Maksimalt antall økter',
        sessionsUnit: 'økter',
        saveSessionLimit: 'Lagre',
        sessionLimitSaved: 'Grensen for terminaløkter er lagret',
        title: 'Terminal',
        description:
          'Administrer webterminaler som er åpnet fra hvilken som helst side eller nettleser. Når du lukker en økt, kobles terminalsiden umiddelbart fra.',
        refresh: 'Oppdater',
        empty: 'Ingen terminaløkt er åpnet nå',
        shell: 'NanoKVM-terminal',
        serial: 'Seriell terminal',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Lukk',
        closeTitle: 'Lukke denne terminalen?',
        closeDesc: 'Terminalsiden blir koblet fra umiddelbart.',
        closeOk: 'Lukk',
        closeCancel: 'Avbryt',
        failed: 'Operasjonen mislyktes',
        startedAt: 'Økt startet {{time}} (for {{duration}} siden)',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} t {{minutes}} min',
        reconnect: 'Koble til igjen',
        attached: 'Tilkoblet',
        detached: 'Frakoblet',
        reconnectTitle: 'Overta denne terminalen?',
        reconnectDesc:
          'Denne økten er koblet til på en annen side. Å koble til igjen vil koble fra den siden.',
        reconnectOk: 'Koble til igjen',
        reconnectCancel: 'Avbryt',
        rename: 'Gi nytt navn',
        renameTitle: 'Gi terminalen nytt navn',
        renamePlaceholder: 'La feltet stå tomt for å bruke standardnavnet',
        renameOk: 'Lagre',
        renameCancel: 'Avbryt'
      },
      title: 'Innstillinger',
      mcp: {
        title: 'MCP-tjeneste',
        service: 'MCP-fjernstyring',
        serviceDesc: 'La klarerte MCP-klienter styre tastatur og mus og ta skjermbilder',
        securityWarning:
          'Alle med denne API-nøkkelen kan styre den eksterne verten og se skjermen. Bruk HTTPS, og aktiver tjenesten bare på klarerte nettverk.',
        endpoint: 'Endepunkt',
        apiKey: 'API-nøkkel',
        regenerateConfirmTitle: 'Generere MCP API-nøkkelen på nytt?',
        regenerateConfirmDesc: 'Den gjeldende nøkkelen slutter å virke umiddelbart.',
        enableConfirmTitle: 'Aktivere ekstern MCP-styring?',
        enableConfirmDesc:
          'Aktivering av MCP stopper PicoClaw og lukker alle aktive PicoClaw-økter.',
        failed: 'MCP-operasjonen mislyktes',
        copyFailed: 'Kopiering mislyktes. Kopier manuelt.',
        okBtn: 'Bekreft',
        cancelBtn: 'Avbryt'
      },
      about: {
        title: 'Om NanoKVM',
        information: 'Informasjon',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Applikasjonsversjon',
        applicationTip: 'Versjon av NanoKVM-webapplikasjonen',
        image: 'Arkivfil-versjon',
        imageTip: 'Versjon av NanoKVM-systemavbildningen',
        deviceKey: 'Enhetsnøkkel',
        community: 'Fellesskap',
        hostname: 'Vertsnavn',
        hostnameUpdated: 'Vertsnavn oppdatert. Start på nytt for å søke.',
        ipType: {
          Wired: 'Kablet',
          Wireless: 'Trådløs',
          Other: 'Annet'
        }
      },
      appearance: {
        title: 'Utseende',
        display: 'Skjerm',
        language: 'Språk',
        languageDesc: 'Velg språket for grensesnittet',
        webTitle: 'Netttittel',
        webTitleDesc: 'Tilpass nettsidetittelen',
        menuBar: {
          title: 'Menylinje',
          mode: 'Visningsmodus',
          modeDesc: 'Vis menylinje på skjermen',
          modeOff: 'Av',
          modeAuto: 'Skjul automatisk',
          modeAlways: 'Alltid synlig',
          keyboardLedStatus: 'Indikatorer for tastaturlås',
          keyboardLedStatusDesc:
            'Vis Num Lock-, Caps Lock- og Scroll Lock-status for den eksterne datamaskinen',
          icons: 'Undermenyikoner',
          iconsDesc: 'Vis undermenyikoner i menylinjen'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Status for låser på eksternt tastatur',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'På',
        off: 'Av',
        unknown: 'Ukjent'
      },
      device: {
        title: 'Enhet',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Aldri',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 time'
        },
        ssh: {
          description: 'Aktiver SSH ekstern tilgang',
          tip: 'Angi et sterkt passord før du aktiverer (Konto - Endre passord)'
        },
        advanced: 'Avanserte innstillinger',
        swap: {
          title: 'Bytt',
          disable: 'Deaktiver',
          description: 'Angi størrelsen på byttefilen',
          tip: 'Aktivering av denne funksjonen kan forkorte SD-kortets brukbare levetid!'
        },
        mouseJiggler: {
          title: 'Mus Jiggler',
          description: 'Hindre den eksterne verten fra å sove',
          disable: 'Deaktiver',
          absolute: 'Absolutt modus',
          relative: 'Relativ modus'
        },
        mdns: {
          description: 'Aktiver mDNS oppdagelsestjeneste',
          tip: 'Slå den av hvis den ikke er nødvendig'
        },
        hdmi: {
          description: 'Aktiver HDMI/skjermutgang',
          idleTimeoutTitle: 'Tidsavbrudd for inaktivt opptak',
          idleTimeoutDescription: 'Stopp HDMI-opptak etter at det ikke har vært aktive seere i',
          minutes: 'min'
        },
        autostart: {
          title: 'Autostart skriptinnstillinger',
          description: 'Administrer skript som kjører automatisk ved systemstart',
          new: 'Ny',
          deleteConfirm: 'Er du sikker på at du vil slette denne filen?',
          yes: 'Ja',
          no: 'Nei',
          scriptName: 'Autostart skriptnavn',
          scriptContent: 'Autostart skriptinnhold',
          settings: 'Innstillinger'
        },
        hidOnly: 'HID-Bare modus',
        hidOnlyDesc: 'Slutt å emulere virtuelle enheter, behold bare grunnleggende HID-kontroll',
        disk: 'Virtuell disk',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Virtuelt nettverk',
        networkDesc: 'Monter virtuelt nettverkskort på den eksterne verten',
        reboot: 'Start på nytt',
        rebootDesc: 'Er du sikker på at du vil starte NanoKVM på nytt?',
        okBtn: 'Ja',
        cancelBtn: 'Nei',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Merknad',
        updateFailed: 'Kunne ikke oppdatere den virtuelle enheten'
      },
      network: {
        title: 'Nettverk',
        wifi: {
          title: 'Wi-Fi',
          description: 'Konfigurer Wi-Fi',
          apMode: 'AP-modus er aktivert, koble til Wi-Fi ved å skanne QR-koden',
          connect: 'Koble til Wi-Fi',
          connectDesc1: 'Skriv inn nettverkets SSID og passord',
          connectDesc2: 'Skriv inn passordet for å koble til dette nettverket',
          disconnect: 'Er du sikker på at du vil koble fra nettverket?',
          failed: 'Tilkobling mislyktes, prøv igjen.',
          ssid: 'Navn',
          password: 'Passord',
          joinBtn: 'Koble til',
          confirmBtn: 'OK',
          cancelBtn: 'Avbryt'
        },
        tls: {
          description: 'Aktiver HTTPS-protokoll',
          tip: 'Merk: Bruk av HTTPS kan øke forsinkelsen, spesielt i MJPEG-videomodus.'
        },
        dns: {
          title: 'DNS',
          description: 'Konfigurer DNS-servere for NanoKVM',
          mode: 'Modus',
          dhcp: 'DHCP',
          manual: 'Manuell',
          add: 'Legg til DNS',
          save: 'Lagre',
          invalid: 'Skriv inn en gyldig IP-adresse',
          noDhcp: 'Ingen DHCP-DNS er tilgjengelig nå',
          saved: 'DNS-innstillinger lagret',
          saveFailed: 'Kunne ikke lagre DNS-innstillinger',
          unsaved: 'Ulagrede endringer',
          maxServers: 'Maksimalt {{count}} DNS-servere er tillatt',
          dnsServers: 'DNS-servere',
          dhcpServersDescription: 'DNS-servere hentes automatisk fra DHCP',
          manualServersDescription: 'DNS-servere kan redigeres manuelt',
          networkDetails: 'Nettverksdetaljer',
          interface: 'Grensesnitt',
          ipAddress: 'IP-adresse',
          subnetMask: 'Subnettmaske',
          router: 'Ruter',
          none: 'Ingen'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Minneoptimalisering',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Bytt minne',
          tip: 'Hvis problemene vedvarer etter at du har aktivert minneoptimalisering, prøv å aktivere swap-minne. Dette setter swap-filstørrelsen til 256MB som standard, som kan justeres i "Innstillinger > Enhet".'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Laster...',
        notInstall: 'Tailscale er ikke funnet! Vennligst installer.',
        install: 'Installér',
        installing: 'Installerer',
        failed: 'Installering feilet',
        retry: 'Vennligst last inn siden på nytt og forsøk igjen eller installer manuelt',
        download: 'Last ned',
        package: 'installasjonspakken',
        unzip: 'og pakk den ut',
        upTailscale: 'Last opp Tailscale til NanoKVM-enhetens mappe /usr/bin/',
        upTailscaled: 'Last opp tailscaled til NanoKVM-enhetens mappe /usr/sbin/',
        refresh: 'Last inn denne siden på nytt',
        notRunning: 'Tailscale kjører ikke. Start den for å fortsette.',
        run: 'Start',
        notLogin:
          'Denne enheten er ikke knyttet til din konto enda. Vennligst logg inn og knytt den til kontoen din..',
        urlPeriod: 'Denne lenken er gyldig i 10 minutter',
        login: 'Logg inn',
        loginSuccess: 'Logget inn',
        enable: 'Skru på Tailscale',
        deviceName: 'Enhetens navn',
        deviceIP: 'Enhetens IP',
        account: 'Konto',
        logout: 'Logg ut',
        logoutDesc: 'Er du sikker på at du vil logge ut?',
        uninstall: 'Avinstaller Tailscale',
        uninstallDesc: 'Er du sikker på at du vil avinstallere Tailscale?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Se etter oppdatering',
        queryFailed: 'Kunne ikke hente versjon',
        updateFailed: 'En feil oppstod under oppdatering. Vennligst forsøk igjen.',
        isLatest: 'Du har siste versjon allerede.',
        available: 'En oppdatering er tilgjengelig. Er du sikker på at du ønsker å oppdatere?',
        updating: 'Oppdatering har startet. Vennligst vent...',
        confirm: 'Oppdater',
        cancel: 'Avbryt',
        preview: 'Forhåndsvisningsoppdateringer',
        previewDesc: 'Få tidlig tilgang til nye funksjoner og forbedringer',
        previewTip:
          'Vær oppmerksom på at forhåndsvisningsutgivelser kan inneholde feil eller ufullstendig funksjonalitet!',
        customServer: {
          title: 'Egendefinert oppdateringsserver',
          desc: 'Se etter og last ned nettbaserte oppdateringer fra en angitt server',
          invalidUrl:
            'Angi en gyldig HTTP- eller HTTPS-servermappe uten spørring, fragment eller latest.json.',
          loadFailed: 'Kunne ikke laste inn konfigurasjonen for oppdateringsserveren.',
          saveFailed: 'Kunne ikke lagre konfigurasjonen for oppdateringsserveren.',
          saved: 'Konfigurasjonen for oppdateringsserveren er lagret.',
          save: 'Lagre',
          confirmTitle: 'Vil du bruke en egendefinert oppdateringsserver?',
          confirmDesc:
            'SHA-512 kontrollerer bare at pakken samsvarer med manifestet fra denne serveren. Det beviser ikke at pakken er en offisiell NanoKVM-utgivelse. En feilkonfigurert eller ondsinnet server kan gjøre enheten ubrukelig, føre til tap av data eller kompromittere systemet.',
          confirm: 'Bruk likevel',
          previewDisabled:
            'Forhåndsvisningsoppdateringer er ikke tilgjengelige mens en egendefinert oppdateringsserver er aktivert.'
        },
        offline: {
          title: 'Offline oppdateringer',
          desc: 'Oppdater gjennom lokal installasjonspakke',
          upload: 'Last opp',
          checksumPlaceholder: 'SHA-256-sjekksum (valgfritt)',
          invalidChecksum: 'SHA-256-sjekksummen må inneholde 64 heksadesimale tegn.',
          checksumMismatch: 'SHA-256-verifiseringen mislyktes. Pakken kan være skadet.',
          invalidName: 'Ugyldig filnavnformat. Last ned fra GitHub-utgivelser.',
          updateFailed: 'En feil oppstod under oppdatering. Vennligst forsøk igjen.'
        }
      },
      account: {
        title: 'Konto',
        webAccount: 'Navn på webkonto',
        password: 'Passord',
        updateBtn: 'Update',
        logoutBtn: 'Logg ut',
        logoutDesc: 'Er du sikker på at du vil logge ut?',
        okBtn: 'Ja',
        cancelBtn: 'Nei',
        role: 'Rolle',
        roles: {
          admin: 'Administrator',
          user: 'Bruker'
        },
        users: {
          title: 'Brukere',
          create: 'Opprett bruker',
          enabled: 'Aktivert',
          disabled: 'Deaktivert',
          deviceOwner: 'Enhetens eier',
          resetPassword: 'Tilbakestill passord',
          delete: 'Slett',
          deleteConfirm: 'Vil du slette denne brukeren og tilbakekalle alle øktene dens?',
          created: 'Bruker opprettet',
          deleted: 'Bruker slettet',
          passwordUpdated: 'Passord oppdatert',
          loadFailed: 'Kunne ikke laste brukere',
          saveFailed: 'Kunne ikke lagre brukeren',
          deleteFailed: 'Kunne ikke slette brukeren',
          editPermissions: 'Tillatelser',
          mcpLossTitle: 'Fjern MCP-tilgang',
          mcpLossDesc:
            '{{name}} mister MCP-tilgang. MCP-API-nøkkelen deles av hele enheten, så en kopi virker til nøkkelen genereres på nytt. Å generere den på nytt kobler fra alle MCP-klienter til de får den nye nøkkelen.',
          mcpLossRotate: 'Generer MCP-API-nøkkelen på nytt',
          mcpLossKeep:
            'Den nåværende nøkkelen forblir gyldig, og den som har en kopi kan fortsatt styre tastatur og mus. Du kan generere den på nytt senere i MCP-innstillingene.',
          mcpKeyRotated:
            'MCP-API-nøkkelen er generert på nytt. MCP-klienter trenger den nye nøkkelen.'
        },
        permissions: {
          title: 'Tillatelser',
          editTitle: 'Rediger tillatelser',
          save: 'Lagre',
          saved: 'Lagret',
          close: 'Lukk',
          groupConsole: 'Konsoll',
          groupTarget: 'Målmaskin',
          groupLibrary: 'Mediebibliotek',
          groupHost: 'Denne enheten',
          groupServices: 'Tjenester',
          consoleView: 'Se skjermen',
          consoleControl: 'Tastatur og mus',
          power: 'Strøm og vekking',
          mediumAttach: 'Koble til et medium',
          libraryRead: 'Bla gjennom biblioteket',
          libraryWrite: 'Administrer biblioteket',
          terminal: 'Terminal og skript',
          device: 'Enhetsinnstillinger',
          network: 'Nettverksinnstillinger',
          update: 'Systemoppdatering',
          mcp: 'MCP-tjeneste',
          tailscale: 'Tailscale',
          ai: 'AI-assistent',
          effectConsoleView:
            'Viser målmaskinens skjerm og setter videomodus, oppløsning, bildefrekvens og kvalitet som alle seere deler.',
          effectConsoleControl: 'Sender tastatur- og musinndata til målmaskinen.',
          effectPower:
            'Slår på, slår av og restarter målmaskinen, og administrerer listen over Wake-on-LAN-enheter.',
          effectMediumAttach:
            'Monterer og løser ut medier på målmaskinen, og utveksler filer med den via den delte partisjonen.',
          effectLibraryRead: 'Lister ut og laster ned avbildningene og filene i dem.',
          effectLibraryWrite:
            'Laster opp, oppretter og sletter avbildninger, og endrer filene i dem.',
          effectTerminal: 'Gir et root-skall på denne enheten, uten nettsesjonen imellom.',
          effectDevice:
            'Gjør det mulig å slå på SSH (også root), restarte enheten, gi den rå datapartisjonen til målmaskinen og endre OLED, HDMI, mDNS, minne og swap.',
          effectNetwork:
            'Endrer Wi-Fi, DNS og TLS, noe som kan koble denne enheten fra nettverket.',
          effectUpdate: 'Installerer fastvare og programpakker.',
          effectMcp:
            'Utsteder en API-nøkkel for hele enheten som styrer tastatur, mus og skjermbilder utenfor nettsesjonen; en kopi virker fortsatt etter at tillatelsen er trukket tilbake med mindre nøkkelen genereres på nytt, noe som tilbys når tillatelsen fjernes.',
          effectTailscale: 'Kobler denne enheten til et VPN-nett.',
          effectAi:
            'Styrer enheten via et lokalt grensesnitt som de andre tillatelsene ikke begrenser, så dette tilsvarer full kontroll over enheten.',
          fullControlWarning: 'Disse tillatelsene tilsvarer full kontroll over enheten:',
          emptyWarning: 'Denne kontoen får ingen funksjoner og kan bare logge inn.',
          impliedBy: 'Inkludert av {{name}}',
          grantCount_one: '{{count}} tillatelse',
          grantCount: '{{count}} tillatelser',
          adminAll: 'Administratorer har alle tillatelser',
          catalogFailed: 'Tillatelseslisten kunne ikke lastes. Lukk dialogen og prøv igjen.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Assistent',
      empty: 'Åpne panelet og start en oppgave for å begynne.',
      inputPlaceholder: 'Beskriv hva du vil at PicoClaw skal gjøre',
      newConversation: 'Ny samtale',
      processing: 'Behandler...',
      agent: {
        defaultTitle: 'Generell assistent',
        defaultDescription: 'Generell chat-, søk- og arbeidsområdehjelp.',
        kvmTitle: 'Fjernstyring',
        kvmDescription: 'Betjen den eksterne verten gjennom NanoKVM.',
        switched: 'Agentrolle byttet',
        switchFailed: 'Kunne ikke bytte agentrolle'
      },
      send: 'Send',
      cancel: 'Avbryt',
      status: {
        connecting: 'Kobler til gateway...',
        connected: 'PicoClaw-økt tilkoblet',
        disconnected: 'PicoClaw-økt frakoblet',
        stopped: 'Stoppforespørsel sendt',
        runtimeStarted: 'PicoClaw runtime startet',
        runtimeStartFailed: 'Kunne ikke starte PicoClaw runtime',
        runtimeStopped: 'PicoClaw runtime stoppet',
        runtimeStopFailed: 'Kunne ikke stoppe PicoClaw runtime',
        controlSwitchedToMCP: 'Styringen er byttet til den eksterne MCP-tjenesten'
      },
      connection: {
        runtime: {
          checking: 'Kontrollerer',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime klar',
          stopped: 'Runtime stoppet',
          blockedByMCP: 'Ekstern MCP-styring er aktiv',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime utilgjengelig',
          configError: 'Konfigurasjonsfeil'
        },
        transport: {
          connecting: 'Kobler til',
          connected: 'Tilkoblet',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inaktiv',
          busy: 'Opptatt'
        }
      },
      message: {
        toolAction: 'Handling',
        observation: 'Observasjon',
        screenshot: 'Skjermbilde'
      },
      overlay: {
        locked: 'PicoClaw kontrollerer enheten. Manuell inntasting er satt på pause.'
      },
      control: {
        picoclaw: 'Enhetsstyring: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Enhetsstyring: ekstern MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Enhetsstyring: av',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Gi styring',
        release: 'Frigi',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw-styring gitt',
        released: 'PicoClaw-styring frigitt',
        grantFailed: 'Kunne ikke gi PicoClaw styring',
        releaseFailed: 'Kunne ikke frigi PicoClaw styring',
        grantConfirmTitle: 'Bytte enhetsstyring til PicoClaw?',
        grantConfirmDesc: 'Eksterne MCP-enhetsskrivinger blir avbrutt.'
      },
      install: {
        install: 'Installer PicoClaw',
        installing: 'Installerer PicoClaw',
        success: 'PicoClaw installert vellykket',
        failed: 'Kunne ikke installere PicoClaw',
        uninstalling: 'Avinstallerer runtime...',
        uninstalled: 'Runtime ble avinstallert.',
        uninstallFailed: 'Avinstallering mislyktes.',
        requiredTitle: 'PicoClaw er ikke installert',
        requiredDescription: 'Installer PicoClaw før du starter PicoClaw runtime.',
        progressDescription: 'PicoClaw blir lastet ned og installert.',
        stages: {
          preparing: 'Forbereder',
          downloading: 'Laster ned',
          extracting: 'Pakker ut',
          verifying: 'Verifiserer',
          installing: 'Installerer',
          installed: 'Installert',
          install_timeout: 'Tidsavbrudd',
          install_failed: 'Mislyktes'
        }
      },
      model: {
        requiredTitle: 'Modellkonfigurasjon er nødvendig',
        requiredDescription: 'Konfigurer PicoClaw-modellen før du bruker PicoClaw chat.',
        docsTitle: 'Konfigurasjonsveiledning',
        docsDesc: 'Støttede modeller og protokoller',
        menuLabel: 'Konfigurer modell',
        modelIdentifier: 'Modellidentifikator',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API-nøkkel',
        apiKeyPlaceholder: 'Skriv inn modellens API-nøkkel',
        save: 'Lagre',
        saving: 'Lagrer',
        saved: 'Modellkonfigurasjon lagret',
        saveFailed: 'Kunne ikke lagre modellkonfigurasjonen',
        invalid: 'Modellidentifikator, API Base URL og API-nøkkel kreves'
      },
      uninstall: {
        menuLabel: 'Avinstaller',
        confirmTitle: 'Avinstaller PicoClaw',
        confirmContent:
          'Er du sikker på at du vil avinstallere PicoClaw? Dette vil slette den kjørbare filen og alle konfigurasjonsfilene.',
        confirmOk: 'Avinstaller',
        confirmCancel: 'Avbryt'
      },
      history: {
        title: 'Historikk',
        loading: 'Laster inn økter...',
        emptyTitle: 'Ingen historikk ennå',
        emptyDescription: 'Tidligere PicoClaw økter vil vises her.',
        loadFailed: 'Kunne ikke laste inn økthistorikk',
        deleteFailed: 'Kunne ikke slette økten',
        deleteConfirmTitle: 'Slett økt',
        deleteConfirmContent: 'Er du sikker på at du vil slette "{{title}}"?',
        deleteConfirmOk: 'Slett',
        deleteConfirmCancel: 'Avbryt',
        messageCount_one: '{{count}} melding',
        messageCount_other: '{{count}} meldinger',
        messageCount: '{{count}} meldinger'
      },
      config: {
        startRuntime: 'Start PicoClaw',
        stopRuntime: 'Stopp PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Bytte styringen til PicoClaw?',
        enableConfirmDesc: 'Når PicoClaw startes, deaktiveres den eksterne MCP-tjenesten.',
        enableConfirmOk: 'Start PicoClaw',
        enableConfirmCancel: 'Avbryt',
        title: 'Start PicoClaw',
        description: 'Start runtime for å begynne å bruke PicoClaw-assistenten.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Vi har hatt et problem',
      refresh: 'Oppdater'
    },
    fullscreen: {
      toggle: 'Veksle fullskjerm'
    },
    menu: {
      collapse: 'Skjul meny',
      expand: 'Utvid menyen'
    }
  }
};

export default nb;

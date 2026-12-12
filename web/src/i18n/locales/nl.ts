const nl = {
  translation: {
    head: {
      desktop: 'Extern bureaublad',
      login: 'Inloggen',
      changePassword: 'Wachtwoord wijzigen',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Afbeeldingen en bestandsdeling'
    },
    auth: {
      login: 'Inloggen',
      placeholderUsername: 'Voer gebruikersnaam in',
      placeholderPassword: 'Voer wachtwoord in',
      placeholderPassword2: 'Voer wachtwoord nogmaals in',
      noEmptyUsername: 'Gebruikersnaam mag niet leeg zijn',
      noEmptyPassword: 'Wachtwoord mag niet leeg zijn',
      noAccount:
        'Ophalen van gebruikersinformatie mislukt, vernieuw de webpagina of reset het wachtwoord',
      invalidUser: 'Ongeldige gebruikersnaam of wachtwoord',
      locked: 'Te veel aanmeldingen, probeer het later opnieuw',
      globalLocked: 'Systeem wordt beveiligd. Probeer het later opnieuw',
      error: 'Onverwachte fout',
      changePassword: 'Wachtwoord wijzigen',
      changePasswordDesc:
        'Voor de veiligheid van uw apparaat, wijzig alstublieft het webaanmeldingswachtwoord.',
      differentPassword: 'Wachtwoorden komen niet overeen',
      illegalUsername: 'Gebruikersnaam bevat ongeldige tekens',
      illegalPassword: 'Wachtwoord bevat ongeldige tekens',
      forgetPassword: 'Wachtwoord vergeten',
      ok: 'Ok',
      cancel: 'Annuleren',
      loginButtonText: 'Inloggen',
      tips: {
        reset1:
          'Om de wachtwoorden opnieuw in te stellen, houdt u de BOOT-knop op de NanoKVM 10 seconden lang ingedrukt.',
        reset2: 'Voor gedetailleerde stappen kunt u dit document raadplegen:',
        reset3: 'Standaard webaccount:',
        reset4: 'Standaard SSH-account:',
        change1: 'Houd er rekening mee dat deze actie de volgende wachtwoorden zal wijzigen:',
        change2: 'Web login wachtwoord',
        change3: 'Systeem root-wachtwoord (SSH-inlogwachtwoord)',
        change4:
          'Om de wachtwoorden opnieuw in te stellen, houdt u de BOOT-knop op de NanoKVM ingedrukt.'
      },
      placeholderCurrentPassword: 'Huidig wachtwoord',
      passwordLength: 'Het wachtwoord moet tussen 8 en 72 tekens lang zijn',
      invalidCurrentPassword: 'Het huidige wachtwoord is onjuist'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Wi-Fi configureren voor NanoKVM',
      success: 'Controleer de netwerkstatus van NanoKVM en bezoek het nieuwe IP-adres.',
      failed: 'De bewerking is mislukt. Probeer het opnieuw.',
      invalidMode:
        'De huidige modus ondersteunt geen netwerkconfiguratie. Ga naar uw apparaat en schakel de configuratiemodus Wi-Fi in.',
      confirmBtn: 'Ok',
      finishBtn: 'Gereed',
      ap: {
        authTitle: 'Authenticatie vereist',
        authDescription: 'Voer het wachtwoord AP in om door te gaan',
        authFailed: 'Ongeldig AP wachtwoord',
        passPlaceholder: 'AP wachtwoord',
        verifyBtn: 'Verifieer'
      }
    },
    desktop: {
      readOnly: 'Alleen bekijken',
      readOnlyTip:
        'Dit account kan geen toetsenbord- of muisinvoer naar de doelmachine sturen, daarom toont de console alleen het scherm.'
    },
    noConsole: {
      title: 'Dit account heeft geen toegang tot de console',
      description:
        'Er zijn andere mogelijkheden toegekend. Open een van de pagina’s die het mag gebruiken, of vraag een beheerder om toegang tot de console.',
      nothing: 'Dit account heeft nog geen rechten. Vraag een beheerder om er een toe te kennen.'
    },
    screen: {
      scale: 'Schaal',
      title: 'Scherm',
      video: 'Videomodus',
      videoDirectTips: 'Schakel HTTPS in "Instellingen > Apparaat" in om deze modus te gebruiken',
      resolution: 'Resolutie',
      controlRegion: {
        title: 'Muiskalibratie',
        description:
          'Gebruik deze instelling wanneer het bestuurde apparaat een andere resolutie dan 16:9 gebruikt en de cursor horizontaal of verticaal niet goed is uitgelijnd.',
        off: 'Uit',
        auto: 'Automatisch',
        autoWarning:
          'De kalibratie kan mislukken als de gebruikerstoepassing een volledig zwarte achtergrond heeft.',
        manual: 'Handmatig',
        selectedResolution: 'Resolutie van geselecteerd gebied',
        unused: 'Niet gebruikt',
        originalResolution: 'Oorspronkelijke resolutie',
        selectResolution: 'Oorspronkelijke resolutie selecteren',
        addResolution: 'Aangepaste resolutie toevoegen',
        add: 'Toevoegen',
        duplicateResolution: 'Deze resolutie bestaat al.',
        width: 'Breedte',
        height: 'Hoogte',
        apply: 'Berekenen en toepassen',
        invalidResolution:
          'Voer een geldige oorspronkelijke resolutie in zodra de video gereed is.',
        select: 'Gebied selecteren',
        clear: 'Automatische detectie herstellen',
        saveFailed: 'Het invoergebied kan niet worden opgeslagen.',
        tooSmall: 'Het geselecteerde gebied is te klein.',
        previewUnavailable: 'Voorbeeld niet beschikbaar',
        clearConfirm: 'Automatische detectie van zwarte randen herstellen?',
        dragHint: 'Sleep om het externe bureaubladgebied te selecteren',
        finish: 'Gereed',
        confirm: 'Bevestigen',
        cancel: 'Annuleren'
      },
      auto: 'Automatisch',
      autoTips:
        'Bij bepaalde resoluties kunnen schermverscheuringen of muisverplaatsingen optreden. Overweeg de resolutie van de externe host aan te passen of schakel de automatische modus uit.',
      fps: 'FPS',
      customizeFps: 'Aanpassen',
      quality: 'Kwaliteit',
      qualityLossless: 'Verliesvrij',
      qualityHigh: 'Hoog',
      qualityMedium: 'Gemiddeld',
      qualityLow: 'Laag',
      frameDetect: 'Frame detectie',
      frameDetectTip:
        'Berekent het verschil tussen frames. Stopt met het verzenden van de videostream wanneer er geen veranderingen worden gedetecteerd op het scherm van de externe host.',
      resetHdmi: 'Reset HDMI',
      mixedH264: {
        title: 'H.264-streamconflict',
        description:
          'H.264 Direct en H.264 WebRTC worden tegelijkertijd gebruikt. Dit kan tearing of beschadigde video veroorzaken. Gebruik slechts één H.264-modus.'
      },
      webrtcConnectionFailed: {
        title: 'WebRTC-verbinding mislukt',
        description: 'Controleer de netwerkverbinding of wijzig de videomodus.'
      },
      captureStatus: {
        hdmiError: 'HDMI-schermfout',
        unsupportedResolution: 'De huidige resolutie wordt niet ondersteund',
        retrieving: 'Scherm ophalen...',
        changingResolution: 'Resolutie wisselen...',
        updateFailed: 'Het scherm kan nu niet worden bijgewerkt',
        videoError: 'Fout bij videoweergave',
        noHdmi: 'Geen HDMI-signaal gedetecteerd',
        unavailable: 'Het scherm kan nu niet worden weergegeven'
      }
    },
    keyboard: {
      title: 'Toetsenbord',
      paste: 'Plakken',
      tips: 'Alleen standaard toetsenbordletters en symbolen worden ondersteund',
      placeholder: 'Voer tekst in',
      submit: 'Verzenden',
      virtual: 'Toetsenbord',
      readClipboard: 'Lezen vanaf het Klembord',
      clipboardPermissionDenied:
        'Klembordtoestemming geweigerd. Sta klembordtoegang toe in uw browser.',
      clipboardReadError: 'Kan het klembord niet lezen',
      dropdownEnglish: 'Engels',
      dropdownGerman: 'Duits',
      dropdownFrench: 'Frans',
      dropdownRussian: 'Russisch',
      dropdownSpanish: 'Spaans',
      shortcut: {
        title: 'Snelkoppelingen',
        custom: 'Aangepast',
        capture: 'Klik hier om de snelkoppeling vast te leggen',
        clear: 'Duidelijk',
        save: 'Opslaan',
        captureTips:
          'Voor het vastleggen van systeemtoetsen (zoals de Windows-toets) is toestemming voor volledig scherm vereist.',
        enterFullScreen: 'Schakelen naar volledig scherm.'
      },
      leaderKey: {
        title: 'Leader-toets',
        desc: 'Omzeil browserbeperkingen en stuur systeemsnelkoppelingen rechtstreeks naar de externe host.',
        howToUse: 'Hoe te gebruiken',
        simultaneous: {
          title: 'Gelijktijdige modus',
          desc1: 'Houd de Leader-toets ingedrukt en druk daarna op de sneltoets.',
          desc2: 'Intuïtief, maar kan conflicteren met systeemsnelkoppelingen.'
        },
        sequential: {
          title: 'Sequentiële modus',
          desc1:
            'Druk op de Leader-toets → druk de sneltoets in volgorde in → druk opnieuw op de Leader-toets.',
          desc2: 'Vereist meer stappen, maar vermijdt systeemconflicten volledig.'
        },
        enable: 'Leader-toets inschakelen',
        tip: 'Wanneer deze toets als Leader-toets is toegewezen, werkt hij uitsluitend als sneltoetstrigger en verliest hij zijn standaardgedrag.',
        placeholder: 'Druk op de Leader-toets',
        shiftRight: 'Rechter Shift',
        ctrlRight: 'Rechter Ctrl',
        metaRight: 'Rechter Win',
        submit: 'Verzenden',
        recorder: {
          rec: 'OPN',
          activate: 'Toetsen activeren',
          input: 'Druk op de snelkoppeling...'
        }
      }
    },
    mouse: {
      title: 'Muis',
      cursor: 'Cursorstijl',
      default: 'Standaard cursor',
      pointer: 'Aanwijzer cursor',
      cell: 'Cel cursor',
      text: 'Tekst cursor',
      grab: 'Grijp cursor',
      hide: 'Cursor verbergen',
      mode: 'Muismodus',
      absolute: 'Absolute modus',
      relative: 'Relatieve modus',
      direction: 'Scrollwielrichting',
      scrollUp: 'Scroll naar boven',
      scrollDown: 'Scroll naar beneden',
      speed: 'Scrollwielsnelheid',
      fast: 'Snel',
      slow: 'Langzaam',
      requestPointer:
        'Relatieve modus wordt gebruikt. Klik op het bureaublad om de muisaanwijzer te krijgen.',
      resetHid: 'HID resetten',
      hidOnly: {
        title: 'Alleen HID-modus',
        desc: 'Als uw muis en toetsenbord niet meer reageren en het opnieuw instellen van HID niet helpt, kan er sprake zijn van een compatibiliteitsprobleem tussen de NanoKVM en het apparaat. Probeer de modus HID-Only in te schakelen voor betere compatibiliteit.',
        tip1: 'Als u de modus HID-Only inschakelt, worden de virtuele U-schijf en het virtuele netwerk ontkoppeld',
        tip2: 'In de modus HID-Alleen is beeldmontage uitgeschakeld',
        tip3: 'NanoKVM wordt automatisch opnieuw opgestart na het wisselen van modus',
        enable: 'Schakel de modus HID-Alleen in',
        disable: 'Schakel de modus HID-Alleen uit'
      }
    },
    storage: {
      cards: {
        mount: 'Schijf koppelen',
        share: 'Bestanden delen'
      },
      close: 'Sluiten',
      title: 'Afbeeldingen en bestandsdeling',
      empty:
        'Nog geen afbeeldingen. Upload een ISO of IMG, of kopieer er een naar de schijf vanaf de doelcomputer.',
      notAttached: 'Niets gekoppeld',
      attached: 'Gekoppeld: {{name}}',
      eject: 'Uitwerpen',
      mount: 'Koppelen',
      mountMode: 'Montagemodus',
      mountModeDisk: 'Massopslag',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Bestandsbeheer openen',
      refresh: 'Vernieuwen',
      delete: 'Verwijderen',
      deleteTitle: 'Medium verwijderen',
      deleteConfirm: '{{name}} verwijderen? De bestanden erin gaan verloren.',
      downloadImage: 'De afbeelding downloaden',
      typePartition: 'Gedeelde bestanden',
      volumeLabel: 'Verwisselbare schijf',
      groups: {
        share: 'Bestandsdeling',
        images: 'Afbeeldingen'
      },
      failed: 'De bewerking is mislukt',
      hidOnly: 'Alleen HID-modus: de virtuele schijf is niet beschikbaar',
      disabled: 'De virtuele schijf is uitgeschakeld (Instellingen - Apparaat)',
      force: {
        title: 'Het medium met geweld terughalen?',
        desc: 'De doelcomputer gebruikt dit medium nog. Het terughalen laat het USB-apparaat opnieuw opsommen en kan alles verliezen wat nog niet naar de schijf is geschreven.',
        menuHint:
          'De doelcomputer gebruikt dit medium. Open het bestandsbeheer om het met geweld terug te halen.'
      },
      tips: {
        title: 'Hoe te uploaden',
        usb1: 'Verbind de NanoKVM met uw computer via USB.',
        usb2: 'Koppel op deze pagina de gedeelde bestanden in massaopslagmodus.',
        usb3: 'Open de virtuele schijf op uw computer en kopieer het imagebestand naar de hoofdmap van de virtuele schijf.',
        usb4: 'Werp de schijf uit als het kopiëren klaar is: de image verschijnt dan in de lijst.',
        scp1: 'Zorg ervoor dat de NanoKVM en uw computer zich in hetzelfde lokale netwerk bevinden.',
        scp2: 'Open een terminal op uw computer en gebruik het SCP-commando om het imagebestand te uploaden naar de /data directory op de NanoKVM.',
        scp3: 'Voorbeeld: scp uw-image-pad root@uw-nanokvm-ip:/data',
        tfCard: 'TF-kaart',
        tf1: 'Deze methode wordt ondersteund op Linux-systemen',
        tf2: 'Haal de TF-kaart uit de NanoKVM (voor de VOLLEDIGE versie, demonteer eerst de behuizing).',
        tf3: 'Plaats de TF-kaart in een kaartlezer en verbind deze met uw computer.',
        tf4: 'Kopieer het imagebestand naar de /data directory op de TF-kaart.',
        tf5: 'Plaats de TF-kaart terug in de NanoKVM.'
      },
      job: {
        running: 'Bezig met {{name}}'
      },
      enableDisk: {
        title: 'De virtuele schijf inschakelen?',
        desc: 'Voor het koppelen van een medium is de virtuele schijf nodig, die nu uitgeschakeld is. Nu inschakelen? Het toetsenbord en de muis van de doelcomputer worden even losgekoppeld.',
        menuHint:
          'De virtuele schijf is uitgeschakeld. Schakel die in bij Instellingen - Apparaat.',
        askDevice:
          'De virtuele schijf staat uit. Een account met de apparaatrechten moet deze eerst aanzetten.'
      },
      add: {
        title: 'Medium toevoegen',
        upload: 'Een ISO of IMG uploaden',
        fromUrl: 'Vanaf een URL downloaden',
        url: 'URL van de afbeelding',
        urlRequired: 'Voer een URL in',
        onlyImages: 'Alleen .iso- en .img-bestanden kunnen worden gekoppeld',
        dropHint: 'Sleep een ISO of IMG hierheen, of klik om een bestand te kiezen',
        cdromOnlyIso: 'Een CD-ROM kan alleen een ISO 9660-image bevatten',
        uploadFailed: 'Uploaden mislukt',
        downloadFailed: 'Downloaden mislukt',
        uploading: '{{name}} wordt geüpload',
        downloading: '{{name}} wordt gedownload',
        done: '{{name}} is klaar',
        checksumFailed: 'De image komt niet overeen met de SHA-256-controlesom.',
        blocked:
          'De doelcomputer gebruikt de schijf. Werp de virtuele USB-schijf veilig uit op de doelcomputer en schakel daarna de schakelaar Virtuele schijf uit via Instellingen > Apparaat.',
        copyHint:
          'Je kunt een image ook via SCP naar de datapartitie kopiëren, of vanaf de doelcomputer.'
      },
      files: {
        selectMedium: 'Kies een medium om de bestanden erin te bekijken.',
        reasonAttached: 'Dit medium is aan de doelcomputer gekoppeld.',
        reasonAttachedHint:
          'Werp het eerst uit: de doelcomputer moet de schijf vrijgeven voordat de bestanden gelezen kunnen worden.',
        reasonNotBrowsable:
          'Dit medium bevat een bestandssysteem dat het bestandsbeheer niet kan openen.',
        reasonNoLoop: 'Dit apparaat kan geen schijfimages koppelen (geen loop-ondersteuning).',
        reasonISOImage:
          'Een ISO 9660-image kan hier niet worden doorzocht. Die kan wel gewoon aan de doelcomputer worden gekoppeld.',
        empty: 'Deze map is leeg',
        noMatch: 'Geen bestanden gevonden voor deze zoekopdracht.',
        free: '{{size}} vrij',
        search: 'In deze map zoeken',
        sort: {
          name: 'Naam',
          size: 'Grootte',
          type: 'Type',
          asc: 'Oplopend',
          desc: 'Aflopend',
          modified: 'Gewijzigd'
        },
        upload: 'Een bestand naar het medium uploaden',
        deleteFolderTitle: 'Map verwijderen',
        deleteFolderConfirm:
          'De map {{name}} en alles erin verwijderen? Dit kan niet ongedaan worden gemaakt.',
        uploading: 'Uploaden…',
        uploadFailed: 'Uploaden mislukt',
        exists: '{{name}} bestaat al',
        download: 'Downloaden',
        delete: 'Verwijderen',
        deleteTitle: 'Bestand verwijderen',
        deleteConfirm: '{{name}} van het medium verwijderen?',
        folder: 'Map',
        itemCount: 'Aantal items: {{count}}',
        up: 'Naar de bovenliggende map',
        uploadButton: 'Uploaden',
        uploadFolder: 'Map uploaden',
        newFolder: 'Nieuwe map',
        newFolderPlaceholder: 'Mapnaam',
        create: 'Aanmaken',
        dropHint: 'Sleep bestanden hierheen om ze naar deze map te uploaden',
        view: {
          list: 'Lijstweergave',
          grid: 'Pictogramweergave'
        }
      },
      yes: 'Ja',
      no: 'Nee'
    },
    script: {
      title: 'Script',
      upload: 'Uploaden',
      run: 'Uitvoeren',
      runBackground: 'Op achtergrond uitvoeren',
      runFailed: 'Uitvoeren mislukt',
      attention: 'Let op',
      delDesc: 'Weet u zeker dat u dit bestand wilt verwijderen?',
      confirm: 'Ja',
      cancel: 'Nee',
      delete: 'Verwijderen',
      close: 'Sluiten'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'NanoKVM Terminal',
      serial: 'Seriële poort terminal',
      serialPort: 'Seriële poort',
      serialPortPlaceholder: 'Voer de seriële poort in',
      baudrate: 'Baudrate',
      parity: 'Pariteit',
      parityNone: 'Geen',
      parityEven: 'Even',
      parityOdd: 'Oneven',
      flowControl: 'Debietregeling',
      flowControlNone: 'Geen',
      flowControlSoft: 'Software',
      flowControlHard: 'Hardware',
      dataBits: 'Databits',
      stopBits: 'Stopbits',
      confirm: 'Ok',
      sessionUnavailable: 'Deze terminalsessie is beëindigd of bestaat niet',
      sessionLimit: 'De limiet voor terminalsessies is bereikt',
      sessionLimitHint: 'Sluit een bestaande terminalsessie voordat u er nog een opent.',
      newTerminal: 'Een nieuwe terminal openen',
      selectSession: 'Een terminalsessie selecteren',
      newSession: 'Nieuwe sessie',
      noSessions: 'Geen eerdere sessies',
      reuseHint: 'Een verbonden sessie hergebruiken neemt deze over van de pagina.',
      takenOver: 'Deze terminalsessie is op een andere pagina geopend',
      takenOverHint: 'Een sessie kan maar op één pagina tegelijk worden gebruikt.',
      unresponsive: 'De terminal reageert niet',
      lastResponse:
        'De terminal reageerde voor het laatst om {{time}} ({{seconds}} seconden geleden)',
      reconnect: 'Opnieuw verbinden',
      refreshPage: 'Pagina vernieuwen',
      closedRemotely: 'Deze terminalsessie is gesloten vanaf de instellingenpagina',
      closedRemotelyHint:
        'De sessie is op afstand gesloten. Open een nieuwe terminal om door te gaan.',
      sessionEnded: 'Terminalsessie beëindigd',
      sessionEndedHint:
        'De sessie is op het apparaat beëindigd. Open een nieuwe terminal om door te gaan.',
      remoteClosed: 'Verbinding verbroken door het externe apparaat',
      remoteClosedHint:
        'De verbinding is op afstand gesloten. Verbind opnieuw of open een nieuwe terminal om door te gaan.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Commando wordt verzonden...',
      sent: 'Commando verzonden',
      input: 'Voer het MAC-adres in',
      ok: 'Ok'
    },
    download: {
      disabled:
        'De datapartitie is alleen-lezen zolang de doelcomputer hem gebruikt: nieuwe images kunnen niet worden geschreven, bestaande bestanden zijn nog wel te downloaden.',
      sha256: 'SHA-256 (optioneel)',
      sha256Placeholder: 'Voer een SHA-256-controlesom van 64 tekens in',
      invalidSHA256: 'SHA-256 moet een hexadecimale tekenreeks van 64 tekens zijn',
      cancel: 'Annuleren',
      cancelFailed: 'Download annuleren mislukt'
    },
    power: {
      title: 'Aan/uit',
      showConfirm: 'Bevestiging',
      showConfirmTip: 'Stroombedieningen vereisen een extra bevestiging',
      reset: 'Resetten',
      power: 'Aan/uit',
      powerShort: 'Aan/uit (kort indrukken)',
      powerLong: 'Aan/uit (lang indrukken)',
      resetConfirm: 'Doorgaan met resetten?',
      powerConfirm: 'Doorgaan met stroomvoorziening?',
      okBtn: 'Ja',
      cancelBtn: 'Nee'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Stel het maximale aantal sessies in; 0 betekent onbeperkt.',
        sessionLimit: 'Limiet voor terminalsessies',
        maxSessions: 'Maximaal aantal sessies',
        sessionsUnit: 'sessies',
        saveSessionLimit: 'Opslaan',
        sessionLimitSaved: 'Limiet voor terminalsessies opgeslagen',
        title: 'Terminal',
        description:
          'Beheer webterminals die vanaf elke pagina of browser zijn geopend. Het sluiten van een sessie verbreekt onmiddellijk de verbinding met de terminalpagina.',
        refresh: 'Vernieuwen',
        empty: 'Er is momenteel geen terminalsessie geopend',
        shell: 'NanoKVM-terminal',
        serial: 'Seriële terminal',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Sluiten',
        closeTitle: 'Deze terminal sluiten?',
        closeDesc: 'De terminalpagina wordt onmiddellijk losgekoppeld.',
        closeOk: 'Sluiten',
        closeCancel: 'Annuleren',
        failed: 'Bewerking mislukt',
        startedAt: 'Sessie gestart {{time}} ({{duration}} geleden)',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} u {{minutes}} min',
        reconnect: 'Opnieuw verbinden',
        attached: 'Verbonden',
        detached: 'Losgekoppeld',
        reconnectTitle: 'Deze terminal overnemen?',
        reconnectDesc:
          'Deze sessie is verbonden op een andere pagina. Opnieuw verbinden verbreekt die pagina.',
        reconnectOk: 'Opnieuw verbinden',
        reconnectCancel: 'Annuleren',
        rename: 'Hernoemen',
        renameTitle: 'Terminal hernoemen',
        renamePlaceholder: 'Leeg laten om de standaardnaam te gebruiken',
        renameOk: 'Opslaan',
        renameCancel: 'Annuleren'
      },
      title: 'Instellingen',
      mcp: {
        title: 'MCP-service',
        service: 'MCP-afstandsbediening',
        serviceDesc:
          'Vertrouwde MCP-clients toestaan het toetsenbord en de muis te bedienen en schermafbeeldingen te maken',
        securityWarning:
          'Iedereen met deze API-sleutel kan de externe host bedienen en het scherm bekijken. Gebruik HTTPS en schakel de service alleen in op vertrouwde netwerken.',
        endpoint: 'Eindpunt',
        apiKey: 'API-sleutel',
        regenerateConfirmTitle: 'MCP API-sleutel opnieuw genereren?',
        regenerateConfirmDesc: 'De huidige sleutel werkt dan onmiddellijk niet meer.',
        enableConfirmTitle: 'Externe MCP-bediening inschakelen?',
        enableConfirmDesc:
          'Als MCP wordt ingeschakeld, stopt PicoClaw en worden alle actieve PicoClaw-sessies gesloten.',
        failed: 'MCP-bewerking mislukt',
        copyFailed: 'Kopiëren mislukt. Kopieer handmatig.',
        okBtn: 'Bevestigen',
        cancelBtn: 'Annuleren'
      },
      about: {
        title: 'Over NanoKVM',
        information: 'Informatie',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Applicatie versie',
        applicationTip: 'Versie van de NanoKVM-webapplicatie',
        image: 'Image versie',
        imageTip: 'Versie van de NanoKVM-systeemimage',
        deviceKey: 'Apparaat sleutel',
        community: 'Community',
        hostname: 'Hostnaam',
        hostnameUpdated: 'Hostnaam bijgewerkt. Start opnieuw op om toe te passen.',
        ipType: {
          Wired: 'Bedraad',
          Wireless: 'Draadloos',
          Other: 'Anders'
        }
      },
      appearance: {
        title: 'Uiterlijk',
        display: 'Beeldscherm',
        language: 'Taal',
        languageDesc: 'Selecteer de taal voor de interface',
        webTitle: 'Webtitel',
        webTitleDesc: 'Pas de titel van de webpagina aan',
        menuBar: {
          title: 'Menubalk',
          mode: 'Weergavemodus',
          modeDesc: 'Geef de menubalk weer op het scherm',
          modeOff: 'Uit',
          modeAuto: 'Automatisch verbergen',
          modeAlways: 'Altijd zichtbaar',
          keyboardLedStatus: 'Toetsvergrendelingsindicatoren',
          keyboardLedStatusDesc:
            'Toon de Num Lock-, Caps Lock- en Scroll Lock-status van de externe computer',
          icons: 'Submenupictogrammen',
          iconsDesc: 'Submenupictogrammen weergeven in de menubalk'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Toetsvergrendelingsstatus van extern toetsenbord',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Aan',
        off: 'Uit',
        unknown: 'Onbekend'
      },
      device: {
        title: 'Apparaat',
        oled: {
          title: 'OLED',
          description: 'OLED scherm automatisch slapen',
          0: 'Nooit',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 uur'
        },
        ssh: {
          description: 'Schakel SSH externe toegang in',
          tip: 'Stel een sterk wachtwoord in voordat u (Account - Wachtwoord wijzigen) inschakelt'
        },
        advanced: 'Geavanceerde instellingen',
        swap: {
          title: 'Wisselen',
          disable: 'Uitschakelen',
          description: 'Stel de grootte van het wisselbestand in',
          tip: 'Het inschakelen van deze functie kan de bruikbare levensduur van uw SD-kaart verkorten!'
        },
        mouseJiggler: {
          title: 'Muisschommel',
          description: 'Voorkom dat de externe host in slaap valt',
          disable: 'Uitschakelen',
          absolute: 'Absolute modus',
          relative: 'Relatieve modus'
        },
        mdns: {
          description: 'Schakel de mDNS detectieservice in',
          tip: 'Schakel het uit als het niet nodig is'
        },
        hdmi: {
          description: 'Schakel HDMI/monitoruitgang in',
          idleTimeoutTitle: 'Time-out voor inactieve opname',
          idleTimeoutDescription:
            'HDMI-opname stoppen nadat er gedurende deze tijd geen actieve kijkers zijn:',
          minutes: 'min'
        },
        autostart: {
          title: 'Instellingen voor automatisch starten van scripts',
          description:
            'Beheer scripts die automatisch worden uitgevoerd bij het opstarten van het systeem',
          new: 'Nieuw',
          deleteConfirm: 'Weet u zeker dat u dit bestand wilt verwijderen?',
          yes: 'Ja',
          no: 'Nee',
          scriptName: 'Scriptnaam automatisch starten',
          scriptContent: 'Scriptinhoud automatisch starten',
          settings: 'Instellingen'
        },
        hidOnly: 'HID-Alleen modus',
        hidOnlyDesc:
          'Stop met het emuleren van virtuele apparaten en behoud alleen de basisbesturing van HID',
        disk: 'Virtuele schijf',
        diskDesc: 'Koppel virtuele U-schijf aan de externe host',
        network: 'Virtueel Netwerk',
        networkDesc: 'Koppel virtueel netwerk kaart aan de externe host',
        reboot: 'Opnieuw opstarten',
        rebootDesc: 'Weet u zeker dat u NanoKVM opnieuw wilt opstarten?',
        okBtn: 'Ja',
        cancelBtn: 'Nee',
        diskLocked: 'Uit zolang een image is gekoppeld (aanzetten breekt het koppelen af)',
        diskCancelMount:
          'Het inschakelen van de virtuele schijf breekt de gekoppelde image af en onderbreekt een lopende image-download of -upload. Doorgaan?',
        diskBreakDownload:
          'Het inschakelen van de virtuele schijf onderbreekt de image-download. Doorgaan?',
        attention: 'Let op',
        updateFailed: 'Bijwerken van het virtuele apparaat mislukt'
      },
      network: {
        title: 'Netwerk',
        wifi: {
          title: 'Wi-Fi',
          description: 'Wi-Fi configureren',
          apMode: 'AP-modus is ingeschakeld, maak verbinding met Wi-Fi door de QR-code te scannen',
          connect: 'Wi-Fi verbinden',
          connectDesc1: 'Voer de netwerk-SSID en het wachtwoord in',
          connectDesc2: 'Voer het wachtwoord in om met dit netwerk te verbinden',
          disconnect: 'Weet je zeker dat je de netwerkverbinding wilt verbreken?',
          failed: 'Verbinding mislukt, probeer het opnieuw.',
          ssid: 'Naam',
          password: 'Wachtwoord',
          joinBtn: 'Verbinden',
          confirmBtn: 'OK',
          cancelBtn: 'Annuleren'
        },
        tls: {
          description: 'HTTPS-protocol inschakelen',
          tip: 'Let op: HTTPS gebruiken kan de latentie verhogen, vooral in MJPEG-videomodus.'
        },
        dns: {
          title: 'DNS',
          description: 'Configureer DNS-servers voor NanoKVM',
          mode: 'Modus',
          dhcp: 'DHCP',
          manual: 'Handmatig',
          add: 'DNS toevoegen',
          save: 'Opslaan',
          invalid: 'Voer een geldig IP-adres in',
          noDhcp: 'Er is momenteel geen DHCP-DNS beschikbaar',
          saved: 'DNS-instellingen opgeslagen',
          saveFailed: 'DNS-instellingen opslaan mislukt',
          unsaved: 'Niet-opgeslagen wijzigingen',
          maxServers: 'Maximaal {{count}} DNS-servers toegestaan',
          dnsServers: 'DNS-servers',
          dhcpServersDescription: 'DNS-servers worden automatisch via DHCP verkregen',
          manualServersDescription: 'DNS-servers kunnen handmatig worden bewerkt',
          networkDetails: 'Netwerkdetails',
          interface: 'Interface',
          ipAddress: 'IP-adres',
          subnetMask: 'Subnetmasker',
          router: 'Router',
          none: 'Geen'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Geheugen optimalisatie',
          tip: 'Wanneer geheugen gebruik de limiet overschreid, garbage collection wordt agressiever uitgevoerd om geheugen vrij te maken. geadviseerd om 50MB te kiezen als Tailscale wordt gebruikt. Tailscale moet worden herstart om de wijziging door te voeren.'
        },
        swap: {
          title: 'Geheugen wisselen',
          tip: 'Als de problemen aanhouden nadat u geheugenoptimalisatie hebt ingeschakeld, probeer dan het wisselgeheugen in te schakelen. Hierdoor wordt de grootte van het wisselbestand standaard ingesteld op 256MB, wat kan worden aangepast in "Instellingen > Apparaat".'
        },
        restart: 'Weet u zeker dat u Tailscale opnieuw wilt opstarten?',
        stop: 'Weet u zeker dat u Tailscale wilt stoppen?',
        stopDesc: 'Meld Tailscale af en schakel het automatisch opstarten bij het opstarten uit.',
        loading: 'Laden...',
        notInstall: 'Tailscale niet gevonden! Installeer a.u.b.',
        install: 'Installeren',
        installing: 'Installeren bezig',
        failed: 'Installatie mislukt',
        retry: 'Vernieuw en probeer opnieuw. Of probeer handmatig te installeren',
        download: 'Download het',
        package: 'installatiepakket',
        unzip: 'en pak het uit',
        upTailscale: 'Upload tailscale naar NanoKVM directory /usr/bin/',
        upTailscaled: 'Upload tailscaled naar NanoKVM directory /usr/sbin/',
        refresh: 'Vernieuw huidige pagina',
        notRunning: 'Tailscale is niet actief. Start het programma om door te gaan.',
        run: 'Begin',
        notLogin:
          'Het apparaat is nog niet gekoppeld. Log in en koppel dit apparaat aan uw account.',
        urlPeriod: 'Deze url is 10 minuten geldig',
        login: 'Inloggen',
        loginSuccess: 'Inloggen gelukt',
        enable: 'Tailscale inschakelen',
        deviceName: 'Apparaatnaam',
        deviceIP: 'Apparaat IP',
        account: 'Account',
        logout: 'Uitloggen',
        logoutDesc: 'Weet u zeker dat u wilt uitloggen?',
        uninstall: 'Verwijderen Tailscale',
        uninstallDesc: 'Weet u zeker dat u Tailscale wilt verwijderen?',
        okBtn: 'Ja',
        cancelBtn: 'Nee'
      },
      update: {
        title: 'Controleren op updates',
        queryFailed: 'Ophalen versie mislukt',
        updateFailed: 'Update mislukt. Probeer het opnieuw.',
        isLatest: 'U heeft al de nieuwste versie.',
        available: 'Er is een update beschikbaar. Weet u zeker dat u wilt updaten?',
        updating: 'Update gestart. Even geduld a.u.b...',
        confirm: 'Bevestigen',
        cancel: 'Annuleren',
        preview: 'Preview-updates',
        previewDesc: 'Krijg vroegtijdig toegang tot nieuwe functies en verbeteringen',
        previewTip:
          'Houd er rekening mee dat preview-releases bugs of onvolledige functionaliteit kunnen bevatten!',
        customServer: {
          title: 'Aangepaste updateserver',
          desc: 'Online-updates zoeken en downloaden vanaf een opgegeven server',
          invalidUrl:
            'Voer een geldige HTTP- of HTTPS-servermap in zonder queryparameters, fragment of latest.json.',
          loadFailed: 'De configuratie van de updateserver kon niet worden geladen.',
          saveFailed: 'De configuratie van de updateserver kon niet worden opgeslagen.',
          saved: 'De configuratie van de updateserver is opgeslagen.',
          save: 'Opslaan',
          confirmTitle: 'Een aangepaste updateserver gebruiken?',
          confirmDesc:
            'SHA-512 controleert alleen of het pakket overeenkomt met het manifest dat door deze server wordt verstrekt. Het bewijst niet dat het pakket een officiële NanoKVM-release is. Een defecte of kwaadwillende server kan het apparaat onbruikbaar maken, gegevensverlies veroorzaken of het systeem compromitteren.',
          confirm: 'Toch gebruiken',
          previewDisabled:
            'Preview-updates zijn niet beschikbaar zolang een aangepaste updateserver is ingeschakeld.'
        },
        offline: {
          title: 'Offline-updates',
          desc: 'Update via lokaal installatiepakket',
          upload: 'Uploaden',
          checksumPlaceholder: 'SHA-256-controlesom (optioneel)',
          invalidChecksum: 'De SHA-256-controlesom moet 64 hexadecimale tekens bevatten.',
          checksumMismatch: 'De SHA-256-verificatie is mislukt. Het pakket is mogelijk beschadigd.',
          invalidName: 'Ongeldig bestandsnaamformaat. Download de versie van GitHub-releases.',
          updateFailed: 'Update mislukt. Probeer het opnieuw.'
        }
      },
      account: {
        title: 'Account',
        webAccount: 'Web Account Naam',
        password: 'Wachtwoord',
        updateBtn: 'Update',
        logoutBtn: 'Afmelden',
        logoutDesc: 'Weet u zeker dat u wilt uitloggen?',
        okBtn: 'Ja',
        cancelBtn: 'Nee',
        role: 'Rol',
        roles: {
          admin: 'Beheerder',
          user: 'Gebruiker'
        },
        users: {
          title: 'Gebruikers',
          create: 'Gebruiker aanmaken',
          enabled: 'Ingeschakeld',
          disabled: 'Uitgeschakeld',
          deviceOwner: 'Apparaateigenaar',
          resetPassword: 'Wachtwoord opnieuw instellen',
          delete: 'Verwijderen',
          deleteConfirm: 'Deze gebruiker verwijderen en al zijn sessies intrekken?',
          created: 'Gebruiker aangemaakt',
          deleted: 'Gebruiker verwijderd',
          passwordUpdated: 'Wachtwoord bijgewerkt',
          loadFailed: 'Gebruikers konden niet worden geladen',
          saveFailed: 'Gebruiker kon niet worden opgeslagen',
          deleteFailed: 'Gebruiker kon niet worden verwijderd',
          editPermissions: 'Rechten',
          mcpLossTitle: 'MCP-toegang intrekken',
          mcpLossDesc:
            '{{name}} verliest MCP-toegang. De MCP-API-sleutel wordt door het hele apparaat gedeeld, dus een kopie blijft werken tot de sleutel opnieuw wordt gegenereerd. Opnieuw genereren verbreekt alle MCP-clients tot ze de nieuwe sleutel krijgen.',
          mcpLossRotate: 'MCP-API-sleutel opnieuw genereren',
          mcpLossKeep:
            'De huidige sleutel blijft geldig en wie een kopie heeft, kan nog steeds toetsenbord en muis bedienen. U kunt hem later opnieuw genereren in de MCP-instellingen.',
          mcpKeyRotated:
            'MCP-API-sleutel opnieuw gegenereerd. MCP-clients hebben de nieuwe sleutel nodig.'
        },
        permissions: {
          title: 'Rechten',
          editTitle: 'Rechten bewerken',
          save: 'Opslaan',
          saved: 'Opgeslagen',
          close: 'Sluiten',
          groupConsole: 'Console',
          groupTarget: 'Doelmachine',
          groupLibrary: 'Mediabibliotheek',
          groupHost: 'Dit apparaat',
          groupServices: 'Diensten',
          consoleView: 'Scherm bekijken',
          consoleControl: 'Toetsenbord en muis',
          power: 'Voeding en wekken',
          mediumAttach: 'Medium koppelen',
          libraryRead: 'Mediabibliotheek doorbladeren',
          libraryWrite: 'Mediabibliotheek beheren',
          terminal: 'Terminal en scripts',
          device: 'Apparaatinstellingen',
          network: 'Netwerkinstellingen',
          update: 'Systeemupdate',
          mcp: 'MCP-dienst',
          tailscale: 'Tailscale',
          ai: 'AI-assistent',
          effectConsoleView:
            'Toont het scherm van de doelmachine en stelt de videomodus, resolutie, framesnelheid en kwaliteit in die alle kijkers delen.',
          effectConsoleControl: 'Stuurt toetsenbord- en muisinvoer naar de doelmachine.',
          effectPower:
            'Zet de doelmachine aan, uit en herstart hem, en beheert de lijst met Wake-on-LAN-apparaten.',
          effectMediumAttach:
            'Koppelt en ontkoppelt media op de doelmachine en wisselt bestanden met hem uit via de gedeelde partitie.',
          effectLibraryRead: 'Toont en downloadt de images en de bestanden erin.',
          effectLibraryWrite: 'Uploadt, maakt en verwijdert images, en wijzigt de bestanden erin.',
          effectTerminal: 'Geeft een root-shell op dit apparaat, zonder de websessie ertussen.',
          effectDevice:
            'Maakt SSH mogelijk (ook root), herstart het apparaat, geeft de ruwe datapartitie aan de doelmachine en wijzigt OLED, HDMI, mDNS, geheugen en swap.',
          effectNetwork:
            'Wijzigt wifi, DNS en TLS, waardoor dit apparaat van het netwerk kan verdwijnen.',
          effectUpdate: 'Installeert firmware en applicatiepakketten.',
          effectMcp:
            'Geeft een apparaatbrede API-sleutel uit die toetsenbord, muis en schermafbeeldingen buiten de websessie bestuurt; een kopie blijft na intrekking werken tenzij de sleutel opnieuw wordt gegenereerd, wat wordt aangeboden bij het verwijderen van de toestemming.',
          effectTailscale: 'Voegt dit apparaat toe aan een VPN-mesh.',
          effectAi:
            'Bestuurt het apparaat via een lokale interface die de andere rechten niet beperken, dus dit staat gelijk aan volledige apparaatcontrole.',
          fullControlWarning: 'Deze rechten komen neer op volledige apparaatcontrole:',
          emptyWarning: 'Dit account heeft dan geen enkele functie en kan alleen inloggen.',
          impliedBy: 'Inbegrepen via {{name}}',
          grantCount_one: '{{count}} recht',
          grantCount: '{{count}} rechten',
          adminAll: 'Beheerders hebben alle rechten',
          catalogFailed:
            'De rechtenlijst kon niet worden geladen. Sluit dit venster en probeer het opnieuw.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Assistent',
      empty: 'Open het paneel en start een taak om te beginnen.',
      inputPlaceholder: 'Beschrijf wat u wilt dat de PicoClaw doet',
      newConversation: 'Nieuw gesprek',
      processing: 'Verwerken...',
      agent: {
        defaultTitle: 'Algemene assistent',
        defaultDescription: 'Algemene hulp bij chatten, zoeken en werkruimte.',
        kvmTitle: 'Bediening op afstand',
        kvmDescription: 'Bedien de externe host via NanoKVM.',
        switched: 'Agentrol gewijzigd',
        switchFailed: 'Kan agentrol niet wisselen'
      },
      send: 'Verzenden',
      cancel: 'Annuleren',
      status: {
        connecting: 'Verbinden met gateway...',
        connected: 'PicoClaw-sessie verbonden',
        disconnected: 'PicoClaw-sessie gesloten',
        stopped: 'Stopverzoek verzonden',
        runtimeStarted: 'PicoClaw runtime gestart',
        runtimeStartFailed: 'Kan PicoClaw runtime niet starten',
        runtimeStopped: 'PicoClaw runtime gestopt',
        runtimeStopFailed: 'Kan PicoClaw runtime niet stoppen',
        controlSwitchedToMCP: 'Bediening overgeschakeld naar de externe MCP-service'
      },
      connection: {
        runtime: {
          checking: 'Controleren',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime gereed',
          stopped: 'Runtime gestopt',
          blockedByMCP: 'Externe MCP-bediening is actief',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime niet beschikbaar',
          configError: 'Configuratiefout'
        },
        transport: {
          connecting: 'Verbinden',
          connected: 'Verbonden',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inactief',
          busy: 'Bezet'
        }
      },
      message: {
        toolAction: 'Actie',
        observation: 'Observatie',
        screenshot: 'Schermafbeelding'
      },
      overlay: {
        locked: 'PicoClaw bestuurt het apparaat. Handmatige invoer is gepauzeerd.'
      },
      control: {
        picoclaw: 'Apparaatbediening: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Apparaatbediening: externe MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Apparaatbediening: uit',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Bediening geven',
        release: 'Vrijgeven',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw-bediening gegeven',
        released: 'PicoClaw-bediening vrijgegeven',
        grantFailed: 'Kan PicoClaw-bediening niet geven',
        releaseFailed: 'Kan PicoClaw-bediening niet vrijgeven',
        grantConfirmTitle: 'Apparaatbediening overschakelen naar PicoClaw?',
        grantConfirmDesc: 'Schrijfacties van de externe MCP naar het apparaat worden onderbroken.'
      },
      install: {
        install: 'PicoClaw installeren',
        installing: 'PicoClaw installeren',
        success: 'PicoClaw is succesvol geïnstalleerd',
        failed: 'Kan PicoClaw niet installeren',
        uninstalling: 'Runtime verwijderen...',
        uninstalled: 'Runtime is succesvol verwijderd.',
        uninstallFailed: 'Verwijderen mislukt.',
        requiredTitle: 'PicoClaw is niet geïnstalleerd',
        requiredDescription: 'Installeer PicoClaw voordat u de runtime van PicoClaw start.',
        progressDescription: 'PicoClaw wordt gedownload en geïnstalleerd.',
        stages: {
          preparing: 'Voorbereiden',
          downloading: 'Downloaden',
          extracting: 'Uitpakken',
          verifying: 'Verifiëren',
          installing: 'Installeren',
          installed: 'Geïnstalleerd',
          install_timeout: 'Time-out',
          install_failed: 'Mislukt'
        }
      },
      model: {
        requiredTitle: 'Modelconfiguratie is vereist',
        requiredDescription: 'Configureer het PicoClaw-model voordat u PicoClaw chat gebruikt.',
        docsTitle: 'Configuratiehandleiding',
        docsDesc: 'Ondersteunde modellen en protocollen',
        menuLabel: 'Model configureren',
        modelIdentifier: 'Modelidentificatie',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API-sleutel',
        apiKeyPlaceholder: 'Voer de API-sleutel van het model in',
        save: 'Opslaan',
        saving: 'Opslaan',
        saved: 'Modelconfiguratie opgeslagen',
        saveFailed: 'Kan de modelconfiguratie niet opslaan',
        invalid: 'Model-ID, API Base URL en API-sleutel zijn vereist'
      },
      uninstall: {
        menuLabel: 'Verwijderen',
        confirmTitle: 'PicoClaw verwijderen',
        confirmContent:
          'Weet u zeker dat u PicoClaw wilt verwijderen? Hiermee worden het uitvoerbare bestand en alle configuratiebestanden verwijderd.',
        confirmOk: 'Verwijderen',
        confirmCancel: 'Annuleren'
      },
      history: {
        title: 'Geschiedenis',
        loading: 'Sessies laden...',
        emptyTitle: 'Nog geen geschiedenis',
        emptyDescription: 'Eerdere PicoClaw sessies verschijnen hier.',
        loadFailed: 'Kan de sessiegeschiedenis niet laden',
        deleteFailed: 'Kan sessie niet verwijderen',
        deleteConfirmTitle: 'Sessie verwijderen',
        deleteConfirmContent: 'Weet u zeker dat u "{{title}}" wilt verwijderen?',
        deleteConfirmOk: 'Verwijderen',
        deleteConfirmCancel: 'Annuleren',
        messageCount_one: '{{count}} bericht',
        messageCount_other: '{{count}} berichten',
        messageCount: '{{count}} berichten'
      },
      config: {
        startRuntime: 'Start PicoClaw',
        stopRuntime: 'Stop PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Bediening overschakelen naar PicoClaw?',
        enableConfirmDesc:
          'Bij het starten van PicoClaw wordt de externe MCP-service uitgeschakeld.',
        enableConfirmOk: 'PicoClaw starten',
        enableConfirmCancel: 'Annuleren',
        title: 'Start PicoClaw',
        description: 'Start de runtime om de PicoClaw assistent te gaan gebruiken.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Er is een probleem opgetreden',
      refresh: 'Vernieuwen'
    },
    fullscreen: {
      toggle: 'Volledig scherm schakelen'
    },
    menu: {
      collapse: 'Menu samenvouwen',
      expand: 'Menu uitvouwen'
    }
  }
};

export default nl;

const se = {
  translation: {
    head: {
      desktop: 'Fjärrskrivbord',
      login: 'Logga in',
      changePassword: 'Byt lösenord',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Avbildningar och fildelning'
    },
    auth: {
      login: 'Logga in',
      placeholderUsername: 'Användarnamn',
      placeholderPassword: 'Lösenord',
      placeholderPassword2: 'Vänligen ange lösenordet igen',
      noEmptyUsername: 'Användarnamn krävs',
      noEmptyPassword: 'Lösenord krävs',
      noAccount: 'Kunde inte hämta användarinformation, uppdatera sidan eller återställ lösenordet',
      invalidUser: 'Ogiltigt användarnamn eller lösenord',
      locked: 'För många inloggningar, försök igen senare',
      globalLocked: 'System under skydd, försök igen senare',
      error: 'Oväntat fel',
      changePassword: 'Byt lösenord',
      changePasswordDesc: 'För din enhets säkerhet, byt lösenord!',
      differentPassword: 'Lösenorden matchar inte',
      illegalUsername: 'Användarnamnet innehåller ogiltiga tecken',
      illegalPassword: 'Lösenordet innehåller ogiltiga tecken',
      forgetPassword: 'Glömt lösenord',
      ok: 'Ok',
      cancel: 'Avbryt',
      loginButtonText: 'Logga in',
      tips: {
        reset1: 'För att återställa lösenordet, håll in BOOT-knappen på NanoKVM i 10 sekunder.',
        reset2: 'För detaljerade steg, se detta dokument:',
        reset3: 'Standardkonto för webben:',
        reset4: 'Standardkonto för SSH:',
        change1: 'Observera att denna åtgärd ändrar följande lösenord:',
        change2: 'Webbinloggningslösenord',
        change3: 'Systemets root-lösenord (SSH-lösenord)',
        change4: 'För att återställa lösenordet, håll in BOOT-knappen på NanoKVM.'
      },
      placeholderCurrentPassword: 'Nuvarande lösenord',
      passwordLength: 'Lösenordet måste vara mellan 8 och 72 tecken',
      invalidCurrentPassword: 'Nuvarande lösenord är fel'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Konfigurera Wi-Fi för NanoKVM',
      success: 'Kontrollera nätverksstatusen för NanoKVM och besök den nya IP-adressen.',
      failed: 'Åtgärden misslyckades, försök igen.',
      invalidMode:
        'Det aktuella läget stöder inte nätverksinstallation. Gå till din enhet och aktivera Wi-Fi konfigurationsläge.',
      confirmBtn: 'Ok',
      finishBtn: 'Färdig',
      ap: {
        authTitle: 'Autentisering krävs',
        authDescription: 'Ange lösenordet AP för att fortsätta',
        authFailed: 'Ogiltigt AP lösenord',
        passPlaceholder: 'AP lösenord',
        verifyBtn: 'Verifiera'
      }
    },
    desktop: {
      readOnly: 'Endast visning',
      readOnlyTip:
        'Det här kontot kan inte skicka tangentbords- eller musindata till målmaskinen, så konsolen visar bara skärmen.'
    },
    noConsole: {
      title: 'Det här kontot har ingen konsolåtkomst',
      description:
        'Det har fått andra behörigheter. Öppna någon av sidorna det kan använda, eller be en administratör om konsolåtkomst.',
      nothing: 'Det här kontot har ännu inga behörigheter. Be en administratör att ge några.'
    },
    screen: {
      scale: 'Skala',
      title: 'Skärm',
      video: 'Videoläge',
      videoDirectTips: 'Aktivera HTTPS i "Inställningar > Enhet" för att använda detta läge',
      resolution: 'Upplösning',
      controlRegion: {
        title: 'Muskalibrering',
        description:
          'Använd den här inställningen när den styrda enheten använder en upplösning som inte är 16:9 och markören är feljusterad i sid- eller höjdled.',
        off: 'Av',
        auto: 'Automatisk',
        autoWarning: 'Kalibreringen kan misslyckas om användarprogrammet har en helsvart bakgrund.',
        manual: 'Manuell',
        selectedResolution: 'Valt områdesupplösning',
        unused: 'Används inte',
        originalResolution: 'Ursprunglig upplösning',
        selectResolution: 'Välj ursprunglig upplösning',
        addResolution: 'Lägg till anpassad upplösning',
        add: 'Lägg till',
        duplicateResolution: 'Den här upplösningen finns redan.',
        width: 'Bredd',
        height: 'Höjd',
        apply: 'Beräkna och tillämpa',
        invalidResolution: 'Ange en giltig ursprunglig upplösning när videon är klar.',
        select: 'Välj område',
        clear: 'Återställ automatiskt',
        saveFailed: 'Det gick inte att spara inmatningsområdet.',
        tooSmall: 'Det valda området är för litet.',
        previewUnavailable: 'Förhandsvisning är inte tillgänglig',
        clearConfirm: 'Återställa automatisk identifiering av svarta kanter?',
        dragHint: 'Dra för att välja området för fjärrskrivbordet',
        finish: 'Klar',
        confirm: 'Bekräfta',
        cancel: 'Avbryt'
      },
      auto: 'Automatisk',
      autoTips:
        'Skärmtear eller musförskjutning kan förekomma vid vissa upplösningar. Överväg att justera fjärrvärdens upplösning eller inaktivera automatiskt läge.',
      fps: 'FPS',
      customizeFps: 'Anpassa',
      quality: 'Kvalitet',
      qualityLossless: 'Förlustfri',
      qualityHigh: 'Hög',
      qualityMedium: 'Medel',
      qualityLow: 'Låg',
      frameDetect: 'Ramdetection',
      frameDetectTip:
        'Beräkna skillnaden mellan ramar. Sluta skicka videoström när inga förändringar upptäcks på fjärrvärdens skärm.',
      resetHdmi: 'Återställ HDMI',
      mixedH264: {
        title: 'H.264-strömningskonflikt',
        description:
          'H.264 Direct och H.264 WebRTC används samtidigt. Detta kan orsaka skärmrivningar eller skadad video. Använd endast ett H.264-läge.'
      },
      webrtcConnectionFailed: {
        title: 'WebRTC-anslutningen misslyckades',
        description: 'Kontrollera nätverksanslutningen eller byt videoläge.'
      },
      captureStatus: {
        hdmiError: 'HDMI-skärmfel',
        unsupportedResolution: 'Den aktuella upplösningen stöds inte',
        retrieving: 'Hämtar skärmen...',
        changingResolution: 'Byter upplösning...',
        updateFailed: 'Skärmen kan inte uppdateras just nu',
        videoError: 'Videovisningsfel',
        noHdmi: 'Ingen HDMI-signal upptäcktes',
        unavailable: 'Skärmen kan inte visas just nu'
      }
    },
    keyboard: {
      title: 'Tangentbord',
      paste: 'Klistra in',
      tips: 'Endast standardbokstäver och symboler på tangentbordet stöds',
      placeholder: 'Ange text',
      submit: 'Skicka',
      virtual: 'Tangentbord',
      readClipboard: 'Läs från Urklipp',
      clipboardPermissionDenied:
        'Behörighet till Urklipp nekad. Vänligen tillåt åtkomst till Urklipp i din webbläsare.',
      clipboardReadError: 'Misslyckades med att läsa Urklipp',
      dropdownEnglish: 'Engelska',
      dropdownGerman: 'Tyska',
      dropdownFrench: 'Franska',
      dropdownRussian: 'ryska',
      dropdownSpanish: 'Spanska',
      shortcut: {
        title: 'Genvägar',
        custom: 'Anpassad',
        capture: 'Klicka här för att fånga genväg',
        clear: 'Rensa',
        save: 'Spara',
        captureTips:
          'Att fånga systemtangenter (som Windows-tangenten) kräver helskärmsbehörighet.',
        enterFullScreen: 'Växla helskärmsläge.'
      },
      leaderKey: {
        title: 'Leader-tangent',
        desc: 'Gå förbi webbläsarbegränsningar och skicka systemgenvägar direkt till fjärrvärden.',
        howToUse: 'Hur man använder',
        simultaneous: {
          title: 'Samtidigt läge',
          desc1: 'Håll ned Leader-tangenten och tryck sedan på genvägen.',
          desc2: 'Intuitivt, men kan komma i konflikt med systemgenvägar.'
        },
        sequential: {
          title: 'Sekventiellt läge',
          desc1:
            'Tryck på Leader-tangenten → tryck på genvägen i följd → tryck på Leader-tangenten igen.',
          desc2: 'Kräver fler steg, men undviker helt systemkonflikter.'
        },
        enable: 'Aktivera Leader-tangent',
        tip: 'När den tilldelas som Leader-tangent fungerar denna tangent endast som genvägsutlösare och förlorar sitt standardbeteende.',
        placeholder: 'Tryck på Leader-tangenten',
        shiftRight: 'Höger Shift',
        ctrlRight: 'Höger Ctrl',
        metaRight: 'Höger Win',
        submit: 'Skicka',
        recorder: {
          rec: 'REC',
          activate: 'Aktivera tangenter',
          input: 'Vänligen tryck på genvägen...'
        }
      }
    },
    mouse: {
      title: 'Mus',
      cursor: 'Markörstil',
      default: 'Standardmarkör',
      pointer: 'Pekmarkör',
      cell: 'Cellmarkör',
      text: 'Textmarkör',
      grab: 'Greppmarkör',
      hide: 'Dölj markör',
      mode: 'Musläge',
      absolute: 'Absolut läge',
      relative: 'Relativt läge',
      direction: 'Rullhjulsriktning',
      scrollUp: 'Scrolla uppåt',
      scrollDown: 'Scrolla ner',
      speed: 'Rullhjulshastighet',
      fast: 'Snabb',
      slow: 'Långsam',
      requestPointer: 'Använder relativt läge. Klicka på skrivbordet för att få muspekaren.',
      resetHid: 'Återställ HID',
      hidOnly: {
        title: 'Endast HID-läge',
        desc: 'Om din mus och ditt tangentbord slutar svara och återställning av HID inte hjälper, kan det bero på kompatibilitetsproblem mellan NanoKVM och enheten. Prova att aktivera Endast-HID-läge för bättre kompatibilitet.',
        tip1: 'Aktivering av Endast-HID-läge avmonterar den virtuella U-disken och nätverket',
        tip2: 'I Endast-HID-läge är avbildningsmontering inaktiverat',
        tip3: 'NanoKVM kommer automatiskt att starta om efter lägesbyte',
        enable: 'Aktivera Endast-HID-läge',
        disable: 'Inaktivera Endast-HID-läge'
      }
    },
    storage: {
      cards: {
        mount: 'Diskmontering',
        share: 'Fildelning'
      },
      close: 'Stäng',
      title: 'Avbildningar och fildelning',
      empty:
        'Inga avbildningar än. Ladda upp en ISO eller IMG, eller kopiera en till disken från måldatorn.',
      notAttached: 'Inget monterat',
      attached: 'Monterat: {{name}}',
      eject: 'Mata ut',
      mount: 'Montera',
      mountMode: 'Monteringsläge',
      mountModeDisk: 'Massminne',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Öppna filhanteraren',
      refresh: 'Uppdatera',
      delete: 'Ta bort',
      deleteTitle: 'Ta bort medium',
      deleteConfirm: 'Ta bort {{name}}? Filerna i den går förlorade.',
      downloadImage: 'Hämta avbildningen',
      typePartition: 'Delade filer',
      volumeLabel: 'Flyttbar disk',
      groups: {
        share: 'Fildelning',
        images: 'Avbildningar'
      },
      failed: 'Åtgärden misslyckades',
      hidOnly: 'Endast HID-läge: den virtuella disken är inte tillgänglig',
      disabled: 'Den virtuella disken är avstängd (Inställningar - Enhet)',
      force: {
        title: 'Ta tillbaka mediet med tvång?',
        desc: 'Måldatorn använder fortfarande mediet. Att ta tillbaka det räknar upp USB-enheten på nytt och kan förlora allt den ännu inte har skrivit till disken.',
        menuHint:
          'Måldatorn använder mediet. Öppna filhanteraren för att ta tillbaka det med tvång.'
      },
      tips: {
        title: 'Hur man laddar upp',
        usb1: 'Anslut NanoKVM till din dator via USB.',
        usb2: 'Montera de delade filerna i masslagringsläge på den här sidan.',
        usb3: 'Öppna den virtuella disken på din dator och kopiera avbildningsfilen till rotkatalogen.',
        usb4: 'Mata ut disken när kopieringen är klar: avbilden visas då i listan.',
        scp1: 'Säkerställ att NanoKVM och din dator är på samma lokala nätverk.',
        scp2: 'Öppna en terminal på din dator och använd SCP-kommandot för att ladda upp avbildningen till /data på NanoKVM.',
        scp3: 'Exempel: scp din-avbildningssökväg root@din-nanokvm-ip:/data',
        tfCard: 'TF-kort',
        tf1: 'Denna metod stöds på Linux-system',
        tf2: 'Ta ut TF-kortet från NanoKVM (för FULL-versionen, öppna chassit först).',
        tf3: 'Sätt in TF-kortet i en kortläsare och anslut till din dator.',
        tf4: 'Kopiera avbildningsfilen till /data på TF-kortet.',
        tf5: 'Sätt in TF-kortet i NanoKVM.'
      },
      job: {
        running: 'Arbetar med {{name}}'
      },
      enableDisk: {
        title: 'Aktivera den virtuella disken?',
        desc: 'För att montera ett medium krävs den virtuella disken, som är avstängd just nu. Aktivera den? Måldatorns tangentbord och mus kopplas från ett ögonblick.',
        menuHint: 'Den virtuella disken är avstängd. Aktivera den under Inställningar - Enhet.',
        askDevice:
          'Den virtuella disken är avstängd. Ett konto med enhetsbehörighet måste aktivera den först.'
      },
      add: {
        title: 'Lägg till medium',
        upload: 'Ladda upp en ISO eller IMG',
        fromUrl: 'Hämta från en URL',
        url: 'URL till avbildningen',
        urlRequired: 'Ange en URL',
        onlyImages: 'Bara .iso- och .img-filer kan monteras',
        dropHint: 'Dra en ISO eller IMG hit, eller klicka för att välja en fil',
        cdromOnlyIso: 'En CD-ROM kan bara innehålla en ISO 9660-avbildning',
        uploadFailed: 'Uppladdningen misslyckades',
        downloadFailed: 'Nedladdningen misslyckades',
        uploading: 'Laddar upp {{name}}',
        downloading: 'Laddar ner {{name}}',
        done: '{{name}} är klar',
        checksumFailed: 'Avbilden matchar inte SHA-256-kontrollsumman.',
        blocked:
          'Måldatorn använder disken. Mata ut den virtuella USB-enheten säkert på måldatorn och stäng sedan av reglaget Virtuell disk under Inställningar > Enhet.',
        copyHint:
          'Du kan också kopiera en avbildning till datapartitionen via SCP, eller från måldatorn.'
      },
      files: {
        selectMedium: 'Välj ett medium för att visa filerna på det.',
        reasonAttached: 'Mediet är kopplat till måldatorn.',
        reasonAttachedHint:
          'Mata ut det först: måldatorn måste släppa disken innan filerna kan läsas.',
        reasonNotBrowsable: 'Mediet innehåller ett filsystem som filhanteraren inte kan öppna.',
        reasonNoLoop: 'Enheten kan inte montera diskavbildningar (inget loop-stöd).',
        reasonISOImage:
          'En ISO 9660-avbildning kan inte bläddras här. Den kan fortfarande monteras på måldatorn.',
        empty: 'Mappen är tom',
        noMatch: 'Inga filer matchar sökningen.',
        free: '{{size}} ledigt',
        search: 'Sök i mappen',
        sort: {
          name: 'Namn',
          size: 'Storlek',
          type: 'Typ',
          asc: 'Stigande',
          desc: 'Fallande',
          modified: 'Ändrad'
        },
        upload: 'Ladda upp en fil till mediet',
        deleteFolderTitle: 'Ta bort mapp',
        deleteFolderConfirm: 'Ta bort mappen {{name}} och allt innehåll? Detta kan inte ångras.',
        uploading: 'Laddar upp…',
        uploadFailed: 'Uppladdningen misslyckades',
        exists: '{{name}} finns redan',
        download: 'Hämta',
        delete: 'Ta bort',
        deleteTitle: 'Ta bort fil',
        deleteConfirm: 'Ta bort {{name}} från mediet?',
        folder: 'Mapp',
        itemCount: '{{count}} objekt',
        up: 'Upp en nivå',
        uploadButton: 'Ladda upp fil',
        uploadFolder: 'Ladda upp mapp',
        newFolder: 'Ny mapp',
        newFolderPlaceholder: 'Mappnamn',
        create: 'Skapa',
        dropHint: 'Dra filer hit för att ladda upp dem till den aktuella mappen',
        view: {
          list: 'Listvy',
          grid: 'Rutnätsvy'
        }
      },
      yes: 'Ja',
      no: 'Nej'
    },
    script: {
      title: 'Skript',
      upload: 'Ladda upp',
      run: 'Kör',
      runBackground: 'Kör i bakgrunden',
      runFailed: 'Körning misslyckades',
      attention: 'Observera',
      delDesc: 'Är du säker på att du vill ta bort denna fil?',
      confirm: 'Ja',
      cancel: 'Nej',
      delete: 'Ta bort',
      close: 'Stäng'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'NanoKVM Terminal',
      serial: 'Serieport-terminal',
      serialPort: 'Serieport',
      serialPortPlaceholder: 'Ange serieport',
      baudrate: 'Baudhastighet',
      parity: 'Paritet',
      parityNone: 'Ingen',
      parityEven: 'Jämn',
      parityOdd: 'Udda',
      flowControl: 'Flödeskontroll',
      flowControlNone: 'Ingen',
      flowControlSoft: 'Programvara',
      flowControlHard: 'Hårdvara',
      dataBits: 'Databitar',
      stopBits: 'Stoppbitar',
      confirm: 'Ok',
      sessionUnavailable: 'Den här terminalsessionen har avslutats eller finns inte',
      sessionLimit: 'Gränsen för terminalsessioner har nåtts',
      sessionLimitHint: 'Stäng en befintlig terminalsession innan du öppnar en ny.',
      newTerminal: 'Öppna en ny terminal',
      selectSession: 'Välj en terminalsession',
      newSession: 'Ny session',
      noSessions: 'Inga tidigare sessioner',
      reuseHint: 'Återanvändning av en ansluten session tar över den från dess sida.',
      takenOver: 'Den här terminalsessionen öppnades på en annan sida',
      takenOverHint: 'En session kan bara användas av en sida åt gången.',
      unresponsive: 'Terminalen svarar inte',
      lastResponse: 'Terminalen svarade senast {{time}} (för {{seconds}} sekunder sedan)',
      reconnect: 'Återanslut',
      refreshPage: 'Uppdatera sidan',
      closedRemotely: 'Den här terminalsessionen stängdes från inställningssidan',
      closedRemotelyHint: 'Sessionen stängdes på distans. Öppna en ny terminal för att fortsätta.',
      sessionEnded: 'Terminalsessionen har avslutats',
      sessionEndedHint: 'Sessionen avslutades på enheten. Öppna en ny terminal för att fortsätta.',
      remoteClosed: 'Frånkopplad av fjärrenheten',
      remoteClosedHint:
        'Anslutningen stängdes på distans. Återanslut eller öppna en ny terminal för att fortsätta.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Skickar kommando...',
      sent: 'Kommando skickat',
      input: 'Ange MAC-adress',
      ok: 'Ok'
    },
    download: {
      disabled:
        'Datapartitionen är skrivskyddad medan måldatorn använder den: nya avbildningar kan inte skrivas, men befintliga filer går fortfarande att hämta.',
      sha256: 'SHA-256 (valfrie)',
      sha256Placeholder: 'Skriv inn en SHA-256-kontrollsum på 64 tegn',
      invalidSHA256: 'SHA-256 må være en heksadesimal streng på 64 tegn',
      cancel: 'Avbryt',
      cancelFailed: 'Kunne ikke avbryte nedlastingen'
    },
    power: {
      title: 'Ström',
      showConfirm: 'Bekräftelse',
      showConfirmTip: 'Strömätgärder kräver extra bekräftelse',
      reset: 'Starta om',
      power: 'Ström',
      powerShort: 'Ström (kort tryck)',
      powerLong: 'Ström (långt tryck)',
      resetConfirm: 'Utföra omstart?',
      powerConfirm: 'Utföra strömåtgärd?',
      okBtn: 'Ja',
      cancelBtn: 'Nej'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Ange maximalt antal sessioner; 0 betyder obegränsat.',
        sessionLimit: 'Gräns för terminalsessioner',
        maxSessions: 'Maximalt antal sessioner',
        sessionsUnit: 'sessioner',
        saveSessionLimit: 'Spara',
        sessionLimitSaved: 'Gränsen för terminalsessioner har sparats',
        title: 'Terminal',
        description:
          'Hantera webbterminaler som öppnats från valfri sida eller webbläsare. När en session stängs kopplas dess terminalsida från omedelbart.',
        refresh: 'Uppdatera',
        empty: 'Ingen terminalsession är öppen just nu',
        shell: 'NanoKVM-terminal',
        serial: 'Serieterminal',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Stäng',
        closeTitle: 'Stäng den här terminalen?',
        closeDesc: 'Terminalsidan kopplas från omedelbart.',
        closeOk: 'Stäng',
        closeCancel: 'Avbryt',
        failed: 'Åtgärden misslyckades',
        startedAt: 'Session startad {{time}} (för {{duration}} sedan)',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} h {{minutes}} min',
        reconnect: 'Återanslut',
        attached: 'Ansluten',
        detached: 'Frånkopplad',
        reconnectTitle: 'Ta över den här terminalen?',
        reconnectDesc:
          'Den här sessionen är ansluten på en annan sida. Återanslutning kopplar från den sidan.',
        reconnectOk: 'Återanslut',
        reconnectCancel: 'Avbryt',
        rename: 'Byt namn',
        renameTitle: 'Byt namn på terminal',
        renamePlaceholder: 'Lämna tomt för att använda standardnamnet',
        renameOk: 'Spara',
        renameCancel: 'Avbryt'
      },
      title: 'Inställningar',
      mcp: {
        title: 'MCP-tjänst',
        service: 'MCP-fjärrstyrning',
        serviceDesc:
          'Tillåt betrodda MCP-klienter att styra tangentbord och mus och ta skärmbilder',
        securityWarning:
          'Alla som har denna API-nyckel kan styra fjärrvärden och se dess skärm. Använd HTTPS och aktivera tjänsten endast i betrodda nätverk.',
        endpoint: 'Slutpunkt',
        apiKey: 'API-nyckel',
        regenerateConfirmTitle: 'Generera om MCP API-nyckeln?',
        regenerateConfirmDesc: 'Den aktuella nyckeln slutar omedelbart att fungera.',
        enableConfirmTitle: 'Aktivera extern MCP-styrning?',
        enableConfirmDesc:
          'Om MCP aktiveras stoppas PicoClaw och alla aktiva PicoClaw-sessioner stängs.',
        failed: 'MCP-åtgärden misslyckades',
        copyFailed: 'Kopiering misslyckades. Kopiera manuellt.',
        okBtn: 'Bekräfta',
        cancelBtn: 'Avbryt'
      },
      about: {
        title: 'Om NanoKVM',
        information: 'Information',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Applikationsversion',
        applicationTip: 'NanoKVM webbapplikationsversion',
        image: 'Systemversion',
        imageTip: 'NanoKVM systemavbildningsversion',
        deviceKey: 'Enhetsnyckel',
        community: 'Community',
        hostname: 'Värdnamn',
        hostnameUpdated: 'Värdnamn uppdaterat. Starta om för att tillämpa.',
        ipType: {
          Wired: 'Trådbundet',
          Wireless: 'Trådlöst',
          Other: 'Annat'
        }
      },
      appearance: {
        title: 'Utseende',
        display: 'Visning',
        language: 'Språk',
        languageDesc: 'Välj språk för gränssnittet',
        webTitle: 'Webbtitel',
        webTitleDesc: 'Anpassa webbsidans titel',
        menuBar: {
          title: 'Menyrad',
          mode: 'Visningsläge',
          modeDesc: 'Visa menyraden på skärmen',
          modeOff: 'Av',
          modeAuto: 'Dölj automatiskt',
          modeAlways: 'Alltid synlig',
          keyboardLedStatus: 'Indikatorer för tangentbordslås',
          keyboardLedStatusDesc:
            'Visa Num Lock-, Caps Lock- och Scroll Lock-status för fjärrdatorn',
          icons: 'Undermenyikoner',
          iconsDesc: 'Visa undermenyikoner i menyraden'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Status för lås på fjärrtangentbord',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'På',
        off: 'Av',
        unknown: 'Okänd'
      },
      device: {
        title: 'Enhet',
        oled: {
          title: 'OLED',
          description: 'Stäng av OLED-skärmen efter',
          0: 'Aldrig',
          15: '15 sek',
          30: '30 sek',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 timme'
        },
        ssh: {
          description: 'Aktivera SSH-fjärråtkomst',
          tip: 'Ställ in ett starkt lösenord innan du aktiverar (Konto - Byt lösenord)'
        },
        advanced: 'Avancerade inställningar',
        swap: {
          title: 'Swap',
          disable: 'Inaktivera',
          description: 'Ange swap-filens storlek',
          tip: 'Aktivering av denna funktion kan förkorta livslängden på ditt SD-kort!'
        },
        mouseJiggler: {
          title: 'Musvickare',
          description: 'Förhindra att fjärrvärden går i viloläge',
          disable: 'Inaktivera',
          absolute: 'Absolut läge',
          relative: 'Relativt läge'
        },
        mdns: {
          description: 'Aktivera mDNS-upptäckningstjänst',
          tip: 'Stäng av om det inte behövs'
        },
        hdmi: {
          description: 'Aktivera HDMI/monitorutgång',
          idleTimeoutTitle: 'Tidsgräns för inaktiv inspelning',
          idleTimeoutDescription:
            'Stoppa HDMI-inspelning efter att det inte har funnits aktiva tittare i',
          minutes: 'min'
        },
        autostart: {
          title: 'Autostart skriptinställningar',
          description: 'Hantera skript som körs automatiskt vid systemstart',
          new: 'Nytt',
          deleteConfirm: 'Är du säker på att du vill ta bort denna fil?',
          yes: 'Ja',
          no: 'Nej',
          scriptName: 'Autostart skriptnamn',
          scriptContent: 'Autostart skriptinnehåll',
          settings: 'Inställningar'
        },
        hidOnly: 'Endast-HID-läge',
        hidOnlyDesc: 'Sluta emulera virtuella enheter, behåll bara grundläggande HID kontroll',
        disk: 'Virtuell disk',
        diskDesc: 'Montera virtuell U-disk på fjärrvärden',
        network: 'Virtuellt nätverk',
        networkDesc: 'Montera virtuell nätverkskort på fjärrvärden',
        reboot: 'Starta om',
        rebootDesc: 'Är du säker på att du vill starta om NanoKVM?',
        okBtn: 'Ja',
        cancelBtn: 'Nej',
        diskLocked: 'Avstängd medan en avbildning är monterad (aktivering avbryter monteringen)',
        diskCancelMount:
          'Att aktivera den virtuella disken avbryter den monterade avbildningen och avbryter en pågående nedladdning eller uppladdning. Fortsätta?',
        diskBreakDownload:
          'Att aktivera den virtuella disken avbryter nedladdningen av avbildningar. Fortsätta?',
        attention: 'Observera',
        updateFailed: 'Det gick inte att uppdatera den virtuella enheten'
      },
      network: {
        title: 'Nätverk',
        wifi: {
          title: 'Wi-Fi',
          description: 'Konfigurera Wi-Fi',
          apMode: 'AP-läge är aktiverat, anslut till Wi-Fi genom att skanna QR-koden',
          connect: 'Anslut Wi-Fi',
          connectDesc1: 'Ange nätverkets SSID och lösenord',
          connectDesc2: 'Ange lösenordet för att ansluta till detta nätverk',
          disconnect: 'Är du säker på att du vill koppla från nätverket?',
          failed: 'Anslutningen misslyckades, försök igen.',
          ssid: 'Namn',
          password: 'Lösenord',
          joinBtn: 'Anslut',
          confirmBtn: 'OK',
          cancelBtn: 'Avbryt'
        },
        tls: {
          description: 'Aktivera HTTPS-protokoll',
          tip: 'Observera: Användning av HTTPS kan öka fördröjningen, särskilt med MJPEG-läge.'
        },
        dns: {
          title: 'DNS',
          description: 'Konfigurera DNS-servrar för NanoKVM',
          mode: 'Läge',
          dhcp: 'DHCP',
          manual: 'Manuell',
          add: 'Lägg till DNS',
          save: 'Spara',
          invalid: 'Ange en giltig IP-adress',
          noDhcp: 'Ingen DHCP-DNS är tillgänglig just nu',
          saved: 'DNS-inställningar sparade',
          saveFailed: 'Det gick inte att spara DNS-inställningar',
          unsaved: 'Osparade ändringar',
          maxServers: 'Maximalt {{count}} DNS-servrar tillåtna',
          dnsServers: 'DNS-servrar',
          dhcpServersDescription: 'DNS-servrar hämtas automatiskt från DHCP',
          manualServersDescription: 'DNS-servrar kan redigeras manuellt',
          networkDetails: 'Nätverksdetaljer',
          interface: 'Gränssnitt',
          ipAddress: 'IP-adress',
          subnetMask: 'Subnätmask',
          router: 'Router',
          none: 'Ingen'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Minnesoptimering',
          tip: 'När minnesanvändningen överskrider gränsen utförs aggressivare skräpsamling för att frigöra minne. Rekommenderas att sättas till 75 MB om du använder Tailscale. Omstart krävs för att det ska gälla.'
        },
        swap: {
          title: 'Byt minne',
          tip: 'Om problemen kvarstår efter att du har aktiverat minnesoptimering, försök att aktivera utbyte av minne. Detta ställer in växlingsfilens storlek till 256MB som standard, vilket kan justeras i "Inställningar > Enhet".'
        },
        restart: 'Starta om Tailscale?',
        stop: 'Stoppa Tailscale?',
        stopDesc: 'Logga ut från Tailscale och inaktivera autostart vid uppstart.',
        loading: 'Laddar...',
        notInstall: 'Tailscale hittades inte! Installera först.',
        install: 'Installera',
        installing: 'Installerar',
        failed: 'Installationen misslyckades',
        retry: 'Uppdatera sidan och försök igen. Eller installera manuellt',
        download: 'Ladda ner',
        package: 'installationspaketet',
        unzip: 'och packa upp det',
        upTailscale: 'Ladda upp tailscale till NanoKVM-katalogen /usr/bin/',
        upTailscaled: 'Ladda upp tailscaled till NanoKVM-katalogen /usr/sbin/',
        refresh: 'Uppdatera sidan',
        notRunning: 'Tailscale körs inte. Starta den för att fortsätta.',
        run: 'Start',
        notLogin: 'Enheten är ännu inte bunden. Logga in och bind enheten till ditt konto.',
        urlPeriod: 'Denna URL är giltig i 10 minuter',
        login: 'Logga in',
        loginSuccess: 'Inloggning lyckades',
        enable: 'Aktivera Tailscale',
        deviceName: 'Enhetsnamn',
        deviceIP: 'Enhets-IP',
        account: 'Konto',
        logout: 'Logga ut',
        logoutDesc: 'Är du säker på att du vill logga ut?',
        uninstall: 'Avinstallera Tailscale',
        uninstallDesc: 'Är du säker på att du vill avinstallera Tailscale?',
        okBtn: 'Ja',
        cancelBtn: 'Nej'
      },
      update: {
        title: 'Sök efter uppdateringar',
        queryFailed: 'Kunde inte hämta version',
        updateFailed: 'Uppdatering misslyckades. Försök igen.',
        isLatest: 'Du har redan den senaste versionen.',
        available: 'En uppdatering finns tillgänglig. Vill du uppdatera nu?',
        updating: 'Uppdatering påbörjad. Vänta...',
        confirm: 'Bekräfta',
        cancel: 'Avbryt',
        preview: 'Förhandsvisning av uppdateringar',
        previewDesc: 'Få tidig tillgång till nya funktioner och förbättringar',
        previewTip:
          'Observera att förhandsversioner kan innehålla buggar eller ofullständig funktionalitet!',
        customServer: {
          title: 'Anpassad uppdateringsserver',
          desc: 'Sök efter och hämta onlineuppdateringar från en angiven server',
          invalidUrl:
            'Ange en giltig HTTP- eller HTTPS-serverkatalog utan frågesträng, fragment eller latest.json.',
          loadFailed: 'Det gick inte att läsa in uppdateringsserverns konfiguration.',
          saveFailed: 'Det gick inte att spara uppdateringsserverns konfiguration.',
          saved: 'Uppdateringsserverns konfiguration har sparats.',
          save: 'Spara',
          confirmTitle: 'Vill du använda en anpassad uppdateringsserver?',
          confirmDesc:
            'SHA-512 kontrollerar endast att paketet överensstämmer med manifestet från den här servern. Det bevisar inte att paketet är en officiell NanoKVM-utgåva. En felaktig eller skadlig server kan göra enheten obrukbar, orsaka dataförlust eller äventyra systemets säkerhet.',
          confirm: 'Använd ändå',
          previewDisabled:
            'Förhandsuppdateringar är inte tillgängliga när en anpassad uppdateringsserver är aktiverad.'
        },
        offline: {
          title: 'Offlineuppdateringar',
          desc: 'Uppdatera genom lokalt installationspaket',
          upload: 'Ladda upp',
          checksumPlaceholder: 'SHA-256-kontrollsumma (valfri)',
          invalidChecksum: 'SHA-256-kontrollsumman måste innehålla 64 hexadecimala tecken.',
          checksumMismatch: 'SHA-256-verifieringen misslyckades. Paketet kan vara skadat.',
          invalidName: 'Ogiltigt filnamnsformat. Ladda ner från GitHub-versioner.',
          updateFailed: 'Uppdatering misslyckades. Försök igen.'
        }
      },
      account: {
        title: 'Konto',
        webAccount: 'Webbkonto-namn',
        password: 'Lösenord',
        updateBtn: 'Byt',
        logoutBtn: 'Logga ut',
        logoutDesc: 'Är du säker på att du vill logga ut?',
        okBtn: 'Ja',
        cancelBtn: 'Nej',
        role: 'Roll',
        roles: {
          admin: 'Administratör',
          user: 'Användare'
        },
        users: {
          title: 'Användare',
          create: 'Skapa användare',
          enabled: 'Aktiverad',
          disabled: 'Inaktiverad',
          deviceOwner: 'Enhetens ägare',
          resetPassword: 'Återställ lösenord',
          delete: 'Ta bort',
          deleteConfirm: 'Ta bort användaren och återkalla alla dess sessioner?',
          created: 'Användare skapad',
          deleted: 'Användare borttagen',
          passwordUpdated: 'Lösenordet uppdaterat',
          loadFailed: 'Kunde inte läsa in användare',
          saveFailed: 'Kunde inte spara användaren',
          deleteFailed: 'Kunde inte ta bort användaren',
          editPermissions: 'Behörigheter',
          mcpLossTitle: 'Ta bort MCP-åtkomst',
          mcpLossDesc:
            '{{name}} förlorar MCP-åtkomst. MCP-API-nyckeln delas av hela enheten, så en kopia fungerar tills nyckeln skapas på nytt. Att skapa den på nytt kopplar från alla MCP-klienter tills de får den nya nyckeln.',
          mcpLossRotate: 'Skapa ny MCP-API-nyckel',
          mcpLossKeep:
            'Den nuvarande nyckeln förblir giltig, och den som har en kopia kan fortfarande styra tangentbord och mus. Du kan skapa en ny senare i MCP-inställningarna.',
          mcpKeyRotated: 'Ny MCP-API-nyckel skapad. MCP-klienter behöver den nya nyckeln.'
        },
        permissions: {
          title: 'Behörigheter',
          editTitle: 'Redigera behörigheter',
          save: 'Spara',
          saved: 'Sparat',
          close: 'Stäng',
          groupConsole: 'Konsol',
          groupTarget: 'Målmaskin',
          groupLibrary: 'Mediabibliotek',
          groupHost: 'Den här enheten',
          groupServices: 'Tjänster',
          consoleView: 'Se skärmen',
          consoleControl: 'Tangentbord och mus',
          power: 'Ström och väckning',
          mediumAttach: 'Anslut en media',
          libraryRead: 'Bläddra i biblioteket',
          libraryWrite: 'Hantera biblioteket',
          terminal: 'Terminal och skript',
          device: 'Enhetsinställningar',
          network: 'Nätverksinställningar',
          update: 'Systemuppdatering',
          mcp: 'MCP-tjänst',
          tailscale: 'Tailscale',
          ai: 'AI-assistent',
          effectConsoleView:
            'Visar målmaskinens skärm och anger videoläge, upplösning, bildfrekvens och kvalitet som alla tittare delar.',
          effectConsoleControl: 'Skickar tangentbords- och musinmatning till målmaskinen.',
          effectPower:
            'Slår på, stänger av och startar om målmaskinen samt hanterar listan med Wake-on-LAN-enheter.',
          effectMediumAttach:
            'Monterar och matar ut media på målmaskinen och utbyter filer med den via den delade partitionen.',
          effectLibraryRead: 'Listar och hämtar avbildningarna och filerna i dem.',
          effectLibraryWrite:
            'Laddar upp, skapar och tar bort avbildningar och ändrar filerna i dem.',
          effectTerminal: 'Ger ett root-skal på den här enheten, utan webbsessionen emellan.',
          effectDevice:
            'Gör det möjligt att slå på SSH (också root), starta om enheten, lämna den råa datapartitionen till målmaskinen och ändra OLED, HDMI, mDNS, minne och swap.',
          effectNetwork:
            'Ändrar Wi-Fi, DNS och TLS, vilket kan koppla bort den här enheten från nätet.',
          effectUpdate: 'Installerar firmware och programpaket.',
          effectMcp:
            'Utfärdar en API-nyckel för hela enheten som styr tangentbord, mus och skärmbilder utanför webbsessionen; en kopia fungerar även efter att behörigheten tagits bort om inte nyckeln skapas på nytt, vilket erbjuds när behörigheten tas bort.',
          effectTailscale: 'Ansluter den här enheten till ett VPN-nät.',
          effectAi:
            'Styr enheten via ett lokalt gränssnitt som de övriga behörigheterna inte begränsar, så det motsvarar full kontroll över enheten.',
          fullControlWarning: 'Dessa behörigheter motsvarar full kontroll över enheten:',
          emptyWarning: 'Det här kontot får inga funktioner alls och kan bara logga in.',
          impliedBy: 'Ingår via {{name}}',
          grantCount_one: '{{count}} behörighet',
          grantCount: '{{count}} behörigheter',
          adminAll: 'Administratörer har alla behörigheter',
          catalogFailed: 'Behörighetslistan kunde inte läsas in. Stäng dialogen och försök igen.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Assistent',
      empty: 'Öppna panelen och starta en uppgift för att börja.',
      inputPlaceholder: 'Beskriv vad du vill att PicoClaw ska göra',
      newConversation: 'Ny konversation',
      processing: 'Bearbetar...',
      agent: {
        defaultTitle: 'Allmän assistent',
        defaultDescription: 'Allmän hjälp för chatt, sökning och arbetsyta.',
        kvmTitle: 'Fjärrstyrning',
        kvmDescription: 'Manövrera fjärrvärden genom NanoKVM.',
        switched: 'Agentroll bytte',
        switchFailed: 'Det gick inte att byta agentroll'
      },
      send: 'Skicka',
      cancel: 'Avbryt',
      status: {
        connecting: 'Ansluter till gateway...',
        connected: 'PicoClaw-session ansluten',
        disconnected: 'PicoClaw-session frånkopplad',
        stopped: 'Stoppbegäran har skickats',
        runtimeStarted: 'PicoClaw runtime startad',
        runtimeStartFailed: 'Det gick inte att starta PicoClaw runtime',
        runtimeStopped: 'PicoClaw runtime stoppad',
        runtimeStopFailed: 'Det gick inte att stoppa PicoClaw runtime',
        controlSwitchedToMCP: 'Styrningen har växlats till den externa MCP-tjänsten'
      },
      connection: {
        runtime: {
          checking: 'Kontrollerar',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime klar',
          stopped: 'Runtime stoppad',
          blockedByMCP: 'Extern MCP-styrning är aktiv',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime inte tillgänglig',
          configError: 'Konfigurationsfel'
        },
        transport: {
          connecting: 'Ansluter',
          connected: 'Ansluten',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inaktiv',
          busy: 'Upptagen'
        }
      },
      message: {
        toolAction: 'Åtgärd',
        observation: 'Observation',
        screenshot: 'Skärmdump'
      },
      overlay: {
        locked: 'PicoClaw styr enheten. Manuell inmatning är pausad.'
      },
      control: {
        picoclaw: 'Enhetsstyrning: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Enhetsstyrning: extern MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Enhetsstyrning: av',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Ge styrning',
        release: 'Släpp',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw-styrning beviljad',
        released: 'PicoClaw-styrning släppt',
        grantFailed: 'Det gick inte att ge PicoClaw styrning',
        releaseFailed: 'Det gick inte att släppa PicoClaw styrning',
        grantConfirmTitle: 'Växla enhetsstyrning till PicoClaw?',
        grantConfirmDesc: 'Externa MCP-enhetsskrivningar kommer att avbrytas.'
      },
      install: {
        install: 'Installera PicoClaw',
        installing: 'Installerar PicoClaw',
        success: 'PicoClaw har installerats framgångsrikt',
        failed: 'Det gick inte att installera PicoClaw',
        uninstalling: 'Avinstallerar runtime...',
        uninstalled: 'Runtime avinstallerades framgångsrikt.',
        uninstallFailed: 'Avinstallationen misslyckades.',
        requiredTitle: 'PicoClaw är inte installerad',
        requiredDescription: 'Installera PicoClaw innan du startar PicoClaw runtime.',
        progressDescription: 'PicoClaw laddas ner och installeras.',
        stages: {
          preparing: 'Förbereder',
          downloading: 'Laddar ner',
          extracting: 'Packar upp',
          verifying: 'Verifierar',
          installing: 'Installerar',
          installed: 'Installerad',
          install_timeout: 'Timeout',
          install_failed: 'Misslyckades'
        }
      },
      model: {
        requiredTitle: 'Modellkonfiguration krävs',
        requiredDescription: 'Konfigurera PicoClaw-modellen innan du använder PicoClaw-chatten.',
        docsTitle: 'Konfigurationsguide',
        docsDesc: 'Modeller och protokoll som stöds',
        menuLabel: 'Konfigurera modell',
        modelIdentifier: 'Modellidentifierare',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API-nyckel',
        apiKeyPlaceholder: 'Ange modellens API-nyckel',
        save: 'Spara',
        saving: 'Sparar',
        saved: 'Modellkonfiguration sparad',
        saveFailed: 'Det gick inte att spara modellkonfigurationen',
        invalid: 'Modellidentifierare, API Base URL och API-nyckel krävs'
      },
      uninstall: {
        menuLabel: 'Avinstallera',
        confirmTitle: 'Avinstallera PicoClaw',
        confirmContent:
          'Är du säker på att du vill avinstallera PicoClaw? Detta kommer att radera den körbara filen och alla konfigurationsfiler.',
        confirmOk: 'Avinstallera',
        confirmCancel: 'Avbryt'
      },
      history: {
        title: 'Historik',
        loading: 'Laddar sessioner...',
        emptyTitle: 'Ingen historik än',
        emptyDescription: 'Tidigare PicoClaw-sessioner kommer att visas här.',
        loadFailed: 'Det gick inte att ladda sessionshistoriken',
        deleteFailed: 'Det gick inte att ta bort sessionen',
        deleteConfirmTitle: 'Ta bort session',
        deleteConfirmContent: 'Är du säker på att du vill ta bort "{{title}}"?',
        deleteConfirmOk: 'Ta bort',
        deleteConfirmCancel: 'Avbryt',
        messageCount_one: '{{count}} meddelande',
        messageCount_other: '{{count}} meddelanden',
        messageCount: '{{count}} meddelanden'
      },
      config: {
        startRuntime: 'Starta PicoClaw',
        stopRuntime: 'Stoppa PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Växla styrningen till PicoClaw?',
        enableConfirmDesc: 'När PicoClaw startas inaktiveras den externa MCP-tjänsten.',
        enableConfirmOk: 'Starta PicoClaw',
        enableConfirmCancel: 'Avbryt',
        title: 'Starta PicoClaw',
        description: 'Starta runtime för att börja använda PicoClaw-assistenten.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Vi stötte på ett problem',
      refresh: 'Uppdatera'
    },
    fullscreen: {
      toggle: 'Växla fullskärm'
    },
    menu: {
      collapse: 'Fäll ihop menyn',
      expand: 'Expandera menyn'
    }
  }
};

export default se;

const cz = {
  translation: {
    head: {
      desktop: 'Vzdálená plocha',
      login: 'Přihlášení',
      changePassword: 'Změna hesla',
      terminal: 'Terminál',
      wifi: 'Wi-Fi',
      storage: 'Obrázky a sdílení souborů'
    },
    auth: {
      login: 'Přihlášení',
      placeholderUsername: 'Zadejte prosím uživatelské jméno',
      placeholderPassword: 'Zadejte prosím heslo',
      placeholderPassword2: 'Zadejte prosím heslo znovu',
      noEmptyUsername: 'Uživatelské jméno nesmí být prázdné',
      noEmptyPassword: 'Heslo nesmí být prázdné',
      noAccount:
        'Nepodařilo se získat informace o uživateli, prosím obnovte stránku nebo resetujte heslo',
      invalidUser: 'Neplatné uživatelské jméno nebo heslo',
      locked: 'Příliš mnoho přihlášení, zkuste to znovu později',
      globalLocked: 'Systém je chráněn, zkuste to znovu později',
      error: 'Neočekávaná chyba',
      changePassword: 'Změnit heslo',
      changePasswordDesc:
        'Pro bezpečnost vašeho zařízení prosím změňte heslo pro přihlášení na webu.',
      differentPassword: 'Hesla se neshodují',
      illegalUsername: 'Uživatelské jméno obsahuje nepovolené znaky',
      illegalPassword: 'Heslo obsahuje nepovolené znaky',
      forgetPassword: 'Zapomenuté heslo',
      ok: 'OK',
      cancel: 'Zrušit',
      loginButtonText: 'Přihlášení',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'Podrobné kroky najdete v tomto dokumentu:',
        reset3: 'Výchozí webový účet:',
        reset4: 'Výchozí účet SSH:',
        change1: 'Upozorňujeme, že tato akce změní následující hesla:',
        change2: 'Heslo pro webové přihlášení',
        change3: 'Heslo systémového uživatele root (heslo pro přihlášení SSH)',
        change4: 'Chcete-li hesla resetovat, podržte tlačítko BOOT na NanoKVM.'
      },
      placeholderCurrentPassword: 'Současné heslo',
      passwordLength: 'Heslo musí mít 8 až 72 znaků',
      invalidCurrentPassword: 'Současné heslo není správné'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Nastavit Wi-Fi pro NanoKVM',
      success: 'Please check the network status of NanoKVM and visit the new IP address.',
      failed: 'Operace selhala, zkuste to znovu.',
      invalidMode:
        'Aktuální režim nepodporuje nastavení sítě. Přejděte do svého zařízení a povolte konfigurační režim Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Dokončeno',
      ap: {
        authTitle: 'Vyžaduje se ověření',
        authDescription: 'Pokračujte zadáním hesla AP',
        authFailed: 'Neplatné heslo AP',
        passPlaceholder: 'AP heslo',
        verifyBtn: 'Ověřte'
      }
    },
    desktop: {
      readOnly: 'Pouze prohlížení',
      readOnlyTip:
        'Tento účet nemůže odesílat vstup z klávesnice a myši do cílového počítače, proto konzole pouze zobrazuje obrazovku.'
    },
    noConsole: {
      title: 'Tento účet nemá přístup ke konzoli',
      description:
        'Byla mu udělena jiná oprávnění. Otevřete některou ze stránek, které může používat, nebo požádejte administrátora o přístup ke konzoli.',
      nothing: 'Tento účet zatím nemá žádná oprávnění. Požádejte administrátora o jejich udělení.'
    },
    screen: {
      scale: 'Měřítko',
      title: 'Obrazovka',
      video: 'Režim videa',
      videoDirectTips: 'Chcete-li používat tento režim, povolte HTTPS v "Nastavení > Zařízení"',
      resolution: 'Rozlišení',
      controlRegion: {
        title: 'Kalibrace myši',
        description:
          'Toto nastavení použijte, pokud ovládané zařízení používá jiné rozlišení než 16:9 a kurzor je vodorovně nebo svisle posunutý.',
        off: 'Vypnuto',
        auto: 'Automaticky',
        autoWarning: 'Kalibrace může selhat, pokud má uživatelská aplikace zcela černé pozadí.',
        manual: 'Ručně',
        selectedResolution: 'Rozlišení vybrané oblasti',
        unused: 'Nepoužito',
        originalResolution: 'Původní rozlišení',
        selectResolution: 'Vyberte původní rozlišení',
        addResolution: 'Přidat vlastní rozlišení',
        add: 'Přidat',
        duplicateResolution: 'Toto rozlišení již existuje.',
        width: 'Šířka',
        height: 'Výška',
        apply: 'Vypočítat a použít',
        invalidResolution: 'Po načtení videa zadejte platné původní rozlišení.',
        select: 'Vybrat oblast',
        clear: 'Obnovit automatickou detekci',
        saveFailed: 'Vstupní oblast se nepodařilo uložit.',
        tooSmall: 'Vybraná oblast je příliš malá.',
        previewUnavailable: 'Náhled není k dispozici',
        clearConfirm: 'Obnovit automatickou detekci černých okrajů?',
        dragHint: 'Tažením vyberte oblast vzdálené plochy',
        finish: 'Hotovo',
        confirm: 'Potvrdit',
        cancel: 'Zrušit'
      },
      auto: 'Automatické',
      autoTips:
        'Může docházet k trhání obrazu nebo posunu myši při určitých rozlišeních. Zvažte úpravu rozlišení vzdáleného hostitele nebo vypněte automatický režim.',
      fps: 'FPS',
      customizeFps: 'Přizpůsobit',
      quality: 'Kvalita',
      qualityLossless: 'Bezeztrátový',
      qualityHigh: 'Vysoký',
      qualityMedium: 'Střední',
      qualityLow: 'Nízký',
      frameDetect: 'Detekce snímků',
      frameDetectTip:
        'Vypočítá rozdíl mezi snímky. Přenos video streamu se zastaví, pokud nejsou detekovány změny na obrazovce vzdáleného hostitele.',
      resetHdmi: 'Resetovat HDMI',
      mixedH264: {
        title: 'Konflikt streamu H.264',
        description:
          'H.264 Direct a H.264 WebRTC se používají současně. To může způsobit trhání obrazu nebo poškozené video. Používejte pouze jeden režim H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Připojení WebRTC se nezdařilo',
        description: 'Zkontrolujte síťové připojení nebo přepněte režim videa.'
      },
      captureStatus: {
        hdmiError: 'Chyba obrazu HDMI',
        unsupportedResolution: 'Aktuální rozlišení není podporováno',
        retrieving: 'Načítá se obraz...',
        changingResolution: 'Přepíná se rozlišení...',
        updateFailed: 'Obraz se teď nemůže aktualizovat',
        videoError: 'Chyba zobrazení videa',
        noHdmi: 'Nebyl zjištěn signál HDMI',
        unavailable: 'Obraz teď nelze zobrazit'
      }
    },
    keyboard: {
      title: 'Klávesnice',
      paste: 'Vložit',
      tips: 'Podporovány jsou pouze standardní písmena a symboly klávesnice',
      placeholder: 'Zadejte text',
      submit: 'Odeslat',
      virtual: 'Klávesnice',
      readClipboard: 'Přečíst ze schránky',
      clipboardPermissionDenied:
        'Oprávnění ke schránce odepřeno. Povolte prosím přístup do schránky ve svém prohlížeči.',
      clipboardReadError: 'Nepodařilo se přečíst schránku',
      dropdownEnglish: 'anglicky',
      dropdownGerman: 'německy',
      dropdownFrench: 'francouzsky',
      dropdownRussian: 'rusky',
      dropdownSpanish: 'španělsky',
      shortcut: {
        title: 'Zkratky',
        custom: 'Vlastní',
        capture: 'Kliknutím sem zachytíte zástupce',
        clear: 'Jasno',
        save: 'Uložit',
        captureTips:
          'Zachycení systémových kláves (například klávesy Windows) vyžaduje oprávnění pro celou obrazovku.',
        enterFullScreen: 'Přepnout režim celé obrazovky.'
      },
      leaderKey: {
        title: 'Klávesa Leader',
        desc: 'Obejít omezení prohlížeče a odeslat systémové zkratky přímo vzdálenému hostiteli.',
        howToUse: 'Jak používat',
        simultaneous: {
          title: 'Simultánní režim',
          desc1: 'Stiskněte a podržte klávesu Leader a poté stiskněte zkratku.',
          desc2: 'Intuitivní, ale může být v rozporu se systémovými zkratkami.'
        },
        sequential: {
          title: 'Sekvenční režim',
          desc1:
            'Stiskněte klávesu Leader → postupně stiskněte zkratku → znovu stiskněte klávesu Leader.',
          desc2: 'Vyžaduje více kroků, ale zcela se vyhne systémovým konfliktům.'
        },
        enable: 'Povolit klávesu Leader',
        tip: 'Když je tato klávesa nastavena jako klávesa Leader, slouží pouze jako spouštěč zkratek a ztrácí své výchozí chování.',
        placeholder: 'Stiskněte klávesu Leader',
        shiftRight: 'Pravý Shift',
        ctrlRight: 'Pravý Ctrl',
        metaRight: 'Pravý Win',
        submit: 'Odeslat',
        recorder: {
          rec: 'REC',
          activate: 'Aktivovat klávesy',
          input: 'Stiskněte prosím zkratku...'
        }
      }
    },
    mouse: {
      title: 'Myš',
      cursor: 'Styl kurzoru',
      default: 'Výchozí kurzor',
      pointer: 'Ukazovací kurzor',
      cell: 'Kurzor buňky',
      text: 'Textový kurzor',
      grab: 'Chytnout kurzor',
      hide: 'Skrýt kurzor',
      mode: 'Režim myši',
      absolute: 'Absolutní režim',
      relative: 'Relativní režim',
      direction: 'Směr kolečka',
      scrollUp: 'Přejděte nahoru',
      scrollDown: 'Přejděte dolů',
      speed: 'Rychlost kolečka',
      fast: 'Rychle',
      slow: 'Pomalu',
      requestPointer:
        'Používá se relativní režim. Klikněte prosím na plochu pro získání kurzoru myši.',
      resetHid: 'Resetovat HID',
      hidOnly: {
        title: 'Režim pouze HID',
        desc: 'Pokud vaše myš a klávesnice přestanou reagovat a resetování HID nepomůže, může jít o problém s kompatibilitou mezi NanoKVM a zařízením. Zkuste povolit režim HID-Only pro lepší kompatibilitu.',
        tip1: 'Povolení režimu HID-Only odpojí virtuální U-disk a virtuální síť',
        tip2: 'V režimu HID-Only je připojení obrazu zakázáno',
        tip3: 'NanoKVM se po přepnutí režimů automaticky restartuje',
        enable: 'Povolit režim HID-Only',
        disable: 'Zakázat režim HID-Only'
      }
    },
    storage: {
      cards: {
        mount: 'Připojení disku',
        share: 'Sdílení souborů'
      },
      close: 'Zavřít',
      title: 'Obrázky a sdílení souborů',
      empty:
        'Zatím žádné obrazy. Nahrajte ISO nebo IMG, nebo zkopírujte obraz na disk ze vzdáleného počítače.',
      notAttached: 'Nic není připojeno',
      attached: 'Připojeno: {{name}}',
      eject: 'Vysunout',
      mount: 'Připojit',
      mountMode: 'Režim připojení',
      mountModeDisk: 'Hromadné úložiště',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Otevřít správce souborů',
      refresh: 'Obnovit',
      delete: 'Smazat',
      deleteTitle: 'Smazat médium',
      deleteConfirm: 'Smazat {{name}}? Soubory v něm budou ztraceny.',
      downloadImage: 'Stáhnout obraz',
      typePartition: 'Sdílené soubory',
      volumeLabel: 'Vyměnitelný disk',
      groups: {
        share: 'Sdílení souborů',
        images: 'Obrázky'
      },
      failed: 'Operace se nezdařila',
      hidOnly: 'Režim pouze HID: virtuální disk není k dispozici',
      disabled: 'Virtuální disk je vypnutý (Nastavení - Zařízení)',
      force: {
        title: 'Vzít médium zpět násilím?',
        desc: 'Vzdálený počítač toto médium stále používá. Vzetí zpět znovu vyjmenuje zařízení USB a může ztratit vše, co ještě nezapsal na disk.',
        menuHint:
          'Vzdálený počítač toto médium používá. Otevřete správce souborů a vezměte ho zpět násilím.'
      },
      tips: {
        title: 'Jak nahrát',
        usb1: 'Připojte NanoKVM k vašemu počítači přes USB.',
        usb2: 'Na této stránce připojte sdílené soubory v režimu velkokapacitního úložiště.',
        usb3: 'Otevřete virtuální disk na vašem počítači a zkopírujte soubor s obrazem do kořenového adresáře virtuálního disku.',
        usb4: 'Po dokončení kopírování disk vysuňte: obraz se pak objeví v seznamu.',
        scp1: 'Ujistěte se, že jsou NanoKVM a váš počítač ve stejné místní síti.',
        scp2: 'Otevřete terminál na vašem počítači a použijte příkaz SCP pro nahrání souboru s obrazem do adresáře /data na zařízení NanoKVM.',
        scp3: 'Příklad: scp cesta-k-vašemu-obrazu root@ip-nanokvm:/data',
        tfCard: 'SD Karta',
        tf1: 'Tato metoda je podporována na systémech Linux',
        tf2: 'Vyjměte SD kartu z NanoKVM (u plné verze nejprve rozložte krabičku).',
        tf3: 'Vložte SD kartu do čtečky karet a připojte ji k vašemu počítači.',
        tf4: 'Zkopírujte soubor s obrazem do adresáře /data na SD kartě.',
        tf5: 'Vložte SD kartu zpět do NanoKVM.'
      },
      job: {
        running: 'Zpracovává se {{name}}'
      },
      enableDisk: {
        title: 'Zapnout virtuální disk?',
        desc: 'K připojení média je potřeba virtuální disk, který je nyní vypnutý. Zapnout ho? Klávesnice a myš vzdáleného počítače se na okamžik odpojí.',
        menuHint: 'Virtuální disk je vypnutý. Zapněte ho v Nastavení - Zařízení.',
        askDevice:
          'Virtuální disk je vypnutý. Nejprve jej musí zapnout účet s oprávněním pro zařízení.'
      },
      add: {
        title: 'Přidat médium',
        upload: 'Nahrát ISO nebo IMG',
        fromUrl: 'Stáhnout z adresy URL',
        url: 'Adresa URL obrazu',
        urlRequired: 'Zadejte adresu URL',
        onlyImages: 'Připojit lze pouze soubory .iso a .img',
        dropHint: 'Přetáhněte sem ISO nebo IMG, nebo klikněte pro výběr souboru',
        cdromOnlyIso: 'CD-ROM může obsahovat pouze obraz ISO 9660',
        uploadFailed: 'Nahrání se nezdařilo',
        downloadFailed: 'Stažení se nezdařilo',
        uploading: 'Nahrávání {{name}}',
        downloading: 'Stahování {{name}}',
        done: '{{name}} je připraven',
        checksumFailed: 'Obraz neodpovídá kontrolnímu součtu SHA-256.',
        blocked:
          'Vzdálený počítač disk používá. Bezpečně vysuňte virtuální USB disk na vzdáleném počítači a potom vypněte přepínač Virtuální disk v Nastavení > Zařízení.',
        copyHint:
          'Obraz můžete také zkopírovat do datového oddílu přes SCP nebo ze vzdáleného počítače.'
      },
      files: {
        selectMedium: 'Vyberte médium a prohlédněte si soubory v něm.',
        reasonAttached: 'Toto médium je připojeno ke vzdálenému počítači.',
        reasonAttachedHint:
          'Nejprve ho vysuňte: vzdálený počítač musí disk uvolnit, než bude možné jeho soubory přečíst.',
        reasonNotBrowsable:
          'Toto médium obsahuje souborový systém, který správce nedokáže otevřít.',
        reasonNoLoop: 'Toto zařízení nedokáže připojit obrazy disků (chybí podpora loop).',
        reasonISOImage:
          'Obraz ISO 9660 zde nelze procházet. Lze ho ale připojit ke vzdálenému počítači.',
        empty: 'Tato složka je prázdná',
        noMatch: 'Vyhledávání neodpovídá žádný soubor.',
        free: '{{size}} volných',
        search: 'Hledat v této složce',
        sort: {
          name: 'Název',
          size: 'Velikost',
          type: 'Typ',
          asc: 'Vzestupně',
          desc: 'Sestupně',
          modified: 'Změněno'
        },
        upload: 'Nahrát soubor do média',
        deleteFolderTitle: 'Smazat složku',
        deleteFolderConfirm: 'Smazat složku {{name}} a celý její obsah? Tuto akci nelze vrátit.',
        uploading: 'Nahrávání…',
        uploadFailed: 'Nahrání se nezdařilo',
        exists: '{{name}} už existuje',
        download: 'Stáhnout',
        delete: 'Smazat',
        deleteTitle: 'Smazat soubor',
        deleteConfirm: 'Smazat {{name}} z média?',
        folder: 'Složka',
        itemCount: 'Počet položek: {{count}}',
        up: 'O úroveň výš',
        uploadButton: 'Nahrát',
        uploadFolder: 'Nahrát složku',
        newFolder: 'Nová složka',
        newFolderPlaceholder: 'Název složky',
        create: 'Vytvořit',
        dropHint: 'Přetažením sem nahrajete soubory do této složky',
        view: {
          list: 'Seznam',
          grid: 'Zobrazení ikon'
        }
      },
      yes: 'Ano',
      no: 'Ne'
    },
    script: {
      title: 'Skript',
      upload: 'Nahrát',
      run: 'Spustit',
      runBackground: 'Spustit na pozadí',
      runFailed: 'Spuštění se nezdařilo',
      attention: 'Pozor',
      delDesc: 'Opravdu chcete tento soubor smazat?',
      confirm: 'Ano',
      cancel: 'Ne',
      delete: 'Smazat',
      close: 'Zavřít'
    },
    terminal: {
      title: 'Terminál',
      nanokvm: 'Terminál NanoKVM',
      serial: 'Terminál sériového portu',
      serialPort: 'Sériový port',
      serialPortPlaceholder: 'Zadejte prosím sériový port',
      baudrate: 'Přenosová rychlost',
      parity: 'Parita',
      parityNone: 'Žádné',
      parityEven: 'Sudá',
      parityOdd: 'Lichá',
      flowControl: 'Řízení toku',
      flowControlNone: 'Žádné',
      flowControlSoft: 'Softwarové',
      flowControlHard: 'Hardwarové',
      dataBits: 'Datové bity',
      stopBits: 'Stop bity',
      confirm: 'OK',
      sessionUnavailable: 'Tato relace terminálu skončila nebo neexistuje',
      sessionLimit: 'Byl dosažen limit relací terminálu',
      sessionLimitHint: 'Před otevřením další zavřete existující relaci terminálu.',
      newTerminal: 'Otevřít nový terminál',
      selectSession: 'Vyberte relaci terminálu',
      newSession: 'Nová relace',
      noSessions: 'Žádné předchozí relace',
      reuseHint: 'Opětovné použití připojené relace ji převezme z její stránky.',
      takenOver: 'Tato relace terminálu byla otevřena na jiné stránce',
      takenOverHint: 'Relaci lze používat vždy jen na jedné stránce.',
      unresponsive: 'Terminál neodpovídá',
      lastResponse: 'Terminál naposledy odpověděl v {{time}} (před {{seconds}} s)',
      reconnect: 'Znovu připojit',
      refreshPage: 'Obnovit stránku',
      closedRemotely: 'Tato relace terminálu byla zavřena na stránce nastavení',
      closedRemotelyHint: 'Relace byla vzdáleně zavřena. Pokračujte otevřením nového terminálu.',
      sessionEnded: 'Relace terminálu skončila',
      sessionEndedHint: 'Relace byla ukončena v zařízení. Pokračujte otevřením nového terminálu.',
      remoteClosed: 'Odpojeno vzdáleným zařízením',
      remoteClosedHint:
        'Připojení bylo vzdáleně uzavřeno. Pokračujte opětovným připojením nebo otevřením nového terminálu.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Odesílání příkazu...',
      sent: 'Příkaz odeslán',
      input: 'Zadejte prosím MAC adresu',
      ok: 'OK'
    },
    download: {
      disabled:
        'Datový oddíl je po dobu používání vzdáleným počítačem pouze pro čtení: nové obrazy nelze zapsat, stávající soubory lze stále stáhnout.',
      sha256: 'SHA-256 (volitelné)',
      sha256Placeholder: 'Zadejte 64znakový kontrolní součet SHA-256',
      invalidSHA256: 'SHA-256 musí být 64znakový hexadecimální řetězec',
      cancel: 'Zrušit',
      cancelFailed: 'Stažení se nepodařilo zrušit'
    },
    power: {
      title: 'Napájení',
      showConfirm: 'Potvrzení',
      showConfirmTip: 'Výkonové operace vyžadují další potvrzení',
      reset: 'Resetovat',
      power: 'Napájení',
      powerShort: 'Napájení (krátký stisk)',
      powerLong: 'Napájení (dlouhý stisk)',
      resetConfirm: 'Pokračovat v operaci resetování?',
      powerConfirm: 'Pokračovat v napájení?',
      okBtn: 'Ano',
      cancelBtn: 'Ne'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Nastavte maximální počet relací; 0 znamená bez omezení.',
        sessionLimit: 'Limit relací terminálu',
        maxSessions: 'Maximální počet relací',
        sessionsUnit: 'relací',
        saveSessionLimit: 'Uložit',
        sessionLimitSaved: 'Limit relací terminálu byl uložen',
        title: 'Terminál',
        description:
          'Spravujte webové terminály otevřené z libovolné stránky nebo prohlížeče. Zavřením relace se její stránka terminálu okamžitě odpojí.',
        refresh: 'Obnovit',
        empty: 'Momentálně není otevřena žádná relace terminálu',
        shell: 'Terminál NanoKVM',
        serial: 'Sériový terminál',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Zavřít',
        closeTitle: 'Zavřít tento terminál?',
        closeDesc: 'Stránka terminálu bude okamžitě odpojena.',
        closeOk: 'Zavřít',
        closeCancel: 'Zrušit',
        failed: 'Operace se nezdařila',
        startedAt: 'Relace zahájena {{time}} (před {{duration}})',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} h {{minutes}} min',
        reconnect: 'Znovu připojit',
        attached: 'Připojeno',
        detached: 'Odpojeno',
        reconnectTitle: 'Převzít tento terminál?',
        reconnectDesc:
          'Tato relace je připojena na jiné stránce. Opětovné připojení tuto stránku odpojí.',
        reconnectOk: 'Znovu připojit',
        reconnectCancel: 'Zrušit',
        rename: 'Přejmenovat',
        renameTitle: 'Přejmenovat terminál',
        renamePlaceholder: 'Ponechte prázdné pro výchozí název',
        renameOk: 'Uložit',
        renameCancel: 'Zrušit'
      },
      title: 'Nastavení',
      mcp: {
        title: 'Služba MCP',
        service: 'Vzdálené ovládání MCP',
        serviceDesc:
          'Umožnit důvěryhodným klientům MCP ovládat klávesnici a myš a pořizovat snímky obrazovky',
        securityWarning:
          'Kdokoli s tímto API klíčem může ovládat vzdálený hostitel a zobrazit jeho obrazovku. Používejte HTTPS a povolte službu pouze v důvěryhodných sítích.',
        endpoint: 'Koncový bod',
        apiKey: 'API klíč',
        regenerateConfirmTitle: 'Vygenerovat nový MCP API klíč?',
        regenerateConfirmDesc: 'Aktuální klíč přestane okamžitě fungovat.',
        enableConfirmTitle: 'Povolit externí ovládání MCP?',
        enableConfirmDesc:
          'Povolením MCP se zastaví PicoClaw a ukončí se všechny aktivní relace PicoClaw.',
        failed: 'Operace MCP se nezdařila',
        copyFailed: 'Kopírování se nezdařilo. Zkopírujte ručně.',
        okBtn: 'Potvrdit',
        cancelBtn: 'Zrušit'
      },
      about: {
        title: 'O NanoKVM',
        information: 'Informace',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Verze aplikace',
        applicationTip: 'Verze webové aplikace NanoKVM',
        image: 'Verze obrazu',
        imageTip: 'Verze systémového obrazu NanoKVM',
        deviceKey: 'Klíč zařízení',
        community: 'Komunita',
        hostname: 'Název hostitele',
        hostnameUpdated: 'Název hostitele byl aktualizován. Pro použití restartujte.',
        ipType: {
          Wired: 'Kabelové',
          Wireless: 'Bezdrátové',
          Other: 'Jiné'
        }
      },
      appearance: {
        title: 'Vzhled',
        display: 'Zobrazení',
        language: 'Jazyk',
        languageDesc: 'Vyberte jazyk rozhraní',
        webTitle: 'Název webu',
        webTitleDesc: 'Přizpůsobte název webové stránky',
        menuBar: {
          title: 'Panel nabídek',
          mode: 'Režim zobrazení',
          modeDesc: 'Zobrazení panelu nabídek na obrazovce',
          modeOff: 'Vypnuto',
          modeAuto: 'Automatické skrytí',
          modeAlways: 'Vždy viditelné',
          keyboardLedStatus: 'Indikátory zámku klávesnice',
          keyboardLedStatusDesc:
            'Zobrazit stav Num Lock, Caps Lock a Scroll Lock vzdáleného počítače',
          icons: 'Ikony podnabídky',
          iconsDesc: 'Zobrazení ikon podnabídky na liště nabídek'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Stav zámků vzdálené klávesnice',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Zapnuto',
        off: 'Vypnuto',
        unknown: 'Neznámé'
      },
      device: {
        title: 'Zařízení',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Nikdy',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 hodina'
        },
        ssh: {
          description: 'Povolit vzdálený přístup SSH',
          tip: 'Před povolením nastavte silné heslo (Účet – Změnit heslo)'
        },
        advanced: 'Pokročilá nastavení',
        swap: {
          title: 'Vyměnit',
          disable: 'Zakázat',
          description: 'Nastavte velikost odkládacího souboru',
          tip: 'Povolení této funkce může zkrátit životnost vaší SD karty!'
        },
        mouseJiggler: {
          title: 'Mouse Jiggler',
          description: 'Zabraňte spánku vzdáleného hostitele',
          disable: 'Zakázat',
          absolute: 'Absolutní režim',
          relative: 'Relativní režim'
        },
        mdns: {
          description: 'Povolit službu zjišťování mDNS',
          tip: 'Vypnutí, pokud to není potřeba'
        },
        hdmi: {
          description: 'Povolit výstup HDMI/monitor',
          idleTimeoutTitle: 'Časový limit nečinnosti snímání',
          idleTimeoutDescription: 'Zastavit snímání HDMI po době bez aktivních diváků',
          minutes: 'min'
        },
        autostart: {
          title: 'Nastavení automatického spuštění skriptů',
          description: 'Správa skriptů, které se spouštějí automaticky při spuštění systému',
          new: 'Nové',
          deleteConfirm: 'Opravdu chcete tento soubor smazat?',
          yes: 'Ano',
          no: 'Ne',
          scriptName: 'Název skriptu automatického spuštění',
          scriptContent: 'Obsah skriptu automatického spuštění',
          settings: 'Nastavení'
        },
        hidOnly: 'HID-Pouze režim',
        hidOnlyDesc: 'Zastavit emulaci virtuálních zařízení a zachovat pouze základní ovládání HID',
        disk: 'Virtuální disk',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Virtuální síť',
        networkDesc: 'Připojit virtuální síťovou kartu na vzdáleném hostiteli',
        reboot: 'Restartujte',
        rebootDesc: 'Opravdu chcete restartovat NanoKVM?',
        okBtn: 'Ano',
        cancelBtn: 'Ne',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Pozor',
        updateFailed: 'Aktualizace virtuálního zařízení se nezdařila'
      },
      network: {
        title: 'Síť',
        wifi: {
          title: 'Wi-Fi',
          description: 'Nastavit Wi-Fi',
          apMode: 'Režim AP je povolen, připojte se k Wi-Fi naskenováním QR kódu',
          connect: 'Připojit Wi-Fi',
          connectDesc1: 'Zadejte SSID sítě a heslo',
          connectDesc2: 'Zadejte heslo pro připojení k této síti',
          disconnect: 'Opravdu chcete síť odpojit?',
          failed: 'Připojení se nezdařilo, zkuste to znovu.',
          ssid: 'Název',
          password: 'Heslo',
          joinBtn: 'Připojit',
          confirmBtn: 'OK',
          cancelBtn: 'Zrušit'
        },
        tls: {
          description: 'Povolit protokol HTTPS',
          tip: 'Upozornění: Použití HTTPS může zvýšit latenci, zejména v režimu videa MJPEG.'
        },
        dns: {
          title: 'DNS',
          description: 'Nastavit DNS servery pro NanoKVM',
          mode: 'Režim',
          dhcp: 'DHCP',
          manual: 'Ručně',
          add: 'Přidat DNS',
          save: 'Uložit',
          invalid: 'Zadejte platnou IP adresu',
          noDhcp: 'Momentálně není k dispozici žádné DHCP DNS',
          saved: 'Nastavení DNS uloženo',
          saveFailed: 'Nastavení DNS se nepodařilo uložit',
          unsaved: 'Neuložené změny',
          maxServers: 'Je povoleno maximálně {{count}} DNS serverů',
          dnsServers: 'DNS servery',
          dhcpServersDescription: 'DNS servery jsou automaticky získávány z DHCP',
          manualServersDescription: 'DNS servery lze upravit ručně',
          networkDetails: 'Podrobnosti sítě',
          interface: 'Rozhraní',
          ipAddress: 'IP adresa',
          subnetMask: 'Maska podsítě',
          router: 'Router',
          none: 'Žádné'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Optimalizace paměti',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Vyměňte paměť',
          tip: 'Pokud problémy přetrvávají i po povolení optimalizace paměti, zkuste povolit odkládací paměť. Tím se ve výchozím nastavení nastaví velikost odkládacího souboru na 256MB, kterou lze upravit v „Nastavení > Zařízení“.'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Načítání...',
        notInstall: 'Tailscale nebyl nalezen! Prosím nainstalujte.',
        install: 'Nainstalovat',
        installing: 'Instalace probíhá',
        failed: 'Instalace se nezdařila',
        retry: 'Obnovte stránku a zkuste to znovu. Nebo zkuste instalaci manuálně',
        download: 'Stáhnout',
        package: 'instalační balíček',
        unzip: 'a rozbalit ho',
        upTailscale: 'Nahrajte Tailscale do adresáře NanoKVM /usr/bin/',
        upTailscaled: 'Nahrajte Tailscaled do adresáře NanoKVM /usr/sbin/',
        refresh: 'Obnovit stránku',
        notRunning: 'Tailscale neběží. Chcete-li pokračovat, spusťte jej.',
        run: 'Spustit',
        notLogin:
          'Zařízení nebylo dosud spárováno. Přihlaste se prosím a spárujte toto zařízení s vaším účtem.',
        urlPeriod: 'Tento odkaz je platný po dobu 10 minut',
        login: 'Přihlášení',
        loginSuccess: 'Přihlášení úspěšné',
        enable: 'Povolit Tailscale',
        deviceName: 'Název zařízení',
        deviceIP: 'IP zařízení',
        account: 'Účet',
        logout: 'Odhlásit se',
        logoutDesc: 'Opravdu se chcete odhlásit?',
        uninstall: 'Odinstalovat Tailscale',
        uninstallDesc: 'Opravdu chcete odinstalovat Tailscale?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Zkontrolovat aktualizaci',
        queryFailed: 'Nepodařilo se získat verzi',
        updateFailed: 'Aktualizace se nezdařila. Zkuste to prosím znovu.',
        isLatest: 'Máte nejnovější verzi.',
        available: 'Je dostupná aktualizace. Opravdu chcete aktualizovat?',
        updating: 'Aktualizace zahájena. Prosím čekejte...',
        confirm: 'Potvrdit',
        cancel: 'Zrušit',
        preview: 'Náhled aktualizací',
        previewDesc: 'Získejte včasný přístup k novým funkcím a vylepšením',
        previewTip:
          'Uvědomte si prosím, že předběžné verze mohou obsahovat chyby nebo neúplné funkce!',
        customServer: {
          title: 'Vlastní aktualizační server',
          desc: 'Vyhledávejte a stahujte online aktualizace ze zadaného serveru',
          invalidUrl:
            'Zadejte platnou adresu adresáře serveru HTTP nebo HTTPS bez parametrů, fragmentu nebo souboru latest.json.',
          loadFailed: 'Konfiguraci aktualizačního serveru se nepodařilo načíst.',
          saveFailed: 'Konfiguraci aktualizačního serveru se nepodařilo uložit.',
          saved: 'Konfigurace aktualizačního serveru byla uložena.',
          save: 'Uložit',
          confirmTitle: 'Použít vlastní aktualizační server?',
          confirmDesc:
            'SHA-512 pouze ověřuje, že balíček odpovídá manifestu poskytnutému tímto serverem. Neprokazuje, že je balíček oficiálním vydáním NanoKVM. Vadný nebo škodlivý server může způsobit nefunkčnost zařízení, ztrátu dat nebo narušení zabezpečení systému.',
          confirm: 'Přesto použít',
          previewDisabled:
            'Testovací aktualizace nejsou při použití vlastního aktualizačního serveru dostupné.'
        },
        offline: {
          title: 'Offline aktualizace',
          desc: 'Aktualizace prostřednictvím místního instalačního balíčku',
          upload: 'Nahrát',
          checksumPlaceholder: 'Kontrolní součet SHA-256 (volitelný)',
          invalidChecksum: 'Kontrolní součet SHA-256 musí obsahovat 64 hexadecimálních znaků.',
          checksumMismatch: 'Ověření SHA-256 se nezdařilo. Balíček může být poškozený.',
          invalidName: 'Neplatný formát souboru. Stáhněte si prosím z vydání GitHubu.',
          updateFailed: 'Aktualizace se nezdařila. Zkuste to prosím znovu.'
        }
      },
      account: {
        title: 'Účet',
        webAccount: 'Název webového účtu',
        password: 'Heslo',
        updateBtn: 'Update',
        logoutBtn: 'Odhlásit',
        logoutDesc: 'Opravdu se chcete odhlásit?',
        okBtn: 'Ano',
        cancelBtn: 'Ne',
        role: 'Role',
        roles: {
          admin: 'Administrátor',
          user: 'Uživatel'
        },
        users: {
          title: 'Uživatelé',
          create: 'Vytvořit uživatele',
          enabled: 'Zapnuto',
          disabled: 'Vypnuto',
          deviceOwner: 'Vlastník zařízení',
          resetPassword: 'Obnovit heslo',
          delete: 'Smazat',
          deleteConfirm: 'Smazat tohoto uživatele a zrušit všechny jeho relace?',
          created: 'Uživatel vytvořen',
          deleted: 'Uživatel smazán',
          passwordUpdated: 'Heslo aktualizováno',
          loadFailed: 'Uživatele se nepodařilo načíst',
          saveFailed: 'Uživatele se nepodařilo uložit',
          deleteFailed: 'Uživatele se nepodařilo smazat',
          editPermissions: 'Oprávnění',
          mcpLossTitle: 'Odebrat přístup MCP',
          mcpLossDesc:
            '{{name}} ztratí přístup MCP. API klíč MCP sdílí celé zařízení, takže jeho kopie funguje, dokud klíč znovu nevygenerujete. Nové vygenerování odpojí všechny MCP klienty, dokud nedostanou nový klíč.',
          mcpLossRotate: 'Znovu vygenerovat API klíč MCP',
          mcpLossKeep:
            'Současný klíč zůstane platný a kdo má jeho kopii, může dál ovládat klávesnici a myš. Později jej můžete znovu vygenerovat v nastavení MCP.',
          mcpKeyRotated: 'API klíč MCP byl znovu vygenerován. MCP klienti potřebují nový klíč.'
        },
        permissions: {
          title: 'Oprávnění',
          editTitle: 'Upravit oprávnění',
          save: 'Uložit',
          saved: 'Uloženo',
          close: 'Zavřít',
          groupConsole: 'Konzole',
          groupTarget: 'Cílový počítač',
          groupLibrary: 'Knihovna médií',
          groupHost: 'Toto zařízení',
          groupServices: 'Služby',
          consoleView: 'Sledovat obrazovku',
          consoleControl: 'Klávesnice a myš',
          power: 'Napájení a probuzení',
          mediumAttach: 'Připojit médium',
          libraryRead: 'Procházet knihovnu',
          libraryWrite: 'Spravovat knihovnu',
          terminal: 'Terminál a skripty',
          device: 'Nastavení zařízení',
          network: 'Nastavení sítě',
          update: 'Aktualizace systému',
          mcp: 'Služba MCP',
          tailscale: 'Tailscale',
          ai: 'AI asistent',
          effectConsoleView:
            'Zobrazuje obrazovku cílového počítače a nastavuje režim videa, rozlišení, snímkovou frekvenci a kvalitu, které sdílí všichni diváci.',
          effectConsoleControl: 'Posílá vstup z klávesnice a myši cílovému počítači.',
          effectPower:
            'Zapíná, vypíná a restartuje cílový počítač a spravuje seznam zařízení Wake-on-LAN.',
          effectMediumAttach:
            'Připojuje a odpojuje média na cílovém počítači a vyměňuje s ním soubory přes sdílený oddíl.',
          effectLibraryRead: 'Vypisuje a stahuje obrazy a soubory v nich uložené.',
          effectLibraryWrite: 'Nahrává, vytváří a maže obrazy a mění soubory v nich uložené.',
          effectTerminal: 'Poskytuje root shell na tomto zařízení, bez webového sezení mezi tím.',
          effectDevice:
            'Umožňuje zapnout SSH (také root), restartovat zařízení, předat surový datový oddíl cílovému počítači a měnit nastavení OLED, HDMI, mDNS, paměti a swapu.',
          effectNetwork: 'Mění Wi-Fi, DNS a TLS, což může toto zařízení odpojit od sítě.',
          effectUpdate: 'Instaluje firmware a balíčky aplikací.',
          effectMcp:
            'Vydává API klíč platný pro celé zařízení, který ovládá klávesnici, myš a snímky obrazovky mimo webové sezení; kopie funguje i po odebrání oprávnění, pokud klíč znovu nevygenerujete, což se nabízí při odebrání oprávnění.',
          effectTailscale: 'Připojuje toto zařízení do VPN sítě.',
          effectAi:
            'Ovládá zařízení přes lokální rozhraní, které ostatní oprávnění neomezují, takže jde prakticky o plnou kontrolu nad zařízením.',
          fullControlWarning: 'Tato oprávnění představují plnou kontrolu nad zařízením:',
          emptyWarning: 'Tento účet nebude mít žádné funkce a bude se moci jen přihlásit.',
          impliedBy: 'Zahrnuto díky {{name}}',
          grantCount_one: '{{count}} oprávnění',
          grantCount: '{{count}} oprávnění',
          adminAll: 'Administrátoři mají všechna oprávnění',
          catalogFailed: 'Seznam oprávnění se nepodařilo načíst. Zavřete dialog a zkuste to znovu.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw asistent',
      empty: 'Otevřete panel a spusťte úlohu.',
      inputPlaceholder: 'Popište, co chcete, aby PicoClaw dělal',
      newConversation: 'Nová konverzace',
      processing: 'Zpracovává se...',
      agent: {
        defaultTitle: 'Obecný asistent',
        defaultDescription: 'Obecná nápověda pro chat, vyhledávání a pracovní prostor.',
        kvmTitle: 'Vzdálené ovládání',
        kvmDescription: 'Ovládejte vzdáleného hostitele prostřednictvím NanoKVM.',
        switched: 'Role agenta změněna',
        switchFailed: 'Přepnutí role agenta se nezdařilo'
      },
      send: 'Odeslat',
      cancel: 'Zrušit',
      status: {
        connecting: 'Připojování k bráně...',
        connected: 'Relace PicoClaw připojena',
        disconnected: 'Relace PicoClaw uzavřena',
        stopped: 'Požadavek na zastavení byl odeslán',
        runtimeStarted: 'Spuštěno běhové prostředí PicoClaw',
        runtimeStartFailed: 'Selhalo spuštění běhového prostředí PicoClaw',
        runtimeStopped: 'Běhové prostředí PicoClaw zastaveno',
        runtimeStopFailed: 'Zastavení běhového prostředí PicoClaw se nezdařilo',
        controlSwitchedToMCP: 'Ovládání bylo přepnuto na externí službu MCP'
      },
      connection: {
        runtime: {
          checking: 'Kontrola',
          restoring: 'Restoring PicoClaw',
          ready: 'Běhové prostředí připraveno',
          stopped: 'Běhové prostředí zastaveno',
          blockedByMCP: 'Externí ovládání MCP je aktivní',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Běhové prostředí není k dispozici',
          configError: 'Chyba konfigurace'
        },
        transport: {
          connecting: 'Připojování',
          connected: 'Připojeno',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Nečinný',
          busy: 'Zaneprázdněn'
        }
      },
      message: {
        toolAction: 'Akce',
        observation: 'Pozorování',
        screenshot: 'Snímek obrazovky'
      },
      overlay: {
        locked: 'PicoClaw ovládá zařízení. Ruční zadávání je pozastaveno.'
      },
      control: {
        picoclaw: 'Ovládání zařízení: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Ovládání zařízení: externí MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Ovládání zařízení: vypnuto',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Předat ovládání',
        release: 'Uvolnit',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Ovládání PicoClaw povoleno',
        released: 'Ovládání PicoClaw uvolněno',
        grantFailed: 'Nepodařilo se předat ovládání PicoClaw',
        releaseFailed: 'Nepodařilo se uvolnit ovládání PicoClaw',
        grantConfirmTitle: 'Přepnout ovládání zařízení na PicoClaw?',
        grantConfirmDesc: 'Zápisy zařízení z externího MCP budou přerušeny.'
      },
      install: {
        install: 'Nainstalovat PicoClaw',
        installing: 'Instalace PicoClaw',
        success: 'PicoClaw úspěšně nainstalováno',
        failed: 'Nepodařilo se nainstalovat PicoClaw',
        uninstalling: 'Odinstalování běhového prostředí...',
        uninstalled: 'Běhové prostředí bylo úspěšně odinstalováno.',
        uninstallFailed: 'Odinstalace se nezdařila.',
        requiredTitle: 'PicoClaw není nainstalováno',
        requiredDescription: 'Nainstalujte PicoClaw před spuštěním běhového prostředí PicoClaw.',
        progressDescription: 'PicoClaw se stahuje a instaluje.',
        stages: {
          preparing: 'Příprava',
          downloading: 'Stahování',
          extracting: 'Extrakce',
          verifying: 'Ověřování',
          installing: 'Instalace probíhá',
          installed: 'Instalováno',
          install_timeout: 'Vypršel časový limit',
          install_failed: 'Selhalo'
        }
      },
      model: {
        requiredTitle: 'Je vyžadována konfigurace modelu',
        requiredDescription: 'Před použitím chatu PicoClaw nakonfigurujte model PicoClaw.',
        docsTitle: 'Průvodce konfigurací',
        docsDesc: 'Podporované modely a protokoly',
        menuLabel: 'Konfigurace modelu',
        modelIdentifier: 'Identifikátor modelu',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Klíč API',
        apiKeyPlaceholder: 'Zadejte klíč API modelu',
        save: 'Uložit',
        saving: 'Ukládání',
        saved: 'Konfigurace modelu uložena',
        saveFailed: 'Nepodařilo se uložit konfiguraci modelu',
        invalid: 'Identifikátor modelu, API Base URL a klíč API jsou povinné'
      },
      uninstall: {
        menuLabel: 'Odinstalovat',
        confirmTitle: 'Odinstalovat PicoClaw',
        confirmContent:
          'Opravdu chcete odinstalovat PicoClaw? Tím smažete spustitelný soubor a všechny konfigurační soubory.',
        confirmOk: 'Odinstalovat',
        confirmCancel: 'Zrušit'
      },
      history: {
        title: 'Historie',
        loading: 'Načítání relací...',
        emptyTitle: 'Zatím žádná historie',
        emptyDescription: 'Zde se zobrazí předchozí relace PicoClaw.',
        loadFailed: 'Nepodařilo se načíst historii relace',
        deleteFailed: 'Smazání relace se nezdařilo',
        deleteConfirmTitle: 'Smazat relaci',
        deleteConfirmContent: 'Opravdu chcete smazat "{{title}}"?',
        deleteConfirmOk: 'Smazat',
        deleteConfirmCancel: 'Zrušit',
        messageCount_one: '{{count}} zpráva',
        messageCount_other: '{{count}} zpráv',
        messageCount: '{{count}} zpráv'
      },
      config: {
        startRuntime: 'Spustit PicoClaw',
        stopRuntime: 'Zastavit PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Přepnout ovládání na PicoClaw?',
        enableConfirmDesc: 'Spuštěním PicoClaw se deaktivuje externí služba MCP.',
        enableConfirmOk: 'Spustit PicoClaw',
        enableConfirmCancel: 'Zrušit',
        title: 'Spustit PicoClaw',
        description: 'Spusťte běhové prostředí a začněte používat asistenta PicoClaw.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Narazili jsme na problém',
      refresh: 'Obnovit'
    },
    fullscreen: {
      toggle: 'Přepnout na celou obrazovku'
    },
    menu: {
      collapse: 'Sbalit nabídku',
      expand: 'Rozbalte nabídku'
    }
  }
};

export default cz;

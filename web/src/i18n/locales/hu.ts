const hu = {
  translation: {
    head: {
      desktop: 'Távoli Asztal',
      login: 'Bejelentkezés',
      changePassword: 'Jelszó megváltoztatása',
      terminal: 'Terminál',
      wifi: 'Wi-Fi',
      storage: 'Képek és fájlmegosztás'
    },
    auth: {
      login: 'Bejelentkezés',
      placeholderUsername: 'Adja meg a felhasználónevet',
      placeholderPassword: 'Adja meg a jelszót',
      placeholderPassword2: 'Adja meg újra a jelszót',
      noEmptyUsername: 'A felhasználónév nem lehet üres',
      noEmptyPassword: 'A jelszó nem lehet üres',
      noAccount:
        'Nem sikerült megszerezni a felhasználói információkat, frissítse az oldalt vagy állítsa vissza a jelszót',
      invalidUser: 'Érvénytelen felhasználónév vagy jelszó',
      locked: 'Túl sok bejelentkezés, kérjük, próbálja újra később',
      globalLocked: 'A rendszer védelem alatt áll, próbálkozzon újra később',
      error: 'Váratlan hiba',
      changePassword: 'Jelszó megváltoztatása',
      changePasswordDesc:
        'Az eszköz biztonsága érdekében módosítsa a webes bejelentkezési jelszót.',
      differentPassword: 'A jelszavak nem egyeznek',
      illegalUsername: 'A felhasználónév illegális karaktereket tartalmaz',
      illegalPassword: 'A jelszó illegális karaktereket tartalmaz',
      forgetPassword: 'Jelszó-emlékeztető',
      ok: 'Ok',
      cancel: 'Mégse',
      loginButtonText: 'Bejelentkezés',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'A részletes lépésekért tekintse meg ezt a dokumentumot:',
        reset3: 'Alapértelmezett webes fiók:',
        reset4: 'Alapértelmezett SSH-fiók:',
        change1: 'Vegye figyelembe, hogy ez a művelet a következő jelszavakat módosítja:',
        change2: 'Webes bejelentkezési jelszó',
        change3: 'Rendszer root jelszava (SSH bejelentkezési jelszó)',
        change4: 'A jelszavak visszaállításához tartsa lenyomva a BOOT gombot a NanoKVM-en.'
      },
      placeholderCurrentPassword: 'Jelenlegi jelszó',
      passwordLength: 'A jelszónak 8 és 72 karakter között kell lennie',
      invalidCurrentPassword: 'A jelenlegi jelszó helytelen'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Wi-Fi beállítása a NanoKVM-hez',
      success: 'Please check the network status of NanoKVM and visit the new IP address.',
      failed: 'A művelet sikertelen, próbálja újra.',
      invalidMode:
        'Az aktuális mód nem támogatja a hálózat beállítását. Kérjük, lépjen az eszközére, és engedélyezze a Wi-Fi konfigurációs módot.',
      confirmBtn: 'Ok',
      finishBtn: 'Kész',
      ap: {
        authTitle: 'Hitelesítés szükséges',
        authDescription: 'A folytatáshoz adja meg a AP jelszót',
        authFailed: 'Érvénytelen AP jelszó',
        passPlaceholder: 'AP jelszót',
        verifyBtn: 'Ellenőrizze'
      }
    },
    desktop: {
      readOnly: 'Csak megtekintés',
      readOnlyTip:
        'Ez a fiók nem tud billentyűzet- vagy egérbemenetet küldeni a célgépnek, ezért a konzol csak a képernyőt jeleníti meg.'
    },
    noConsole: {
      title: 'Ennek a fióknak nincs konzolhozzáférése',
      description:
        'Más képességeket kapott. Nyissa meg az egyik használható oldalt, vagy kérjen konzolhozzáférést egy adminisztrátortól.',
      nothing: 'Ennek a fióknak még nincs engedélye. Kérjen engedélyeket egy adminisztrátortól.'
    },
    screen: {
      scale: 'Skála',
      title: 'Képernyő',
      video: 'Videó mód',
      videoDirectTips:
        'Engedélyezze az HTTPS elemet a "Beállítások > Eszköz" menüpontban ennek a módnak a használatához',
      resolution: 'Felbontás',
      controlRegion: {
        title: 'Egérkalibrálás',
        description:
          'Akkor használja ezt a beállítást, ha a vezérelt eszköz nem 16:9 képarányú felbontást használ, és a kurzor vízszintesen vagy függőlegesen eltolódik.',
        off: 'Kikapcsolva',
        auto: 'Automatikus',
        autoWarning:
          'A kalibrálás sikertelen lehet, ha a felhasználói alkalmazás háttere teljesen fekete.',
        manual: 'Kézi',
        selectedResolution: 'Kijelölt terület felbontása',
        unused: 'Nincs használatban',
        originalResolution: 'Eredeti felbontás',
        selectResolution: 'Válassza ki az eredeti felbontást',
        addResolution: 'Egyéni felbontás hozzáadása',
        add: 'Hozzáadás',
        duplicateResolution: 'Ez a felbontás már létezik.',
        width: 'Szélesség',
        height: 'Magasság',
        apply: 'Számítás és alkalmazás',
        invalidResolution: 'A videó betöltése után adjon meg érvényes eredeti felbontást.',
        select: 'Terület kijelölése',
        clear: 'Automatikus felismerés visszaállítása',
        saveFailed: 'Nem sikerült menteni a bemeneti területet.',
        tooSmall: 'A kijelölt terület túl kicsi.',
        previewUnavailable: 'Az előnézet nem érhető el',
        clearConfirm: 'Visszaállítja a fekete szegélyek automatikus felismerését?',
        dragHint: 'Húzással jelölje ki a távoli asztal területét',
        finish: 'Kész',
        confirm: 'Megerősítés',
        cancel: 'Mégse'
      },
      auto: 'Automatikus',
      autoTips:
        'Bizonyos felbontások esetén képernyőszakadás vagy egéreltolódás léphet fel. Fontolja meg a távoli gép felbontásának módosítását vagy az automatikus mód kikapcsolását.',
      fps: 'FPS',
      customizeFps: 'Testreszabás',
      quality: 'Minőség',
      qualityLossless: 'Veszteségmentes',
      qualityHigh: 'Magas',
      qualityMedium: 'Közepes',
      qualityLow: 'Alacsony',
      frameDetect: 'Képkocka-figyelés',
      frameDetectTip:
        'Elemzi a képkockák közötti különbségeket. A videó stream küldése leáll, ha a távoli gép képernyőjén nem történik változás.',
      resetHdmi: 'HDMI visszaállítása',
      mixedH264: {
        title: 'H.264 adatfolyam-ütközés',
        description:
          'Az H.264 Direct és az H.264 WebRTC egyszerre van használatban. Ez képtörést vagy sérült videót okozhat. Csak egy H.264 módot használjon.'
      },
      webrtcConnectionFailed: {
        title: 'A WebRTC-kapcsolat sikertelen',
        description: 'Ellenőrizze a hálózati kapcsolatot, vagy váltson videómódot.'
      },
      captureStatus: {
        hdmiError: 'HDMI-képernyőhiba',
        unsupportedResolution: 'A jelenlegi felbontás nem támogatott',
        retrieving: 'Kép lekérése...',
        changingResolution: 'Felbontás váltása...',
        updateFailed: 'A kép jelenleg nem frissíthető',
        videoError: 'Videómegjelenítési hiba',
        noHdmi: 'Nem észlelhető HDMI-jel',
        unavailable: 'A kép jelenleg nem jeleníthető meg'
      }
    },
    keyboard: {
      title: 'Billentyűzet',
      paste: 'Beillesztés',
      tips: 'Csak a szabványos billentyűzet betűi és szimbólumai támogatottak',
      placeholder: 'Írja be',
      submit: 'Elküldés',
      virtual: 'Billentyűzet',
      readClipboard: 'Olvasás a vágólapról',
      clipboardPermissionDenied:
        'A vágólap engedélye megtagadva. Kérjük, engedélyezze a vágólaphoz való hozzáférést a böngészőjében.',
      clipboardReadError: 'Nem sikerült beolvasni a vágólapot',
      dropdownEnglish: 'angol',
      dropdownGerman: 'német',
      dropdownFrench: 'francia',
      dropdownRussian: 'orosz',
      dropdownSpanish: 'spanyol',
      shortcut: {
        title: 'Parancsikonok',
        custom: 'Egyedi',
        capture: 'Kattintson ide a parancsikon rögzítéséhez',
        clear: 'Tiszta',
        save: 'Mentés',
        captureTips:
          'A rendszerszintű billentyűk (például a Windows billentyű) rögzítéséhez teljes képernyős engedély szükséges.',
        enterFullScreen: 'Teljes képernyős mód váltása.'
      },
      leaderKey: {
        title: 'Leader billentyű',
        desc: 'Kerülje ki a böngésző korlátozásait, és küldje el a rendszer parancsikonjait közvetlenül a távoli gazdagépnek.',
        howToUse: 'Használat',
        simultaneous: {
          title: 'Egyidejű üzemmód',
          desc1: 'Tartsa lenyomva a Leader billentyűt, majd nyomja meg a gyorsbillentyűt.',
          desc2: 'Intuitív, de ütközhet a rendszer parancsikonjaival.'
        },
        sequential: {
          title: 'Szekvenciális mód',
          desc1:
            'Nyomja meg a Leader billentyűt → nyomja meg sorban a gyorsbillentyűt → nyomja meg újra a Leader billentyűt.',
          desc2: 'Több lépést igényel, de teljesen elkerülhető a rendszerütközések.'
        },
        enable: 'Leader billentyű engedélyezése',
        tip: 'Leader billentyűként beállítva ez a billentyű kizárólag gyorsbillentyű-indítóként működik, és elveszíti alapértelmezett viselkedését.',
        placeholder: 'Nyomja meg a Leader billentyűt',
        shiftRight: 'Jobb Shift',
        ctrlRight: 'Jobb Ctrl',
        metaRight: 'Jobb Win',
        submit: 'Elküldés',
        recorder: {
          rec: 'REC',
          activate: 'Billentyűk aktiválása',
          input: 'Kérjük, nyomja meg a parancsikont...'
        }
      }
    },
    mouse: {
      title: 'Egér',
      cursor: 'Kurzorstílus',
      default: 'Alapértelmezett kurzor',
      pointer: 'Mutató kurzor',
      cell: 'Cella kurzor',
      text: 'Szöveg kurzor',
      grab: 'Markoló kurzor',
      hide: 'Kurzor elrejtése',
      mode: 'Egér mód',
      absolute: 'Abszolút mód',
      relative: 'Relatív mód',
      direction: 'Görgő iránya',
      scrollUp: 'Görgessen felfelé',
      scrollDown: 'Görgessen le',
      speed: 'Görgő sebessége',
      fast: 'Gyors',
      slow: 'Lassú',
      requestPointer:
        'Relatív mód használata. Kattintson az asztalra, hogy megjelenjen az egérmutató.',
      resetHid: 'HID alaphelyzetbe állítása',
      hidOnly: {
        title: 'Csak HID mód',
        desc: 'Ha az egér és a billentyűzet nem válaszol, és az HID alaphelyzetbe állítása nem segít, akkor az NanoKVM és az eszköz közötti kompatibilitási probléma lehet. Próbálja engedélyezni az HID-Csak módot a jobb kompatibilitás érdekében.',
        tip1: 'Az HID-Csak mód engedélyezése leválasztja a virtuális U-lemezt és a virtuális hálózatot',
        tip2: 'HID-Csak módban a képrögzítés le van tiltva',
        tip3: 'A NanoKVM automatikusan újraindul az üzemmódváltás után',
        enable: 'Engedélyezze a HID-Csak módot',
        disable: 'A HID-Csak mód letiltása'
      }
    },
    storage: {
      cards: {
        mount: 'Lemez csatlakoztatása',
        share: 'Fájlmegosztás'
      },
      close: 'Bezárás',
      title: 'Képek és fájlmegosztás',
      empty:
        'Még nincsenek képek. Töltsön fel egy ISO vagy IMG fájlt, vagy másoljon egyet a lemezre a célgépről.',
      notAttached: 'Nincs csatlakoztatva semmi',
      attached: 'Csatlakoztatva: {{name}}',
      eject: 'Kiadás',
      mount: 'Csatlakoztatás',
      mountMode: 'Felszerelési mód',
      mountModeDisk: 'Háttértár',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Fájlkezelő megnyitása',
      refresh: 'Frissítés',
      delete: 'Törlés',
      deleteTitle: 'Adathordozó törlése',
      deleteConfirm: 'Törli a következőt: {{name}}? A benne lévő fájlok elvesznek.',
      downloadImage: 'A kép letöltése',
      typePartition: 'Megosztott fájlok',
      volumeLabel: 'Cserélhető lemez',
      groups: {
        share: 'Fájlmegosztás',
        images: 'Képek'
      },
      failed: 'A művelet nem sikerült',
      hidOnly: 'Csak HID mód: a virtuális lemez nem érhető el',
      disabled: 'A virtuális lemez ki van kapcsolva (Beállítások - Eszköz)',
      force: {
        title: 'Visszaveszi az adathordozót erővel?',
        desc: 'A célgép még használja ezt az adathordozót. A visszavétel újra felsorolja az USB-eszközt, és elveszhet minden, amit még nem írt a lemezre.',
        menuHint:
          'A célgép használja ezt az adathordozót. Nyissa meg a fájlkezelőt az erővel történő visszavételhez.'
      },
      tips: {
        title: 'Hogyan tölts fel képeket',
        usb1: 'Csatlakoztassa a NanoKVM-t a számítógépéhez USB-n keresztül.',
        usb2: 'Ezen az oldalon csatolja a megosztott fájlokat háttértár módban.',
        usb3: 'Nyissa meg a virtuális lemezt a számítógépén, és másolja a kép fájlt a virtuális lemez gyökérkönyvtárába.',
        usb4: 'A másolás végeztével adja ki a lemezt: a lemezkép ezután megjelenik a listában.',
        scp1: 'Győződjön meg róla, hogy a NanoKVM és a számítógépe ugyanazon a helyi hálózaton van.',
        scp2: 'Nyisson meg egy terminált a számítógépén, és használja az SCP parancsot a kép fájl feltöltésére a /data könyvtárba a NanoKVM-en.',
        scp3: 'Példa: scp your-image-path root@your-nanokvm-ip:/data',
        tfCard: 'TF Kártya',
        tf1: 'Ez a módszer támogatott Linux rendszeren',
        tf2: 'Vegye ki a TF kártyát a NanoKVM-ből (a TELJES verzióhoz, először szedje szét a házat).',
        tf3: 'Helyezze a TF kártyát egy kártyaolvasóba, és csatlakoztassa a számítógépéhez.',
        tf4: 'Másolja a képfájlt a TF kártya /data könyvtárába.',
        tf5: 'Helyezze vissza a TF kártyát a NanoKVM-be.'
      },
      job: {
        running: '{{name}} feldolgozása'
      },
      enableDisk: {
        title: 'Bekapcsolja a virtuális lemezt?',
        desc: 'Az adathordozó csatlakoztatásához a virtuális lemez kell, amely jelenleg ki van kapcsolva. Bekapcsolja? A célgép billentyűzete és egere egy pillanatra leválik.',
        menuHint:
          'A virtuális lemez ki van kapcsolva. Kapcsolja be a Beállítások - Eszköz menüben.',
        askDevice:
          'A virtuális lemez ki van kapcsolva. Előbb egy eszköz-engedéllyel rendelkező fióknak kell bekapcsolnia.'
      },
      add: {
        title: 'Adathordozó hozzáadása',
        upload: 'ISO vagy IMG feltöltése',
        fromUrl: 'Letöltés URL-ről',
        url: 'A kép URL-címe',
        urlRequired: 'Adjon meg egy URL-t',
        onlyImages: 'Csak .iso és .img fájlok csatlakoztathatók',
        dropHint: 'Húzzon ide egy ISO vagy IMG fájlt, vagy kattintson a kiválasztáshoz',
        cdromOnlyIso: 'CD-ROM csak ISO 9660 képet tartalmazhat',
        uploadFailed: 'A feltöltés nem sikerült',
        downloadFailed: 'A letöltés nem sikerült',
        uploading: '{{name}} feltöltése',
        downloading: '{{name}} letöltése',
        done: '{{name}} elkészült',
        checksumFailed: 'A lemezkép nem egyezik a SHA-256 ellenőrzőösszeggel.',
        blocked:
          'A célgép használja a lemezt. Biztonságosan válassza le a virtuális USB-meghajtót a célgépen, majd kapcsolja ki a Virtuális lemez kapcsolót a Beállítások > Eszköz menüben.',
        copyHint:
          'A képet SCP-vel is a data partícióra másolhatja, vagy a célgépről is átmásolhatja.'
      },
      files: {
        selectMedium: 'Válasszon adathordozót a rajta lévő fájlok megtekintéséhez.',
        reasonAttached: 'Ez az adathordozó a célgéphez van csatlakoztatva.',
        reasonAttachedHint:
          'Először adja ki: a célgépnek fel kell szabadítania a lemezt, mielőtt a fájlok olvashatók lennének.',
        reasonNotBrowsable:
          'Ez az adathordozó olyan fájlrendszert tartalmaz, amelyet a fájlkezelő nem tud megnyitni.',
        reasonNoLoop: 'Ez az eszköz nem tud lemezképeket csatlakoztatni (nincs loop támogatás).',
        reasonISOImage:
          'Az ISO 9660 képek itt nem böngészhetők. A célgépre továbbra is csatlakoztathatók.',
        empty: 'Ez a mappa üres',
        noMatch: 'Nincs a keresésnek megfelelő fájl.',
        free: '{{size}} szabad',
        search: 'Keresés ebben a mappában',
        sort: {
          name: 'Név',
          size: 'Méret',
          type: 'Típus',
          asc: 'Növekvő',
          desc: 'Csökkenő',
          modified: 'Módosítva'
        },
        upload: 'Fájl feltöltése az adathordozóra',
        deleteFolderTitle: 'Mappa törlése',
        deleteFolderConfirm:
          'Törli a(z) {{name}} mappát és a teljes tartalmát? Ez nem vonható vissza.',
        uploading: 'Feltöltés…',
        uploadFailed: 'A feltöltés nem sikerült',
        exists: '{{name}} már létezik',
        download: 'Letöltés',
        delete: 'Törlés',
        deleteTitle: 'Fájl törlése',
        deleteConfirm: 'Törli a következőt: {{name}} az adathordozóról?',
        folder: 'Mappa',
        itemCount: 'Elemek száma: {{count}}',
        up: 'Ugrás a szülőmappába',
        uploadButton: 'Feltöltés',
        uploadFolder: 'Mappa feltöltése',
        newFolder: 'Új mappa',
        newFolderPlaceholder: 'Mappa neve',
        create: 'Létrehozás',
        dropHint: 'Húzza ide a fájlokat a mappába való feltöltéshez',
        view: {
          list: 'Listanézet',
          grid: 'Ikonnézet'
        }
      },
      yes: 'Igen',
      no: 'Nem'
    },
    script: {
      title: 'Szkriptek',
      upload: 'Feltöltés',
      run: 'Futtatás',
      runBackground: 'Háttérben futtatás',
      runFailed: 'Futtatás sikertelen',
      attention: 'Figyelem',
      delDesc: 'Biztosan törli ezt a fájlt?',
      confirm: 'Igen',
      cancel: 'Nem',
      delete: 'Törlés',
      close: 'Bezárás'
    },
    terminal: {
      title: 'Terminál',
      nanokvm: 'NanoKVM Terminál',
      serial: 'Soros port terminál',
      serialPort: 'Soros port',
      serialPortPlaceholder: 'Adja meg a soros portot',
      baudrate: 'Baudráta',
      parity: 'Paritás',
      parityNone: 'Nincs',
      parityEven: 'Páros',
      parityOdd: 'Páratlan',
      flowControl: 'Áramlásszabályozás',
      flowControlNone: 'Nincs',
      flowControlSoft: 'Szoftveres',
      flowControlHard: 'Hardveres',
      dataBits: 'Adatbitek',
      stopBits: 'Stop bitek',
      confirm: 'Ok',
      sessionUnavailable: 'Ez a terminálmunkamenet befejeződött vagy nem létezik',
      sessionLimit: 'Elérte a terminálmunkamenetek korlátját',
      sessionLimitHint: 'Új terminál megnyitása előtt zárjon be egy meglévő terminálmunkamenetet.',
      newTerminal: 'Új terminál megnyitása',
      selectSession: 'Terminálmunkamenet kiválasztása',
      newSession: 'Új munkamenet',
      noSessions: 'Nincsenek korábbi munkamenetek',
      reuseHint: 'Egy csatlakoztatott munkamenet újrahasználata átveszi azt az oldalától.',
      takenOver: 'Ezt a terminálmunkamenetet egy másik oldalon nyitották meg',
      takenOverHint: 'Egy munkamenet egyszerre csak egy oldalon használható.',
      unresponsive: 'A terminál nem válaszol',
      lastResponse: 'A terminál utoljára ekkor válaszolt: {{time}} ({{seconds}} másodperce)',
      reconnect: 'Újracsatlakozás',
      refreshPage: 'Oldal frissítése',
      closedRemotely: 'Ezt a terminálmunkamenetet a beállítások oldalról zárták be',
      closedRemotelyHint: 'A munkamenetet távolról bezárták. A folytatáshoz nyisson új terminált.',
      sessionEnded: 'A terminálmunkamenet befejeződött',
      sessionEndedHint:
        'A munkamenet az eszközön befejeződött. A folytatáshoz nyisson új terminált.',
      remoteClosed: 'A távoli eszköz bontotta a kapcsolatot',
      remoteClosedHint:
        'A kapcsolatot távolról bezárták. A folytatáshoz csatlakozzon újra vagy nyisson új terminált.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Parancs küldése...',
      sent: 'Parancs elküldve',
      input: 'Adja meg a MAC címet',
      ok: 'Ok'
    },
    download: {
      disabled:
        'A data partíció írásvédett, amíg a célgép használja: új kép nem írható rá, a meglévő fájlok viszont letölthetők.',
      sha256: 'SHA-256 (opcionális)',
      sha256Placeholder: 'Adjon meg egy 64 karakteres SHA-256 ellenőrzőösszeget',
      invalidSHA256: 'A SHA-256 értékének 64 karakteres hexadecimális karakterláncnak kell lennie',
      cancel: 'Mégse',
      cancelFailed: 'A letöltés megszakítása sikertelen'
    },
    power: {
      title: 'Bekapcsolás',
      showConfirm: 'Megerősítés',
      showConfirmTip: 'Az áramellátási műveletekhez külön megerősítés szükséges',
      reset: 'Újraindítás',
      power: 'Bekapcsolás',
      powerShort: 'Bekapcsolás (rövid kattintás)',
      powerLong: 'Bekapcsolás (hosszú kattintás)',
      resetConfirm: 'Folytatja a visszaállítási műveletet?',
      powerConfirm: 'Folytatja az áramellátást?',
      okBtn: 'Igen',
      cancelBtn: 'Nem'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Állítsa be a munkamenetek maximális számát; a 0 korlátlant jelent.',
        sessionLimit: 'Terminál-munkamenetek korlátja',
        maxSessions: 'Munkamenetek maximális száma',
        sessionsUnit: 'munkamenet',
        saveSessionLimit: 'Mentés',
        sessionLimitSaved: 'A terminál-munkamenetek korlátja mentve',
        title: 'Terminál',
        description:
          'Bármely oldalról vagy böngészőből megnyitott webterminálok kezelése. Egy munkamenet bezárása azonnal bontja a termináloldal kapcsolatát.',
        refresh: 'Frissítés',
        empty: 'Jelenleg nincs megnyitott terminálmunkamenet',
        shell: 'NanoKVM terminál',
        serial: 'Soros terminál',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Bezárás',
        closeTitle: 'Bezárja ezt a terminált?',
        closeDesc: 'A termináloldal azonnal leválasztásra kerül.',
        closeOk: 'Bezárás',
        closeCancel: 'Mégse',
        failed: 'A művelet sikertelen',
        startedAt: 'Munkamenet indítva: {{time}} ({{duration}} ezelőtt)',
        elapsedSeconds: '{{seconds}} mp',
        elapsedMinutes: '{{minutes}} perc',
        elapsedHours: '{{hours}} ó {{minutes}} perc',
        reconnect: 'Újracsatlakozás',
        attached: 'Csatlakoztatva',
        detached: 'Leválasztva',
        reconnectTitle: 'Átveszi ezt a terminált?',
        reconnectDesc:
          'Ez a munkamenet egy másik oldalon csatlakozik. Az újracsatlakozás leválasztja azt az oldalt.',
        reconnectOk: 'Újracsatlakozás',
        reconnectCancel: 'Mégse',
        rename: 'Átnevezés',
        renameTitle: 'Terminál átnevezése',
        renamePlaceholder: 'Hagyja üresen az alapértelmezett név használatához',
        renameOk: 'Mentés',
        renameCancel: 'Mégse'
      },
      title: 'Beállítások',
      mcp: {
        title: 'MCP-szolgáltatás',
        service: 'MCP távoli vezérlés',
        serviceDesc:
          'Megbízható MCP-kliensek számára a billentyűzet és az egér vezérlésének, valamint képernyőképek készítésének engedélyezése',
        securityWarning:
          'Az API-kulcs birtokában bárki vezérelheti a távoli gazdagépet és láthatja annak képernyőjét. Használjon HTTPS-t, és csak megbízható hálózatokon engedélyezze.',
        endpoint: 'Végpont',
        apiKey: 'API-kulcs',
        regenerateConfirmTitle: 'Újragenerálja az MCP API-kulcsot?',
        regenerateConfirmDesc: 'A jelenlegi kulcs azonnal érvényét veszti.',
        enableConfirmTitle: 'Engedélyezi a külső MCP-vezérlést?',
        enableConfirmDesc:
          'Az MCP engedélyezése leállítja a PicoClaw-t, és bezár minden aktív PicoClaw-munkamenetet.',
        failed: 'Az MCP-művelet sikertelen',
        copyFailed: 'A másolás sikertelen. Másolja kézzel.',
        okBtn: 'Megerősítés',
        cancelBtn: 'Mégse'
      },
      about: {
        title: 'NanoKVM Névjegy',
        information: 'Információ',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Alkalmazás verzió',
        applicationTip: 'NanoKVM webalkalmazás verziója',
        image: 'Képfájl verzió',
        imageTip: 'NanoKVM rendszerkép verziója',
        deviceKey: 'Eszköz kulcs',
        community: 'Közösség',
        hostname: 'Gazdanév',
        hostnameUpdated: 'Gazdanév frissítve. Az alkalmazáshoz indítsa újra.',
        ipType: {
          Wired: 'Vezetékes',
          Wireless: 'Vezeték nélküli',
          Other: 'Egyéb'
        }
      },
      appearance: {
        title: 'Megjelenés',
        display: 'Kijelző',
        language: 'Nyelv',
        languageDesc: 'Válassza ki a felület nyelvét',
        webTitle: 'Webcím',
        webTitleDesc: 'A weboldal címének testreszabása',
        menuBar: {
          title: 'Menüsor',
          mode: 'Megjelenítési mód',
          modeDesc: 'Menüsor megjelenítése a képernyőn',
          modeOff: 'Ki',
          modeAuto: 'Automatikus elrejtés',
          modeAlways: 'Mindig látható',
          keyboardLedStatus: 'Billentyűzár-jelzők',
          keyboardLedStatusDesc:
            'A távoli számítógép Num Lock, Caps Lock és Scroll Lock állapotának megjelenítése',
          icons: 'Almenü ikonok',
          iconsDesc: 'Almenüikonok megjelenítése a menüsorban'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Távoli billentyűzárak állapota',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Be',
        off: 'Ki',
        unknown: 'Ismeretlen'
      },
      device: {
        title: 'Eszköz',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Soha',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 óra'
        },
        ssh: {
          description: 'Engedélyezze a SSH távoli hozzáférést',
          tip: 'Az engedélyezés előtt állítson be erős jelszót (Fiók - Jelszó módosítása)'
        },
        advanced: 'Speciális beállítások',
        swap: {
          title: 'Csere',
          disable: 'Letiltás',
          description: 'Állítsa be a swap fájl méretét',
          tip: 'Ennek a funkciónak az engedélyezése lerövidítheti az SD-kártya élettartamát!'
        },
        mouseJiggler: {
          title: 'Mouse Jiggler',
          description: 'A távoli gazdagép alvó állapotának megakadályozása',
          disable: 'Letiltás',
          absolute: 'Abszolút mód',
          relative: 'Relatív mód'
        },
        mdns: {
          description: 'Engedélyezze az mDNS felderítési szolgáltatást',
          tip: 'Kikapcsolás, ha nincs rá szükség'
        },
        hdmi: {
          description: 'HDMI/monitor kimenet engedélyezése',
          idleTimeoutTitle: 'Inaktív rögzítés időkorlátja',
          idleTimeoutDescription: 'A HDMI-rögzítés leállítása, ha nincs aktív néző ennyi ideig:',
          minutes: 'perc'
        },
        autostart: {
          title: 'Automatikus indítási parancsfájlok beállításai',
          description: 'A rendszer indításakor automatikusan futó szkriptek kezelése',
          new: 'Új',
          deleteConfirm: 'Biztosan törli ezt a fájlt?',
          yes: 'Igen',
          no: 'Nem',
          scriptName: 'Automatikusan induló szkript neve',
          scriptContent: 'A szkripttartalom automatikus indítása',
          settings: 'Beállítások'
        },
        hidOnly: 'HID-Csak mód',
        hidOnlyDesc:
          'A virtuális eszközök emulálásának leállítása, csak az alapvető HID vezérlés megtartásával',
        disk: 'Virtuális lemez',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Virtuális hálózat',
        networkDesc: 'Virtuális hálózati kártya csatlakoztatása a távoli gazdagépen',
        reboot: 'Újraindítás',
        rebootDesc: 'Biztos, hogy újra akarja indítani a NanoKVM-t?',
        okBtn: 'Igen',
        cancelBtn: 'Nem',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Figyelem',
        updateFailed: 'A virtuális eszköz frissítése nem sikerült'
      },
      network: {
        title: 'Hálózat',
        wifi: {
          title: 'Wi-Fi',
          description: 'Wi-Fi beállítása',
          apMode: 'Az AP mód engedélyezve van, csatlakozzon a Wi-Fihez a QR-kód beolvasásával',
          connect: 'Wi-Fi csatlakoztatása',
          connectDesc1: 'Adja meg a hálózat SSID-jét és jelszavát',
          connectDesc2: 'Adja meg a jelszót a hálózathoz való csatlakozáshoz',
          disconnect: 'Biztosan bontja a hálózati kapcsolatot?',
          failed: 'A csatlakozás sikertelen, próbálja újra.',
          ssid: 'Név',
          password: 'Jelszó',
          joinBtn: 'Csatlakozás',
          confirmBtn: 'OK',
          cancelBtn: 'Mégse'
        },
        tls: {
          description: 'HTTPS protokoll engedélyezése',
          tip: 'Figyelem: A HTTPS használata növelheti a késleltetést, különösen MJPEG videó módban.'
        },
        dns: {
          title: 'DNS',
          description: 'DNS-kiszolgálók beállítása a NanoKVM számára',
          mode: 'Mód',
          dhcp: 'DHCP',
          manual: 'Kézi',
          add: 'DNS hozzáadása',
          save: 'Mentés',
          invalid: 'Adjon meg egy érvényes IP-címet',
          noDhcp: 'Jelenleg nincs elérhető DHCP DNS',
          saved: 'DNS-beállítások mentve',
          saveFailed: 'Nem sikerült menteni a DNS-beállításokat',
          unsaved: 'Nem mentett módosítások',
          maxServers: 'Legfeljebb {{count}} DNS-kiszolgáló engedélyezett',
          dnsServers: 'DNS-kiszolgálók',
          dhcpServersDescription: 'A DNS-kiszolgálók automatikusan DHCP-n keresztül érkeznek',
          manualServersDescription: 'A DNS-kiszolgálók kézzel szerkeszthetők',
          networkDetails: 'Hálózati részletek',
          interface: 'Interfész',
          ipAddress: 'IP-cím',
          subnetMask: 'Alhálózati maszk',
          router: 'Router',
          none: 'Nincs'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Memóriaoptimalizálás',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Memória csere',
          tip: 'Ha a memóriaoptimalizálás engedélyezése után is fennállnak a problémák, próbálja meg engedélyezni a swap memóriát. Ez alapértelmezés szerint a swap fájl méretét 256MB értékre állítja be, amely a "Beállítások > Eszköz" menüpontban állítható be.'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Betöltés...',
        notInstall: 'Tailscale nem található! Kérem, telepítse.',
        install: 'Telepítés',
        installing: 'Telepítés folyamatban',
        failed: 'Telepítés sikertelen',
        retry: 'Frissítse az oldalt, majd próbálja újra. Vagy próbálja meg manuálisan telepíteni.',
        download: 'Letöltés a',
        package: 'telepítési csomag',
        unzip: 'és kicsomagolás',
        upTailscale: 'Töltsön fel tailscale-t a NanoKVM /usr/bin/ könyvtárába',
        upTailscaled: 'Töltsön fel tailscaled-t a NanoKVM /usr/sbin/ könyvtárába',
        refresh: 'Frissítse az aktuális oldalt',
        notRunning: 'Tailscale nem fut. Kérjük, indítsa el a folytatáshoz.',
        run: 'Indítás',
        notLogin:
          'Az eszköz még nincs kötve. Kérem, jelentkezzen be és kösse az eszközt a fiókjához.',
        urlPeriod: 'Ez az url 10 percig érvényes',
        login: 'Bejelentkezés',
        loginSuccess: 'Sikeres bejelentkezés',
        enable: 'Tailscale engedélyezése',
        deviceName: 'Eszköz neve',
        deviceIP: 'Eszköz IP',
        account: 'Fiók',
        logout: 'Kijelentkezés',
        logoutDesc: 'Biztos, hogy ki szeretne jelentkezni?',
        uninstall: 'Eltávolítás Tailscale',
        uninstallDesc: 'Biztosan eltávolítja a Tailscale alkalmazást?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Frissítés keresése',
        queryFailed: 'Verzió lekérdezése sikertelen',
        updateFailed: 'Frissítés sikertelen. Kérem, próbálja újra.',
        isLatest: 'Ön már a legfrissebb verziót használja.',
        available: 'Frissítés elérhető. Biztos, hogy frissít?',
        updating: 'Frissítés elkezdődött. Kérem várjon...',
        confirm: 'Megerősítés',
        cancel: 'Mégse',
        preview: 'Frissítések előnézete',
        previewDesc: 'Korai hozzáférést kap az új funkciókhoz és fejlesztésekhez',
        previewTip:
          'Kérjük, vegye figyelembe, hogy az előzetes verziók hibákat vagy hiányos funkciókat tartalmazhatnak!',
        customServer: {
          title: 'Egyéni frissítési kiszolgáló',
          desc: 'Online frissítések keresése és letöltése a megadott kiszolgálóról',
          invalidUrl:
            'Adjon meg egy érvényes HTTP- vagy HTTPS-kiszolgálókönyvtárat lekérdezés, töredékazonosító és latest.json nélkül.',
          loadFailed: 'Nem sikerült betölteni a frissítési kiszolgáló beállításait.',
          saveFailed: 'Nem sikerült menteni a frissítési kiszolgáló beállításait.',
          saved: 'A frissítési kiszolgáló beállításai mentve.',
          save: 'Mentés',
          confirmTitle: 'Egyéni frissítési kiszolgálót használ?',
          confirmDesc:
            'Az SHA-512 csak azt ellenőrzi, hogy a csomag megfelel-e a kiszolgáló által biztosított jegyzéknek. Nem igazolja, hogy a csomag hivatalos NanoKVM-kiadás. Egy hibás vagy rosszindulatú kiszolgáló használhatatlanná teheti az eszközt, adatvesztést okozhat, vagy veszélyeztetheti a rendszert.',
          confirm: 'Használat mindenképpen',
          previewDisabled:
            'Az előzetes frissítések nem érhetők el, amíg egyéni frissítési kiszolgáló van engedélyezve.'
        },
        offline: {
          title: 'Offline frissítések',
          desc: 'Frissítés helyi telepítőcsomaggal',
          upload: 'Feltöltés',
          checksumPlaceholder: 'SHA-256 ellenőrzőösszeg (opcionális)',
          invalidChecksum: 'A SHA-256 ellenőrzőösszegnek 64 hexadecimális karakterből kell állnia.',
          checksumMismatch: 'Az SHA-256 ellenőrzése sikertelen. Lehet, hogy a csomag sérült.',
          invalidName: 'Érvénytelen fájlnévformátum. Kérjük, töltse le a GitHub kiadásaiból.',
          updateFailed: 'Frissítés sikertelen. Kérem, próbálja újra.'
        }
      },
      account: {
        title: 'Fiók',
        webAccount: 'Webes fiók neve',
        password: 'Jelszó',
        updateBtn: 'Update',
        logoutBtn: 'Kijelentkezés',
        logoutDesc: 'Biztos, hogy ki szeretne jelentkezni?',
        okBtn: 'Igen',
        cancelBtn: 'Nem',
        role: 'Szerepkör',
        roles: {
          admin: 'Adminisztrátor',
          user: 'Felhasználó'
        },
        users: {
          title: 'Felhasználók',
          create: 'Felhasználó létrehozása',
          enabled: 'Engedélyezve',
          disabled: 'Letiltva',
          deviceOwner: 'Eszköz tulajdonosa',
          resetPassword: 'Jelszó visszaállítása',
          delete: 'Törlés',
          deleteConfirm: 'Törli ezt a felhasználót és visszavonja az összes munkamenetét?',
          created: 'Felhasználó létrehozva',
          deleted: 'Felhasználó törölve',
          passwordUpdated: 'Jelszó frissítve',
          loadFailed: 'A felhasználókat nem sikerült betölteni',
          saveFailed: 'A felhasználót nem sikerült menteni',
          deleteFailed: 'A felhasználót nem sikerült törölni',
          editPermissions: 'Engedélyek',
          mcpLossTitle: 'MCP-hozzáférés visszavonása',
          mcpLossDesc:
            '{{name}} elveszíti az MCP-hozzáférést. Az MCP API-kulcsot az egész eszköz közösen használja, így egy másolata az újragenerálásig működik. Az újragenerálás minden MCP-klienst lecsatlakoztat, amíg meg nem kapják az új kulcsot.',
          mcpLossRotate: 'MCP API-kulcs újragenerálása',
          mcpLossKeep:
            'A jelenlegi kulcs érvényes marad, és akinél másolat van, továbbra is vezérelheti a billentyűzetet és az egeret. Később az MCP-beállításokban újragenerálhatja.',
          mcpKeyRotated: 'MCP API-kulcs újragenerálva. Az MCP-klienseknek az új kulcs kell.'
        },
        permissions: {
          title: 'Engedélyek',
          editTitle: 'Engedélyek szerkesztése',
          save: 'Mentés',
          saved: 'Mentve',
          close: 'Bezárás',
          groupConsole: 'Konzol',
          groupTarget: 'Célgép',
          groupLibrary: 'Médiatár',
          groupHost: 'Ez az eszköz',
          groupServices: 'Szolgáltatások',
          consoleView: 'Képernyő megtekintése',
          consoleControl: 'Billentyűzet és egér',
          power: 'Tápellátás és ébresztés',
          mediumAttach: 'Médium csatolása',
          libraryRead: 'Médiatár böngészése',
          libraryWrite: 'Médiatár kezelése',
          terminal: 'Terminál és szkriptek',
          device: 'Eszközbeállítások',
          network: 'Hálózati beállítások',
          update: 'Rendszerfrissítés',
          mcp: 'MCP szolgáltatás',
          tailscale: 'Tailscale',
          ai: 'AI-asszisztens',
          effectConsoleView:
            'Megjeleníti a célgép képernyőjét, és beállítja a minden néző által közösen használt videómódot, felbontást, képsebességet és minőséget.',
          effectConsoleControl: 'Billentyűzet- és egérbevitelt küld a célgépnek.',
          effectPower:
            'Be- és kikapcsolja, valamint újraindítja a célgépet, és kezeli a Wake-on-LAN eszközlistát.',
          effectMediumAttach:
            'Csatolja és kiadja a médiumokat a célgépen, és a megosztott partíción keresztül fájlokat cserél vele.',
          effectLibraryRead: 'Listázza és letölti a lemezképeket és a bennük lévő fájlokat.',
          effectLibraryWrite:
            'Feltölt, létrehoz és töröl lemezképeket, valamint módosítja a bennük lévő fájlokat.',
          effectTerminal: 'Root shellt ad ezen az eszközön, a webes munkamenet megkerülésével.',
          effectDevice:
            'Lehetővé teszi az SSH bekapcsolását (ez is root), az eszköz újraindítását, a nyers adatpartíció átadását a célgépnek, valamint az OLED, HDMI, mDNS, memória és swap beállításainak módosítását.',
          effectNetwork:
            'Módosítja a Wi-Fi, DNS és TLS beállításokat, ami leválaszthatja ezt az eszközt a hálózatról.',
          effectUpdate: 'Firmware-t és alkalmazáscsomagokat telepít.',
          effectMcp:
            'Eszközszintű API-kulcsot ad ki, amely a webes munkameneten kívül vezérli a billentyűzetet, az egeret és a képernyőképeket; egy másolat az engedély visszavonása után is működik, hacsak nem generálják újra a kulcsot, amit az engedély eltávolításakor felajánlunk.',
          effectTailscale: 'Csatlakoztatja ezt az eszközt egy VPN-hálózathoz.',
          effectAi:
            'Olyan helyi felületen keresztül vezérli az eszközt, amelyet a többi engedély nem korlátoz, így gyakorlatilag teljes eszközvezérlést jelent.',
          fullControlWarning: 'Ezek az engedélyek teljes eszközvezérlést jelentenek:',
          emptyWarning: 'Ennek a fióknak nem lesz semmilyen funkciója, csak bejelentkezni tud.',
          impliedBy: 'A(z) {{name}} tartalmazza',
          grantCount_one: '{{count}} engedély',
          grantCount: '{{count}} engedély',
          adminAll: 'Az adminisztrátorok minden engedéllyel rendelkeznek',
          catalogFailed: 'Az engedélylista nem tölthető be. Zárja be az ablakot, és próbálja újra.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Asszisztens',
      empty: 'Nyissa meg a panelt, és indítsa el a feladatot.',
      inputPlaceholder: 'Írja le, mit szeretne tenni az PicoClaw-val',
      newConversation: 'Új beszélgetés',
      processing: 'Feldolgozás...',
      agent: {
        defaultTitle: 'Általános asszisztens',
        defaultDescription: 'Általános csevegési, keresési és munkaterületi súgó.',
        kvmTitle: 'Távoli vezérlés',
        kvmDescription: 'Működtesse a távoli gazdagépet az NanoKVM segítségével.',
        switched: 'Ügynöki szerepkör megváltozott',
        switchFailed: 'Nem sikerült váltani az ügynöki szerepkört'
      },
      send: 'Küldés',
      cancel: 'Mégse',
      status: {
        connecting: 'Csatlakozás az átjáróhoz...',
        connected: 'PicoClaw munkamenet csatlakoztatva',
        disconnected: 'PicoClaw munkamenet lezárva',
        stopped: 'Leállítási kérés elküldve',
        runtimeStarted: 'PicoClaw Runtime elindult',
        runtimeStartFailed: 'Nem sikerült elindítani a PicoClaw Runtime-ot',
        runtimeStopped: 'PicoClaw Runtime leállt',
        runtimeStopFailed: 'Nem sikerült leállítani a PicoClaw Runtime-ot',
        controlSwitchedToMCP: 'A vezérlés átkerült a külső MCP-szolgáltatáshoz'
      },
      connection: {
        runtime: {
          checking: 'Ellenőrzés',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime kész',
          stopped: 'Runtime leállt',
          blockedByMCP: 'A külső MCP-vezérlés aktív',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime nem érhető el',
          configError: 'Konfigurációs hiba'
        },
        transport: {
          connecting: 'Csatlakozás',
          connected: 'Csatlakoztatva',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Üresjárat',
          busy: 'Elfoglalt'
        }
      },
      message: {
        toolAction: 'Akció',
        observation: 'Megfigyelés',
        screenshot: 'Képernyőkép'
      },
      overlay: {
        locked: 'PicoClaw vezérli az eszközt. A kézi bevitel szünetel.'
      },
      control: {
        picoclaw: 'Eszközvezérlés: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Eszközvezérlés: külső MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Eszközvezérlés: kikapcsolva',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Vezérlés átadása',
        release: 'Vezérlés feloldása',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw-vezérlés megadva',
        released: 'PicoClaw-vezérlés feloldva',
        grantFailed: 'Nem sikerült megadni a PicoClaw-vezérlést',
        releaseFailed: 'Nem sikerült feloldani a PicoClaw-vezérlést',
        grantConfirmTitle: 'Átváltja az eszközvezérlést PicoClaw-ra?',
        grantConfirmDesc: 'A külső MCP eszközírásai megszakadnak.'
      },
      install: {
        install: 'PicoClaw telepítése',
        installing: 'PicoClaw telepítése folyamatban',
        success: 'PicoClaw sikeresen telepítve',
        failed: 'Nem sikerült telepíteni PicoClaw',
        uninstalling: 'Runtime eltávolítása...',
        uninstalled: 'A Runtime sikeresen eltávolítva.',
        uninstallFailed: 'Az eltávolítás nem sikerült.',
        requiredTitle: 'PicoClaw nincs telepítve',
        requiredDescription:
          'Telepítse a PicoClaw alkalmazást a PicoClaw Runtime elindítása előtt.',
        progressDescription: 'PicoClaw letöltése és telepítése folyamatban van.',
        stages: {
          preparing: 'Felkészülés',
          downloading: 'Letöltés',
          extracting: 'Kibontás',
          verifying: 'Ellenőrzés',
          installing: 'Telepítés folyamatban',
          installed: 'Telepítve',
          install_timeout: 'Időtúllépés',
          install_failed: 'Sikertelen'
        }
      },
      model: {
        requiredTitle: 'Modellkonfiguráció szükséges',
        requiredDescription: 'A PicoClaw chat használata előtt konfigurálja az PicoClaw modellt.',
        docsTitle: 'Konfigurációs útmutató',
        docsDesc: 'Támogatott modellek és protokollok',
        menuLabel: 'Modell konfigurálása',
        modelIdentifier: 'Modellazonosító',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API-kulcs',
        apiKeyPlaceholder: 'Adja meg a modell API-kulcsát',
        save: 'Mentés',
        saving: 'Mentés',
        saved: 'A modell konfigurációja mentve',
        saveFailed: 'Nem sikerült menteni a modellkonfigurációt',
        invalid: 'A modellazonosító, az API Base URL és az API-kulcs megadása kötelező'
      },
      uninstall: {
        menuLabel: 'Eltávolítás',
        confirmTitle: 'Eltávolítás PicoClaw',
        confirmContent:
          'Biztosan eltávolítja a következőt: PicoClaw? Ezzel törli a végrehajtható fájlt és az összes konfigurációs fájlt.',
        confirmOk: 'Eltávolítás',
        confirmCancel: 'Mégse'
      },
      history: {
        title: 'Előzmények',
        loading: 'Munkamenetek betöltése...',
        emptyTitle: 'Még nincs előzmény',
        emptyDescription: 'A korábbi PicoClaw munkamenetek itt jelennek meg.',
        loadFailed: 'Nem sikerült betölteni a munkamenet-előzményeket',
        deleteFailed: 'Nem sikerült törölni a munkamenetet',
        deleteConfirmTitle: 'Munkamenet törlése',
        deleteConfirmContent: 'Biztos, hogy törölni szeretné a következőt: "{{title}}"?',
        deleteConfirmOk: 'Törlés',
        deleteConfirmCancel: 'Mégse',
        messageCount_one: '{{count}} üzenet',
        messageCount_other: '{{count}} üzenet',
        messageCount: '{{count}} üzenet'
      },
      config: {
        startRuntime: 'PicoClaw indítása',
        stopRuntime: 'PicoClaw leállítása'
      },
      start: {
        enableConfirmTitle: 'Átváltja a vezérlést a PicoClaw-ra?',
        enableConfirmDesc: 'A PicoClaw indítása letiltja a külső MCP-szolgáltatást.',
        enableConfirmOk: 'PicoClaw indítása',
        enableConfirmCancel: 'Mégse',
        title: 'PicoClaw indítása',
        description: 'Indítsa el a Runtime-ot a PicoClaw segéd használatának megkezdéséhez.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Problémába ütköztünk',
      refresh: 'Frissítés'
    },
    fullscreen: {
      toggle: 'Teljes képernyő váltás'
    },
    menu: {
      collapse: 'Menü összecsukása',
      expand: 'Bontsa ki a menüt'
    }
  }
};

export default hu;

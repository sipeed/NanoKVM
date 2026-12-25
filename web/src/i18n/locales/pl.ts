const pl = {
  translation: {
    head: {
      desktop: 'Zdalny pulpit',
      login: 'Logowanie',
      changePassword: 'Zmień Hasło',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Obrazy i udostępnianie plików'
    },
    auth: {
      login: 'Logowanie',
      placeholderUsername: 'Wprowadź nazwę użykownika',
      placeholderPassword: 'wprowadź hasło',
      placeholderPassword2: 'wprowadź hasło ponownie',
      noEmptyUsername: 'nazwa użykownika nie może być pusta',
      noEmptyPassword: 'hasło nie może być puste',
      noAccount:
        'Nie udało się uzyskać informacji o użytkowniku, odśwież stronę lub zresetuj hasło',
      invalidUser: 'Błędne hasło lub nazwa użykownika',
      locked: 'Zbyt wiele loginów, spróbuj ponownie później',
      globalLocked: 'System chroniony, spróbuj ponownie później',
      error: 'niespodziewany błąd',
      changePassword: 'Zmień Hasło',
      changePasswordDesc:
        'Dla bezpieczeństwa Twojego urządzenia, proszę zmień hasło do logowania w sieci.',
      differentPassword: 'hasła nie zgadzają się',
      illegalUsername: 'nazwa użytkownika zawiera niedozwolone znaki',
      illegalPassword: 'hasło zawiera niedozwolone znaki',
      forgetPassword: 'Zapomiałeś hasła?',
      ok: 'Ok',
      cancel: 'Anuluj',
      loginButtonText: 'Zaloguj się',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'Szczegółowe kroki znajdziesz w tym dokumencie:',
        reset3: 'Domyślne konto web:',
        reset4: 'Domyślne konto SSH:',
        change1: 'Pamiętaj, że ta operacja zmieni następujące hasła:',
        change2: 'Hasło logowania web',
        change3: 'Hasło roota systemu (hasło logowania SSH)',
        change4: 'Aby zresetować hasła, naciśnij i przytrzymaj przycisk BOOT na NanoKVM.'
      },
      placeholderCurrentPassword: 'Bieżące hasło',
      passwordLength: 'Hasło musi mieć od 8 do 72 znaków',
      invalidCurrentPassword: 'Bieżące hasło jest nieprawidłowe'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Skonfiguruj Wi-Fi dla NanoKVM',
      success: 'Proszę podejść do urządzenia, aby sprawdzić stan sieci NanoKVM.',
      failed: 'Operacja nie powiodła się, spróbuj ponownie.',
      invalidMode:
        'Bieżący tryb nie obsługuje konfiguracji sieci. Przejdź do swojego urządzenia i włącz tryb konfiguracji Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Zakończono',
      ap: {
        authTitle: 'Wymagane uwierzytelnienie',
        authDescription: 'Aby kontynuować, wprowadź AP hasło',
        authFailed: 'Nieprawidłowe hasło AP',
        passPlaceholder: 'AP hasło',
        verifyBtn: 'Sprawdź'
      }
    },
    desktop: {
      readOnly: 'Tylko podgląd',
      readOnlyTip:
        'To konto nie może wysyłać danych z klawiatury ani myszy do maszyny docelowej, dlatego konsola tylko wyświetla ekran.'
    },
    noConsole: {
      title: 'To konto nie ma dostępu do konsoli',
      description:
        'Przyznano mu inne możliwości. Otwórz jedną ze stron, z których może korzystać, albo poproś administratora o dostęp do konsoli.',
      nothing: 'To konto nie ma jeszcze żadnych uprawnień. Poproś administratora o ich przyznanie.'
    },
    screen: {
      scale: 'Skala',
      title: 'Ekran',
      video: 'Tryb wideo',
      videoDirectTips: 'Włącz HTTPS w „Ustawienia > Urządzenie”, aby korzystać z tego trybu',
      resolution: 'Rozdzielczość',
      controlRegion: {
        title: 'Kalibracja myszy',
        description:
          'Użyj tego ustawienia, gdy kontrolowane urządzenie korzysta z rozdzielczości innej niż 16:9, a kursor jest przesunięty w poziomie lub w pionie.',
        off: 'Wyłączona',
        auto: 'Automatyczna',
        autoWarning:
          'Kalibracja może się nie powieść, gdy aplikacja użytkownika ma całkowicie czarne tło.',
        manual: 'Ręczna',
        selectedResolution: 'Rozdzielczość zaznaczonego obszaru',
        unused: 'Nieużywane',
        originalResolution: 'Oryginalna rozdzielczość',
        selectResolution: 'Wybierz oryginalną rozdzielczość',
        addResolution: 'Dodaj niestandardową rozdzielczość',
        add: 'Dodaj',
        duplicateResolution: 'Ta rozdzielczość już istnieje.',
        width: 'Szerokość',
        height: 'Wysokość',
        apply: 'Oblicz i zastosuj',
        invalidResolution: 'Po uruchomieniu wideo wprowadź prawidłową oryginalną rozdzielczość.',
        select: 'Zaznacz obszar',
        clear: 'Przywróć automatyczne wykrywanie',
        saveFailed: 'Nie udało się zapisać obszaru wejściowego.',
        tooSmall: 'Zaznaczony obszar jest zbyt mały.',
        previewUnavailable: 'Podgląd niedostępny',
        clearConfirm: 'Przywrócić automatyczne wykrywanie czarnych obramowań?',
        dragHint: 'Przeciągnij, aby zaznaczyć obszar pulpitu zdalnego',
        finish: 'Gotowe',
        confirm: 'Potwierdź',
        cancel: 'Anuluj'
      },
      auto: 'Automatyczny',
      autoTips:
        'W określonych rozdzielczościach może wystąpić rozrywanie ekranu lub przesunięcie myszy. Rozważ dostosowanie rozdzielczości zdalnego hosta lub wyłącz tryb automatyczny.',
      fps: 'FPS',
      customizeFps: 'Personalizuj',
      quality: 'Jakość',
      qualityLossless: 'Bezstratny',
      qualityHigh: 'Wysoki',
      qualityMedium: 'Średni',
      qualityLow: 'Niski',
      frameDetect: 'Wykrywanie klatek',
      frameDetectTip:
        'Obliczanie różnicy między klatkami. Zatrzymaj transmisję strumienia wideo, gdy na ekranie zdalnego hosta nie zostaną wykryte żadne zmiany.',
      resetHdmi: 'Resetuj HDMI',
      mixedH264: {
        title: 'Konflikt strumieni H.264',
        description:
          'Strumienie H.264 Direct i H.264 WebRTC są używane jednocześnie. Może to powodować rozrywanie obrazu lub uszkodzenie wideo. Używaj tylko jednego trybu H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Połączenie WebRTC nie powiodło się',
        description: 'Sprawdź połączenie sieciowe lub zmień tryb wideo.'
      },
      captureStatus: {
        hdmiError: 'Błąd obrazu HDMI',
        unsupportedResolution: 'Bieżąca rozdzielczość nie jest obsługiwana',
        retrieving: 'Pobieranie obrazu...',
        changingResolution: 'Przełączanie rozdzielczości...',
        updateFailed: 'Nie można teraz zaktualizować obrazu',
        videoError: 'Błąd wyświetlania wideo',
        noHdmi: 'Nie wykryto sygnału HDMI',
        unavailable: 'Nie można teraz wyświetlić obrazu'
      }
    },
    keyboard: {
      title: 'Klawiatura',
      paste: 'Wklej',
      tips: 'Tylko standardowe klawiaturowe znaki i symbole są obsługiwane.',
      placeholder: 'Proszę wprowadzić coś',
      submit: 'Prześlij',
      virtual: 'Klawiatura',
      readClipboard: 'Czytaj ze schowka',
      clipboardPermissionDenied:
        'Odmowa dostępu do schowka. Zezwól na dostęp do schowka w przeglądarce.',
      clipboardReadError: 'Nie udało się odczytać schowka',
      dropdownEnglish: 'Angielski',
      dropdownGerman: 'niemiecki',
      dropdownFrench: 'Francuski',
      dropdownRussian: 'Rosyjski',
      dropdownSpanish: 'Hiszpański',
      shortcut: {
        title: 'Skróty',
        custom: 'Niestandardowe',
        capture: 'Kliknij tutaj, aby przechwycić skrót',
        clear: 'Jasne',
        save: 'Zapisz',
        captureTips:
          'Przechwytywanie klawiszy systemowych (takich jak klawisz Windows) wymaga uprawnienia do pełnego ekranu.',
        enterFullScreen: 'Przełącz tryb pełnoekranowy.'
      },
      leaderKey: {
        title: 'Klawisz Leader',
        desc: 'Omiń ograniczenia przeglądarki i wyślij skróty systemowe bezpośrednio do zdalnego hosta.',
        howToUse: 'Jak używać',
        simultaneous: {
          title: 'Tryb symultaniczny',
          desc1: 'Naciśnij i przytrzymaj klawisz Leader, a następnie naciśnij skrót.',
          desc2: 'Intuicyjne, ale może kolidować ze skrótami systemowymi.'
        },
        sequential: {
          title: 'Tryb sekwencyjny',
          desc1:
            'Naciśnij klawisz Leader → naciśnij skrót w sekwencji → ponownie naciśnij klawisz Leader.',
          desc2:
            'Wymaga większej liczby kroków, ale całkowicie pozwala uniknąć konfliktów systemowych.'
        },
        enable: 'Włącz klawisz Leader',
        tip: 'Po przypisaniu jako klawisz Leader ten klawisz działa wyłącznie jako wyzwalacz skrótów i traci swoje domyślne zachowanie.',
        placeholder: 'Naciśnij klawisz Leader',
        shiftRight: 'Prawy Shift',
        ctrlRight: 'Prawy Ctrl',
        metaRight: 'Prawy Win',
        submit: 'Prześlij',
        recorder: {
          rec: 'NAGR',
          activate: 'Aktywuj klawisze',
          input: 'Proszę nacisnąć skrót...'
        }
      }
    },
    mouse: {
      title: 'Mysz',
      cursor: 'Styl kursora',
      default: 'Domyślny kursor',
      pointer: 'Wskazujący kursor',
      cell: 'Kursor komórki',
      text: 'Kursor tekstowy',
      grab: 'Kursor chwytania',
      hide: 'Ukruj kursor',
      mode: 'Tryb myszki',
      absolute: 'Tryb bezwzględny',
      relative: 'Tryb względny',
      direction: 'Kierunek kółka przewijania',
      scrollUp: 'Przewiń w górę',
      scrollDown: 'Przewiń w dół',
      speed: 'Szybkość kółka przewijania',
      fast: 'Szybko',
      slow: 'Powoli',
      requestPointer: 'Korzystanie z trybu względnego. Kliknij pulpit, aby uzyskać wskaźnik myszy.',
      resetHid: 'Zresetuj HID',
      hidOnly: {
        title: 'Tryb tylko HID',
        desc: 'Jeśli mysz i klawiatura przestaną odpowiadać, a resetowanie HID nie pomoże, może to oznaczać problem ze zgodnością między NanoKVM a urządzeniem. Spróbuj włączyć tryb HID-Only, aby uzyskać lepszą kompatybilność.',
        tip1: 'Włączenie trybu HID-Only spowoduje odmontowanie wirtualnego dysku U i sieci wirtualnej',
        tip2: 'W trybie HID-Only montowanie obrazu jest wyłączone',
        tip3: 'NanoKVM automatycznie uruchomi się ponownie po przełączeniu trybów',
        enable: 'Włącz tryb HID-Only',
        disable: 'Wyłącz tryb HID-Tylko'
      }
    },
    storage: {
      cards: {
        mount: 'Montowanie dysku',
        share: 'Udostępnianie plików'
      },
      close: 'Zamknij',
      title: 'Obrazy i udostępnianie plików',
      empty:
        'Nie ma jeszcze obrazów. Prześlij plik ISO lub IMG albo skopiuj go na dysk ze zdalnego komputera.',
      notAttached: 'Nic nie jest zamontowane',
      attached: 'Zamontowano: {{name}}',
      eject: 'Wysuń',
      mount: 'Zamontuj',
      mountMode: 'Tryb montowania',
      mountModeDisk: 'Pamięć masowa',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Otwórz menedżer plików',
      refresh: 'Odśwież',
      delete: 'Usuń',
      deleteTitle: 'Usuń nośnik',
      deleteConfirm: 'Usunąć {{name}}? Znajdujące się w nim pliki zostaną utracone.',
      downloadImage: 'Pobierz obraz',
      typePartition: 'Udostępnione pliki',
      volumeLabel: 'Dysk wymienny',
      groups: {
        share: 'Udostępnianie plików',
        images: 'Obrazy'
      },
      failed: 'Operacja nie powiodła się',
      hidOnly: 'Tryb tylko HID: dysk wirtualny jest niedostępny',
      disabled: 'Dysk wirtualny jest wyłączony (Ustawienia - Urządzenie)',
      force: {
        title: 'Odebrać nośnik siłą?',
        desc: 'Zdalny komputer nadal używa tego nośnika. Odebranie go ponownie wyliczy urządzenie USB i może utracić wszystko, czego jeszcze nie zapisało na dysku.',
        menuHint: 'Zdalny komputer używa tego nośnika. Otwórz menedżer plików, aby odebrać go siłą.'
      },
      tips: {
        title: 'Jak przesłać obrazy',
        usb1: 'Podłącz urządzenie NanoKVM do komputera przez USB.',
        usb2: 'Na tej stronie zamontuj udostępnione pliki w trybie pamięci masowej.',
        usb3: 'Otwórz dysk wirtualny na swoim komputerze i skopiuj plik obrazu do katalogu głównego dysku wirtualnego.',
        usb4: 'Po zakończeniu kopiowania wysuń dysk: obraz pojawi się wtedy na liście.',
        scp1: 'Upewnij się że NanoKVM i twój komputer są na tej samej sieci lokalnej.',
        scp2: 'Otwórz terminal na komputerze i użyj komendę SCP aby przesłać obraz do katalogu /data na NanoKVM.',
        scp3: 'Przykład: scp lokalizacja-zrodlowego-obrazu root@ip-twojego-nanokvm:/data',
        tfCard: 'Karta SD',
        tf1: 'Ta metoda jest obsługiwana w systemie Linux',
        tf2: 'Usuń kartę SD od NanoKVM (dla wersji FULL, rozbierz obudowę najpierw).',
        tf3: 'Włóż kartę SD do czytnika kart i podłącz do twojego komputera.',
        tf4: 'Kopjuj obraz do katalogu /data na karcie SD.',
        tf5: 'Włóż kartę SD do NanoKVM.'
      },
      job: {
        running: 'Przetwarzanie {{name}}'
      },
      enableDisk: {
        title: 'Włączyć dysk wirtualny?',
        desc: 'Do zamontowania nośnika potrzebny jest dysk wirtualny, który jest teraz wyłączony. Włączyć go? Klawiatura i mysz zdalnego komputera rozłączą się na chwilę.',
        menuHint: 'Dysk wirtualny jest wyłączony. Włącz go w Ustawienia - Urządzenie.',
        askDevice:
          'Dysk wirtualny jest wyłączony. Najpierw musi go włączyć konto z uprawnieniem do urządzenia.'
      },
      add: {
        title: 'Dodaj nośnik',
        upload: 'Prześlij plik ISO lub IMG',
        fromUrl: 'Pobierz z adresu URL',
        url: 'Adres URL obrazu',
        urlRequired: 'Podaj adres URL',
        onlyImages: 'Można montować tylko pliki .iso i .img',
        dropHint: 'Przeciągnij tutaj plik ISO lub IMG albo kliknij, aby go wybrać',
        cdromOnlyIso: 'CD-ROM może zawierać wyłącznie obraz ISO 9660',
        uploadFailed: 'Przesyłanie nie powiodło się',
        downloadFailed: 'Pobieranie nie powiodło się',
        uploading: 'Przesyłanie {{name}}',
        downloading: 'Pobieranie {{name}}',
        done: '{{name}} jest gotowy',
        checksumFailed: 'Obraz nie zgadza się z sumą kontrolną SHA-256.',
        blocked:
          'Zdalny komputer używa dysku. Bezpiecznie wysuń wirtualny dysk USB na zdalnym komputerze, a następnie wyłącz przełącznik Dysk wirtualny w Ustawienia > Urządzenie.',
        copyHint:
          'Obraz możesz też skopiować do partycji danych przez SCP albo ze zdalnego komputera.'
      },
      files: {
        selectMedium: 'Wybierz nośnik, aby przeglądać znajdujące się na nim pliki.',
        reasonAttached: 'Ten nośnik jest podłączony do zdalnego komputera.',
        reasonAttachedHint:
          'Najpierw go wysuń: zdalny komputer musi zwolnić dysk, zanim będzie można odczytać jego pliki.',
        reasonNotBrowsable: 'Ten nośnik zawiera system plików, którego menedżer nie może otworzyć.',
        reasonNoLoop: 'To urządzenie nie może montować obrazów dysków (brak obsługi loop).',
        reasonISOImage:
          'Obrazu ISO 9660 nie można tu przeglądać. Nadal można go zamontować na zdalnym komputerze.',
        empty: 'Ten folder jest pusty',
        noMatch: 'Żaden plik nie pasuje do wyszukiwania.',
        free: '{{size}} wolne',
        search: 'Szukaj w tym folderze',
        sort: {
          name: 'Nazwa',
          size: 'Rozmiar',
          type: 'Typ',
          asc: 'Rosnąco',
          desc: 'Malejąco',
          modified: 'Zmodyfikowano'
        },
        upload: 'Prześlij plik na nośnik',
        deleteFolderTitle: 'Usuń folder',
        deleteFolderConfirm:
          'Usunąć folder {{name}} wraz z całą zawartością? Tej operacji nie można cofnąć.',
        uploading: 'Przesyłanie…',
        uploadFailed: 'Przesyłanie nie powiodło się',
        exists: '{{name}} już istnieje',
        download: 'Pobierz',
        delete: 'Usuń',
        deleteTitle: 'Usuń plik',
        deleteConfirm: 'Usunąć {{name}} z nośnika?',
        folder: 'Folder',
        itemCount: 'Liczba elementów: {{count}}',
        up: 'Przejdź do folderu nadrzędnego',
        uploadButton: 'Prześlij',
        uploadFolder: 'Prześlij folder',
        newFolder: 'Nowy folder',
        newFolderPlaceholder: 'Nazwa folderu',
        create: 'Utwórz',
        dropHint: 'Upuść tutaj pliki, aby przesłać je do tego folderu',
        view: {
          list: 'Widok listy',
          grid: 'Widok ikon'
        }
      },
      yes: 'Tak',
      no: 'Nie'
    },
    script: {
      title: 'Skrypty',
      upload: 'Prześlij',
      run: 'Uruchom',
      runBackground: 'Uruchomiony w tle',
      runFailed: 'Uruchomienie nie powiodło się',
      attention: 'Uwaga',
      delDesc: 'Czy na pewno chcesz usunąć ten plik?',
      confirm: 'Tak',
      cancel: 'Nie',
      delete: 'Usuń',
      close: 'Zamknij'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'Terminal NanoKVM',
      serial: 'Terminal portu szeregowego',
      serialPort: 'Port szeregowy',
      serialPortPlaceholder: 'Wprowadź port szeregowy',
      baudrate: 'Szybkość transmisji',
      parity: 'Kontrola parzystości',
      parityNone: 'Brak kontroli',
      parityEven: 'Parzysta',
      parityOdd: 'Nieparzysta',
      flowControl: 'Kontrola przepływu',
      flowControlNone: 'Brak kontroli',
      flowControlSoft: 'Programowe',
      flowControlHard: 'Sprzętowe',
      dataBits: 'Bity danych',
      stopBits: 'Bity stopu',
      confirm: 'Ok',
      sessionUnavailable: 'Ta sesja terminala została zakończona lub nie istnieje',
      sessionLimit: 'Osiągnięto limit sesji terminala',
      sessionLimitHint: 'Zamknij istniejącą sesję terminala przed otwarciem kolejnej.',
      newTerminal: 'Otwórz nowy terminal',
      selectSession: 'Wybierz sesję terminala',
      newSession: 'Nowa sesja',
      noSessions: 'Brak wcześniejszych sesji',
      reuseHint: 'Ponowne użycie połączonej sesji przejmie ją z jej strony.',
      takenOver: 'Ta sesja terminala została otwarta na innej stronie',
      takenOverHint: 'Sesja może być używana tylko przez jedną stronę naraz.',
      unresponsive: 'Terminal nie odpowiada',
      lastResponse: 'Terminal ostatnio odpowiedział o {{time}} ({{seconds}} s temu)',
      reconnect: 'Połącz ponownie',
      refreshPage: 'Odśwież stronę',
      closedRemotely: 'Ta sesja terminala została zamknięta na stronie ustawień',
      closedRemotelyHint: 'Sesja została zamknięta zdalnie. Otwórz nowy terminal, aby kontynuować.',
      sessionEnded: 'Sesja terminala została zakończona',
      sessionEndedHint:
        'Sesja została zakończona na urządzeniu. Otwórz nowy terminal, aby kontynuować.',
      remoteClosed: 'Rozłączono przez urządzenie zdalne',
      remoteClosedHint:
        'Połączenie zostało zamknięte zdalnie. Połącz ponownie lub otwórz nowy terminal, aby kontynuować.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Wysyłanie komendy...',
      sent: 'Komenda wysłana',
      input: 'Wprowadź numer adresu MAC',
      ok: 'Ok'
    },
    download: {
      disabled:
        'Partycja danych jest tylko do odczytu, dopóki używa jej zdalny komputer: nie można zapisać nowych obrazów, ale istniejące pliki nadal można pobierać.',
      sha256: 'SHA-256 (opcjonalnie)',
      sha256Placeholder: 'Wprowadź 64-znakową sumę kontrolną SHA-256',
      invalidSHA256: 'SHA-256 musi być 64-znakowym ciągiem szesnastkowym',
      cancel: 'Anuluj',
      cancelFailed: 'Nie udało się anulować pobierania'
    },
    power: {
      title: 'Zasilanie',
      showConfirm: 'Potwierdzenie',
      showConfirmTip: 'Operacje zasilania wymagają dodatkowego potwierdzenia',
      reset: 'Resetuj',
      power: 'Zasilanie',
      powerShort: 'Zasilanie (krótkie kliknięcie)',
      powerLong: 'Zasilanie (długie kliknięcie)',
      resetConfirm: 'Kontynuować operację resetowania?',
      powerConfirm: 'Kontynuować zasilanie?',
      okBtn: 'Tak',
      cancelBtn: 'Nie'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Ustaw maksymalną liczbę sesji; 0 oznacza brak limitu.',
        sessionLimit: 'Limit sesji terminala',
        maxSessions: 'Maksymalna liczba sesji',
        sessionsUnit: 'sesje',
        saveSessionLimit: 'Zapisz',
        sessionLimitSaved: 'Zapisano limit sesji terminala',
        title: 'Terminal',
        description:
          'Zarządzaj terminalami internetowymi otwartymi z dowolnej strony lub przeglądarki. Zamknięcie sesji natychmiast rozłącza jej stronę terminala.',
        refresh: 'Odśwież',
        empty: 'Nie ma obecnie otwartej sesji terminala',
        shell: 'Terminal NanoKVM',
        serial: 'Terminal szeregowy',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Zamknij',
        closeTitle: 'Zamknąć ten terminal?',
        closeDesc: 'Strona terminala zostanie natychmiast rozłączona.',
        closeOk: 'Zamknij',
        closeCancel: 'Anuluj',
        failed: 'Operacja nie powiodła się',
        startedAt: 'Sesja rozpoczęta {{time}} ({{duration}} temu)',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} godz. {{minutes}} min',
        reconnect: 'Połącz ponownie',
        attached: 'Połączono',
        detached: 'Rozłączono',
        reconnectTitle: 'Przejąć ten terminal?',
        reconnectDesc:
          'Ta sesja jest połączona na innej stronie. Ponowne połączenie rozłączy tę stronę.',
        reconnectOk: 'Połącz ponownie',
        reconnectCancel: 'Anuluj',
        rename: 'Zmień nazwę',
        renameTitle: 'Zmień nazwę terminala',
        renamePlaceholder: 'Pozostaw puste, aby użyć domyślnej nazwy',
        renameOk: 'Zapisz',
        renameCancel: 'Anuluj'
      },
      title: 'Ustawienia',
      mcp: {
        title: 'Usługa MCP',
        service: 'Zdalne sterowanie MCP',
        serviceDesc:
          'Zezwalaj zaufanym klientom MCP na sterowanie klawiaturą i myszą oraz wykonywanie zrzutów ekranu',
        securityWarning:
          'Każdy, kto ma ten klucz API, może sterować zdalnym hostem i wyświetlać jego ekran. Używaj HTTPS i włączaj usługę tylko w zaufanych sieciach.',
        endpoint: 'Punkt końcowy',
        apiKey: 'Klucz API',
        regenerateConfirmTitle: 'Wygenerować ponownie klucz API MCP?',
        regenerateConfirmDesc: 'Bieżący klucz natychmiast przestanie działać.',
        enableConfirmTitle: 'Włączyć zewnętrzne sterowanie MCP?',
        enableConfirmDesc:
          'Włączenie MCP zatrzyma PicoClaw i zamknie wszystkie aktywne sesje PicoClaw.',
        failed: 'Operacja MCP nie powiodła się',
        copyFailed: 'Kopiowanie nie powiodło się. Skopiuj ręcznie.',
        okBtn: 'Potwierdź',
        cancelBtn: 'Anuluj'
      },
      about: {
        title: 'NanoKVM - informacje',
        information: 'Informacje o systemie',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Wersja oprogramowania',
        applicationTip: 'Wersja aplikacji web NanoKVM',
        image: 'Wersja obrazu',
        imageTip: 'Wersja obrazu systemu NanoKVM',
        deviceKey: 'Klucz urządzenia',
        community: 'Społeczność',
        hostname: 'Nazwa hosta',
        hostnameUpdated: 'Zaktualizowano nazwę hosta. Uruchom ponownie, aby zastosować.',
        ipType: {
          Wired: 'Przewodowy',
          Wireless: 'Bezprzewodowe',
          Other: 'Inne'
        }
      },
      appearance: {
        title: 'Wygląd',
        display: 'Ekran',
        language: 'Język',
        languageDesc: 'Wybierz język interfejsu',
        webTitle: 'Tytuł strony internetowej',
        webTitleDesc: 'Dostosuj tytuł strony internetowej',
        menuBar: {
          title: 'Pasek menu',
          mode: 'Tryb wyświetlania',
          modeDesc: 'Wyświetl pasek menu na ekranie',
          modeOff: 'Wyłączone',
          modeAuto: 'Automatyczne ukrywanie',
          modeAlways: 'Zawsze widoczny',
          keyboardLedStatus: 'Wskaźniki blokad klawiatury',
          keyboardLedStatusDesc:
            'Wyświetl stan Num Lock, Caps Lock i Scroll Lock zdalnego komputera',
          icons: 'Ikony podmenu',
          iconsDesc: 'Wyświetla ikony podmenu na pasku menu'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Stan blokad zdalnej klawiatury',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Włączone',
        off: 'Wyłączone',
        unknown: 'Nieznany'
      },
      device: {
        title: 'Urządzenie',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Nigdy',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 godzina'
        },
        ssh: {
          description: 'Włącz SSH zdalny dostęp',
          tip: 'Ustaw silne hasło przed włączeniem (Konto - Zmień hasło)'
        },
        advanced: 'Ustawienia zaawansowane',
        swap: {
          title: 'Zamień',
          disable: 'Wyłącz',
          description: 'Ustaw rozmiar pliku wymiany',
          tip: 'Włączenie tej funkcji może skrócić żywotność karty SD!'
        },
        mouseJiggler: {
          title: 'Jiggler myszy',
          description: 'Uniemożliwia uśpienie zdalnego hosta',
          disable: 'Wyłącz',
          absolute: 'Tryb absolutny',
          relative: 'Tryb względny'
        },
        mdns: {
          description: 'Włącz usługę wykrywania mDNS',
          tip: 'Wyłączanie, jeśli nie jest potrzebne'
        },
        hdmi: {
          description: 'Włącz HDMI/wyjście monitora',
          idleTimeoutTitle: 'Limit czasu bezczynności przechwytywania',
          idleTimeoutDescription: 'Zatrzymaj przechwytywanie HDMI po czasie bez aktywnych widzów:',
          minutes: 'min'
        },
        autostart: {
          title: 'Ustawienia skryptów autostartu',
          description:
            'Zarządzaj skryptami uruchamianymi automatycznie podczas uruchamiania systemu',
          new: 'Nowy',
          deleteConfirm: 'Czy na pewno chcesz usunąć ten plik?',
          yes: 'Tak',
          no: 'Nie',
          scriptName: 'Nazwa skryptu autostartu',
          scriptContent: 'Treść skryptu autostartu',
          settings: 'Ustawienia'
        },
        hidOnly: 'HID – tylko tryb',
        hidOnlyDesc:
          'Przestań emulować urządzenia wirtualne, zachowując jedynie podstawową kontrolę HID',
        disk: 'Dysk wirtualny',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Sieć wirtualna',
        networkDesc: 'Zamontuj wirtualną kartę sieciową na zdalnym hoście',
        reboot: 'Uruchom ponownie',
        rebootDesc: 'Czy na pewno chcesz ponownie uruchomić NanoKVM?',
        okBtn: 'Tak',
        cancelBtn: 'Nie',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Uwaga',
        updateFailed: 'Nie udało się zaktualizować urządzenia wirtualnego'
      },
      network: {
        title: 'Sieć',
        wifi: {
          title: 'Wi-Fi',
          description: 'Skonfiguruj Wi-Fi',
          apMode: 'Tryb AP jest włączony, połącz z Wi-Fi skanując kod QR',
          connect: 'Połącz Wi-Fi',
          connectDesc1: 'Wprowadź SSID sieci i hasło',
          connectDesc2: 'Wprowadź hasło, aby połączyć się z tą siecią',
          disconnect: 'Czy na pewno chcesz rozłączyć sieć?',
          failed: 'Połączenie nie powiodło się, spróbuj ponownie.',
          ssid: 'Nazwa',
          password: 'Hasło',
          joinBtn: 'Połącz',
          confirmBtn: 'OK',
          cancelBtn: 'Anuluj'
        },
        tls: {
          description: 'Włącz protokół HTTPS',
          tip: 'Uwaga: użycie HTTPS może zwiększyć opóźnienie, szczególnie w trybie wideo MJPEG.'
        },
        dns: {
          title: 'DNS',
          description: 'Skonfiguruj serwery DNS dla NanoKVM',
          mode: 'Tryb',
          dhcp: 'DHCP',
          manual: 'Ręcznie',
          add: 'Dodaj DNS',
          save: 'Zapisz',
          invalid: 'Wprowadź prawidłowy adres IP',
          noDhcp: 'Brak obecnie dostępnego DNS z DHCP',
          saved: 'Ustawienia DNS zapisane',
          saveFailed: 'Nie udało się zapisać ustawień DNS',
          unsaved: 'Niezapisane zmiany',
          maxServers: 'Dozwolone jest maksymalnie {{count}} serwerów DNS',
          dnsServers: 'Serwery DNS',
          dhcpServersDescription: 'Serwery DNS są automatycznie pobierane z DHCP',
          manualServersDescription: 'Serwery DNS można edytować ręcznie',
          networkDetails: 'Szczegóły sieci',
          interface: 'Interfejs',
          ipAddress: 'Adres IP',
          subnetMask: 'Maska podsieci',
          router: 'Router',
          none: 'Brak'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Optymalizacja pamięci',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Zamień pamięć',
          tip: 'Jeśli po włączeniu optymalizacji pamięci problemy nadal występują, spróbuj włączyć pamięć wymiany. Spowoduje to ustawienie domyślnego rozmiaru pliku wymiany na 256MB, który można dostosować w „Ustawienia > Urządzenie”.'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Ładowanie...',
        notInstall: 'Nie znaleziono Tailscale! Proszę zainstalować.',
        install: 'Instaluj',
        installing: 'Instalowanie',
        failed: 'Instalowanie nie powiodło się',
        retry: 'Odśwież stronę i spróbuj ponownie, albo spróbuj zainstalować manualnie.',
        download: 'Pobierz',
        package: 'pakiet instalacyjny',
        unzip: 'i wypakuj pliki',
        upTailscale: 'Prześlij tailscale do NanoKVM w katalogu /usr/bin/',
        upTailscaled: 'Prześlij tailscaled do NanoKVM w katalogu /usr/sbin/',
        refresh: 'Odśwież obecną stronę',
        notRunning: 'Tailscale nie działa. Rozpocznij, aby kontynuować.',
        run: 'Rozpocznij',
        notLogin:
          'Urządzenie nie zostało jeszcze powiązane. Zaloguj się i powiąż to urządzenie ze swoim kontem.',
        urlPeriod: 'Ten URL jest ważny przez 10 minut',
        login: 'Zaloguj',
        loginSuccess: 'Zalogowanie pomyślne',
        enable: 'Włącz Tailscale',
        deviceName: 'Nazwa urządzenia',
        deviceIP: 'Adres IP urządzenia',
        account: 'Konto',
        logout: 'Wyloguj',
        logoutDesc: 'Czy na pewno chcesz się wylogować?',
        uninstall: 'Odinstaluj Tailscale',
        uninstallDesc: 'Czy na pewno chcesz odinstalować Tailscale?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Sprawdź aktualizacje',
        queryFailed: 'Uzyskanie wersji nie powiodło się',
        updateFailed: 'Aktualizacja nie powiodła się. Spróbuj ponownie.',
        isLatest: 'Oprogramowanie jest aktualne.',
        available: 'Aktualizacja jest dostępna. Czy na pewno chcesz dokonać aktualizacji?',
        updating: 'Aktualizacja rozpoczęta. Proszę czekać...',
        confirm: 'Potwierdź',
        cancel: 'Anuluj',
        preview: 'Podgląd aktualizacji',
        previewDesc: 'Uzyskaj wcześniejszy dostęp do nowych funkcji i ulepszeń',
        previewTip:
          'Należy pamiętać, że wersje poglądowe mogą zawierać błędy lub niekompletną funkcjonalność!',
        customServer: {
          title: 'Niestandardowy serwer aktualizacji',
          desc: 'Sprawdzaj dostępność aktualizacji online i pobieraj je ze wskazanego serwera',
          invalidUrl:
            'Wprowadź prawidłowy adres katalogu serwera HTTP lub HTTPS, bez zapytania, fragmentu ani pliku latest.json.',
          loadFailed: 'Nie udało się wczytać konfiguracji serwera aktualizacji.',
          saveFailed: 'Nie udało się zapisać konfiguracji serwera aktualizacji.',
          saved: 'Konfiguracja serwera aktualizacji została zapisana.',
          save: 'Zapisz',
          confirmTitle: 'Użyć niestandardowego serwera aktualizacji?',
          confirmDesc:
            'SHA-512 sprawdza jedynie, czy pakiet jest zgodny z manifestem dostarczonym przez ten serwer. Nie potwierdza, że pakiet jest oficjalnym wydaniem NanoKVM. Wadliwy lub złośliwy serwer może unieruchomić urządzenie, spowodować utratę danych lub naruszyć bezpieczeństwo systemu.',
          confirm: 'Użyj mimo to',
          previewDisabled:
            'Aktualizacje w wersji testowej są niedostępne, gdy włączony jest niestandardowy serwer aktualizacji.'
        },
        offline: {
          title: 'Aktualizacje offline',
          desc: 'Aktualizacja poprzez lokalny pakiet instalacyjny',
          upload: 'Prześlij',
          checksumPlaceholder: 'Suma kontrolna SHA-256 (opcjonalnie)',
          invalidChecksum: 'Suma kontrolna SHA-256 musi zawierać 64 znaki szesnastkowe.',
          checksumMismatch: 'Weryfikacja SHA-256 nie powiodła się. Pakiet może być uszkodzony.',
          invalidName: 'Nieprawidłowy format nazwy pliku. Proszę pobrać z wydań GitHub.',
          updateFailed: 'Aktualizacja nie powiodła się. Spróbuj ponownie.'
        }
      },
      account: {
        title: 'Konto',
        webAccount: 'Nazwa konta web',
        password: 'Hasło',
        updateBtn: 'Update',
        logoutBtn: 'Wyloguj',
        logoutDesc: 'Czy na pewno chcesz się wylogować?',
        okBtn: 'Tak',
        cancelBtn: 'Nie',
        role: 'Rola',
        roles: {
          admin: 'Administrator',
          user: 'Użytkownik'
        },
        users: {
          title: 'Użytkownicy',
          create: 'Utwórz użytkownika',
          enabled: 'Włączony',
          disabled: 'Wyłączony',
          deviceOwner: 'Właściciel urządzenia',
          resetPassword: 'Zresetuj hasło',
          delete: 'Usuń',
          deleteConfirm: 'Usunąć tego użytkownika i unieważnić wszystkie jego sesje?',
          created: 'Utworzono użytkownika',
          deleted: 'Usunięto użytkownika',
          passwordUpdated: 'Zaktualizowano hasło',
          loadFailed: 'Nie udało się wczytać użytkowników',
          saveFailed: 'Nie udało się zapisać użytkownika',
          deleteFailed: 'Nie udało się usunąć użytkownika',
          editPermissions: 'Uprawnienia',
          mcpLossTitle: 'Odbierz dostęp MCP',
          mcpLossDesc:
            '{{name}} utraci dostęp MCP. Klucz API MCP jest wspólny dla całego urządzenia, więc jego kopia działa, dopóki klucz nie zostanie wygenerowany ponownie. Ponowne wygenerowanie rozłącza wszystkich klientów MCP, dopóki nie otrzymają nowego klucza.',
          mcpLossRotate: 'Wygeneruj ponownie klucz API MCP',
          mcpLossKeep:
            'Obecny klucz pozostaje ważny, a każdy, kto ma kopię, nadal może sterować klawiaturą i myszą. Możesz go wygenerować ponownie później w ustawieniach MCP.',
          mcpKeyRotated:
            'Klucz API MCP wygenerowany ponownie. Klienci MCP potrzebują nowego klucza.'
        },
        permissions: {
          title: 'Uprawnienia',
          editTitle: 'Edytuj uprawnienia',
          save: 'Zapisz',
          saved: 'Zapisano',
          close: 'Zamknij',
          groupConsole: 'Konsola',
          groupTarget: 'Maszyna docelowa',
          groupLibrary: 'Biblioteka nośników',
          groupHost: 'To urządzenie',
          groupServices: 'Usługi',
          consoleView: 'Podgląd ekranu',
          consoleControl: 'Klawiatura i mysz',
          power: 'Zasilanie i wybudzanie',
          mediumAttach: 'Podłącz nośnik',
          libraryRead: 'Przeglądaj bibliotekę',
          libraryWrite: 'Zarządzaj biblioteką',
          terminal: 'Terminal i skrypty',
          device: 'Ustawienia urządzenia',
          network: 'Ustawienia sieci',
          update: 'Aktualizacja systemu',
          mcp: 'Usługa MCP',
          tailscale: 'Tailscale',
          ai: 'Asystent AI',
          effectConsoleView:
            'Pokazuje ekran maszyny docelowej i ustawia tryb wideo, rozdzielczość, liczbę klatek i jakość wspólne dla wszystkich widzów.',
          effectConsoleControl: 'Wysyła wejście z klawiatury i myszy do maszyny docelowej.',
          effectPower:
            'Włącza, wyłącza i resetuje maszynę docelową oraz zarządza listą urządzeń Wake-on-LAN.',
          effectMediumAttach:
            'Montuje i odłącza nośniki na maszynie docelowej oraz wymienia z nią pliki przez współdzieloną partycję.',
          effectLibraryRead: 'Wyświetla i pobiera obrazy oraz pliki w nich zawarte.',
          effectLibraryWrite: 'Wysyła, tworzy i usuwa obrazy oraz zmienia pliki w nich zawarte.',
          effectTerminal: 'Daje powłokę root na tym urządzeniu, z pominięciem sesji webowej.',
          effectDevice:
            'Umożliwia włączenie SSH (również root), restart urządzenia, udostępnienie surowej partycji danych maszynie docelowej oraz zmianę ustawień OLED, HDMI, mDNS, pamięci i swap.',
          effectNetwork: 'Zmienia Wi-Fi, DNS i TLS, co może odciąć to urządzenie od sieci.',
          effectUpdate: 'Instaluje firmware i pakiety aplikacji.',
          effectMcp:
            'Wydaje klucz API obejmujący całe urządzenie, który steruje klawiaturą, myszą i zrzutami ekranu poza sesją webową; kopia działa po odebraniu uprawnienia, chyba że klucz zostanie wygenerowany ponownie, co jest proponowane przy usuwaniu uprawnienia.',
          effectTailscale: 'Dołącza to urządzenie do sieci VPN typu mesh.',
          effectAi:
            'Steruje urządzeniem przez lokalny interfejs, którego pozostałe uprawnienia nie ograniczają, więc oznacza to pełną kontrolę nad urządzeniem.',
          fullControlWarning: 'Te uprawnienia oznaczają pełną kontrolę nad urządzeniem:',
          emptyWarning:
            'To konto nie będzie miało żadnych funkcji i będzie mogło się tylko zalogować.',
          impliedBy: 'Zawarte przez {{name}}',
          grantCount_one: '{{count}} uprawnienie',
          grantCount: '{{count}} uprawnień',
          adminAll: 'Administratorzy mają wszystkie uprawnienia',
          catalogFailed:
            'Nie udało się wczytać listy uprawnień. Zamknij to okno i spróbuj ponownie.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Asystent',
      empty: 'Otwórz panel i rozpocznij zadanie.',
      inputPlaceholder: 'Opisz, co chcesz, aby PicoClaw zrobił',
      newConversation: 'Nowa rozmowa',
      processing: 'Przetwarzanie...',
      agent: {
        defaultTitle: 'Asystent ogólny',
        defaultDescription: 'Ogólna pomoc dotycząca czatu, wyszukiwania i przestrzeni roboczej.',
        kvmTitle: 'Zdalne sterowanie',
        kvmDescription: 'Sterowanie zdalnym hostem poprzez NanoKVM.',
        switched: 'Rola agenta została zmieniona',
        switchFailed: 'Nie udało się zmienić roli agenta'
      },
      send: 'Wyślij',
      cancel: 'Anuluj',
      status: {
        connecting: 'Łączenie z bramką...',
        connected: 'Sesja PicoClaw połączona',
        disconnected: 'Sesja PicoClaw zamknięta',
        stopped: 'Wysłano żądanie zatrzymania',
        runtimeStarted: 'Runtime PicoClaw uruchomiony',
        runtimeStartFailed: 'Nie udało się uruchomić runtime PicoClaw',
        runtimeStopped: 'Runtime PicoClaw zatrzymany',
        runtimeStopFailed: 'Nie udało się zatrzymać runtime PicoClaw',
        controlSwitchedToMCP: 'Sterowanie przełączono na zewnętrzną usługę MCP'
      },
      connection: {
        runtime: {
          checking: 'Sprawdzam',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime gotowy',
          stopped: 'Runtime zatrzymany',
          blockedByMCP: 'Zewnętrzne sterowanie MCP jest aktywne',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime niedostępny',
          configError: 'Błąd konfiguracji'
        },
        transport: {
          connecting: 'Łączenie',
          connected: 'Połączono',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Bezczynność',
          busy: 'Zajęty'
        }
      },
      message: {
        toolAction: 'Akcja',
        observation: 'Obserwacja',
        screenshot: 'Zrzut ekranu'
      },
      overlay: {
        locked: 'PicoClaw steruje urządzeniem. Wprowadzanie ręczne zostało wstrzymane.'
      },
      control: {
        picoclaw: 'Sterowanie urządzeniem: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Sterowanie urządzeniem: zewnętrzny MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Sterowanie urządzeniem: wyłączone',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Przekaż sterowanie',
        release: 'Zwolnij',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Sterowanie PicoClaw przyznane',
        released: 'Sterowanie PicoClaw zwolnione',
        grantFailed: 'Nie udało się przyznać sterowania PicoClaw',
        releaseFailed: 'Nie udało się zwolnić sterowania PicoClaw',
        grantConfirmTitle: 'Przełączyć sterowanie urządzeniem na PicoClaw?',
        grantConfirmDesc: 'Zapisy urządzenia przez zewnętrzny MCP zostaną przerwane.'
      },
      install: {
        install: 'Zainstaluj PicoClaw',
        installing: 'Instalowanie PicoClaw',
        success: 'PicoClaw zainstalowano pomyślnie',
        failed: 'Nie udało się zainstalować PicoClaw',
        uninstalling: 'Odinstalowywanie runtime...',
        uninstalled: 'Runtime został pomyślnie odinstalowany.',
        uninstallFailed: 'Odinstalowanie nie powiodło się.',
        requiredTitle: 'PicoClaw nie jest zainstalowany',
        requiredDescription: 'Zainstaluj PicoClaw przed uruchomieniem runtime PicoClaw.',
        progressDescription: 'PicoClaw jest pobierany i instalowany.',
        stages: {
          preparing: 'Przygotowanie',
          downloading: 'Pobieranie',
          extracting: 'Wypakowywanie',
          verifying: 'Weryfikowanie',
          installing: 'Instalowanie',
          installed: 'Zainstalowano',
          install_timeout: 'Upłynął limit czasu',
          install_failed: 'Niepowodzenie'
        }
      },
      model: {
        requiredTitle: 'Wymagana jest konfiguracja modelu',
        requiredDescription: 'Skonfiguruj model PicoClaw przed użyciem czatu PicoClaw.',
        docsTitle: 'Przewodnik konfiguracji',
        docsDesc: 'Obsługiwane modele i protokoły',
        menuLabel: 'Skonfiguruj model',
        modelIdentifier: 'Identyfikator modelu',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Klucz API',
        apiKeyPlaceholder: 'Wprowadź klucz API modelu',
        save: 'Zapisz',
        saving: 'Zapisywanie',
        saved: 'Konfiguracja modelu została zapisana',
        saveFailed: 'Nie udało się zapisać konfiguracji modelu',
        invalid: 'Identyfikator modelu, API Base URL i klucz API są wymagane'
      },
      uninstall: {
        menuLabel: 'Odinstaluj',
        confirmTitle: 'Odinstaluj PicoClaw',
        confirmContent:
          'Czy na pewno chcesz odinstalować PicoClaw? Spowoduje to usunięcie pliku wykonywalnego i wszystkich plików konfiguracyjnych.',
        confirmOk: 'Odinstaluj',
        confirmCancel: 'Anuluj'
      },
      history: {
        title: 'Historia',
        loading: 'Ładowanie sesji...',
        emptyTitle: 'Nie ma jeszcze historii',
        emptyDescription: 'Tutaj pojawią się poprzednie sesje PicoClaw.',
        loadFailed: 'Nie udało się załadować historii sesji',
        deleteFailed: 'Nie udało się usunąć sesji',
        deleteConfirmTitle: 'Usuń sesję',
        deleteConfirmContent: 'Czy na pewno chcesz usunąć „{{title}}”?',
        deleteConfirmOk: 'Usuń',
        deleteConfirmCancel: 'Anuluj',
        messageCount_one: '{{count}} wiadomość',
        messageCount_other: '{{count}} wiadomości',
        messageCount: '{{count}} wiadomości'
      },
      config: {
        startRuntime: 'Uruchom PicoClaw',
        stopRuntime: 'Zatrzymaj PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Przełączyć sterowanie na PicoClaw?',
        enableConfirmDesc: 'Uruchomienie PicoClaw wyłączy zewnętrzną usługę MCP.',
        enableConfirmOk: 'Uruchom PicoClaw',
        enableConfirmCancel: 'Anuluj',
        title: 'Uruchom PicoClaw',
        description: 'Uruchom runtime, aby rozpocząć korzystanie z asystenta PicoClaw.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Wystąpił problem',
      refresh: 'Odśwież'
    },
    fullscreen: {
      toggle: 'Przełącz tryb pełnoekranowy'
    },
    menu: {
      collapse: 'Zwiń menu',
      expand: 'Rozwiń Menu'
    }
  }
};

export default pl;

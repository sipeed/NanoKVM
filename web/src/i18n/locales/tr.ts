const tr = {
  translation: {
    head: {
      desktop: 'Uzak masaüstü',
      login: 'Giriş',
      changePassword: 'Şifreyi değiştir',
      terminal: 'Uçbirim',
      wifi: 'Wi-Fi',
      storage: 'Disk imajları ve dosya paylaşımı'
    },
    auth: {
      login: 'Giriş',
      placeholderUsername: 'Kullanıcı Adı',
      placeholderPassword: 'Şifre',
      placeholderPassword2: 'Şifrenizi tekrar deneyiniz',
      noEmptyUsername: 'Kullanıcı adı gereklidir',
      noEmptyPassword: 'Şifre gereklidir',
      noAccount:
        'Kullanıcı verileri alınırken hata yaşandı, lütfen sayfayı yenileyiniz ya da şifrenizi sıfırlayınız',
      invalidUser: 'Yanlış kullanıcı adı ya da şifre',
      locked: 'Çok fazla giriş yapıldı, lütfen daha sonra tekrar deneyin',
      globalLocked: 'Sistem koruma altında, lütfen daha sonra tekrar deneyin',
      error: 'Beklenmedik bir hata',
      changePassword: 'Şifrenizi değiştiriniz',
      changePasswordDesc: 'Güvenlik sebebiyle lütfen şifrenizi değiştiriniz!',
      differentPassword: 'Şifreler eşleşmemektedir',
      illegalUsername: 'Kullanıcı adı istenmeyen karakterler içermektedir',
      illegalPassword: 'Şifre istenmeyen karakterler içermektedir',
      forgetPassword: 'Şifremi unuttum',
      ok: 'Tamam',
      cancel: 'İptal',
      loginButtonText: 'Giriş',
      tips: {
        reset1:
          'Şifreleri sıfırlamak için NanoKVM üzerinde bulunan BOOT tuşuna 10 saniye boyunca basılı tutun.',
        reset2: 'Ayrıntılı adımlar için dökümana göz atın:',
        reset3: 'Arayüz varsayılan hesap:',
        reset4: 'Güvenli Kabuk Bağlantısı (SSH) varsayılan hesap:',
        change1: 'Bu işlem şu şifreleri değiştiricektir:',
        change2: 'Arayüz giriş şifresi',
        change3: 'Sistem yöneticisi şifresi (Güvenli Kabuk Bağlantısı (SSH) giriş şifresi)',
        change4:
          'Şifreleri sıfırlamak için NanoKVM üzerinde bulunan BOOT tuşuna 10 saniye boyunca basılı tutun.'
      },
      placeholderCurrentPassword: 'Geçerli şifre',
      passwordLength: 'Şifre 8 ile 72 karakter arasında olmalıdır',
      invalidCurrentPassword: 'Geçerli şifre yanlış'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'NanoKVM için Wi-Fi ayarlarını ayarlayın',
      success: "NanoKVM'in bağlantı durumunu kontrol edin ve yeni IP adresini ziyaret edin.",
      failed: 'İşlem başarısız oldu, lütfen tekrar deneyiniz.',
      invalidMode:
        'Geçerli mod ağ kurulumunu desteklemiyor. Lütfen cihazınıza gidin ve Wi-Fi yapılandırma modunu etkinleştirin.',
      confirmBtn: 'Tamam',
      finishBtn: 'Bitti',
      ap: {
        authTitle: 'Kimlik Doğrulaması Gerekli',
        authDescription: 'Devam etmek için lütfen AP şifresini girin',
        authFailed: 'Geçersiz AP şifresi',
        passPlaceholder: 'AP şifre',
        verifyBtn: 'Doğrula'
      }
    },
    desktop: {
      readOnly: 'Yalnızca izleme',
      readOnlyTip:
        'Bu hesap hedef makineye klavye veya fare girişi gönderemez; bu nedenle konsol yalnızca ekranı gösterir.'
    },
    noConsole: {
      title: 'Bu hesabın konsol erişimi yok',
      description:
        'Hesaba başka yetkiler verilmiş. Kullanabileceği sayfalardan birini açın veya bir yöneticiden konsol erişimi isteyin.',
      nothing: 'Bu hesabın henüz hiçbir izni yok. Bir yöneticiden izin vermesini isteyin.'
    },
    screen: {
      scale: 'Ölçek',
      title: 'Ekran',
      video: 'Görüntü modu',
      videoDirectTips: 'kullanmak için "Ayarlar > Cihaz" HTTPS aktif edin',
      resolution: 'Çözünürlük',
      controlRegion: {
        title: 'Fare Kalibrasyonu',
        description:
          'Kontrol edilen cihaz 16:9 dışında bir çözünürlük kullandığında ve imleç yatay veya dikey olarak hizalanmadığında bu ayarı kullanın.',
        off: 'Kapalı',
        auto: 'Otomatik',
        autoWarning:
          'Kullanıcı uygulamasının arka planı tamamen siyah olduğunda kalibrasyon başarısız olabilir.',
        manual: 'Manuel',
        selectedResolution: 'Seçili Alan Çözünürlüğü',
        unused: 'Kullanılmıyor',
        originalResolution: 'Orijinal Çözünürlük',
        selectResolution: 'Orijinal çözünürlüğü seçin',
        addResolution: 'Özel çözünürlük ekle',
        add: 'Ekle',
        duplicateResolution: 'Bu çözünürlük zaten mevcut.',
        width: 'Genişlik',
        height: 'Yükseklik',
        apply: 'Hesapla ve Uygula',
        invalidResolution: 'Video hazır olduktan sonra geçerli bir orijinal çözünürlük girin.',
        select: 'Alan Seç',
        clear: 'Otomatik Ayarı Geri Yükle',
        saveFailed: 'Giriş alanı kaydedilemedi.',
        tooSmall: 'Seçili alan çok küçük.',
        previewUnavailable: 'Önizleme kullanılamıyor',
        clearConfirm: 'Otomatik siyah kenar algılama geri yüklensin mi?',
        dragHint: 'Uzak masaüstü alanını seçmek için sürükleyin',
        finish: 'Bitti',
        confirm: 'Onayla',
        cancel: 'İptal'
      },
      auto: 'Otomatik',
      autoTips:
        'Belirli çözünürlüklerde ekran yırtılması veya fare kayması meydana gelebilir. Bu durumda uzak ana bilgisayarın çözünürlüğünü ayarlamayı ya da otomatik modu devre dışı bırakmayı deneyin.',
      fps: 'Saniyedeki kare sayısı',
      customizeFps: 'Kişiselleştir',
      quality: 'Kalite',
      qualityLossless: 'Kayıpsız',
      qualityHigh: 'Yüksek',
      qualityMedium: 'Orta',
      qualityLow: 'Düşük',
      frameDetect: 'Kareleri algıla',
      frameDetectTip:
        'Gönderilen kareler arasındaki farkı hesaplar. Uzak ana bilgisayardan gönderilen yayında bir değişiklik yoksa görüntü yayınını durdurur.',
      resetHdmi: 'HDMI sıfırla',
      mixedH264: {
        title: 'H.264 akış çakışması',
        description:
          'H.264 Direct ve H.264 WebRTC aynı anda kullanılıyor. Bu, ekran yırtılmasına veya bozuk videoya neden olabilir. Lütfen yalnızca bir H.264 modu kullanın.'
      },
      webrtcConnectionFailed: {
        title: 'WebRTC bağlantısı başarısız',
        description: 'Ağ bağlantısını kontrol edin veya video modunu değiştirin.'
      },
      captureStatus: {
        hdmiError: 'HDMI ekran hatası',
        unsupportedResolution: 'Geçerli çözünürlük desteklenmiyor',
        retrieving: 'Ekran alınıyor...',
        changingResolution: 'Çözünürlük değiştiriliyor...',
        updateFailed: 'Ekran şu anda güncellenemiyor',
        videoError: 'Video görüntüleme hatası',
        noHdmi: 'HDMI sinyali algılanmadı',
        unavailable: 'Ekran şu anda gösterilemiyor'
      }
    },
    keyboard: {
      title: 'Klavye',
      paste: 'Yapıştır',
      tips: 'Sadece standart klavye harfleri ve sembolleri desteklenmektedir.',
      placeholder: 'Girdi',
      submit: 'Gönder',
      virtual: 'Klavye',
      readClipboard: 'Panodan Oku',
      clipboardPermissionDenied:
        'Pano izni reddedildi. Lütfen tarayıcınızda pano erişimine izin verin.',
      clipboardReadError: 'Pano okunamadı',
      dropdownEnglish: 'İngilizce',
      dropdownGerman: 'Almanca',
      dropdownFrench: 'Fransızca',
      dropdownRussian: 'Rusça',
      dropdownSpanish: 'İspanyolca',
      shortcut: {
        title: 'Kısayollar',
        custom: 'Özel',
        capture: 'Kısayolu yakalamak için burayı tıklayın',
        clear: 'Temizle',
        save: 'Kaydet',
        captureTips:
          'Windows tuşu gibi sistem düzeyi tuşları yakalamak için tam ekran izni gerekir.',
        enterFullScreen: 'Tam ekran moduna geçiş yapın.'
      },
      leaderKey: {
        title: 'Leader Tuşu',
        desc: 'Tarayıcı kısıtlamalarını atlayın ve sistem kısayollarını doğrudan uzak ana bilgisayara gönderin.',
        howToUse: 'Nasıl Kullanılır',
        simultaneous: {
          title: 'Eşzamanlı Mod',
          desc1: 'Leader tuşunu basılı tutun, ardından kısayola basın.',
          desc2: 'Sezgisel, ancak sistem kısayollarıyla çakışabilir.'
        },
        sequential: {
          title: 'Sıralı Mod',
          desc1: 'Leader tuşuna basın → kısayola sırayla basın → Leader tuşuna tekrar basın.',
          desc2: 'Daha fazla adım gerektirir ancak sistem çakışmalarını tamamen önler.'
        },
        enable: 'Leader tuşunu etkinleştir',
        tip: 'Leader tuşu olarak atandığında bu tuş yalnızca kısayol tetikleyici olarak çalışır ve varsayılan davranışını kaybeder.',
        placeholder: 'Leader tuşuna basın',
        shiftRight: 'Sağ Shift',
        ctrlRight: 'Sağ Ctrl',
        metaRight: 'Sağ Win',
        submit: 'Gönder',
        recorder: {
          rec: 'KAYIT',
          activate: 'Tuşları etkinleştir',
          input: 'Lütfen kısayola basın...'
        }
      }
    },
    mouse: {
      title: 'Fare',
      cursor: 'İmleç sitili',
      default: 'Varsayılan imleç',
      pointer: 'Nokta imleç',
      cell: 'Artı imleç',
      text: 'Yazı imleç',
      grab: 'El imleç',
      hide: 'İmleci gizle',
      mode: 'Fare modu',
      absolute: 'Mutlak fare modu',
      relative: 'Bağıl fare modu',
      direction: 'Kaydırma tekerleği yönü',
      scrollUp: 'Yukarı kaydır',
      scrollDown: 'Aşağı kaydır',
      speed: 'Kaydırma tekerleği hızı',
      fast: 'Hızlı',
      slow: 'Yavaş',
      requestPointer: 'Bağıl fare modu kullanılıyor. Masaüstüne tıklayarak imleç elde edinin.',
      resetHid: 'HID’yi sıfırla',
      hidOnly: {
        title: 'Yalnızca HID modu',
        desc: 'Fare ve klavye yanıt vermeyi durdurursa ve HID sıfırlama yardımcı olmazsa, NanoKVM ile cihaz arasında bir uyumluluk sorunu olabilir. Daha iyi uyumluluk için yalnızca HID modunu etkinleştirmeyi deneyin.',
        tip1: 'Yalnızca HID modunu etkinleştirmek sanal U-disk’i ve sanal ağı ayırır',
        tip2: 'Yalnızca HID modunda imaj bağlama devre dışıdır',
        tip3: 'NanoKVM mod değişiminden sonra kendiliğinden yeniden başlatılacaktır',
        enable: 'Yalnızca HID modunu etkinleştir',
        disable: 'Yalnızca HID modunu devre dışı bırak'
      }
    },
    storage: {
      cards: {
        mount: 'Disk bağlama',
        share: 'Dosya paylaşımı'
      },
      close: 'Kapat',
      title: 'Disk imajları ve dosya paylaşımı',
      empty:
        'Henüz imaj yok. Bir ISO veya IMG yükleyin ya da hedef makineden diske bir tane kopyalayın.',
      notAttached: 'Hiçbir şey bağlı değil',
      attached: 'Bağlı: {{name}}',
      eject: 'Çıkar',
      mount: 'Bağla',
      mountMode: 'Montaj modu',
      mountModeDisk: 'Yığın depolama',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Dosya yöneticisini aç',
      refresh: 'Yenile',
      delete: 'Sil',
      deleteTitle: 'Ortamı sil',
      deleteConfirm: '{{name}} silinsin mi? İçindeki dosyalar kaybolur.',
      downloadImage: 'İmajı indir',
      typePartition: 'Paylaşılan dosyalar',
      volumeLabel: 'Çıkarılabilir disk',
      groups: {
        share: 'Dosya paylaşımı',
        images: 'İmajlar'
      },
      failed: 'İşlem başarısız oldu',
      hidOnly: 'Yalnızca HID modu: sanal disk kullanılamıyor',
      disabled: 'Sanal disk devre dışı (Ayarlar - Aygıt)',
      force: {
        title: 'Ortam zorla geri alınsın mı?',
        desc: 'Hedef makine bu ortamı hâlâ kullanıyor. Geri almak USB aygıtını yeniden numaralandırır ve diske henüz yazmadığı her şeyi kaybedebilir.',
        menuHint:
          'Hedef makine bu ortamı kullanıyor. Zorla geri almak için dosya yöneticisini açın.'
      },
      tips: {
        title: 'Nasıl yüklenir',
        usb1: "NanoKVM'i bilgisayarınıza USB ile bağlayın.",
        usb2: 'Bu sayfada paylaşılan dosyaları yığın depolama modunda bağlayın.',
        usb3: 'Sanal diski bilgisayarınızda açın ve disk imajı dosyanızı sanal diskin kök dizinine kopyalayın.',
        usb4: 'Kopyalama bitince diski çıkarın: imaj ardından listede görünür.',
        scp1: 'NanoKVM ve bilgisayarınızın aynı yerel ağda bulunduğundan emin olun.',
        scp2: "Bilgisayarınızda uçbirimi açın ve disk imajı dosyanını SCP komudunu kullanarak NanoKVM'in /data dizinine yükleyin.",
        scp3: 'Örnek: scp senin-disk-imajı-dizinin root@senin-nanokvm-ip:/data',
        tfCard: 'micro SD kart',
        tf1: 'Bu yöntem Linux sistemlerde desteklenmektedir.',
        tf2: "NanoKVM'den micro SD kartı çıkartın(TAM sürüm için öncelikle kutuyu sökün).",
        tf3: 'micro SD kartı kart okuyucusuna takın ve bilgisayarınıza bağlayın.',
        tf4: 'Disk imajı dosyanını micro SD kartın /data dizinine kopyalayın.',
        tf5: "micro SD kartı NanoKVM'e geri yerleştirin."
      },
      job: {
        running: '{{name}} işleniyor'
      },
      enableDisk: {
        title: 'Sanal disk etkinleştirilsin mi?',
        desc: 'Bir ortamı bağlamak için şu anda kapalı olan sanal disk gerekir. Şimdi etkinleştirilsin mi? Hedef makinenin klavyesi ve faresinin bağlantısı bir an kesilir.',
        menuHint: 'Sanal disk devre dışı. Ayarlar - Aygıt bölümünden etkinleştirin.',
        askDevice:
          'Sanal disk kapalı. Önce cihaz iznine sahip bir hesabın etkinleştirmesi gerekiyor.'
      },
      add: {
        title: 'Ortam ekle',
        upload: 'ISO veya IMG yükle',
        fromUrl: "URL'den indir",
        url: "İmaj URL'si",
        urlRequired: 'Lütfen bir URL girin',
        onlyImages: 'Yalnızca .iso ve .img dosyaları bağlanabilir',
        dropHint: 'ISO veya IMG dosyasını buraya sürükleyin ya da seçmek için tıklayın',
        cdromOnlyIso: 'Bir CD-ROM yalnızca ISO 9660 imajı taşıyabilir',
        uploadFailed: 'Yükleme başarısız oldu',
        downloadFailed: 'İndirme başarısız oldu',
        uploading: '{{name}} yükleniyor',
        downloading: '{{name}} indiriliyor',
        done: '{{name}} hazır',
        checksumFailed: 'İmaj, SHA-256 sağlama toplamıyla eşleşmiyor.',
        blocked:
          'Hedef makine bu diski kullanıyor. Hedef makinede sanal USB sürücüsünü güvenli şekilde çıkarın, ardından Ayarlar > Aygıt bölümünden Sanal Disk anahtarını kapatın.',
        copyHint: 'İmajı SCP ile veri bölümüne ya da hedef makineden doğrudan kopyalayabilirsiniz.'
      },
      files: {
        selectMedium: 'Dosyalarını görmek için bir ortam seçin.',
        reasonAttached: 'Bu ortam hedef makineye bağlı.',
        reasonAttachedHint:
          'Önce çıkarın: dosyalarının okunabilmesi için hedef makinenin diski bırakması gerekir.',
        reasonNotBrowsable: 'Bu ortam, dosya yöneticisinin açamadığı bir dosya sistemi içeriyor.',
        reasonNoLoop: 'Bu aygıt disk imajlarını bağlayamıyor (loop desteği yok).',
        reasonISOImage:
          'ISO 9660 imajının içeriği burada görüntülenemez. İmaj hedef makineye yine bağlanabilir.',
        empty: 'Bu klasör boş',
        noMatch: 'Aramanızla eşleşen dosya yok.',
        free: '{{size}} boş',
        search: 'Bu klasörde ara',
        sort: {
          name: 'Ad',
          size: 'Boyut',
          type: 'Tür',
          asc: 'Artan',
          desc: 'Azalan',
          modified: 'Değiştirilme'
        },
        upload: 'Ortama dosya yükle',
        deleteFolderTitle: 'Klasörü sil',
        deleteFolderConfirm:
          '{{name}} klasörü ve içindeki her şey silinsin mi? Bu işlem geri alınamaz.',
        uploading: 'Yükleniyor…',
        uploadFailed: 'Yükleme başarısız oldu',
        exists: '{{name}} zaten var',
        download: 'İndir',
        delete: 'Sil',
        deleteTitle: 'Dosyayı sil',
        deleteConfirm: '{{name}} ortamdan silinsin mi?',
        folder: 'Klasör',
        itemCount: '{{count}} öğe',
        up: 'Bir üst dizine çık',
        uploadButton: 'Dosya yükle',
        uploadFolder: 'Klasör yükle',
        newFolder: 'Yeni klasör',
        newFolderPlaceholder: 'Klasör adı',
        create: 'Oluştur',
        dropHint: 'Dosyaları geçerli klasöre yüklemek için buraya sürükleyin',
        view: {
          list: 'Liste görünümü',
          grid: 'Izgara görünümü'
        }
      },
      yes: 'Evet',
      no: 'Hayır'
    },
    script: {
      title: 'Betikler',
      upload: 'Yükle',
      run: 'Çalıştır',
      runBackground: 'Arka planda çalıştır',
      runFailed: 'Çalıştırma başarısız oldu',
      attention: 'Dikkat',
      delDesc: 'Bu dosyayı silmek istediğinden emin misin?',
      confirm: 'Evet',
      cancel: 'Hayır',
      delete: 'Sil',
      close: 'Kapat'
    },
    terminal: {
      title: 'Uçbirim',
      nanokvm: 'NanoKVM Uçbirimi',
      serial: 'Serial Port Uçbirimi',
      serialPort: 'Seri port',
      serialPortPlaceholder: 'Lütfen serial portunu giriniz',
      baudrate: 'Baud hızı',
      parity: 'Eşlik kontrolü',
      parityNone: 'Yok',
      parityEven: 'Çift',
      parityOdd: 'Tek',
      flowControl: 'Akış kontrolü',
      flowControlNone: 'Yok',
      flowControlSoft: 'Yazılımsal',
      flowControlHard: 'Donanımsal',
      dataBits: 'Veri bitleri',
      stopBits: 'Dur bitleri',
      confirm: 'Tamam',
      sessionUnavailable: 'Bu terminal oturumu sona erdi veya mevcut değil',
      sessionLimit: 'Terminal oturumu sınırına ulaşıldı',
      sessionLimitHint: 'Başka bir terminal açmadan önce mevcut bir terminal oturumunu kapatın.',
      newTerminal: 'Yeni terminal aç',
      selectSession: 'Terminal oturumu seç',
      newSession: 'Yeni oturum',
      noSessions: 'Önceki oturum yok',
      reuseHint: 'Bağlı bir oturumu yeniden kullanmak, onu sayfasından devralır.',
      takenOver: 'Bu terminal oturumu başka bir sayfada açıldı',
      takenOverHint: 'Bir oturum aynı anda yalnızca bir sayfada kullanılabilir.',
      unresponsive: 'Terminal yanıt vermiyor',
      lastResponse: 'Terminal en son {{time}} tarihinde yanıt verdi ({{seconds}} saniye önce)',
      reconnect: 'Yeniden bağlan',
      refreshPage: 'Sayfayı yenile',
      closedRemotely: 'Bu terminal oturumu ayarlar sayfasından kapatıldı',
      closedRemotelyHint: 'Oturum uzaktan kapatıldı. Devam etmek için yeni bir terminal açın.',
      sessionEnded: 'Terminal oturumu sona erdi',
      sessionEndedHint: 'Oturum cihazda sona erdi. Devam etmek için yeni bir terminal açın.',
      remoteClosed: 'Uzak cihaz bağlantıyı kesti',
      remoteClosedHint:
        'Bağlantı uzaktan kapatıldı. Devam etmek için yeniden bağlanın veya yeni bir terminal açın.'
    },
    wol: {
      title: 'Ağ Üzerinden Uyandırma (WOL)',
      sending: 'Komut gönderiliyor...',
      sent: 'Komut gönderildi',
      input: 'MAC adresi girin',
      ok: 'Tamam'
    },
    download: {
      disabled:
        'Veri bölümü, hedef makine kullandığı sürece salt okunurdur: yeni imaj yazılamaz, mevcut dosyalar indirilebilir.',
      sha256: 'SHA-256 (isteğe bağlı)',
      sha256Placeholder: '64 karakterlik SHA-256 sağlama toplamını girin',
      invalidSHA256: 'SHA-256, 64 karakterlik bir onaltılık dize olmalıdır',
      cancel: 'İptal',
      cancelFailed: 'İndirme iptal edilemedi'
    },
    power: {
      title: 'Güç',
      showConfirm: 'Doğrulama',
      showConfirmTip: 'Güç ile ilgili işlemler fazladan doğrulama gerektirir',
      reset: 'Sıfırla',
      power: 'Güç',
      powerShort: 'Güç tuşu (bas-çek)',
      powerLong: 'Güç tuşu (uzun bas)',
      resetConfirm: 'Sıfırlama işlemine devam etmek istediğinizden emin misiniz?',
      powerConfirm: 'Güç işlemine devam etmek istediğinizden emin misiniz?',
      okBtn: 'Evet',
      cancelBtn: 'Hayır'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'En fazla oturum sayısını ayarlayın; 0 sınırsız anlamına gelir.',
        sessionLimit: 'Terminal oturum sınırı',
        maxSessions: 'En fazla oturum sayısı',
        sessionsUnit: 'oturum',
        saveSessionLimit: 'Kaydet',
        sessionLimitSaved: 'Terminal oturum sınırı kaydedildi',
        title: 'Terminal',
        description:
          'Herhangi bir sayfa veya tarayıcıdan açılan web terminallerini yönetin. Bir oturumu kapatmak, terminal sayfasının bağlantısını hemen keser.',
        refresh: 'Yenile',
        empty: 'Şu anda açık terminal oturumu yok',
        shell: 'NanoKVM Terminali',
        serial: 'Seri terminal',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Kapat',
        closeTitle: 'Bu terminal kapatılsın mı?',
        closeDesc: 'Terminal sayfasının bağlantısı hemen kesilecektir.',
        closeOk: 'Kapat',
        closeCancel: 'İptal',
        failed: 'İşlem başarısız oldu',
        startedAt: 'Oturum {{time}} tarihinde başlatıldı ({{duration}} önce)',
        elapsedSeconds: '{{seconds}} sn',
        elapsedMinutes: '{{minutes}} dk',
        elapsedHours: '{{hours}} sa {{minutes}} dk',
        reconnect: 'Yeniden bağlan',
        attached: 'Bağlı',
        detached: 'Bağlantısı kesildi',
        reconnectTitle: 'Bu terminal devralınsın mı?',
        reconnectDesc:
          'Bu oturum başka bir sayfada bağlı. Yeniden bağlanmak o sayfanın bağlantısını keser.',
        reconnectOk: 'Yeniden bağlan',
        reconnectCancel: 'İptal',
        rename: 'Yeniden adlandır',
        renameTitle: 'Terminali yeniden adlandır',
        renamePlaceholder: 'Varsayılan adı kullanmak için boş bırakın',
        renameOk: 'Kaydet',
        renameCancel: 'İptal'
      },
      title: 'Ayarlar',
      mcp: {
        title: 'MCP Hizmeti',
        service: 'MCP uzaktan kumanda',
        serviceDesc:
          'Güvenilir MCP istemcilerinin klavye ve fareyi kontrol etmesine ve ekran görüntüsü almasına izin verin',
        securityWarning:
          'Bu API anahtarına sahip herkes uzak ana bilgisayarı kontrol edebilir ve ekranını görebilir. HTTPS kullanın ve hizmeti yalnızca güvenilir ağlarda etkinleştirin.',
        endpoint: 'Uç nokta',
        apiKey: 'API anahtarı',
        regenerateConfirmTitle: 'MCP API anahtarı yeniden oluşturulsun mu?',
        regenerateConfirmDesc: 'Geçerli anahtar hemen çalışmayı durduracaktır.',
        enableConfirmTitle: 'Harici MCP kontrolü etkinleştirilsin mi?',
        enableConfirmDesc:
          'MCP etkinleştirildiğinde PicoClaw durdurulur ve tüm etkin PicoClaw oturumları kapatılır.',
        failed: 'MCP işlemi başarısız oldu',
        copyFailed: 'Kopyalama başarısız. Elle kopyalayın.',
        okBtn: 'Onayla',
        cancelBtn: 'İptal'
      },
      about: {
        title: 'NanoKVM Hakkında',
        information: 'Bilgi',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Uygulama sürümü',
        applicationTip: 'NanoKVM web uygulaması sürümü',
        image: 'İmaj Sürümü',
        imageTip: 'NanoKVM sistem imajı sürümü',
        deviceKey: 'Cihaz Anahtarı',
        community: 'Topluluk',
        hostname: 'Ana makine adı',
        hostnameUpdated: 'Hostname güncellendi. Uygulamak için yeniden başlatın.',
        ipType: {
          Wired: 'Kablolu bağlantı',
          Wireless: 'Kablosuz bağlantı',
          Other: 'Diğer'
        }
      },
      appearance: {
        title: 'Görünüm',
        display: 'Ekran',
        language: 'Dil',
        languageDesc: 'Arayüz için dili seçin',
        webTitle: 'Site başlığı',
        webTitleDesc: 'Görünen site başlığını güncelleyin',
        menuBar: {
          title: 'Menü Çubuğu',
          mode: 'Görüntüleme Modu',
          modeDesc: 'Ekranda menü çubuğunu görüntüle',
          modeOff: 'Kapalı',
          modeAuto: 'Otomatik gizle',
          modeAlways: 'Her zaman görünür',
          keyboardLedStatus: 'Klavye kilidi göstergeleri',
          keyboardLedStatusDesc:
            'Uzak bilgisayarın Num Lock, Caps Lock ve Scroll Lock durumunu göster',
          icons: 'Alt Menü Simgeleri',
          iconsDesc: 'Menü çubuğunda alt menü simgelerini görüntüle'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Uzak klavye kilidi durumu',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Açık',
        off: 'Kapalı',
        unknown: 'Bilinmiyor'
      },
      device: {
        title: 'Cihaz',
        oled: {
          title: 'OLED',
          description: 'Oled ekranı ... sonra kapatın',
          0: 'Hiçbir zaman',
          15: '15 saniye',
          30: '30 saniye',
          60: '1 dakika',
          180: '3 dakika',
          300: '5 dakika',
          600: '10 dakika',
          1800: '30 dakika',
          3600: '1 saat'
        },
        ssh: {
          description: 'Güvenli Kabuk Bağlantısı (SSH) aktif et',
          tip: 'Aktifleştirmeden önce güçlü bir şifreye sahip olduğunuzdan emin olun (Hesap - Şifremi Değiştir)'
        },
        advanced: 'Gelişmiş Ayarlar',
        swap: {
          title: 'Swap',
          disable: 'Aktifleştir',
          description: 'Swap dosyasının boyutunu belirle',
          tip: 'Bu özelliği aktifleştirmek micro SD kartınızın ömrünü kısaltabilir!'
        },
        mouseJiggler: {
          title: 'Fare Oynatıcı',
          description: 'Uzak ana bilgisayarın uykuya geçmesini engeller',
          disable: 'Devre dışı bırak',
          absolute: 'Mutlak mod',
          relative: 'Bağıl mod'
        },
        mdns: {
          description: 'mDNS keşif hizmetini etkinleştir',
          tip: 'Kullanmıyorsanız devre dışı bırakabilirsiniz'
        },
        hdmi: {
          description: 'HDMI/Momitör çıktısını aktifleştir',
          idleTimeoutTitle: 'Etkin olmayan yakalama zaman aşımı',
          idleTimeoutDescription:
            'Etkin görüntüleyici olmadığında HDMI yakalamayı şu süre sonunda durdur:',
          minutes: 'dk'
        },
        autostart: {
          title: 'Otomatik Başlatılan Komut Dosyaları Ayarları',
          description:
            'Sistem başlangıcında otomatik olarak çalıştırılan komut dosyalarını yönetme',
          new: 'Yeni',
          deleteConfirm: 'Bu dosyayı silmek istediğinden emin misin?',
          yes: 'Evet',
          no: 'Hayır',
          scriptName: 'Otomatik Başlatma Komut Dosyası Adı',
          scriptContent: 'Otomatik Başlatılan Komut Dosyası İçeriği',
          settings: 'Ayarlar'
        },
        hidOnly: 'Yalnızca HID modu',
        hidOnlyDesc:
          'Yalnızca temel HID kontrolünü koruyarak sanal aygıtları taklit etmeyi bırakın',
        disk: 'Sanal Disk',
        diskDesc: "Sanal U-disk'i uzak ana bilgisayara bağla",
        network: 'Sanal Ağ',
        networkDesc: 'Sanal ağ kartını uzak ana bilgisayara bağla',
        reboot: 'Yeniden Başlat',
        rebootDesc: "NanoKVM'i yeniden başlatmak istediğinizden emin misiniz?",
        okBtn: 'Evet',
        cancelBtn: 'Hayır',
        diskLocked: 'Bir imaj bağlıyken kapalı (açmak bağlamayı iptal eder)',
        diskCancelMount:
          'Sanal diski açmak, bağlı imajı iptal eder ve sürmekte olan imaj indirme veya yüklemeyi keser. Devam edilsin mi?',
        diskBreakDownload: 'Sanal diski açmak imaj indirmeyi keser. Devam edilsin mi?',
        attention: 'Dikkat',
        updateFailed: 'Sanal cihaz güncellenemedi'
      },
      network: {
        title: 'Ağ',
        wifi: {
          title: 'Wi-Fi',
          description: 'Wi-Fi ayarlayın',
          apMode: "AP modu etkin, QR kodu tarayarak Wi-Fi'ye bağlanın",
          connect: "Wi-Fi'ye bağlan",
          connectDesc1: "Lütfen ağ SSID'sini ve parolayı girin",
          connectDesc2: 'Bu ağa katılmak için parolayı girin',
          disconnect: 'Ağ bağlantısını kesmek istediğinizden emin misiniz?',
          failed: 'Bağlantı başarısız, lütfen tekrar deneyin.',
          ssid: 'Ad',
          password: 'Parola',
          joinBtn: 'Katıl',
          confirmBtn: 'Tamam',
          cancelBtn: 'İptal'
        },
        tls: {
          description: 'HTTPS protokolünü etkinleştir',
          tip: 'HTTPS protokolü bağlantıda gecikmeye sebep olabilir, özellikle MJPEG görüntü modu ile.'
        },
        dns: {
          title: 'DNS',
          description: 'NanoKVM için DNS sunucularını yapılandır',
          mode: 'Mod',
          dhcp: 'DHCP',
          manual: 'Manuel',
          add: 'DNS ekle',
          save: 'Kaydet',
          invalid: 'Geçerli bir IP adresi girin',
          noDhcp: 'Şu anda DHCP DNS mevcut değil',
          saved: 'DNS ayarları kaydedildi',
          saveFailed: 'DNS ayarları kaydedilemedi',
          unsaved: 'Kaydedilmemiş değişiklikler',
          maxServers: 'En fazla {{count}} DNS sunucusuna izin verilir',
          dnsServers: 'DNS Sunucuları',
          dhcpServersDescription: "DNS sunucuları DHCP'den otomatik olarak alınır",
          manualServersDescription: 'DNS sunucuları manuel olarak düzenlenebilir',
          networkDetails: 'Ağ Ayrıntıları',
          interface: 'Arayüz',
          ipAddress: 'IP Adresi',
          subnetMask: 'Alt Ağ Maskesi',
          router: 'Yönlendirici',
          none: 'Yok'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Bellek optimizasyonu',
          tip: "Bellek kullanımı sınırı aştığında, belleği boşaltmak amacıyla çöp toplama işlemi daha agresif bir şekilde gerçekleştirilir. Tailscale kullanıyorsanız bu değerin 75 MB olarak ayarlanması önerilir. Değişikliğin etkili olabilmesi için Tailscale'in yeniden başlatılması gerekir."
        },
        swap: {
          title: 'Belleği değiştir',
          tip: 'Bellek optimizasyonunu etkinleştirdikten sonra sorunlar devam ederse, takas belleğini etkinleştirmeyi deneyin. Bu, takas dosyası boyutunu varsayılan olarak 256MB olarak ayarlar ve bu, "Ayarlar > Cihaz" bölümünden ayarlanabilir.'
        },
        restart: "Tailscale'i yeniden başlat?",
        stop: "Tailscale'i durdur?",
        stopDesc: 'Tailscale oturumundan çıkış yap ve başlangıçta çalışmasını devre dışı bırak.',
        loading: 'Yükleniyor...',
        notInstall: 'Tailscale bulunamadı! Lütfen indirin.',
        install: 'İndir',
        installing: 'İndiriliyor',
        failed: 'İndirme başarısız oldu',
        retry: 'Lütfen sayfayı yenileyin ve tekrar deneyin, ya da manuel indirin',
        download: 'İndir',
        package: 'yükleme paketi',
        unzip: 'sıkışmış dosyayı açın',
        upTailscale: "tailscale dosyasını NanoKVM'in /usr/bin dizinine yükleyin",
        upTailscaled: "tailscaled dosyasını NanoKVM'in /usr/sbin dizinine yükleyin",
        refresh: 'İçinde bulunduğunuz sayfayı yenileyin',
        notRunning: 'Tailscale çalışmıyor. Devam etmek için lütfen başlatın.',
        run: 'Başlat',
        notLogin: 'Cihaz bağlı değil. Lütfen giriş yapıp cihazınızı hesabınıza bağlayın.',
        urlPeriod: 'Adres sadece 10 ndakika boyunca geçerlidir',
        login: 'Giriş yap',
        loginSuccess: 'Giriş yapıldı',
        enable: "Tailscale'i etkinleştir",
        deviceName: 'Cihaz Adı',
        deviceIP: 'Cihaz IP adresi',
        account: 'Hesap',
        logout: 'Çıkış yap',
        logoutDesc: 'Çıkış yapmak istediğinizden emin misiniz?',
        uninstall: "Tailscale'i kaldır",
        uninstallDesc: "Tailscale'i kaldırmak istediğinizden emin misiniz?",
        okBtn: 'Evet',
        cancelBtn: 'Hayır'
      },
      update: {
        title: 'Güncelleştirmeleri kontrol et',
        queryFailed: 'Sürüm bilgisi alınamadı',
        updateFailed: 'Güncelleme başarısız oldu. Lütfen tekrar deneyin.',
        isLatest: 'En yeni sürüme sahipsiniz.',
        available: 'Bir güncelleme indirilebilir. Şimdi güncellemek istediğinizden emin misiniz?',
        updating: 'Güncelleme başlatıldı. Lütfen bekleyin...',
        confirm: 'Onayla',
        cancel: 'İptal',
        preview: 'Ön İzleme Güncellemeleri',
        previewDesc: 'En son geliştirmelere ve özelliklere erken erişin',
        previewTip:
          'Ön izleme güncellemelerinin tamamlanmamış olduğunu ve sorunlara sebep olabileceğini unutmayın!',
        customServer: {
          title: 'Özel güncelleme sunucusu',
          desc: 'Belirtilen sunucudaki çevrimiçi güncellemeleri denetleyin ve indirin',
          invalidUrl:
            'Sorgu, parça tanımlayıcısı veya latest.json içermeyen geçerli bir HTTP ya da HTTPS sunucu dizini girin.',
          loadFailed: 'Güncelleme sunucusu yapılandırması yüklenemedi.',
          saveFailed: 'Güncelleme sunucusu yapılandırması kaydedilemedi.',
          saved: 'Güncelleme sunucusu yapılandırması kaydedildi.',
          save: 'Kaydet',
          confirmTitle: 'Özel bir güncelleme sunucusu kullanılsın mı?',
          confirmDesc:
            'SHA-512 yalnızca paketin bu sunucunun sağladığı bildirimle eşleştiğini doğrular. Paketin resmi bir NanoKVM sürümü olduğunu kanıtlamaz. Hatalı veya kötü amaçlı bir sunucu cihazı kullanılamaz hâle getirebilir, veri kaybına yol açabilir ya da sistem güvenliğini tehlikeye atabilir.',
          confirm: 'Yine de kullan',
          previewDisabled:
            'Özel bir güncelleme sunucusu etkinken önizleme güncellemeleri kullanılamaz.'
        },
        offline: {
          title: 'Çevrimdışı Güncellemeler',
          desc: 'Yerel kurulum paketi aracılığıyla güncelleme',
          upload: 'Yükle',
          checksumPlaceholder: 'SHA-256 sağlama toplamı (isteğe bağlı)',
          invalidChecksum: 'SHA-256 sağlama toplamı 64 onaltılık karakter içermelidir.',
          checksumMismatch: 'SHA-256 doğrulaması başarısız oldu. Paket bozulmuş olabilir.',
          invalidName: 'Geçersiz dosya adı biçimi. Lütfen GitHub sürümlerinden indirin.',
          updateFailed: 'Güncelleme başarısız oldu. Lütfen tekrar deneyin.'
        }
      },
      account: {
        title: 'Hesap',
        webAccount: 'Web Hesap Adı',
        password: 'Şifre',
        updateBtn: 'Değiştir',
        logoutBtn: 'Çıkış  yap',
        logoutDesc: 'Çıkış yapmak istediğinizden emin misiniz?',
        okBtn: 'Evet',
        cancelBtn: 'Hayır',
        role: 'Rol',
        roles: {
          admin: 'Yönetici',
          user: 'Kullanıcı'
        },
        users: {
          title: 'Kullanıcılar',
          create: 'Kullanıcı oluştur',
          enabled: 'Etkin',
          disabled: 'Devre dışı',
          deviceOwner: 'Aygıt sahibi',
          resetPassword: 'Şifreyi sıfırla',
          delete: 'Sil',
          deleteConfirm: 'Bu kullanıcı silinsin ve tüm oturumları iptal edilsin mi?',
          created: 'Kullanıcı oluşturuldu',
          deleted: 'Kullanıcı silindi',
          passwordUpdated: 'Şifre güncellendi',
          loadFailed: 'Kullanıcılar yüklenemedi',
          saveFailed: 'Kullanıcı kaydedilemedi',
          deleteFailed: 'Kullanıcı silinemedi',
          editPermissions: 'İzinler',
          mcpLossTitle: 'MCP erişimini kaldır',
          mcpLossDesc:
            '{{name}} MCP erişimini kaybedecek. MCP API anahtarı tüm cihazda ortaktır; bu yüzden bir kopyası anahtar yeniden üretilene kadar çalışır. Yeniden üretmek, yeni anahtarı alana kadar tüm MCP istemcilerinin bağlantısını keser.',
          mcpLossRotate: 'MCP API anahtarını yeniden üret',
          mcpLossKeep:
            'Mevcut anahtar geçerli kalır ve kopyası olan herkes klavye ve fareyi kontrol etmeye devam edebilir. Daha sonra MCP ayarlarından yeniden üretebilirsiniz.',
          mcpKeyRotated:
            'MCP API anahtarı yeniden üretildi. MCP istemcilerinin yeni anahtara ihtiyacı var.'
        },
        permissions: {
          title: 'İzinler',
          editTitle: 'İzinleri düzenle',
          save: 'Kaydet',
          saved: 'Kaydedildi',
          close: 'Kapat',
          groupConsole: 'Konsol',
          groupTarget: 'Hedef makine',
          groupLibrary: 'Medya kitaplığı',
          groupHost: 'Bu cihaz',
          groupServices: 'Hizmetler',
          consoleView: 'Ekranı izle',
          consoleControl: 'Klavye ve fare',
          power: 'Güç ve uyandırma',
          mediumAttach: 'Medya bağla',
          libraryRead: 'Kitaplığa göz at',
          libraryWrite: 'Kitaplığı yönet',
          terminal: 'Terminal ve betikler',
          device: 'Cihaz ayarları',
          network: 'Ağ ayarları',
          update: 'Sistem güncellemesi',
          mcp: 'MCP hizmeti',
          tailscale: 'Tailscale',
          ai: 'Yapay zekâ asistanı',
          effectConsoleView:
            'Hedef ekranı gösterir ve tüm izleyicilerin paylaştığı video modunu, çözünürlüğü, kare hızını ve kaliteyi ayarlar.',
          effectConsoleControl: 'Klavye ve fare girdisini hedef makineye gönderir.',
          effectPower:
            'Hedef makineyi açar, kapatır ve yeniden başlatır; Wake-on-LAN cihaz listesini yönetir.',
          effectMediumAttach:
            'Hedef makinede medya bağlar ve çıkarır, paylaşılan bölüm üzerinden dosya alışverişi yapar.',
          effectLibraryRead: 'İmajları ve içlerindeki dosyaları listeler ve indirir.',
          effectLibraryWrite:
            'İmaj yükler, oluşturur ve siler; imajların içindeki dosyaları değiştirir.',
          effectTerminal: 'Web oturumuna girmeden bu cihazda root kabuğu verir.',
          effectDevice:
            'SSH’yi etkinleştirir (o da root), cihazı yeniden başlatır, ham veri bölümünü hedef makineye verir; OLED, HDMI, mDNS, bellek ve takas ayarlarını değiştirir.',
          effectNetwork: 'Wi-Fi, DNS ve TLS ayarlarını değiştirir; bu cihaz ağdan düşebilir.',
          effectUpdate: 'Ürün yazılımı ve uygulama paketleri kurar.',
          effectMcp:
            'Cihaz genelinde geçerli bir API anahtarı verir; bu anahtar web oturumu dışında klavye, fare ve ekran görüntüsünü yönetir. İzin kaldırıldıktan sonra kopyalanmış anahtar, yeniden üretilmedikçe çalışır; izin kaldırılırken yeniden üretme önerilir.',
          effectTailscale: 'Bu cihazı bir VPN ağına bağlar.',
          effectAi:
            'Cihazı, diğer izinlerin sınırlamadığı yerel bir arayüz üzerinden yönetir; bu nedenle cihaz üzerinde tam denetim anlamına gelir.',
          fullControlWarning: 'Bu izinler cihaz üzerinde tam denetim anlamına gelir:',
          emptyWarning: 'Bu hesabın hiçbir özelliği olmayacak ve yalnızca oturum açabilecek.',
          impliedBy: '{{name}} tarafından içerilir',
          grantCount_one: '{{count}} izin',
          grantCount: '{{count}} izin',
          adminAll: 'Yöneticiler tüm izinlere sahiptir',
          catalogFailed: 'İzin listesi yüklenemedi. Bu pencereyi kapatıp yeniden deneyin.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Asistan',
      empty: 'Paneli açın ve başlamak için bir görevi başlatın.',
      inputPlaceholder: "PicoClaw'nin ne yapmasını istediğinizi açıklayın",
      newConversation: 'Yeni görüşme',
      processing: 'İşleniyor...',
      agent: {
        defaultTitle: 'Genel Asistan',
        defaultDescription: 'Genel sohbet, arama ve çalışma alanı yardımı.',
        kvmTitle: 'Uzaktan Kontrol',
        kvmDescription: 'Uzak ana bilgisayarı NanoKVM aracılığıyla çalıştırın.',
        switched: 'Temsilci rolü değiştirildi',
        switchFailed: 'Temsilci rolü değiştirilemedi'
      },
      send: 'Gönder',
      cancel: 'İptal',
      status: {
        connecting: 'Ağ geçidine bağlanılıyor...',
        connected: 'PicoClaw oturumu bağlandı',
        disconnected: 'PicoClaw oturumu bağlantısı kesildi',
        stopped: 'Durdurma isteği gönderildi',
        runtimeStarted: 'PicoClaw runtime başlatıldı',
        runtimeStartFailed: 'PicoClaw runtime başlatılamadı',
        runtimeStopped: 'PicoClaw runtime durduruldu',
        runtimeStopFailed: 'PicoClaw runtime durdurulamadı',
        controlSwitchedToMCP: 'Kontrol harici MCP hizmetine geçirildi'
      },
      connection: {
        runtime: {
          checking: 'Kontrol ediliyor',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime hazır',
          stopped: 'Runtime durduruldu',
          blockedByMCP: 'Harici MCP kontrolü etkin',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime mevcut değil',
          configError: 'Yapılandırma hatası'
        },
        transport: {
          connecting: 'Bağlanıyor',
          connected: 'Bağlandı',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Boşta',
          busy: 'Meşgul'
        }
      },
      message: {
        toolAction: 'Eylem',
        observation: 'Gözlem',
        screenshot: 'Ekran Görüntüsü'
      },
      overlay: {
        locked: 'PicoClaw cihazı kontrol ediyor. Manuel giriş duraklatıldı.'
      },
      control: {
        picoclaw: 'Cihaz kontrolü: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Cihaz kontrolü: harici MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Cihaz kontrolü: kapalı',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Kontrol ver',
        release: 'Bırak',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw kontrolü verildi',
        released: 'PicoClaw kontrolü bırakıldı',
        grantFailed: 'PicoClaw kontrolü verilemedi',
        releaseFailed: 'PicoClaw kontrolü bırakılamadı',
        grantConfirmTitle: "Cihaz kontrolü PicoClaw'a geçirilsin mi?",
        grantConfirmDesc: 'Harici MCP cihaz yazmaları kesintiye uğrayacak.'
      },
      install: {
        install: 'Yükle PicoClaw',
        installing: 'PicoClaw yükleniyor',
        success: 'PicoClaw başarıyla yüklendi',
        failed: 'PicoClaw yüklenemedi',
        uninstalling: 'Runtime kaldırılıyor...',
        uninstalled: 'Runtime başarıyla kaldırıldı.',
        uninstallFailed: 'Kaldırma başarısız oldu.',
        requiredTitle: 'PicoClaw kurulu değil',
        requiredDescription: "PicoClaw runtime'ı başlatmadan önce PicoClaw'ı yükleyin.",
        progressDescription: 'PicoClaw indiriliyor ve kuruluyor.',
        stages: {
          preparing: 'Hazırlanıyor',
          downloading: 'İndiriliyor',
          extracting: 'Çıkarılıyor',
          verifying: 'Doğrulanıyor',
          installing: 'Yükleniyor',
          installed: 'Yüklendi',
          install_timeout: 'Zaman Aşımı',
          install_failed: 'Başarısız'
        }
      },
      model: {
        requiredTitle: 'Model yapılandırması gerekli',
        requiredDescription: 'PicoClaw sohbetini kullanmadan önce PicoClaw modelini yapılandırın.',
        docsTitle: 'Yapılandırma Kılavuzu',
        docsDesc: 'Desteklenen modeller ve protokoller',
        menuLabel: 'Modeli yapılandır',
        modelIdentifier: 'Model Tanımlayıcı',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API Anahtarı',
        apiKeyPlaceholder: 'Model API anahtarını girin',
        save: 'Kaydet',
        saving: 'Kaydediliyor',
        saved: 'Model yapılandırması kaydedildi',
        saveFailed: 'Model yapılandırması kaydedilemedi',
        invalid: 'Model tanımlayıcı, API Base URL ve API anahtarı gereklidir'
      },
      uninstall: {
        menuLabel: 'Kaldırma',
        confirmTitle: 'Kaldırma PicoClaw',
        confirmContent:
          "PicoClaw'yi kaldırmak istediğinizden emin misiniz? Bu, yürütülebilir dosyayı ve tüm yapılandırma dosyalarını siler.",
        confirmOk: 'Kaldırma',
        confirmCancel: 'İptal'
      },
      history: {
        title: 'Geçmiş',
        loading: 'Oturumlar yükleniyor...',
        emptyTitle: 'Henüz geçmiş yok',
        emptyDescription: 'Önceki PicoClaw oturumlar burada görünecek.',
        loadFailed: 'Oturum geçmişi yüklenemedi',
        deleteFailed: 'Oturum silinemedi',
        deleteConfirmTitle: 'Oturumu sil',
        deleteConfirmContent: '"{{title}}" silmek istediğinizden emin misiniz?',
        deleteConfirmOk: 'Sil',
        deleteConfirmCancel: 'İptal',
        messageCount_one: '{{count}} mesaj',
        messageCount_other: '{{count}} mesaj',
        messageCount: '{{count}} mesaj'
      },
      config: {
        startRuntime: "PicoClaw'ı Başlat",
        stopRuntime: "PicoClaw'ı Durdur"
      },
      start: {
        enableConfirmTitle: "Kontrol PicoClaw'a geçirilsin mi?",
        enableConfirmDesc: "PicoClaw'ı başlatmak harici MCP hizmetini devre dışı bırakır.",
        enableConfirmOk: "PicoClaw'ı Başlat",
        enableConfirmCancel: 'İptal',
        title: "PicoClaw'ı Başlat",
        description: "PicoClaw yardımcısını kullanmaya başlamak için runtime'ı başlatın.",
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Bir hata oldu!',
      refresh: 'Yenile'
    },
    fullscreen: {
      toggle: 'Tam ekrana geç'
    },
    menu: {
      collapse: 'Menüyü küçült',
      expand: 'Menüyü genişlet'
    }
  }
};

export default tr;

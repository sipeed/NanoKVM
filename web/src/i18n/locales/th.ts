const th = {
  translation: {
    head: {
      desktop: 'เดสก์ท็อประยะไกล',
      login: 'เข้าสู่ระบบ',
      changePassword: 'เปลี่ยนรหัสผ่าน',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'อิมเมจและการแชร์ไฟล์'
    },
    auth: {
      login: 'เข้าสู่ระบบ',
      placeholderUsername: 'ชื่อผู้ใช้งาน',
      placeholderPassword: 'รห้สผ่าน',
      placeholderPassword2: 'ใส่รหัสผ่านอีกครั้ง',
      noEmptyUsername: 'ต้องใส่ชื่อผู้ใช้งาน',
      noEmptyPassword: 'ต้องใส้รหัสผ่าน',
      noAccount: 'ไม่สามารถอ่านข้อมูลได้, โปรดรีเฟรชหน้าเว็บหรือรีเซ็ตรหัสผ่าน',
      invalidUser: 'ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง',
      locked: 'มีการเข้าสู่ระบบมากเกินไป โปรดลองอีกครั้งในภายหลัง',
      globalLocked: 'ระบบอยู่ระหว่างการป้องกัน โปรดลองอีกครั้งในภายหลัง',
      error: 'เกิดข้อผิดพลาด',
      changePassword: 'เปลี่ยนรหัสผ่าน',
      changePasswordDesc: 'เพื่อความปลอดภัย, โปรดเปลี่ยนรหัสผ่าน!',
      differentPassword: 'รหัสผ่านไม่ตรงกัน',
      illegalUsername: 'ชื่อผู้ใช้ไม่สามารถมีอักขระที่ไม่ถูกต้อง',
      illegalPassword: 'รหัสผ่านไม่สามารถมีอักขระที่ไม่ถูกต้อง',
      forgetPassword: 'ลืมรหัสผ่าน',
      ok: 'โอเค',
      cancel: 'ยกเลิก',
      loginButtonText: 'เข้าสู่ระบบ',
      tips: {
        reset1: 'หากต้องการรีเซ็ตรหัสผ่าน ให้กดปุ่ม BOOT บน NanoKVM ค้างไว้ 10 วินาที',
        reset2: 'สำหรับวิธีแบบลงลึก โปรดอ่าน::',
        reset3: 'ค่าเริ่มต้นบัญชีเว็บ:',
        reset4: 'ค่าเริ่มต้นบัญชี SSH:',
        change1: 'โปรดทราบ การกระทำนี้จะเปลี่ยนรหัสดีงกล่าว:',
        change2: 'รหัสผ่านเว็บไชต์',
        change3: 'รหัส Root ของระบบ (ใช้เข้า SSH)',
        change4: 'เพื่อรีเช็ทรหัสผ่าน, กรุณากดปุ่ม BOOT บนอุปกรณ์ NanoKVM ค้างไว้.'
      },
      placeholderCurrentPassword: 'รหัสผ่านปัจจุบัน',
      passwordLength: 'รหัสผ่านต้องมีความยาว 8 ถึง 72 ตัวอักษร',
      invalidCurrentPassword: 'รหัสผ่านปัจจุบันไม่ถูกต้อง'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'ตั้งค้า Wi-Fi สำหรับ NanoKVM',
      success: 'กรุณาตรวจสอบสถานะเครื่องข่ายของ NanoKVM และไปที่ IP address ใหม่',
      failed: 'เกิดข้อผิดพลาด กรุณาลองใหม่.',
      invalidMode:
        'โหมดปัจจุบันไม่รองรับการตั้งค่าเครือข่าย โปรดไปที่อุปกรณ์ของคุณและเปิดใช้งานโหมดการกำหนดค่า Wi-Fi',
      confirmBtn: 'โอเค',
      finishBtn: 'เสร็จ',
      ap: {
        authTitle: 'จำเป็นต้องมีการรับรองความถูกต้อง',
        authDescription: 'โปรดป้อนรหัสผ่าน AP เพื่อดำเนินการต่อ',
        authFailed: 'รหัสผ่าน AP ไม่ถูกต้อง',
        passPlaceholder: 'AP รหัสผ่าน',
        verifyBtn: 'ตรวจสอบ'
      }
    },
    desktop: {
      readOnly: 'ดูอย่างเดียว',
      readOnlyTip:
        'บัญชีนี้ไม่สามารถส่งข้อมูลคีย์บอร์ดหรือเมาส์ไปยังเครื่องเป้าหมายได้ คอนโซลจึงแสดงเฉพาะหน้าจอ'
    },
    noConsole: {
      title: 'บัญชีนี้ไม่มีสิทธิ์เข้าถึงคอนโซล',
      description:
        'บัญชีนี้ได้รับความสามารถอื่น เปิดหน้าที่ใช้งานได้ด้านล่าง หรือขอให้ผู้ดูแลระบบให้สิทธิ์คอนโซล',
      nothing: 'บัญชีนี้ยังไม่มีสิทธิ์ใด ๆ ขอให้ผู้ดูแลระบบเพิ่มสิทธิ์'
    },
    screen: {
      scale: 'สเกล',
      title: 'หน้าจอ',
      video: 'โหมดวีดีโอ',
      videoDirectTips: 'เปิดใช้งาน HTTPS ใน "การตั้งค่า > อุปกรณ์" เพื่อใช้โหมดนี้',
      resolution: 'ความคมชัด',
      controlRegion: {
        title: 'ปรับเทียบเมาส์',
        description:
          'ใช้การตั้งค่านี้เมื่ออุปกรณ์ที่ควบคุมใช้ความละเอียดที่ไม่ใช่ 16:9 และเคอร์เซอร์คลาดเคลื่อนในแนวนอนหรือแนวตั้ง',
        off: 'ปิด',
        auto: 'อัตโนมัติ',
        autoWarning: 'การปรับเทียบอาจล้มเหลวเมื่อแอปพลิเคชันของผู้ใช้มีพื้นหลังสีดำสนิท',
        manual: 'กำหนดเอง',
        selectedResolution: 'ความละเอียดพื้นที่ที่เลือก',
        unused: 'ไม่ได้ใช้',
        originalResolution: 'ความละเอียดต้นฉบับ',
        selectResolution: 'เลือกความละเอียดต้นฉบับ',
        addResolution: 'เพิ่มความละเอียดแบบกำหนดเอง',
        add: 'เพิ่ม',
        duplicateResolution: 'มีความละเอียดนี้อยู่แล้ว',
        width: 'ความกว้าง',
        height: 'ความสูง',
        apply: 'คำนวณและนำไปใช้',
        invalidResolution: 'ป้อนความละเอียดต้นฉบับที่ถูกต้องหลังจากวิดีโอพร้อมใช้งาน',
        select: 'เลือกพื้นที่',
        clear: 'คืนค่าอัตโนมัติ',
        saveFailed: 'บันทึกพื้นที่อินพุตไม่สำเร็จ',
        tooSmall: 'พื้นที่ที่เลือกมีขนาดเล็กเกินไป',
        previewUnavailable: 'ไม่สามารถดูตัวอย่างได้',
        clearConfirm: 'คืนค่าการตรวจจับขอบสีดำอัตโนมัติหรือไม่',
        dragHint: 'ลากเพื่อเลือกพื้นที่เดสก์ท็อประยะไกล',
        finish: 'เสร็จสิ้น',
        confirm: 'ยืนยัน',
        cancel: 'ยกเลิก'
      },
      auto: 'อัตโนมัติ',
      autoTips:
        'อาการภาพฉีกขาดหรือเมาส์ไม่ตรงตำแหน่งอาจเกิดขึ้นที่ความละเอียดบางระดับ แนะนำให้ปรับความละเอียดของคอมพิวเตอร์ต้นทางหรือปิดโหมดอัตโนมัติ',
      fps: 'FPS',
      customizeFps: 'กำหนดเอง',
      quality: 'คุณภาพ',
      qualityLossless: 'ไม่สูญเสียคุณภาพ',
      qualityHigh: 'สูง',
      qualityMedium: 'กลาง',
      qualityLow: 'ต่ำ',
      frameDetect: 'ตรวจจับเฟรม',
      frameDetectTip:
        'ระบบจะคำนวณความแตกต่างระหว่างเฟรม และหยุดส่งสตรีมวิดีโอเมื่อไม่พบการเปลี่ยนแปลงบนหน้าจอของคอมพิวเตอร์ต้นทาง',
      resetHdmi: 'รีเช็ท HDMI',
      mixedH264: {
        title: 'สตรีม H.264 ขัดแย้งกัน',
        description:
          'กำลังใช้งาน H.264 Direct และ H.264 WebRTC พร้อมกัน ซึ่งอาจทำให้ภาพฉีกขาดหรือวิดีโอเสียหาย โปรดใช้โหมด H.264 เพียงโหมดเดียว'
      },
      webrtcConnectionFailed: {
        title: 'การเชื่อมต่อ WebRTC ล้มเหลว',
        description: 'โปรดตรวจสอบการเชื่อมต่อเครือข่ายหรือสลับโหมดวิดีโอ'
      },
      captureStatus: {
        hdmiError: 'ข้อผิดพลาดหน้าจอ HDMI',
        unsupportedResolution: 'ไม่รองรับความละเอียดปัจจุบัน',
        retrieving: 'กำลังดึงหน้าจอ...',
        changingResolution: 'กำลังเปลี่ยนความละเอียด...',
        updateFailed: 'ไม่สามารถอัปเดตหน้าจอได้ในขณะนี้',
        videoError: 'ข้อผิดพลาดในการแสดงวิดีโอ',
        noHdmi: 'ไม่พบสัญญาณ HDMI',
        unavailable: 'ไม่สามารถแสดงหน้าจอได้ในขณะนี้'
      }
    },
    keyboard: {
      title: 'คีบอร์ด',
      paste: 'วาง',
      tips: 'รองรับเฉพาะตัวอักษรและสัญลักษณ์มาตรฐานของแป้นพิมพ์เท่านั้น',
      placeholder: 'กรุณาป้อน',
      submit: 'ยืนยัน',
      virtual: 'คีบอร์ด',
      readClipboard: 'อ่านจากคลิปบอร์ด',
      clipboardPermissionDenied:
        'การอนุญาตคลิปบอร์ดถูกปฏิเสธ โปรดอนุญาตการเข้าถึงคลิปบอร์ดในเบราว์เซอร์ของคุณ',
      clipboardReadError: 'ไม่สามารถอ่านคลิปบอร์ดได้',
      dropdownEnglish: 'ภาษาอังกฤษ',
      dropdownGerman: 'เยอรมัน',
      dropdownFrench: 'ฝรั่งเศส',
      dropdownRussian: 'รัสเซีย',
      dropdownSpanish: 'ภาษาสเปน',
      shortcut: {
        title: 'ทางลัด',
        custom: 'กำหนดเอง',
        capture: 'คลิกที่นี่เพื่อจับภาพทางลัด',
        clear: 'ชัดเจน',
        save: 'บันทึก',
        captureTips: 'การจับปุ่มระดับระบบ (เช่น ปุ่ม Windows) ต้องได้รับสิทธิ์โหมดเต็มหน้าจอ',
        enterFullScreen: 'สลับโหมดเต็มหน้าจอ'
      },
      leaderKey: {
        title: 'ปุ่ม Leader',
        desc: 'ข้ามข้อจำกัดของเบราว์เซอร์และส่งทางลัดของระบบไปยังโฮสต์ระยะไกลโดยตรง',
        howToUse: 'วิธีการใช้งาน',
        simultaneous: {
          title: 'โหมดพร้อมกัน',
          desc1: 'กดปุ่ม Leader ค้างไว้ แล้วกดปุ่มลัด',
          desc2: 'ใช้งานง่าย แต่อาจขัดแย้งกับทางลัดของระบบ'
        },
        sequential: {
          title: 'โหมดต่อเนื่อง',
          desc1: 'กดปุ่ม Leader → กดปุ่มลัดตามลำดับ → กดปุ่ม Leader อีกครั้ง',
          desc2: 'ต้องมีขั้นตอนเพิ่มเติม แต่หลีกเลี่ยงความขัดแย้งของระบบโดยสิ้นเชิง'
        },
        enable: 'เปิดใช้งานปุ่ม Leader',
        tip: 'เมื่อตั้งเป็นปุ่ม Leader ปุ่มนี้จะใช้เป็นตัวเรียกปุ่มลัดเท่านั้น และจะไม่ทำงานตามค่าเริ่มต้นอีกต่อไป',
        placeholder: 'กรุณากดปุ่ม Leader',
        shiftRight: 'Shift ขวา',
        ctrlRight: 'Ctrl ขวา',
        metaRight: 'Win ขวา',
        submit: 'ยืนยัน',
        recorder: {
          rec: 'บันทึก',
          activate: 'เปิดใช้งานปุ่ม',
          input: 'กรุณากดทางลัด...'
        }
      }
    },
    mouse: {
      title: 'เมาส์',
      cursor: 'รูปแบบเคอร์เซอร์',
      default: 'ตัวชี้เริ่มต้น',
      pointer: 'ตัวชี้แบบชี้',
      cell: 'ตัวชี้แบบเซลล์',
      text: 'ตัวชี้แบบข้อความ',
      grab: 'ตัวชี้แบบจับ',
      hide: 'ซ่อนตัวชี้',
      mode: 'โหมดเมาส์',
      absolute: 'โหมดสัมบูรณ์',
      relative: 'โหมดสัมพัทธ์',
      direction: 'ทิศทางล้อเลื่อน',
      scrollUp: 'เลื่อนขึ้น',
      scrollDown: 'เลื่อนลง',
      speed: 'ความเร็วล้อเลื่อน',
      fast: 'รวดเร็ว',
      slow: 'ช้า',
      requestPointer: 'กำลังใช้โหมดสัมพัทธ์ กรุณาคลิกที่เดสก์ท็อปเพื่อรับตัวชี้เมาส์',
      resetHid: 'รีเซ็ต HID',
      hidOnly: {
        title: 'โหมด HID เท่านั้น',
        desc: 'หากเมาส์และคีย์บอร์ดของคุณหยุดตอบสนองและการรีเซ็ต HID ไม่ช่วย อาจเป็นปัญหาความเข้ากันได้ระหว่าง NanoKVM และอุปกรณ์ ลองเปิดโหมด HID-Only เพื่อความเข้ากันได้ที่ดีขึ้น',
        tip1: 'การเปิดโหมด HID-Only จะปิดการทำงานดิสก์จำลองและ NIC จำลอง',
        tip2: 'ในโหมด HID-Only ดิสก์จะลองจะถูกปิดใช้งาน',
        tip3: 'NanoKVM จะรีบูตอัตโนมัติหลังจากเปลี่ยนโหมด',
        enable: 'เปิดใช้งานโหมด HID-Only',
        disable: 'ปิดใช้งานโหมด HID-Only'
      }
    },
    storage: {
      cards: {
        mount: 'เมาต์ดิสก์',
        share: 'การแชร์ไฟล์'
      },
      close: 'ปิด',
      title: 'อิมเมจและการแชร์ไฟล์',
      empty: 'ยังไม่มีอิมเมจ อัปโหลด ISO หรือ IMG หรือคัดลอกไฟล์ลงดิสก์จากเครื่องเป้าหมาย',
      notAttached: 'ยังไม่ได้เมาท์สิ่งใด',
      attached: 'เมาท์อยู่: {{name}}',
      eject: 'ดีดออก',
      mount: 'เมาท์',
      mountMode: 'โหมดเมาท์',
      mountModeDisk: 'ที่เก็บข้อมูลจำนวนมาก',
      mountModeCdrom: 'CD-ROM',
      openManager: 'เปิดตัวจัดการไฟล์',
      refresh: 'รีเฟรช',
      delete: 'ลบ',
      deleteTitle: 'ลบสื่อ',
      deleteConfirm: 'ลบ {{name}} หรือไม่? ไฟล์ที่อยู่ข้างในจะหายไป',
      downloadImage: 'ดาวน์โหลดอิมเมจ',
      typePartition: 'ไฟล์ที่แชร์',
      volumeLabel: 'ดิสก์แบบถอดได้',
      groups: {
        share: 'การแชร์ไฟล์',
        images: 'อิมเมจ'
      },
      failed: 'การทำงานล้มเหลว',
      hidOnly: 'โหมด HID เท่านั้น: ดิสก์เสมือนใช้งานไม่ได้',
      disabled: 'ดิสก์เสมือนถูกปิดอยู่ (ตั้งค่า - อุปกรณ์)',
      force: {
        title: 'บังคับดึงสื่อกลับหรือไม่?',
        desc: 'เครื่องเป้าหมายยังใช้งานสื่อนี้อยู่ การดึงกลับจะทำให้อุปกรณ์ USB ถูกระบุใหม่ และข้อมูลที่ยังไม่ได้เขียนลงดิสก์อาจสูญหาย',
        menuHint: 'เครื่องเป้าหมายกำลังใช้สื่อนี้ เปิดตัวจัดการไฟล์เพื่อบังคับดึงกลับ'
      },
      tips: {
        title: 'วิธีการอัปโหลด',
        usb1: 'เชื่อมต่อ NanoKVM กับคอมพิวเตอร์ของคุณผ่าน USB',
        usb2: 'ในหน้านี้ ให้เมานต์ไฟล์ที่แชร์ในโหมดอุปกรณ์จัดเก็บข้อมูลขนาดใหญ่',
        usb3: 'เปิดดิสก์บนคอมพิวเตอร์ของคุณและคัดลอกไฟล์อิมเมจไปยังไดเรกทอรีหลักของดิสก์',
        usb4: 'เมื่อคัดลอกเสร็จแล้วให้นำดิสก์ออก จากนั้นอิมเมจจะปรากฏในรายการ',
        scp1: 'ตรวจสอบให้แน่ใจว่า NanoKVM และคอมพิวเตอร์ของคุณอยู่ในเครือข่ายเดียวกัน',
        scp2: 'เปิดเทอร์มินัลบนคอมพิวเตอร์ของคุณและใช้คำสั่ง SCP เพื่ออัปโหลดไฟล์อิมเมจไปยังไดเรกทอรี /data บน NanoKVM',
        scp3: 'ตัวอย่าง: scp <ที่อยู่ของไฟล์> root@<ip อุปกรณ์>:/data',
        tfCard: 'การ์ด TF',
        tf1: 'วิธีนี้รองรับแค่บนระบบปฏิบัติการ Linux',
        tf2: 'นำการ์ด TF ออกจาก NanoKVM',
        tf3: 'ใส่การ์ด TF ลงในเครื่องอ่านการ์ดและเชื่อมต่อกับคอมพิวเตอร์ของคุณ',
        tf4: 'คัดลอกไฟล์อิมเมจไปยังไดเรกทอรี /data บนการ์ด TF',
        tf5: 'ใส่การ์ด TF กลับเข้า NanoKVM'
      },
      job: {
        running: 'กำลังประมวลผล {{name}}'
      },
      enableDisk: {
        title: 'เปิดดิสก์เสมือนหรือไม่?',
        desc: 'การเมาท์สื่อต้องใช้ดิสก์เสมือน ซึ่งขณะนี้ปิดอยู่ เปิดเลยหรือไม่? คีย์บอร์ดและเมาส์ของเครื่องเป้าหมายจะขาดการเชื่อมต่อชั่วครู่',
        menuHint: 'ดิสก์เสมือนถูกปิดอยู่ เปิดได้ที่ ตั้งค่า - อุปกรณ์',
        askDevice: 'ดิสก์เสมือนถูกปิดอยู่ บัญชีที่มีสิทธิ์อุปกรณ์ต้องเปิดใช้งานก่อน'
      },
      add: {
        title: 'เพิ่มสื่อ',
        upload: 'อัปโหลด ISO หรือ IMG',
        fromUrl: 'ดาวน์โหลดจาก URL',
        url: 'URL ของอิมเมจ',
        urlRequired: 'กรุณากรอก URL',
        onlyImages: 'เมาท์ได้เฉพาะไฟล์ .iso และ .img',
        dropHint: 'ลาก ISO หรือ IMG มาที่นี่ หรือคลิกเพื่อเลือกไฟล์',
        cdromOnlyIso: 'CD-ROM ใส่ได้เฉพาะอิมเมจ ISO 9660 เท่านั้น',
        uploadFailed: 'อัปโหลดล้มเหลว',
        downloadFailed: 'ดาวน์โหลดล้มเหลว',
        uploading: 'กำลังอัปโหลด {{name}}',
        downloading: 'กำลังดาวน์โหลด {{name}}',
        done: '{{name}} พร้อมใช้งาน',
        checksumFailed: 'อิมเมจไม่ตรงกับ checksum SHA-256',
        blocked:
          'เครื่องเป้าหมายกำลังใช้ดิสก์นี้ โปรดนำไดรฟ์ USB เสมือนออกอย่างปลอดภัยบนเครื่องเป้าหมาย จากนั้นปิดสวิตช์ดิสก์เสมือนใน การตั้งค่า > อุปกรณ์',
        copyHint: 'คุณสามารถคัดลอกอิมเมจไปยังพาร์ติชันข้อมูลผ่าน SCP หรือจากเครื่องเป้าหมายก็ได้'
      },
      files: {
        selectMedium: 'เลือกสื่อเพื่อดูไฟล์ที่อยู่ข้างใน',
        reasonAttached: 'สื่อนี้เชื่อมต่อกับเครื่องเป้าหมายอยู่',
        reasonAttachedHint: 'กรุณาดีดออกก่อน: เครื่องเป้าหมายต้องปล่อยดิสก์ก่อนจึงจะอ่านไฟล์ได้',
        reasonNotBrowsable: 'สื่อนี้มีระบบไฟล์ที่ตัวจัดการไฟล์เปิดไม่ได้',
        reasonNoLoop: 'อุปกรณ์นี้เมาท์อิมเมจดิสก์ไม่ได้ (ไม่รองรับ loop)',
        reasonISOImage:
          'ยังเรียกดูเนื้อหาในอิมเมจ ISO 9660 จากที่นี่ไม่ได้ แต่ยังเมาท์ให้เครื่องเป้าหมายได้ตามปกติ',
        empty: 'โฟลเดอร์นี้ว่างเปล่า',
        noMatch: 'ไม่มีไฟล์ที่ตรงกับการค้นหา',
        free: 'ว่าง {{size}}',
        search: 'ค้นหาในโฟลเดอร์นี้',
        sort: {
          name: 'ชื่อ',
          size: 'ขนาด',
          type: 'ชนิด',
          asc: 'น้อยไปมาก',
          desc: 'มากไปน้อย',
          modified: 'แก้ไขเมื่อ'
        },
        upload: 'อัปโหลดไฟล์ลงสื่อ',
        deleteFolderTitle: 'ลบโฟลเดอร์',
        deleteFolderConfirm:
          'ลบโฟลเดอร์ {{name}} และทุกอย่างภายในหรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้',
        uploading: 'กำลังอัปโหลด…',
        uploadFailed: 'อัปโหลดล้มเหลว',
        exists: '{{name}} มีอยู่แล้ว',
        download: 'ดาวน์โหลด',
        delete: 'ลบ',
        deleteTitle: 'ลบไฟล์',
        deleteConfirm: 'ลบ {{name}} ออกจากสื่อหรือไม่?',
        folder: 'โฟลเดอร์',
        itemCount: '{{count}} รายการ',
        up: 'ไปยังโฟลเดอร์หลัก',
        uploadButton: 'อัปโหลด',
        uploadFolder: 'อัปโหลดโฟลเดอร์',
        newFolder: 'โฟลเดอร์ใหม่',
        newFolderPlaceholder: 'ชื่อโฟลเดอร์',
        create: 'สร้าง',
        dropHint: 'วางไฟล์ที่นี่เพื่ออัปโหลดไปยังโฟลเดอร์นี้',
        view: {
          list: 'มุมมองรายการ',
          grid: 'มุมมองไอคอน'
        }
      },
      yes: 'ใช่',
      no: 'ไม่ใช่'
    },
    script: {
      title: 'สคริปต์',
      upload: 'อัปโหลด',
      run: 'เรียกใช้',
      runBackground: 'เรียกใช้ในพื้นหลัง',
      runFailed: 'การเรียกใช้ล้มเหลว',
      attention: 'ความสนใจ',
      delDesc: 'คุณแน่ใจที่จะลบไฟล์นี้หรือไม่?',
      confirm: 'ใช่',
      cancel: 'ไม่ใช่',
      delete: 'ลบ',
      close: 'ปิด'
    },
    terminal: {
      title: 'เทอร์มินอล',
      nanokvm: 'เทอร์มินอลของ NanoKVM',
      serial: 'เทอร์มินอลของ Serial Port',
      serialPort: 'พอร์ตอนุกรม',
      serialPortPlaceholder: 'กรุณาเลือก serial port',
      baudrate: 'อัตราบอด',
      parity: 'พาริตี',
      parityNone: 'ไม่มี',
      parityEven: 'คู่',
      parityOdd: 'คี่',
      flowControl: 'การควบคุมการไหล',
      flowControlNone: 'ไม่มี',
      flowControlSoft: 'ซอฟต์แวร์',
      flowControlHard: 'ฮาร์ดแวร์',
      dataBits: 'บิตข้อมูล',
      stopBits: 'บิตหยุด',
      confirm: 'ยืนยัน',
      sessionUnavailable: 'เซสชันเทอร์มินัลนี้สิ้นสุดลงแล้วหรือไม่มีอยู่',
      sessionLimit: 'ถึงขีดจำกัดจำนวนเซสชันเทอร์มินัลแล้ว',
      sessionLimitHint: 'ปิดเซสชันเทอร์มินัลที่มีอยู่ก่อนเปิดเซสชันใหม่',
      newTerminal: 'เปิดเทอร์มินัลใหม่',
      selectSession: 'เลือกเซสชันเทอร์มินัล',
      newSession: 'เซสชันใหม่',
      noSessions: 'ไม่มีเซสชันก่อนหน้า',
      reuseHint: 'การใช้เซสชันที่เชื่อมต่ออยู่ซ้ำจะยึดเซสชันจากหน้านั้น',
      takenOver: 'เซสชันเทอร์มินัลนี้เปิดอยู่ในหน้าอื่น',
      takenOverHint: 'หนึ่งเซสชันใช้ได้ครั้งละหนึ่งหน้าเท่านั้น',
      unresponsive: 'เทอร์มินัลไม่ตอบสนอง',
      lastResponse: 'เทอร์มินัลตอบสนองครั้งล่าสุดเมื่อ {{time}} ({{seconds}} วินาทีที่แล้ว)',
      reconnect: 'เชื่อมต่อใหม่',
      refreshPage: 'รีเฟรชหน้า',
      closedRemotely: 'เซสชันเทอร์มินัลนี้ถูกปิดจากหน้าการตั้งค่า',
      closedRemotelyHint: 'เซสชันถูกปิดจากระยะไกล เปิดเทอร์มินัลใหม่เพื่อดำเนินการต่อ',
      sessionEnded: 'เซสชันเทอร์มินัลสิ้นสุดลงแล้ว',
      sessionEndedHint: 'เซสชันสิ้นสุดบนอุปกรณ์ เปิดเทอร์มินัลใหม่เพื่อดำเนินการต่อ',
      remoteClosed: 'ถูกตัดการเชื่อมต่อโดยอุปกรณ์ระยะไกล',
      remoteClosedHint:
        'การเชื่อมต่อถูกปิดจากระยะไกล เชื่อมต่อใหม่หรือเปิดเทอร์มินัลใหม่เพื่อดำเนินการต่อ'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'กำลังส่งคำสั่ง...',
      sent: 'ส่งคำสั่งแล้ว',
      input: 'กรุณาใส่ MAC Address ของเครื่องที่ต้องการปลุก',
      ok: 'ยืนยัน'
    },
    download: {
      disabled:
        'พาร์ติชันข้อมูลเป็นแบบอ่านอย่างเดียวขณะที่เครื่องเป้าหมายใช้งาน: เขียนอิมเมจใหม่ไม่ได้ แต่ยังดาวน์โหลดไฟล์ที่มีอยู่ได้ตามปกติ',
      sha256: 'SHA-256 (ไม่บังคับ)',
      sha256Placeholder: 'ป้อน checksum SHA-256 64 ตัวอักษร',
      invalidSHA256: 'SHA-256 ต้องเป็นสตริงเลขฐานสิบหก 64 ตัวอักษร',
      cancel: 'ยกเลิก',
      cancelFailed: 'ยกเลิกการดาวน์โหลดไม่สำเร็จ'
    },
    power: {
      title: 'เปิด/ปิด',
      showConfirm: 'การยืนยัน',
      showConfirmTip: 'การทำงานของระบบไฟฟ้าต้องมีการยืนยันเพิ่มเติม',
      reset: 'รีเช็ท',
      power: 'เปิด/ปิด',
      powerShort: 'เปิด/ปิด (กดปล่อย)',
      powerLong: 'เปิด/ปิด (กดค้าง)',
      resetConfirm: 'ดำเนินการรีเซ็ตต่อไปหรือไม่',
      powerConfirm: 'ดำเนินการจ่ายไฟต่อหรือไม่',
      okBtn: 'ใช่',
      cancelBtn: 'ไม่ใช่'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'กำหนดจำนวนเซสชันสูงสุด; 0 หมายถึงไม่จำกัด',
        sessionLimit: 'จำกัดจำนวนเซสชันเทอร์มินัล',
        maxSessions: 'จำนวนเซสชันสูงสุด',
        sessionsUnit: 'เซสชัน',
        saveSessionLimit: 'บันทึก',
        sessionLimitSaved: 'บันทึกขีดจำกัดเซสชันเทอร์มินัลแล้ว',
        title: 'เทอร์มินัล',
        description:
          'จัดการเทอร์มินัลเว็บที่เปิดจากหน้าเว็บหรือเบราว์เซอร์ใดก็ได้ การปิดเซสชันจะตัดการเชื่อมต่อหน้าของเทอร์มินัลทันที',
        refresh: 'รีเฟรช',
        empty: 'ขณะนี้ไม่มีเซสชันเทอร์มินัลที่เปิดอยู่',
        shell: 'เทอร์มินัล NanoKVM',
        serial: 'เทอร์มินัลอนุกรม',
        serialParams: '{{port}} @ {{baud}}',
        close: 'ปิด',
        closeTitle: 'ปิดเทอร์มินัลนี้หรือไม่?',
        closeDesc: 'หน้าของเทอร์มินัลจะถูกตัดการเชื่อมต่อทันที',
        closeOk: 'ปิด',
        closeCancel: 'ยกเลิก',
        failed: 'การดำเนินการล้มเหลว',
        startedAt: 'เริ่มเซสชัน {{time}} ({{duration}} ที่แล้ว)',
        elapsedSeconds: '{{seconds}} วินาที',
        elapsedMinutes: '{{minutes}} นาที',
        elapsedHours: '{{hours}} ชม. {{minutes}} นาที',
        reconnect: 'เชื่อมต่อใหม่',
        attached: 'เชื่อมต่ออยู่',
        detached: 'ตัดการเชื่อมต่อแล้ว',
        reconnectTitle: 'รับช่วงเทอร์มินัลนี้หรือไม่?',
        reconnectDesc: 'เซสชันนี้เชื่อมต่ออยู่ในหน้าอื่น การเชื่อมต่อใหม่จะตัดการเชื่อมต่อหน้านั้น',
        reconnectOk: 'เชื่อมต่อใหม่',
        reconnectCancel: 'ยกเลิก',
        rename: 'เปลี่ยนชื่อ',
        renameTitle: 'เปลี่ยนชื่อเทอร์มินัล',
        renamePlaceholder: 'ปล่อยว่างไว้เพื่อใช้ชื่อเริ่มต้น',
        renameOk: 'บันทึก',
        renameCancel: 'ยกเลิก'
      },
      title: 'การตั้งค่า',
      mcp: {
        title: 'บริการ MCP',
        service: 'การควบคุมระยะไกล MCP',
        serviceDesc: 'อนุญาตให้ไคลเอนต์ MCP ที่เชื่อถือได้ควบคุมแป้นพิมพ์และเมาส์และจับภาพหน้าจอ',
        securityWarning:
          'ทุกคนที่มีคีย์ API นี้สามารถควบคุมโฮสต์ระยะไกลและดูหน้าจอได้ โปรดใช้ HTTPS และเปิดใช้งานเฉพาะบนเครือข่ายที่เชื่อถือได้เท่านั้น',
        endpoint: 'ปลายทาง',
        apiKey: 'คีย์ API',
        regenerateConfirmTitle: 'สร้างคีย์ API ของ MCP ใหม่หรือไม่?',
        regenerateConfirmDesc: 'คีย์ปัจจุบันจะหยุดทำงานทันที',
        enableConfirmTitle: 'เปิดใช้งานการควบคุม MCP ภายนอกหรือไม่?',
        enableConfirmDesc:
          'การเปิดใช้งาน MCP จะหยุด PicoClaw และปิดเซสชัน PicoClaw ที่ใช้งานอยู่ทั้งหมด',
        failed: 'การดำเนินการ MCP ล้มเหลว',
        copyFailed: 'คัดลอกไม่สำเร็จ โปรดคัดลอกด้วยตนเอง',
        okBtn: 'ยืนยัน',
        cancelBtn: 'ยกเลิก'
      },
      about: {
        title: 'เกี๋ยวกับ NanoKVM',
        information: 'ข้อมูล',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'เวอร์ชั่นแอปพิเคชั่น',
        applicationTip: 'เวอร์ชั่นเว็บ NanoKVM',
        image: 'เวอร์ชั่น Image ระบบ',
        imageTip: 'เวอร์ชั่น Image ระบบ NanoKVM',
        deviceKey: 'คีย์อุปกรณ์',
        community: 'ชุมชน',
        hostname: 'ชื่อโฮสต์',
        hostnameUpdated: 'อัปเดตชื่อโฮสต์แล้ว รีบูตเพื่อใช้',
        ipType: {
          Wired: 'มีสาย',
          Wireless: 'ไร้สาย',
          Other: 'อื่นๆ'
        }
      },
      appearance: {
        title: 'ลักษณะการแสดงผล',
        display: 'การแสดงผล',
        language: 'ภาษา',
        languageDesc: 'เลือกภาษาสำหรับอินเทอร์เฟซ',
        webTitle: 'ชื่อเว็บ',
        webTitleDesc: 'ปรับแต่งชื่อหน้าเว็บ',
        menuBar: {
          title: 'แถบเมนู',
          mode: 'โหมดการแสดงผล',
          modeDesc: 'แสดงแถบเมนูบนหน้าจอ',
          modeOff: 'ปิด',
          modeAuto: 'ซ่อนอัตโนมัติ',
          modeAlways: 'มองเห็นได้เสมอ',
          keyboardLedStatus: 'ตัวบ่งชี้ปุ่มล็อกแป้นพิมพ์',
          keyboardLedStatusDesc:
            'แสดงสถานะ Num Lock, Caps Lock และ Scroll Lock ของคอมพิวเตอร์ระยะไกล',
          icons: 'ไอคอนเมนูย่อย',
          iconsDesc: 'แสดงไอคอนเมนูย่อยในแถบเมนู'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'สถานะปุ่มล็อกแป้นพิมพ์ระยะไกล',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'เปิด',
        off: 'ปิด',
        unknown: 'ไม่ทราบ'
      },
      device: {
        title: 'อุปกรณ์',
        oled: {
          title: 'OLED',
          description: 'เวลาก่อนจอ OLED จะปิดอัตโนมัติ',
          0: 'ไม่เลย',
          15: '15 วินาที',
          30: '30 วินาที',
          60: '1 นาที',
          180: '3 นาทร',
          300: '5 นาที',
          600: '10 นาที',
          1800: '30 นาที',
          3600: '1 ชั่วโมง'
        },
        ssh: {
          description: 'เปิดใช้งาน SSH',
          tip: 'ตั้งรหัสผ่านทีปลอดถัยก่อนเปิดใช้งาน (บัญชี - เปลี่ยนรหัสผ่าน)'
        },
        advanced: 'การตั้งค่าขั้นสูง',
        swap: {
          title: 'สลับ',
          disable: 'ปิดการใช้งาน',
          description: 'กำหนดขนาดไฟล์สลับ',
          tip: 'การเปิดใช้งานคุณลักษณะนี้อาจทำให้อายุการใช้งานของการ์ด SD สั้นลง!'
        },
        mouseJiggler: {
          title: 'เมาส์กระตุก',
          description: 'ป้องกันไม่ให้โฮสต์ระยะไกลเข้าสู่โหมดสลีป',
          disable: 'ปิดการใช้งาน',
          absolute: 'โหมดสัมบูรณ์',
          relative: 'โหมดสัมพัทธ์'
        },
        mdns: {
          description: 'เปิดใช้งานบริการค้นหา mDNS',
          tip: 'ปิดเครื่องหากไม่จำเป็น'
        },
        hdmi: {
          description: 'เปิดใช้งาน HDMI/เอาต์พุตมอนิเตอร์',
          idleTimeoutTitle: 'หมดเวลาการจับภาพเมื่อไม่มีการใช้งาน',
          idleTimeoutDescription: 'หยุดการจับภาพ HDMI เมื่อไม่มีผู้ชมที่ใช้งานอยู่เป็นเวลา',
          minutes: 'นาที'
        },
        autostart: {
          title: 'การตั้งค่าสคริปต์เริ่มอัตโนมัติ',
          description: 'จัดการสคริปต์ที่ทำงานโดยอัตโนมัติเมื่อเริ่มต้นระบบ',
          new: 'ใหม่',
          deleteConfirm: 'คุณแน่ใจที่จะลบไฟล์นี้หรือไม่?',
          yes: 'ใช่',
          no: 'ไม่ใช่',
          scriptName: 'ชื่อสคริปต์เริ่มอัตโนมัติ',
          scriptContent: 'เนื้อหาสคริปต์เริ่มอัตโนมัติ',
          settings: 'การตั้งค่า'
        },
        hidOnly: 'HID-โหมดเท่านั้น',
        hidOnlyDesc: 'หยุดการจำลองอุปกรณ์เสมือน โดยคงไว้เพียงการควบคุม HID พื้นฐานเท่านั้น',
        disk: 'ดิสก์จำลอง',
        diskDesc: 'เปิดใช้งาน U-disk จำลอง',
        network: 'เครือข่ายจำลอง',
        networkDesc: 'เปิดใช้งานอุปกรณ์เครือข่ายจำลอง',
        reboot: 'รีบูต',
        rebootDesc: 'คุณแน่ใจหรือไม่ว่าต้องการรีบูต NanoKVM',
        okBtn: 'ใช่',
        cancelBtn: 'ไม่ใช่',
        diskLocked: 'ปิดอยู่ขณะเมานต์อิมเมจ (เปิดจะยกเลิกการเมานต์)',
        diskCancelMount:
          'การเปิดดิสก์เสมือนจะยกเลิกการเมานต์อิมเมจ และขัดขวางการดาวน์โหลดหรืออัปโหลดอิมเมจที่กำลังดำเนินอยู่ ดำเนินการต่อหรือไม่?',
        diskBreakDownload: 'การเปิดดิสก์เสมือนจะขัดขวางการดาวน์โหลดอิมเมจ ดำเนินการต่อหรือไม่?',
        attention: 'ความสนใจ',
        updateFailed: 'อัปเดตอุปกรณ์เสมือนไม่สำเร็จ'
      },
      network: {
        title: 'เครือข่าย',
        wifi: {
          title: 'Wi-Fi',
          description: 'ตั้งค่า Wi-Fi',
          apMode: 'เปิดใช้งานโหมด AP แล้ว ให้เชื่อมต่อ Wi-Fi โดยสแกนรหัส QR',
          connect: 'เชื่อมต่อ Wi-Fi',
          connectDesc1: 'กรุณาใส่ SSID และรหัสผ่านของเครือข่าย',
          connectDesc2: 'กรุณาใส่รหัสผ่านเพื่อเข้าร่วมเครือข่ายนี้',
          disconnect: 'คุณแน่ใจหรือไม่ว่าต้องการตัดการเชื่อมต่อเครือข่าย?',
          failed: 'เชื่อมต่อไม่สำเร็จ กรุณาลองอีกครั้ง',
          ssid: 'ชื่อ',
          password: 'รหัสผ่าน',
          joinBtn: 'เข้าร่วม',
          confirmBtn: 'ตกลง',
          cancelBtn: 'ยกเลิก'
        },
        tls: {
          description: 'เปิดใช้งานโปรโตคอล HTTPS',
          tip: 'โปรดทราบ: การใช้ HTTPS อาจเพิ่มความหน่วง โดยเฉพาะในโหมดวิดีโอ MJPEG'
        },
        dns: {
          title: 'DNS',
          description: 'ตั้งค่าเซิร์ฟเวอร์ DNS สำหรับ NanoKVM',
          mode: 'โหมด',
          dhcp: 'DHCP',
          manual: 'กำหนดเอง',
          add: 'เพิ่ม DNS',
          save: 'บันทึก',
          invalid: 'กรุณาใส่ที่อยู่ IP ที่ถูกต้อง',
          noDhcp: 'ขณะนี้ไม่มี DHCP DNS ให้ใช้งาน',
          saved: 'บันทึกการตั้งค่า DNS แล้ว',
          saveFailed: 'บันทึกการตั้งค่า DNS ไม่สำเร็จ',
          unsaved: 'มีการเปลี่ยนแปลงที่ยังไม่ได้บันทึก',
          maxServers: 'อนุญาตเซิร์ฟเวอร์ DNS ได้สูงสุด {{count}} รายการ',
          dnsServers: 'เซิร์ฟเวอร์ DNS',
          dhcpServersDescription: 'เซิร์ฟเวอร์ DNS จะได้รับจาก DHCP โดยอัตโนมัติ',
          manualServersDescription: 'สามารถแก้ไขเซิร์ฟเวอร์ DNS ได้ด้วยตนเอง',
          networkDetails: 'รายละเอียดเครือข่าย',
          interface: 'อินเทอร์เฟซ',
          ipAddress: 'ที่อยู่ IP',
          subnetMask: 'ซับเน็ตมาสก์',
          router: 'เราเตอร์',
          none: 'ไม่มี'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'การปรับแต่งหน่วยความจำ',
          tip: 'เมื่อการใช้งานหน่วยความจำเกินขีดจำกัด การเก็บขยะจะทำงานอย่างเข้มงวดมากขึ้นเพื่อพยายามปล่อยหน่วยความจำ คำแนะนำคือการตั้งค่าเป็น 50MB หากใช้ Tailscale และต้องทำการรีสตาร์ท Tailscale เพื่อให้การเปลี่ยนแปลงมีผล'
        },
        swap: {
          title: 'สลับหน่วยความจำ',
          tip: 'หากปัญหายังคงมีอยู่หลังจากเปิดใช้งานการเพิ่มประสิทธิภาพหน่วยความจำ ให้ลองเปิดใช้งานหน่วยความจำสลับ นี่เป็นการตั้งค่าขนาดไฟล์สลับเป็น 256MB ตามค่าเริ่มต้น ซึ่งสามารถปรับได้ใน "การตั้งค่า > อุปกรณ์"'
        },
        restart: 'คุณแน่ใจที่จะรีสตาร์ท Tailscale หรือไม่?',
        stop: 'คุณแน่ใจที่จะปิด Tailscale หรือไม่?',
        stopDesc: 'ออกจากระบบ Tailscale และปิดใช้งานการเริ่มต้นอัตโนมัติเมื่อบูตเครื่อง',
        loading: 'กำลังโหลด...',
        notInstall: 'ไม่พบ Tailscale! กรุณาติดตั้ง',
        install: 'ติดตั้ง',
        installing: 'กำลังติดตั้ง',
        failed: 'การติดตั้งล้มเหลว',
        retry: 'กรุณารีเฟรชและลองใหม่ หรือพยายามติดตั้งด้วยตนเอง',
        download: 'ดาวน์โหลด',
        package: 'แพ็กเกจการติดตั้ง',
        unzip: 'และแตกไฟล์',
        upTailscale: 'อัปโหลด tailscale ไปยังไดเรกทอรี /usr/bin/ ของ NanoKVM',
        upTailscaled: 'อัปโหลด tailscaled ไปยังไดเรกทอรี /usr/sbin/ ของ NanoKVM',
        refresh: 'รีเฟรชหน้าปัจจุบัน',
        notRunning: 'Tailscale ไม่ทำงาน กรุณาเริ่มต้นเพื่อดำเนินการต่อ',
        run: 'เริ่ม',
        notLogin: 'อุปกรณ์ยังไม่ได้ผูกบัญชี กรุณาล็อกอินและผูกอุปกรณ์นี้กับบัญชีของคุณ',
        urlPeriod: 'ลิงก์นี้ใช้ได้ 10 นาที',
        login: 'ล็อกอิน',
        loginSuccess: 'ล็อกอินสำเร็จ',
        enable: 'เปิดใช้งาน Tailscale',
        deviceName: 'ชื่ออุปกรณ์',
        deviceIP: 'IP อุปกรณ์',
        account: 'บัญชีผู้ใช้',
        logout: 'ออกจากระบบ',
        logoutDesc: 'คุณแน่ใจที่จะออกจากระบบหรือไม่?',
        uninstall: 'ถอนการติดตั้ง Tailscale',
        uninstallDesc: 'คุณแน่ใจหรือไม่ว่าต้องการถอนการติดตั้ง Tailscale',
        okBtn: 'ใช่',
        cancelBtn: 'ไม่ใช่'
      },
      update: {
        title: 'ตรวจสอบการอัปเดต',
        queryFailed: 'ไม่สามารถรับข้อมูลเวอร์ชันได้',
        updateFailed: 'การอัปเดตล้มเหลว กรุณาลองใหม่',
        isLatest: 'คุณมีเวอร์ชันล่าสุดแล้ว',
        available: 'มีการอัปเดตใหม่ คุณแน่ใจที่จะอัปเดตหรือไม่?',
        updating: 'กำลังเริ่มอัปเดต กรุณารอสักครู่...',
        confirm: 'ยืนยัน',
        cancel: 'ยกเลิก',
        preview: 'ดูตัวอย่างการอัปเดต',
        previewDesc: 'เข้าถึงฟีเจอร์และการปรับปรุงใหม่ก่อนใคร',
        previewTip:
          'โปรดทราบว่าการเผยแพร่ตัวอย่างอาจมีข้อบกพร่องหรือฟังก์ชันการทำงานที่ไม่สมบูรณ์!',
        customServer: {
          title: 'เซิร์ฟเวอร์อัปเดตแบบกำหนดเอง',
          desc: 'ตรวจสอบและดาวน์โหลดการอัปเดตออนไลน์จากเซิร์ฟเวอร์ที่ระบุ',
          invalidUrl:
            'ป้อนไดเรกทอรีเซิร์ฟเวอร์ HTTP หรือ HTTPS ที่ถูกต้อง โดยไม่มีคิวรี แฟรกเมนต์ หรือ latest.json',
          loadFailed: 'โหลดการกำหนดค่าเซิร์ฟเวอร์อัปเดตไม่สำเร็จ',
          saveFailed: 'บันทึกการกำหนดค่าเซิร์ฟเวอร์อัปเดตไม่สำเร็จ',
          saved: 'บันทึกการกำหนดค่าเซิร์ฟเวอร์อัปเดตแล้ว',
          save: 'บันทึก',
          confirmTitle: 'ใช้เซิร์ฟเวอร์อัปเดตแบบกำหนดเองหรือไม่',
          confirmDesc:
            'SHA-512 ตรวจสอบเพียงว่าแพ็กเกจตรงกับไฟล์ Manifest ที่เซิร์ฟเวอร์นี้จัดเตรียมไว้เท่านั้น ไม่ได้ยืนยันว่าแพ็กเกจดังกล่าวเป็นรุ่นอย่างเป็นทางการของ NanoKVM เซิร์ฟเวอร์ที่มีข้อผิดพลาดหรือเป็นอันตรายอาจทำให้อุปกรณ์ใช้งานไม่ได้ ทำให้ข้อมูลสูญหาย หรือทำให้ระบบถูกบุกรุก',
          confirm: 'ใช้ต่อไป',
          previewDisabled:
            'การอัปเดตเวอร์ชันตัวอย่างจะไม่พร้อมใช้งานขณะที่เปิดใช้เซิร์ฟเวอร์อัปเดตแบบกำหนดเอง'
        },
        offline: {
          title: 'อัปเดตออฟไลน์',
          desc: 'อัปเดตผ่านแพ็คเกจการติดตั้งในเครื่อง',
          upload: 'อัปโหลด',
          checksumPlaceholder: 'ผลรวมตรวจสอบ SHA-256 (ไม่บังคับ)',
          invalidChecksum: 'ผลรวมตรวจสอบ SHA-256 ต้องมีอักขระเลขฐานสิบหก 64 ตัว',
          checksumMismatch: 'การตรวจสอบ SHA-256 ล้มเหลว แพ็กเกจอาจเสียหาย',
          invalidName: 'รูปแบบชื่อไฟล์ไม่ถูกต้อง กรุณาดาวน์โหลดจากรุ่น GitHub',
          updateFailed: 'การอัปเดตล้มเหลว กรุณาลองใหม่'
        }
      },
      account: {
        title: 'บัญชี',
        webAccount: 'ชื่อผู้ใช้',
        password: 'รหัสผ่าน',
        updateBtn: 'ยืนยัน',
        logoutBtn: 'ออกจากระบบ',
        logoutDesc: 'คุณแน่ใจที่จะออกจากระบบหรือไม่?',
        okBtn: 'ใช่',
        cancelBtn: 'ไม่ใช่',
        role: 'บทบาท',
        roles: {
          admin: 'ผู้ดูแลระบบ',
          user: 'ผู้ใช้'
        },
        users: {
          title: 'ผู้ใช้',
          create: 'สร้างผู้ใช้',
          enabled: 'เปิดใช้งาน',
          disabled: 'ปิดใช้งาน',
          deviceOwner: 'เจ้าของอุปกรณ์',
          resetPassword: 'รีเซ็ตรหัสผ่าน',
          delete: 'ลบ',
          deleteConfirm: 'ลบผู้ใช้รายนี้และเพิกถอนเซสชันทั้งหมดหรือไม่?',
          created: 'สร้างผู้ใช้แล้ว',
          deleted: 'ลบผู้ใช้แล้ว',
          passwordUpdated: 'อัปเดตรหัสผ่านแล้ว',
          loadFailed: 'โหลดผู้ใช้ไม่สำเร็จ',
          saveFailed: 'บันทึกผู้ใช้ไม่สำเร็จ',
          deleteFailed: 'ลบผู้ใช้ไม่สำเร็จ',
          editPermissions: 'สิทธิ์',
          mcpLossTitle: 'เพิกถอนการเข้าถึง MCP',
          mcpLossDesc:
            '{{name}} จะเสียสิทธิ์เข้าถึง MCP คีย์ API ของ MCP ใช้ร่วมกันทั้งอุปกรณ์ สำเนาของคีย์จึงยังใช้ได้จนกว่าจะสร้างคีย์ใหม่ การสร้างใหม่จะตัดการเชื่อมต่อไคลเอนต์ MCP ทั้งหมดจนกว่าจะได้รับคีย์ใหม่',
          mcpLossRotate: 'สร้างคีย์ API ของ MCP ใหม่',
          mcpLossKeep:
            'คีย์ปัจจุบันยังใช้ได้ และผู้ที่มีสำเนายังควบคุมคีย์บอร์ดและเมาส์ได้ คุณสามารถสร้างใหม่ภายหลังได้ในการตั้งค่า MCP',
          mcpKeyRotated: 'สร้างคีย์ API ของ MCP ใหม่แล้ว ไคลเอนต์ MCP ต้องใช้คีย์ใหม่'
        },
        permissions: {
          title: 'สิทธิ์',
          editTitle: 'แก้ไขสิทธิ์',
          save: 'บันทึก',
          saved: 'บันทึกแล้ว',
          close: 'ปิด',
          groupConsole: 'คอนโซล',
          groupTarget: 'เครื่องเป้าหมาย',
          groupLibrary: 'คลังสื่อ',
          groupHost: 'อุปกรณ์นี้',
          groupServices: 'บริการ',
          consoleView: 'ดูหน้าจอ',
          consoleControl: 'คีย์บอร์ดและเมาส์',
          power: 'พลังงานและการปลุก',
          mediumAttach: 'เมาท์สื่อ',
          libraryRead: 'เรียกดูคลังสื่อ',
          libraryWrite: 'จัดการคลังสื่อ',
          terminal: 'เทอร์มินอลและสคริปต์',
          device: 'การตั้งค่าอุปกรณ์',
          network: 'การตั้งค่าเครือข่าย',
          update: 'อัปเดตระบบ',
          mcp: 'บริการ MCP',
          tailscale: 'Tailscale',
          ai: 'ผู้ช่วย AI',
          effectConsoleView:
            'แสดงหน้าจอของเครื่องเป้าหมาย และกำหนดโหมดวิดีโอ ความละเอียด เฟรมเรต และคุณภาพที่ผู้ชมทุกคนใช้ร่วมกัน',
          effectConsoleControl: 'ส่งอินพุตคีย์บอร์ดและเมาส์ไปยังเครื่องเป้าหมาย',
          effectPower: 'เปิด ปิด และรีเซ็ตเครื่องเป้าหมาย และจัดการรายการอุปกรณ์ Wake-on-LAN',
          effectMediumAttach:
            'เมาท์และถอดสื่อบนเครื่องเป้าหมาย และแลกเปลี่ยนไฟล์กับเครื่องนั้นผ่านพาร์ทิชันที่แชร์',
          effectLibraryRead: 'แสดงรายการและดาวน์โหลดอิมเมจและไฟล์ภายใน',
          effectLibraryWrite: 'อัปโหลด สร้าง และลบอิมเมจ และแก้ไขไฟล์ภายใน',
          effectTerminal: 'ให้ root shell บนอุปกรณ์นี้โดยไม่ผ่านเซสชันเว็บ',
          effectDevice:
            'เปิดใช้ SSH (เป็น root เช่นกัน) รีสตาร์ทอุปกรณ์ ส่งพาร์ทิชันข้อมูลดิบให้เครื่องเป้าหมาย และเปลี่ยนการตั้งค่า OLED, HDMI, mDNS, หน่วยความจำ และ swap',
          effectNetwork: 'เปลี่ยน Wi-Fi, DNS และ TLS ซึ่งอาจทำให้อุปกรณ์นี้หลุดจากเครือข่าย',
          effectUpdate: 'ติดตั้งเฟิร์มแวร์และแพ็กเกจแอปพลิเคชัน',
          effectMcp:
            'ออกคีย์ API ระดับอุปกรณ์ที่ควบคุมคีย์บอร์ด เมาส์ และการจับภาพหน้าจอนอกเซสชันเว็บ สำเนาคีย์ยังใช้ได้หลังเพิกถอนสิทธิ์เว้นแต่จะสร้างคีย์ใหม่ ซึ่งจะมีตัวเลือกให้เมื่อนำสิทธิ์ออก',
          effectTailscale: 'เชื่อมอุปกรณ์นี้เข้ากับเครือข่าย VPN',
          effectAi:
            'ควบคุมอุปกรณ์ผ่านอินเทอร์เฟซภายในที่ไม่ถูกจำกัดด้วยสิทธิ์อื่น จึงเทียบเท่าการควบคุมอุปกรณ์ทั้งหมด',
          fullControlWarning: 'สิทธิ์เหล่านี้เทียบเท่าการควบคุมอุปกรณ์ทั้งหมด:',
          emptyWarning: 'บัญชีนี้จะไม่มีฟังก์ชันใดเลยและเข้าสู่ระบบได้เท่านั้น',
          impliedBy: 'รวมอยู่โดย {{name}}',
          grantCount_one: '{{count}} สิทธิ์',
          grantCount: '{{count}} สิทธิ์',
          adminAll: 'ผู้ดูแลระบบมีทุกสิทธิ์',
          catalogFailed: 'โหลดรายการสิทธิ์ไม่สำเร็จ ปิดหน้าต่างนี้แล้วลองใหม่'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw ผู้ช่วย',
      empty: 'เปิดแผงควบคุมและเริ่มงานเพื่อเริ่มต้น',
      inputPlaceholder: 'อธิบายสิ่งที่คุณต้องการให้ PicoClaw ทำ',
      newConversation: 'บทสนทนาใหม่',
      processing: 'กำลังประมวลผล...',
      agent: {
        defaultTitle: 'ผู้ช่วยทั่วไป',
        defaultDescription: 'แชททั่วไป การค้นหา และพื้นที่ช่วยเหลือ',
        kvmTitle: 'การควบคุมระยะไกล',
        kvmDescription: 'ใช้งานโฮสต์ระยะไกลผ่าน NanoKVM',
        switched: 'เปลี่ยนบทบาทตัวแทนแล้ว',
        switchFailed: 'ไม่สามารถเปลี่ยนบทบาทตัวแทนได้'
      },
      send: 'ส่ง',
      cancel: 'ยกเลิก',
      status: {
        connecting: 'กำลังเชื่อมต่อกับเกตเวย์...',
        connected: 'เชื่อมต่อเซสชัน PicoClaw แล้ว',
        disconnected: 'ตัดการเชื่อมต่อเซสชัน PicoClaw แล้ว',
        stopped: 'ส่งคำขอหยุดแล้ว',
        runtimeStarted: 'เริ่ม Runtime PicoClaw แล้ว',
        runtimeStartFailed: 'ไม่สามารถเริ่ม Runtime PicoClaw ได้',
        runtimeStopped: 'หยุด Runtime PicoClaw แล้ว',
        runtimeStopFailed: 'ไม่สามารถหยุด Runtime PicoClaw ได้',
        controlSwitchedToMCP: 'เปลี่ยนการควบคุมไปยังบริการ MCP ภายนอกแล้ว'
      },
      connection: {
        runtime: {
          checking: 'กำลังตรวจสอบ',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime พร้อมใช้งาน',
          stopped: 'หยุด Runtime แล้ว',
          blockedByMCP: 'การควบคุม MCP ภายนอกกำลังทำงาน',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime ไม่พร้อมใช้งาน',
          configError: 'ข้อผิดพลาดในการกำหนดค่า'
        },
        transport: {
          connecting: 'กำลังเชื่อมต่อ',
          connected: 'เชื่อมต่อแล้ว',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'ไม่ได้ใช้งาน',
          busy: 'ไม่ว่าง'
        }
      },
      message: {
        toolAction: 'การกระทำ',
        observation: 'การสังเกต',
        screenshot: 'ภาพหน้าจอ'
      },
      overlay: {
        locked: 'PicoClaw กำลังควบคุมอุปกรณ์ การป้อนข้อมูลด้วยตนเองถูกหยุดชั่วคราว'
      },
      control: {
        picoclaw: 'การควบคุมอุปกรณ์: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'การควบคุมอุปกรณ์: MCP ภายนอก',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'การควบคุมอุปกรณ์: ปิด',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'มอบการควบคุม',
        release: 'ปล่อย',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'มอบการควบคุม PicoClaw แล้ว',
        released: 'ปล่อยการควบคุม PicoClaw แล้ว',
        grantFailed: 'ไม่สามารถมอบการควบคุม PicoClaw ได้',
        releaseFailed: 'ไม่สามารถปล่อยการควบคุม PicoClaw ได้',
        grantConfirmTitle: 'เปลี่ยนการควบคุมอุปกรณ์ไปยัง PicoClaw หรือไม่?',
        grantConfirmDesc: 'การเขียนอุปกรณ์จาก MCP ภายนอกจะถูกขัดจังหวะ'
      },
      install: {
        install: 'ติดตั้ง PicoClaw',
        installing: 'กำลังติดตั้ง PicoClaw',
        success: 'PicoClaw ติดตั้งสำเร็จแล้ว',
        failed: 'ไม่สามารถติดตั้ง PicoClaw',
        uninstalling: 'กำลังถอนการติดตั้ง Runtime...',
        uninstalled: 'ถอนการติดตั้ง Runtime สำเร็จแล้ว',
        uninstallFailed: 'การถอนการติดตั้งล้มเหลว',
        requiredTitle: 'PicoClaw ไม่ได้ติดตั้ง',
        requiredDescription: 'ติดตั้ง PicoClaw ก่อนที่จะเริ่ม Runtime PicoClaw',
        progressDescription: 'PicoClaw กำลังดาวน์โหลดและติดตั้ง',
        stages: {
          preparing: 'กำลังเตรียมการ',
          downloading: 'กำลังดาวน์โหลด',
          extracting: 'กำลังแตกไฟล์',
          verifying: 'กำลังตรวจสอบ',
          installing: 'กำลังติดตั้ง',
          installed: 'ติดตั้งแล้ว',
          install_timeout: 'หมดเวลา',
          install_failed: 'ล้มเหลว'
        }
      },
      model: {
        requiredTitle: 'จำเป็นต้องมีการกำหนดค่าโมเดล',
        requiredDescription: 'กำหนดค่าโมเดล PicoClaw ก่อนใช้แชท PicoClaw',
        docsTitle: 'คู่มือการกำหนดค่า',
        docsDesc: 'รุ่นและโปรโตคอลที่รองรับ',
        menuLabel: 'กำหนดค่าโมเดล',
        modelIdentifier: 'ตัวระบุรุ่น',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'คีย์ API',
        apiKeyPlaceholder: 'ป้อนคีย์ API ของโมเดล',
        save: 'บันทึก',
        saving: 'กำลังบันทึก',
        saved: 'บันทึกการกำหนดค่าโมเดลแล้ว',
        saveFailed: 'ไม่สามารถบันทึกการกำหนดค่าโมเดลได้',
        invalid: 'ต้องระบุรหัสโมเดล, API Base URL และคีย์ API'
      },
      uninstall: {
        menuLabel: 'ถอนการติดตั้ง',
        confirmTitle: 'ถอนการติดตั้ง PicoClaw',
        confirmContent:
          'คุณแน่ใจหรือไม่ว่าต้องการถอนการติดตั้ง PicoClaw การดำเนินการนี้จะลบไฟล์ปฏิบัติการและไฟล์การกำหนดค่าทั้งหมด',
        confirmOk: 'ถอนการติดตั้ง',
        confirmCancel: 'ยกเลิก'
      },
      history: {
        title: 'ประวัติ',
        loading: 'กำลังโหลดเซสชัน...',
        emptyTitle: 'ยังไม่มีประวัติ',
        emptyDescription: 'เซสชัน PicoClaw ก่อนหน้าจะปรากฏที่นี่',
        loadFailed: 'ไม่สามารถโหลดประวัติเซสชันได้',
        deleteFailed: 'ไม่สามารถลบเซสชันได้',
        deleteConfirmTitle: 'ลบเซสชัน',
        deleteConfirmContent: 'คุณแน่ใจหรือไม่ว่าต้องการลบ "{{title}}"',
        deleteConfirmOk: 'ลบ',
        deleteConfirmCancel: 'ยกเลิก',
        messageCount_one: '{{count}} ข้อความ',
        messageCount_other: '{{count}} ข้อความ',
        messageCount: '{{count}} ข้อความ'
      },
      config: {
        startRuntime: 'เริ่ม PicoClaw',
        stopRuntime: 'หยุด PicoClaw'
      },
      start: {
        enableConfirmTitle: 'เปลี่ยนการควบคุมไปยัง PicoClaw หรือไม่?',
        enableConfirmDesc: 'การเริ่ม PicoClaw จะปิดใช้งานบริการ MCP ภายนอก',
        enableConfirmOk: 'เริ่ม PicoClaw',
        enableConfirmCancel: 'ยกเลิก',
        title: 'เริ่ม PicoClaw',
        description: 'เริ่ม Runtime เพื่อเริ่มใช้ผู้ช่วย PicoClaw',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'เราเจอปัญหา',
      refresh: 'รีเฟรช'
    },
    fullscreen: {
      toggle: 'โหมดเต็มหน้าจอ'
    },
    menu: {
      collapse: 'ย่อเมนู',
      expand: 'ขยายเมนู'
    }
  }
};

export default th;

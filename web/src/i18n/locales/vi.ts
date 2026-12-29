const vi = {
  translation: {
    head: {
      desktop: 'Màn hình từ xa',
      login: 'Đăng nhập',
      changePassword: 'Đổi mật khẩu',
      terminal: 'Terminal',
      wifi: 'Wi-Fi',
      storage: 'Hình ảnh và chia sẻ tệp'
    },
    auth: {
      login: 'Đăng nhập',
      placeholderUsername: 'Vui lòng nhập tên người dùng',
      placeholderPassword: 'vui lòng nhập mật khẩu',
      placeholderPassword2: 'vui lòng nhập lại mật khẩu',
      noEmptyUsername: 'tên người dùng không được để trống',
      noEmptyPassword: 'mật khẩu không được để trống',
      noAccount:
        'Không thể lấy thông tin người dùng, vui lòng làm mới trang web hoặc đặt lại mật khẩu',
      invalidUser: 'tên người dùng hoặc mật khẩu không hợp lệ',
      locked: 'Đăng nhập quá nhiều, vui lòng thử lại sau',
      globalLocked: 'Hệ thống đang được bảo vệ, vui lòng thử lại sau',
      error: 'lỗi không mong đợi',
      changePassword: 'Đổi mật khẩu',
      changePasswordDesc: 'Để bảo mật thiết bị của bạn, vui lòng thay đổi mật khẩu đăng nhập web.',
      differentPassword: 'mật khẩu không khớp',
      illegalUsername: 'tên người dùng chứa ký tự không hợp lệ',
      illegalPassword: 'mật khẩu chứa ký tự không hợp lệ',
      forgetPassword: 'Quên mật khẩu',
      ok: 'OK',
      cancel: 'Hủy',
      loginButtonText: 'Đăng nhập',
      tips: {
        reset1:
          'To reset the passwords, pressing and holding the BOOT button on the NanoKVM for 10 seconds.',
        reset2: 'Để biết các bước chi tiết, vui lòng xem tài liệu này:',
        reset3: 'Tài khoản web mặc định:',
        reset4: 'Tài khoản SSH mặc định:',
        change1: 'Lưu ý rằng thao tác này sẽ thay đổi các mật khẩu sau:',
        change2: 'Mật khẩu đăng nhập web',
        change3: 'Mật khẩu root hệ thống (mật khẩu đăng nhập SSH)',
        change4: 'Để đặt lại mật khẩu, hãy nhấn và giữ nút BOOT trên NanoKVM.'
      },
      placeholderCurrentPassword: 'Mật khẩu hiện tại',
      passwordLength: 'Mật khẩu phải từ 8 đến 72 ký tự',
      invalidCurrentPassword: 'Mật khẩu hiện tại không đúng'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Cấu hình Wi-Fi cho NanoKVM',
      success: 'Please check the network status of NanoKVM and visit the new IP address.',
      failed: 'Thao tác thất bại, vui lòng thử lại.',
      invalidMode:
        'Chế độ hiện tại không hỗ trợ thiết lập mạng. Vui lòng truy cập thiết bị của bạn và bật chế độ cấu hình Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Hoàn tất',
      ap: {
        authTitle: 'Yêu cầu xác thực',
        authDescription: 'Vui lòng nhập mật khẩu AP để tiếp tục',
        authFailed: 'Mật khẩu AP không hợp lệ',
        passPlaceholder: 'AP mật khẩu',
        verifyBtn: 'Xác minh'
      }
    },
    desktop: {
      readOnly: 'Chỉ xem',
      readOnlyTip:
        'Tài khoản này không thể gửi dữ liệu bàn phím hoặc chuột tới máy đích, vì vậy console chỉ hiển thị màn hình.'
    },
    noConsole: {
      title: 'Tài khoản này không có quyền console',
      description:
        'Tài khoản đã được cấp các khả năng khác. Hãy mở một trong các trang có thể dùng, hoặc đề nghị quản trị viên cấp quyền console.',
      nothing: 'Tài khoản này chưa có quyền nào. Hãy đề nghị quản trị viên cấp quyền.'
    },
    screen: {
      scale: 'Quy mô',
      title: 'Màn hình',
      video: 'Chế độ video',
      videoDirectTips: 'Bật HTTPS trong "Cài đặt > Thiết bị" để sử dụng chế độ này',
      resolution: 'Độ phân giải',
      controlRegion: {
        title: 'Hiệu chỉnh chuột',
        description:
          'Sử dụng cài đặt này khi thiết bị được điều khiển dùng độ phân giải không phải tỷ lệ 16:9 và con trỏ bị lệch theo chiều ngang hoặc chiều dọc.',
        off: 'Tắt',
        auto: 'Tự động',
        autoWarning:
          'Hiệu chỉnh có thể thất bại khi ứng dụng của người dùng có nền hoàn toàn màu đen.',
        manual: 'Thủ công',
        selectedResolution: 'Độ phân giải vùng đã chọn',
        unused: 'Không sử dụng',
        originalResolution: 'Độ phân giải gốc',
        selectResolution: 'Chọn độ phân giải gốc',
        addResolution: 'Thêm độ phân giải tùy chỉnh',
        add: 'Thêm',
        duplicateResolution: 'Độ phân giải này đã tồn tại.',
        width: 'Chiều rộng',
        height: 'Chiều cao',
        apply: 'Tính toán và áp dụng',
        invalidResolution: 'Nhập độ phân giải gốc hợp lệ sau khi video sẵn sàng.',
        select: 'Chọn vùng',
        clear: 'Khôi phục tự động',
        saveFailed: 'Không thể lưu vùng đầu vào.',
        tooSmall: 'Vùng đã chọn quá nhỏ.',
        previewUnavailable: 'Không thể xem trước',
        clearConfirm: 'Khôi phục tính năng tự động phát hiện viền đen?',
        dragHint: 'Kéo để chọn vùng màn hình từ xa',
        finish: 'Xong',
        confirm: 'Xác nhận',
        cancel: 'Hủy'
      },
      auto: 'Tự động',
      autoTips:
        'Màn hình bị xé hoặc lệch chuột có thể xảy ra ở các độ phân giải nhất định. Hãy xem xét điều chỉnh độ phân giải của máy remote hoặc tắt chế độ tự động.',
      fps: 'FPS',
      customizeFps: 'Tùy chỉnh',
      quality: 'Chất lượng',
      qualityLossless: 'Không mất dữ liệu',
      qualityHigh: 'Cao',
      qualityMedium: 'Trung bình',
      qualityLow: 'Thấp',
      frameDetect: 'Phát hiện khung hình',
      frameDetectTip:
        'Tính toán sự khác biệt giữa các khung hình. Dừng truyền video khi không có thay đổi trên màn hình máy chủ từ xa.',
      resetHdmi: 'Đặt lại HDMI',
      mixedH264: {
        title: 'Xung đột luồng H.264',
        description:
          'H.264 Direct và H.264 WebRTC đang được sử dụng đồng thời. Điều này có thể gây xé hình hoặc video bị hỏng. Vui lòng chỉ sử dụng một chế độ H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Kết nối WebRTC thất bại',
        description: 'Kiểm tra kết nối mạng hoặc chuyển đổi chế độ video.'
      },
      captureStatus: {
        hdmiError: 'Lỗi màn hình HDMI',
        unsupportedResolution: 'Độ phân giải hiện tại không được hỗ trợ',
        retrieving: 'Đang lấy màn hình...',
        changingResolution: 'Đang chuyển độ phân giải...',
        updateFailed: 'Hiện không thể cập nhật màn hình',
        videoError: 'Lỗi hiển thị video',
        noHdmi: 'Không phát hiện tín hiệu HDMI',
        unavailable: 'Hiện không thể hiển thị màn hình'
      }
    },
    keyboard: {
      title: 'Bàn phím',
      paste: 'Dán',
      tips: 'Chỉ hỗ trợ các chữ cái và ký hiệu bàn phím tiêu chuẩn',
      placeholder: 'Vui lòng nhập',
      submit: 'Gửi',
      virtual: 'Bàn phím',
      readClipboard: 'Đọc từ Clipboard',
      clipboardPermissionDenied:
        'Quyền bảng nhớ tạm bị từ chối. Vui lòng cho phép truy cập clipboard trong trình duyệt của bạn.',
      clipboardReadError: 'Không đọc được bảng nhớ tạm',
      dropdownEnglish: 'Tiếng Anh',
      dropdownGerman: 'Tiếng Đức',
      dropdownFrench: 'Tiếng Pháp',
      dropdownRussian: 'Tiếng Nga',
      dropdownSpanish: 'Tiếng Tây Ban Nha',
      shortcut: {
        title: 'Phím tắt',
        custom: 'Tùy chỉnh',
        capture: 'Bấm vào đây để chụp phím tắt',
        clear: 'Rõ ràng',
        save: 'Lưu',
        captureTips:
          'Việc ghi nhận các phím cấp hệ thống (như phím Windows) yêu cầu quyền toàn màn hình.',
        enterFullScreen: 'Chuyển sang chế độ toàn màn hình.'
      },
      leaderKey: {
        title: 'Phím Leader',
        desc: 'Bỏ qua các hạn chế của trình duyệt và gửi các phím tắt hệ thống trực tiếp đến máy chủ từ xa.',
        howToUse: 'Cách sử dụng',
        simultaneous: {
          title: 'Chế độ đồng thời',
          desc1: 'Nhấn giữ phím Leader, rồi nhấn phím tắt.',
          desc2: 'Trực quan nhưng có thể xung đột với các phím tắt hệ thống.'
        },
        sequential: {
          title: 'Chế độ tuần tự',
          desc1: 'Nhấn phím Leader → nhấn phím tắt theo thứ tự → nhấn lại phím Leader.',
          desc2: 'Yêu cầu nhiều bước hơn nhưng hoàn toàn tránh được xung đột hệ thống.'
        },
        enable: 'Bật phím Leader',
        tip: 'Khi được gán làm phím Leader, phím này chỉ hoạt động như bộ kích hoạt phím tắt và mất hành vi mặc định.',
        placeholder: 'Vui lòng nhấn phím Leader',
        shiftRight: 'Shift phải',
        ctrlRight: 'Ctrl phải',
        metaRight: 'Win phải',
        submit: 'Gửi',
        recorder: {
          rec: 'REC',
          activate: 'Kích hoạt phím',
          input: 'Hãy nhấn phím tắt...'
        }
      }
    },
    mouse: {
      title: 'Chuột',
      cursor: 'Kiểu con trỏ',
      default: 'Con trỏ mặc định',
      pointer: 'Con trỏ trỏ',
      cell: 'Con trỏ ô',
      text: 'Con trỏ văn bản',
      grab: 'Con trỏ nắm',
      hide: 'Ẩn con trỏ',
      mode: 'Chế độ chuột',
      absolute: 'Chế độ tuyệt đối',
      relative: 'Chế độ tương đối',
      direction: 'Hướng bánh xe cuộn',
      scrollUp: 'Cuộn lên',
      scrollDown: 'Cuộn xuống',
      speed: 'Tốc độ bánh xe cuộn',
      fast: 'Nhanh lên',
      slow: 'Chậm',
      requestPointer:
        'Đang sử dụng chế độ tương đối. Vui lòng nhấp vào màn hình để lấy con trỏ chuột.',
      resetHid: 'Đặt lại HID',
      hidOnly: {
        title: 'Chế độ chỉ HID',
        desc: 'Nếu chuột và bàn phím của bạn ngừng phản hồi và việc đặt lại HID không có tác dụng thì đó có thể là sự cố tương thích giữa NanoKVM và thiết bị. Hãy thử bật chế độ HID-Only để tương thích tốt hơn.',
        tip1: 'Kích hoạt HID-Chế độ chỉ sẽ ngắt kết nối đĩa U ảo và mạng ảo',
        tip2: 'Ở chế độ HID-Chỉ, tính năng gắn hình ảnh bị tắt',
        tip3: 'NanoKVM sẽ tự động khởi động lại sau khi chuyển chế độ',
        enable: 'Bật chế độ HID-Chỉ',
        disable: 'Tắt chế độ HID-Chỉ'
      }
    },
    storage: {
      cards: {
        mount: 'Gắn đĩa',
        share: 'Chia sẻ tệp'
      },
      close: 'Đóng',
      title: 'Hình ảnh và chia sẻ tệp',
      empty:
        'Chưa có hình ảnh nào. Hãy tải lên tệp ISO hoặc IMG, hoặc sao chép một tệp vào đĩa từ máy đích.',
      notAttached: 'Chưa gắn kết gì',
      attached: 'Đã gắn kết: {{name}}',
      eject: 'Đẩy ra',
      mount: 'Gắn kết',
      mountMode: 'Chế độ gắn kết',
      mountModeDisk: 'Lưu trữ hàng loạt',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Mở trình quản lý tệp',
      refresh: 'Làm mới',
      delete: 'Xóa',
      deleteTitle: 'Xóa phương tiện',
      deleteConfirm: 'Xóa {{name}}? Các tệp bên trong sẽ bị mất.',
      downloadImage: 'Tải hình ảnh xuống',
      typePartition: 'Tệp chia sẻ',
      volumeLabel: 'Đĩa di động',
      groups: {
        share: 'Chia sẻ tệp',
        images: 'Hình ảnh'
      },
      failed: 'Thao tác không thành công',
      hidOnly: 'Chế độ chỉ HID: đĩa ảo không khả dụng',
      disabled: 'Đĩa ảo đang tắt (Cài đặt - Thiết bị)',
      force: {
        title: 'Cưỡng chế lấy lại phương tiện?',
        desc: 'Máy đích vẫn đang dùng phương tiện này. Lấy lại sẽ liệt kê lại thiết bị USB và có thể mất những gì nó chưa ghi vào đĩa.',
        menuHint: 'Máy đích đang dùng phương tiện này. Mở trình quản lý tệp để cưỡng chế lấy lại.'
      },
      tips: {
        title: 'Cách tải lên',
        usb1: 'Kết nối NanoKVM với máy tính của bạn qua USB.',
        usb2: 'Trên trang này, gắn các tệp chia sẻ ở chế độ lưu trữ dung lượng lớn.',
        usb3: 'Mở đĩa ảo trên máy tính của bạn và sao chép vào thư mục gốc của đĩa ảo.',
        usb4: 'Đẩy đĩa ra khi sao chép xong: ảnh đĩa sẽ xuất hiện trong danh sách.',
        scp1: 'Đảm bảo NanoKVM và máy tính của bạn đang trên cùng một mạng nội bộ.',
        scp2: 'Mở terminal trên máy tính và sử dụng lệnh SCP để tải đĩa ảo lên thư mục /data trên NanoKVM.',
        scp3: 'Ví dụ: scp đường-dẫn-image root@ip-của-nanokvm:/data',
        tfCard: 'Thẻ TF',
        tf1: 'Phương pháp này được hỗ trợ trên hệ thống Linux',
        tf2: 'Lấy thẻ TF từ NanoKVM (với phiên bản FULL, hãy tháo vỏ trước).',
        tf3: 'Chèn thẻ TF vào đầu đọc thẻ và kết nối với máy tính của bạn.',
        tf4: 'Sao chép tệp hình ảnh vào thư mục /data trên thẻ TF.',
        tf5: 'Chèn thẻ TF vào NanoKVM.'
      },
      job: {
        running: 'Đang xử lý {{name}}'
      },
      enableDisk: {
        title: 'Bật đĩa ảo?',
        desc: 'Việc gắn kết phương tiện cần đĩa ảo, hiện đang tắt. Bật ngay bây giờ? Bàn phím và chuột của máy đích sẽ ngắt kết nối trong giây lát.',
        menuHint: 'Đĩa ảo đang tắt. Hãy bật trong Cài đặt - Thiết bị.',
        askDevice: 'Đĩa ảo đang tắt. Tài khoản có quyền thiết bị cần bật nó trước.'
      },
      add: {
        title: 'Thêm phương tiện',
        upload: 'Tải lên tệp ISO hoặc IMG',
        fromUrl: 'Tải xuống từ URL',
        url: 'URL hình ảnh',
        urlRequired: 'Vui lòng nhập URL',
        onlyImages: 'Chỉ có thể gắn kết tệp .iso và .img',
        dropHint: 'Kéo tệp ISO hoặc IMG vào đây, hoặc bấm để chọn tệp',
        cdromOnlyIso: 'CD-ROM chỉ có thể chứa ảnh ISO 9660',
        uploadFailed: 'Tải lên không thành công',
        downloadFailed: 'Tải xuống không thành công',
        uploading: 'Đang tải lên {{name}}',
        downloading: 'Đang tải xuống {{name}}',
        done: '{{name}} đã sẵn sàng',
        checksumFailed: 'Ảnh đĩa không khớp với mã kiểm tra SHA-256.',
        blocked:
          'Máy đích đang dùng đĩa. Hãy tháo an toàn ổ USB ảo trên máy đích, sau đó tắt công tắc Đĩa ảo trong Cài đặt > Thiết bị.',
        copyHint: 'Bạn cũng có thể sao chép ảnh vào phân vùng dữ liệu qua SCP, hoặc từ máy đích.'
      },
      files: {
        selectMedium: 'Chọn một phương tiện để xem các tệp bên trong.',
        reasonAttached: 'Phương tiện này đang gắn với máy đích.',
        reasonAttachedHint:
          'Hãy đẩy ra trước: máy đích phải nhả đĩa trước khi có thể đọc các tệp của nó.',
        reasonNotBrowsable: 'Phương tiện này chứa hệ thống tệp mà trình quản lý không mở được.',
        reasonNoLoop: 'Thiết bị này không gắn kết được ảnh đĩa (không có hỗ trợ loop).',
        reasonISOImage:
          'Không thể duyệt nội dung ảnh ISO 9660 tại đây. Ảnh vẫn có thể được gắn kết vào máy đích.',
        empty: 'Thư mục này trống',
        noMatch: 'Không có tệp nào khớp với tìm kiếm.',
        free: '{{size}} trống',
        search: 'Tìm trong thư mục này',
        sort: {
          name: 'Tên',
          size: 'Kích thước',
          type: 'Loại',
          asc: 'Tăng dần',
          desc: 'Giảm dần',
          modified: 'Ngày sửa đổi'
        },
        upload: 'Tải một tệp lên phương tiện',
        deleteFolderTitle: 'Xóa thư mục',
        deleteFolderConfirm:
          'Xóa thư mục {{name}} và toàn bộ nội dung bên trong? Không thể hoàn tác thao tác này.',
        uploading: 'Đang tải lên…',
        uploadFailed: 'Tải lên không thành công',
        exists: '{{name}} đã tồn tại',
        download: 'Tải xuống',
        delete: 'Xóa',
        deleteTitle: 'Xóa tệp',
        deleteConfirm: 'Xóa {{name}} khỏi phương tiện?',
        folder: 'Thư mục',
        itemCount: 'Số mục: {{count}}',
        up: 'Đi đến thư mục cha',
        uploadButton: 'Tải lên',
        uploadFolder: 'Tải thư mục lên',
        newFolder: 'Thư mục mới',
        newFolderPlaceholder: 'Tên thư mục',
        create: 'Tạo',
        dropHint: 'Thả tệp vào đây để tải lên thư mục này',
        view: {
          list: 'Dạng danh sách',
          grid: 'Dạng biểu tượng'
        }
      },
      yes: 'Có',
      no: 'Không'
    },
    script: {
      title: 'Script',
      upload: 'Tải lên',
      run: 'Chạy',
      runBackground: 'Chạy nền',
      runFailed: 'Chạy thất bại',
      attention: 'Chú ý',
      delDesc: 'Bạn có chắc chắn muốn xóa tệp này không?',
      confirm: 'Có',
      cancel: 'Không',
      delete: 'Xóa',
      close: 'Đóng'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'Terminal NanoKVM',
      serial: 'Terminal Cổng Nối Tiếp',
      serialPort: 'Cổng Nối Tiếp',
      serialPortPlaceholder: 'Vui lòng nhập cổng nối tiếp',
      baudrate: 'Tốc độ Baud',
      parity: 'Tính chẵn lẻ',
      parityNone: 'Không có',
      parityEven: 'Chẵn',
      parityOdd: 'Lẻ',
      flowControl: 'Kiểm soát luồng',
      flowControlNone: 'Không có',
      flowControlSoft: 'Phần mềm',
      flowControlHard: 'Phần cứng',
      dataBits: 'Bit dữ liệu',
      stopBits: 'Bit dừng',
      confirm: 'OK',
      sessionUnavailable: 'Phiên terminal này đã kết thúc hoặc không tồn tại',
      sessionLimit: 'Đã đạt giới hạn số phiên terminal',
      sessionLimitHint: 'Hãy đóng một phiên terminal hiện có trước khi mở phiên khác.',
      newTerminal: 'Mở terminal mới',
      selectSession: 'Chọn phiên terminal',
      newSession: 'Phiên mới',
      noSessions: 'Không có phiên trước đó',
      reuseHint: 'Dùng lại một phiên đã kết nối sẽ tiếp quản phiên đó từ trang của nó.',
      takenOver: 'Phiên terminal này đã được mở ở trang khác',
      takenOverHint: 'Một phiên chỉ có thể được dùng bởi một trang tại một thời điểm.',
      unresponsive: 'Terminal không phản hồi',
      lastResponse: 'Terminal phản hồi lần cuối lúc {{time}} ({{seconds}} giây trước)',
      reconnect: 'Kết nối lại',
      refreshPage: 'Làm mới trang',
      closedRemotely: 'Phiên terminal này đã được đóng từ trang cài đặt',
      closedRemotelyHint: 'Phiên đã bị đóng từ xa. Hãy mở terminal mới để tiếp tục.',
      sessionEnded: 'Phiên terminal đã kết thúc',
      sessionEndedHint: 'Phiên đã kết thúc trên thiết bị. Hãy mở terminal mới để tiếp tục.',
      remoteClosed: 'Đã ngắt kết nối bởi thiết bị từ xa',
      remoteClosedHint:
        'Kết nối đã bị đóng từ xa. Hãy kết nối lại hoặc mở terminal mới để tiếp tục.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Đang gửi lệnh...',
      sent: 'Đã gửi lệnh',
      input: 'Vui lòng nhập địa chỉ MAC',
      ok: 'OK'
    },
    download: {
      disabled:
        'Phân vùng dữ liệu ở chế độ chỉ đọc khi máy đích đang dùng: không ghi được ảnh mới, nhưng vẫn tải xuống được các tệp hiện có.',
      sha256: 'SHA-256 (tùy chọn)',
      sha256Placeholder: 'Nhập mã kiểm tra SHA-256 gồm 64 ký tự',
      invalidSHA256: 'SHA-256 phải là chuỗi thập lục phân gồm 64 ký tự',
      cancel: 'Hủy',
      cancelFailed: 'Không thể hủy tải xuống'
    },
    power: {
      title: 'Nguồn',
      showConfirm: 'Xác nhận',
      showConfirmTip: 'Hoạt động cấp nguồn yêu cầu xác nhận bổ sung',
      reset: 'Đặt lại',
      power: 'Nguồn',
      powerShort: 'Nguồn (nhấp ngắn)',
      powerLong: 'Nguồn (nhấp dài)',
      resetConfirm: 'Tiến hành thao tác đặt lại?',
      powerConfirm: 'Tiếp tục vận hành nguồn điện?',
      okBtn: 'Có',
      cancelBtn: 'Không'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Đặt số phiên tối đa; 0 có nghĩa là không giới hạn.',
        sessionLimit: 'Giới hạn phiên terminal',
        maxSessions: 'Số phiên tối đa',
        sessionsUnit: 'phiên',
        saveSessionLimit: 'Lưu',
        sessionLimitSaved: 'Đã lưu giới hạn phiên terminal',
        title: 'Terminal',
        description:
          'Quản lý các terminal web được mở từ bất kỳ trang hoặc trình duyệt nào. Đóng một phiên sẽ ngắt kết nối ngay lập tức trang terminal của phiên đó.',
        refresh: 'Làm mới',
        empty: 'Hiện không có phiên terminal nào đang mở',
        shell: 'Terminal NanoKVM',
        serial: 'Terminal nối tiếp',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Đóng',
        closeTitle: 'Đóng terminal này?',
        closeDesc: 'Trang terminal sẽ bị ngắt kết nối ngay lập tức.',
        closeOk: 'Đóng',
        closeCancel: 'Hủy',
        failed: 'Thao tác thất bại',
        startedAt: 'Phiên bắt đầu {{time}} ({{duration}} trước)',
        elapsedSeconds: '{{seconds}} giây',
        elapsedMinutes: '{{minutes}} phút',
        elapsedHours: '{{hours}} giờ {{minutes}} phút',
        reconnect: 'Kết nối lại',
        attached: 'Đã kết nối',
        detached: 'Đã ngắt kết nối',
        reconnectTitle: 'Tiếp quản terminal này?',
        reconnectDesc:
          'Phiên này đang được kết nối ở trang khác. Kết nối lại sẽ ngắt kết nối trang đó.',
        reconnectOk: 'Kết nối lại',
        reconnectCancel: 'Hủy',
        rename: 'Đổi tên',
        renameTitle: 'Đổi tên terminal',
        renamePlaceholder: 'Để trống để dùng tên mặc định',
        renameOk: 'Lưu',
        renameCancel: 'Hủy'
      },
      title: 'Cài đặt',
      mcp: {
        title: 'Dịch vụ MCP',
        service: 'Điều khiển từ xa MCP',
        serviceDesc:
          'Cho phép các máy khách MCP đáng tin cậy điều khiển bàn phím và chuột và chụp ảnh màn hình',
        securityWarning:
          'Bất kỳ ai có khóa API này đều có thể điều khiển máy chủ từ xa và xem màn hình. Hãy sử dụng HTTPS và chỉ bật dịch vụ trên các mạng đáng tin cậy.',
        endpoint: 'Điểm cuối',
        apiKey: 'Khóa API',
        regenerateConfirmTitle: 'Tạo lại khóa API MCP?',
        regenerateConfirmDesc: 'Khóa hiện tại sẽ ngừng hoạt động ngay lập tức.',
        enableConfirmTitle: 'Bật điều khiển MCP bên ngoài?',
        enableConfirmDesc: 'Bật MCP sẽ dừng PicoClaw và đóng tất cả phiên PicoClaw đang hoạt động.',
        failed: 'Thao tác MCP không thành công',
        copyFailed: 'Sao chép thất bại. Vui lòng sao chép thủ công.',
        okBtn: 'Xác nhận',
        cancelBtn: 'Hủy'
      },
      about: {
        title: 'Giới thiệu về NanoKVM',
        information: 'Thông tin',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Phiên bản Ứng dụng',
        applicationTip: 'Phiên bản ứng dụng web NanoKVM',
        image: 'Phiên bản Hình ảnh',
        imageTip: 'Phiên bản image hệ thống NanoKVM',
        deviceKey: 'Khóa Thiết bị',
        community: 'Cộng đồng',
        hostname: 'Tên máy chủ',
        hostnameUpdated: 'Đã cập nhật tên máy chủ. Khởi động lại để áp dụng.',
        ipType: {
          Wired: 'Có dây',
          Wireless: 'Không dây',
          Other: 'Khác'
        }
      },
      appearance: {
        title: 'Giao diện',
        display: 'Hiển thị',
        language: 'Ngôn ngữ',
        languageDesc: 'Chọn ngôn ngữ cho giao diện',
        webTitle: 'Tiêu đề trang web',
        webTitleDesc: 'Tùy chỉnh tiêu đề trang web',
        menuBar: {
          title: 'Thanh menu',
          mode: 'Chế độ hiển thị',
          modeDesc: 'Hiển thị thanh menu trên màn hình',
          modeOff: 'Tắt',
          modeAuto: 'Tự động ẩn',
          modeAlways: 'Luôn hiển thị',
          keyboardLedStatus: 'Chỉ báo khóa bàn phím',
          keyboardLedStatusDesc:
            'Hiển thị trạng thái Num Lock, Caps Lock và Scroll Lock của máy tính từ xa',
          icons: 'Biểu tượng menu con',
          iconsDesc: 'Hiển thị biểu tượng menu con trên thanh menu'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Trạng thái khóa bàn phím từ xa',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: 'Bật',
        off: 'Tắt',
        unknown: 'Không rõ'
      },
      device: {
        title: 'Thiết bị',
        oled: {
          title: 'OLED',
          description: 'OLED screen automatically sleep',
          0: 'Không bao giờ',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 giờ'
        },
        ssh: {
          description: 'Kích hoạt SSH truy cập từ xa',
          tip: 'Đặt mật khẩu mạnh trước khi kích hoạt (Tài khoản - Đổi mật khẩu)'
        },
        advanced: 'Cài đặt nâng cao',
        swap: {
          title: 'Hoán đổi',
          disable: 'Tắt',
          description: 'Đặt kích thước tệp hoán đổi',
          tip: 'Kích hoạt tính năng này có thể rút ngắn thời gian sử dụng thẻ SD của bạn!'
        },
        mouseJiggler: {
          title: 'Máy lắc lư chuột',
          description: 'Ngăn máy chủ từ xa ngủ',
          disable: 'Tắt',
          absolute: 'Chế độ tuyệt đối',
          relative: 'Chế độ tương đối'
        },
        mdns: {
          description: 'Kích hoạt dịch vụ khám phá mDNS',
          tip: 'Tắt đi nếu không cần thiết'
        },
        hdmi: {
          description: 'Kích hoạt HDMI/đầu ra màn hình',
          idleTimeoutTitle: 'Thời gian chờ khi không hoạt động',
          idleTimeoutDescription:
            'Dừng việc ghi hình HDMI sau khi không có người xem hoạt động trong',
          minutes: 'phút'
        },
        autostart: {
          title: 'Cài đặt tập lệnh tự khởi động',
          description: 'Quản lý các tập lệnh chạy tự động khi khởi động hệ thống',
          new: 'Mới',
          deleteConfirm: 'Bạn có chắc chắn muốn xóa tệp này không?',
          yes: 'Có',
          no: 'Không',
          scriptName: 'Tên tập lệnh tự khởi động',
          scriptContent: 'Nội dung tập lệnh tự khởi động',
          settings: 'Cài đặt'
        },
        hidOnly: 'HID-Chế độ chỉ',
        hidOnlyDesc: 'Dừng mô phỏng các thiết bị ảo, chỉ giữ lại điều khiển HID cơ bản',
        disk: 'Đĩa ảo',
        diskDesc: 'Mount virtual U-disk on the remote host',
        network: 'Mạng ảo',
        networkDesc: 'Gắn card mạng ảo trên máy chủ từ xa',
        reboot: 'Khởi động lại',
        rebootDesc: 'Bạn có chắc chắn muốn khởi động lại NanoKVM không?',
        okBtn: 'Có',
        cancelBtn: 'Không',
        diskLocked: 'Off while an image is mounted (turning it on cancels the mount)',
        diskCancelMount:
          'Enabling the virtual disk cancels the mounted image and interrupts a running image download or upload. Continue?',
        diskBreakDownload: 'Enabling the virtual disk interrupts the image download. Continue?',
        attention: 'Chú ý',
        updateFailed: 'Không cập nhật được thiết bị ảo'
      },
      network: {
        title: 'Mạng',
        wifi: {
          title: 'Wi-Fi',
          description: 'Cấu hình Wi-Fi',
          apMode: 'Chế độ AP đang bật, hãy kết nối Wi-Fi bằng cách quét mã QR',
          connect: 'Kết nối Wi-Fi',
          connectDesc1: 'Vui lòng nhập SSID mạng và mật khẩu',
          connectDesc2: 'Vui lòng nhập mật khẩu để tham gia mạng này',
          disconnect: 'Bạn có chắc muốn ngắt kết nối mạng không?',
          failed: 'Kết nối thất bại, vui lòng thử lại.',
          ssid: 'Tên',
          password: 'Mật khẩu',
          joinBtn: 'Tham gia',
          confirmBtn: 'OK',
          cancelBtn: 'Hủy'
        },
        tls: {
          description: 'Bật giao thức HTTPS',
          tip: 'Lưu ý: Sử dụng HTTPS có thể tăng độ trễ, đặc biệt trong chế độ video MJPEG.'
        },
        dns: {
          title: 'DNS',
          description: 'Cấu hình máy chủ DNS cho NanoKVM',
          mode: 'Chế độ',
          dhcp: 'DHCP',
          manual: 'Thủ công',
          add: 'Thêm DNS',
          save: 'Lưu',
          invalid: 'Vui lòng nhập địa chỉ IP hợp lệ',
          noDhcp: 'Hiện không có DNS DHCP khả dụng',
          saved: 'Đã lưu cài đặt DNS',
          saveFailed: 'Không thể lưu cài đặt DNS',
          unsaved: 'Thay đổi chưa lưu',
          maxServers: 'Cho phép tối đa {{count}} máy chủ DNS',
          dnsServers: 'Máy chủ DNS',
          dhcpServersDescription: 'Máy chủ DNS được tự động lấy từ DHCP',
          manualServersDescription: 'Có thể chỉnh sửa máy chủ DNS thủ công',
          networkDetails: 'Chi tiết mạng',
          interface: 'Giao diện',
          ipAddress: 'Địa chỉ IP',
          subnetMask: 'Mặt nạ mạng con',
          router: 'Bộ định tuyến',
          none: 'Không có'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Tối ưu bộ nhớ',
          tip: "When memory usage exceeds the limit, garbage collection is performed more aggressively to attempt to free up memory. it's recommended to set to 50MB if using Tailscale. A Tailscale restart is required for the change to take effect."
        },
        swap: {
          title: 'Hoán đổi bộ nhớ',
          tip: 'Nếu sự cố vẫn tiếp diễn sau khi bật tối ưu hóa bộ nhớ, hãy thử bật bộ nhớ trao đổi. Việc này sẽ đặt kích thước tệp hoán đổi thành 256MB theo mặc định, có thể điều chỉnh được trong "Cài đặt > Thiết bị".'
        },
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Đang tải...',
        notInstall: 'Không tìm thấy Tailscale! Vui lòng cài đặt.',
        install: 'Cài đặt',
        installing: 'Đang cài đặt',
        failed: 'Cài đặt thất bại',
        retry: 'Vui lòng làm mới và thử lại. Hoặc thử cài đặt thủ công',
        download: 'Tải xuống',
        package: 'gói cài đặt',
        unzip: 'và giải nén nó',
        upTailscale: 'Tải tailscale lên thư mục /usr/bin/ của NanoKVM',
        upTailscaled: 'Tải tailscaled lên thư mục /usr/sbin/ của NanoKVM',
        refresh: 'Làm mới trang hiện tại',
        notRunning: 'Tailscale không chạy. Hãy bắt đầu nó để tiếp tục.',
        run: 'Bắt đầu',
        notLogin:
          'Thiết bị chưa được liên kết. Vui lòng đăng nhập và liên kết thiết bị này với tài khoản của bạn.',
        urlPeriod: 'URL này có hiệu lực trong 10 phút',
        login: 'Đăng nhập',
        loginSuccess: 'Đăng nhập thành công',
        enable: 'Kích hoạt Tailscale',
        deviceName: 'Tên Thiết bị',
        deviceIP: 'IP Thiết bị',
        account: 'Tài khoản',
        logout: 'Đăng xuất',
        logoutDesc: 'Bạn có chắc chắn muốn đăng xuất không?',
        uninstall: 'Gỡ cài đặt Tailscale',
        uninstallDesc: 'Bạn có chắc chắn muốn gỡ cài đặt Tailscale không?',
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      update: {
        title: 'Kiểm tra cập nhật',
        queryFailed: 'Lấy phiên bản thất bại',
        updateFailed: 'Cập nhật thất bại. Vui lòng thử lại.',
        isLatest: 'Bạn đã có phiên bản mới nhất.',
        available: 'Có bản cập nhật mới. Bạn có chắc chắn muốn cập nhật không?',
        updating: 'Bắt đầu cập nhật. Vui lòng chờ...',
        confirm: 'Xác nhận',
        cancel: 'Hủy',
        preview: 'Bản cập nhật xem trước',
        previewDesc: 'Nhận quyền truy cập sớm vào các tính năng và cải tiến mới',
        previewTip:
          'Xin lưu ý rằng các bản phát hành xem trước có thể có lỗi hoặc chức năng chưa hoàn chỉnh!',
        customServer: {
          title: 'Máy chủ cập nhật tùy chỉnh',
          desc: 'Kiểm tra và tải xuống các bản cập nhật trực tuyến từ máy chủ được chỉ định',
          invalidUrl:
            'Nhập thư mục máy chủ HTTP hoặc HTTPS hợp lệ, không chứa truy vấn, phân đoạn hoặc latest.json.',
          loadFailed: 'Không thể tải cấu hình máy chủ cập nhật.',
          saveFailed: 'Không thể lưu cấu hình máy chủ cập nhật.',
          saved: 'Đã lưu cấu hình máy chủ cập nhật.',
          save: 'Lưu',
          confirmTitle: 'Sử dụng máy chủ cập nhật tùy chỉnh?',
          confirmDesc:
            'SHA-512 chỉ kiểm tra xem gói có khớp với tệp kê khai do máy chủ này cung cấp hay không. Điều này không chứng minh rằng gói đó là bản phát hành NanoKVM chính thức. Máy chủ bị lỗi hoặc độc hại có thể khiến thiết bị không thể sử dụng, gây mất dữ liệu hoặc xâm phạm hệ thống.',
          confirm: 'Vẫn sử dụng',
          previewDisabled:
            'Không thể sử dụng Bản cập nhật xem trước khi máy chủ cập nhật tùy chỉnh đang được bật.'
        },
        offline: {
          title: 'Cập nhật ngoại tuyến',
          desc: 'Cập nhật thông qua gói cài đặt cục bộ',
          upload: 'Tải lên',
          checksumPlaceholder: 'Tổng kiểm SHA-256 (không bắt buộc)',
          invalidChecksum: 'Tổng kiểm SHA-256 phải chứa 64 ký tự thập lục phân.',
          checksumMismatch: 'Xác minh SHA-256 không thành công. Gói có thể đã bị hỏng.',
          invalidName:
            'Định dạng tên tệp không hợp lệ. Vui lòng tải xuống từ bản phát hành GitHub.',
          updateFailed: 'Cập nhật thất bại. Vui lòng thử lại.'
        }
      },
      account: {
        title: 'Tài khoản',
        webAccount: 'Tên tài khoản web',
        password: 'Mật khẩu',
        updateBtn: 'Update',
        logoutBtn: 'Đăng xuất',
        logoutDesc: 'Bạn có chắc chắn muốn đăng xuất không?',
        okBtn: 'Có',
        cancelBtn: 'Không',
        role: 'Vai trò',
        roles: {
          admin: 'Quản trị viên',
          user: 'Người dùng'
        },
        users: {
          title: 'Người dùng',
          create: 'Tạo người dùng',
          enabled: 'Đã bật',
          disabled: 'Đã tắt',
          deviceOwner: 'Chủ sở hữu thiết bị',
          resetPassword: 'Đặt lại mật khẩu',
          delete: 'Xóa',
          deleteConfirm: 'Xóa người dùng này và thu hồi mọi phiên của họ?',
          created: 'Đã tạo người dùng',
          deleted: 'Đã xóa người dùng',
          passwordUpdated: 'Đã cập nhật mật khẩu',
          loadFailed: 'Không tải được người dùng',
          saveFailed: 'Không lưu được người dùng',
          deleteFailed: 'Không xóa được người dùng',
          editPermissions: 'Quyền',
          mcpLossTitle: 'Thu hồi quyền truy cập MCP',
          mcpLossDesc:
            '{{name}} sẽ mất quyền truy cập MCP. Khóa API MCP được dùng chung cho toàn thiết bị, nên bản sao vẫn hoạt động cho đến khi khóa được tạo lại. Tạo lại sẽ ngắt kết nối mọi máy khách MCP cho đến khi chúng nhận khóa mới.',
          mcpLossRotate: 'Tạo lại khóa API MCP',
          mcpLossKeep:
            'Khóa hiện tại vẫn hợp lệ, và ai có bản sao vẫn có thể điều khiển bàn phím và chuột. Bạn có thể tạo lại sau trong cài đặt MCP.',
          mcpKeyRotated: 'Đã tạo lại khóa API MCP. Máy khách MCP cần khóa mới.'
        },
        permissions: {
          title: 'Quyền',
          editTitle: 'Sửa quyền',
          save: 'Lưu',
          saved: 'Đã lưu',
          close: 'Đóng',
          groupConsole: 'Console',
          groupTarget: 'Máy đích',
          groupLibrary: 'Thư viện phương tiện',
          groupHost: 'Thiết bị này',
          groupServices: 'Dịch vụ',
          consoleView: 'Xem màn hình',
          consoleControl: 'Bàn phím và chuột',
          power: 'Nguồn và đánh thức',
          mediumAttach: 'Gắn phương tiện',
          libraryRead: 'Duyệt thư viện',
          libraryWrite: 'Quản lý thư viện',
          terminal: 'Terminal và tập lệnh',
          device: 'Cài đặt thiết bị',
          network: 'Cài đặt mạng',
          update: 'Cập nhật hệ thống',
          mcp: 'Dịch vụ MCP',
          tailscale: 'Tailscale',
          ai: 'Trợ lý AI',
          effectConsoleView:
            'Hiển thị màn hình của máy đích và đặt chế độ video, độ phân giải, tốc độ khung hình và chất lượng mà mọi người xem dùng chung.',
          effectConsoleControl: 'Gửi dữ liệu bàn phím và chuột tới máy đích.',
          effectPower:
            'Bật, tắt và khởi động lại máy đích, đồng thời quản lý danh sách thiết bị Wake-on-LAN.',
          effectMediumAttach:
            'Gắn và tháo phương tiện trên máy đích, và trao đổi tệp với máy đó qua phân vùng chia sẻ.',
          effectLibraryRead: 'Liệt kê và tải xuống các ảnh và tệp bên trong.',
          effectLibraryWrite: 'Tải lên, tạo và xóa ảnh, và thay đổi các tệp bên trong.',
          effectTerminal: 'Cung cấp shell root trên thiết bị này mà không qua phiên web.',
          effectDevice:
            'Cho phép bật SSH (cũng là root), khởi động lại thiết bị, đưa phân vùng dữ liệu thô cho máy đích và thay đổi cài đặt OLED, HDMI, mDNS, bộ nhớ và swap.',
          effectNetwork: 'Thay đổi Wi-Fi, DNS và TLS, có thể khiến thiết bị này mất kết nối mạng.',
          effectUpdate: 'Cài đặt firmware và gói ứng dụng.',
          effectMcp:
            'Cấp một khóa API áp dụng cho toàn thiết bị, điều khiển bàn phím, chuột và ảnh chụp màn hình ngoài phiên web; bản sao khóa vẫn hoạt động sau khi thu hồi quyền trừ khi khóa được tạo lại, việc này sẽ được đề xuất khi gỡ quyền.',
          effectTailscale: 'Kết nối thiết bị này vào một mạng VPN.',
          effectAi:
            'Điều khiển thiết bị qua giao diện cục bộ mà các quyền khác không giới hạn, nên tương đương toàn quyền điều khiển thiết bị.',
          fullControlWarning: 'Các quyền này tương đương toàn quyền điều khiển thiết bị:',
          emptyWarning: 'Tài khoản này sẽ không có chức năng nào và chỉ có thể đăng nhập.',
          impliedBy: 'Được {{name}} bao gồm',
          grantCount_one: '{{count}} quyền',
          grantCount: '{{count}} quyền',
          adminAll: 'Quản trị viên có mọi quyền',
          catalogFailed: 'Không tải được danh sách quyền. Hãy đóng hộp thoại và thử lại.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Trợ lý',
      empty: 'Mở bảng điều khiển và bắt đầu một nhiệm vụ.',
      inputPlaceholder: 'Mô tả những gì bạn muốn PicoClaw làm',
      newConversation: 'Cuộc trò chuyện mới',
      processing: 'Đang xử lý...',
      agent: {
        defaultTitle: 'Trợ lý chung',
        defaultDescription: 'Trợ giúp chung về trò chuyện, tìm kiếm và không gian làm việc.',
        kvmTitle: 'Điều khiển từ xa',
        kvmDescription: 'Vận hành máy chủ từ xa thông qua NanoKVM.',
        switched: 'Vai trò đại lý đã chuyển đổi',
        switchFailed: 'Chuyển đổi vai trò đại lý không thành công'
      },
      send: 'Gửi',
      cancel: 'Hủy',
      status: {
        connecting: 'Đang kết nối với cổng...',
        connected: 'Phiên PicoClaw đã kết nối',
        disconnected: 'Phiên PicoClaw đã ngắt kết nối',
        stopped: 'Đã gửi yêu cầu dừng',
        runtimeStarted: 'Runtime PicoClaw đã bắt đầu',
        runtimeStartFailed: 'Không khởi động được runtime PicoClaw',
        runtimeStopped: 'Runtime PicoClaw đã dừng',
        runtimeStopFailed: 'Không dừng được runtime PicoClaw',
        controlSwitchedToMCP: 'Quyền điều khiển đã chuyển sang dịch vụ MCP bên ngoài'
      },
      connection: {
        runtime: {
          checking: 'Đang kiểm tra',
          restoring: 'Restoring PicoClaw',
          ready: 'Runtime đã sẵn sàng',
          stopped: 'Đã dừng runtime',
          blockedByMCP: 'Điều khiển MCP bên ngoài đang hoạt động',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Runtime không khả dụng',
          configError: 'Lỗi cấu hình'
        },
        transport: {
          connecting: 'Đang kết nối',
          connected: 'Đã kết nối',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Nhàn rỗi',
          busy: 'Bận'
        }
      },
      message: {
        toolAction: 'Hành động',
        observation: 'Quan sát',
        screenshot: 'Ảnh chụp màn hình'
      },
      overlay: {
        locked: 'PicoClaw đang điều khiển thiết bị. Việc nhập thủ công bị tạm dừng.'
      },
      control: {
        picoclaw: 'Điều khiển thiết bị: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Điều khiển thiết bị: MCP bên ngoài',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Điều khiển thiết bị: tắt',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Cấp quyền điều khiển',
        release: 'Nhả',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Đã cấp quyền điều khiển PicoClaw',
        released: 'Đã nhả quyền điều khiển PicoClaw',
        grantFailed: 'Không thể cấp quyền điều khiển PicoClaw',
        releaseFailed: 'Không thể nhả quyền điều khiển PicoClaw',
        grantConfirmTitle: 'Chuyển điều khiển thiết bị sang PicoClaw?',
        grantConfirmDesc: 'Các thao tác ghi thiết bị của MCP bên ngoài sẽ bị gián đoạn.'
      },
      install: {
        install: 'Cài đặt PicoClaw',
        installing: 'Đang cài đặt PicoClaw',
        success: 'PicoClaw cài đặt thành công',
        failed: 'Không cài đặt được PicoClaw',
        uninstalling: 'Đang gỡ cài đặt runtime...',
        uninstalled: 'Đã gỡ cài đặt thành công runtime.',
        uninstallFailed: 'Gỡ cài đặt không thành công.',
        requiredTitle: 'PicoClaw chưa được cài đặt',
        requiredDescription: 'Cài đặt PicoClaw trước khi bắt đầu runtime PicoClaw.',
        progressDescription: 'PicoClaw đang được tải xuống và cài đặt.',
        stages: {
          preparing: 'Đang chuẩn bị',
          downloading: 'Đang tải xuống',
          extracting: 'Đang giải nén',
          verifying: 'Đang xác minh',
          installing: 'Đang cài đặt',
          installed: 'Đã cài đặt',
          install_timeout: 'Đã hết thời gian',
          install_failed: 'Không thành công'
        }
      },
      model: {
        requiredTitle: 'Cần có cấu hình mô hình',
        requiredDescription:
          'Định cấu hình mô hình PicoClaw trước khi sử dụng trò chuyện PicoClaw.',
        docsTitle: 'Hướng dẫn cấu hình',
        docsDesc: 'Các mô hình và giao thức được hỗ trợ',
        menuLabel: 'Cấu hình mô hình',
        modelIdentifier: 'Định danh mô hình',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Khóa API',
        apiKeyPlaceholder: 'Nhập khóa API của mô hình',
        save: 'Lưu',
        saving: 'Đang lưu',
        saved: 'Đã lưu cấu hình mô hình',
        saveFailed: 'Không lưu được cấu hình mô hình',
        invalid: 'Bắt buộc nhập mã định danh mô hình, API Base URL và khóa API'
      },
      uninstall: {
        menuLabel: 'Gỡ cài đặt',
        confirmTitle: 'Gỡ cài đặt PicoClaw',
        confirmContent:
          'Bạn có chắc chắn muốn gỡ cài đặt PicoClaw không? Thao tác này sẽ xóa tệp thực thi và tất cả các tệp cấu hình.',
        confirmOk: 'Gỡ cài đặt',
        confirmCancel: 'Hủy'
      },
      history: {
        title: 'Lịch sử',
        loading: 'Đang tải phiên...',
        emptyTitle: 'Chưa có lịch sử',
        emptyDescription: 'Các phiên PicoClaw trước đó sẽ xuất hiện ở đây.',
        loadFailed: 'Không tải được lịch sử phiên',
        deleteFailed: 'Không xóa được phiên',
        deleteConfirmTitle: 'Xóa phiên',
        deleteConfirmContent: 'Bạn có chắc chắn muốn xóa "{{title}}" không?',
        deleteConfirmOk: 'Xóa',
        deleteConfirmCancel: 'Hủy',
        messageCount_one: '{{count}} tin nhắn',
        messageCount_other: '{{count}} tin nhắn',
        messageCount: '{{count}} tin nhắn'
      },
      config: {
        startRuntime: 'Bắt đầu PicoClaw',
        stopRuntime: 'Dừng PicoClaw'
      },
      start: {
        enableConfirmTitle: 'Chuyển quyền điều khiển sang PicoClaw?',
        enableConfirmDesc: 'Khởi động PicoClaw sẽ tắt dịch vụ MCP bên ngoài.',
        enableConfirmOk: 'Bắt đầu PicoClaw',
        enableConfirmCancel: 'Hủy',
        title: 'Bắt đầu PicoClaw',
        description: 'Bắt đầu runtime để sử dụng trợ lý PicoClaw.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Chúng tôi đã gặp sự cố',
      refresh: 'Làm mới'
    },
    fullscreen: {
      toggle: 'Chuyển đổi toàn màn hình'
    },
    menu: {
      collapse: 'Thu gọn Menu',
      expand: 'Mở rộng Menu'
    }
  }
};

export default vi;

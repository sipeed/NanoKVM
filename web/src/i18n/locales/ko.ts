const ko = {
  translation: {
    head: {
      desktop: '원격 데스크톱',
      login: '로그인',
      changePassword: '비밀번호 변경',
      terminal: '터미널',
      wifi: 'Wi-Fi',
      storage: '이미지 및 파일 공유'
    },
    auth: {
      login: '로그인',
      placeholderUsername: '사용자 이름을 입력하세요.',
      placeholderPassword: '비밀번호를 입력하세요.',
      placeholderPassword2: '비밀번호를 다시 입력하세요.',
      noEmptyUsername: '사용자 이름은 비어있을 수 없습니다.',
      noEmptyPassword: '비밀번호는 비어있을 수 없습니다.',
      noAccount:
        '사용자 정보를 불러오는 데 실패했습니다. 페이지를 새로고침하거나 비밀번호를 초기화하세요.',
      invalidUser: '사용자 이름이나 비밀번호가 틀렸습니다.',
      locked: '로그인 횟수가 너무 많습니다. 나중에 다시 시도해 주세요.',
      globalLocked: '시스템이 보호 중입니다. 나중에 다시 시도해 주세요.',
      error: '알 수 없는 오류',
      changePassword: '비밀번호 변경',
      changePasswordDesc: '보안을 위해 웹 로그인 비밀번호를 변경하세요.',
      differentPassword: '비밀번호가 서로 일치하지 않습니다.',
      illegalUsername: '사용자 이름에 사용할 수 없는 문자가 있습니다.',
      illegalPassword: '비밀번호에 사용할 수 없는 문자가 있습니다.',
      forgetPassword: '비밀번호 분실',
      ok: '확인',
      cancel: '취소',
      loginButtonText: '로그인',
      tips: {
        reset1: '비밀번호를 재설정하려면 NanoKVM의 BOOT 버튼을 10초 동안 누르고 계세요.',
        reset2: '자세한 절차는 이 문서를 참조하세요:',
        reset3: '웹 기본 계정:',
        reset4: 'SSH 기본 계정:',
        change1: '이 작업을 수행하면 다음 비밀번호가 변경됩니다:',
        change2: '웹 로그인 비밀번호',
        change3: '시스템 루트 비밀번호 (SSH 로그인 비밀번호)',
        change4: '비밀번호를 재설정하려면 NanoKVM의 BOOT 버튼을 길게 누르세요.'
      },
      placeholderCurrentPassword: '현재 비밀번호',
      passwordLength: '비밀번호는 8~72자여야 합니다',
      invalidCurrentPassword: '현재 비밀번호가 올바르지 않습니다'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'NanoKVM Wi-Fi 설정',
      success: 'NanoKVM의 네트워크 상태를 확인하고 새 IP 주소로 접속하세요.',
      failed: '작업에 실패했습니다. 다시 시도하세요.',
      invalidMode:
        '현재 모드는 네트워크 설정을 지원하지 않습니다. 장치로 이동하여 Wi-Fi 구성 모드를 활성화하십시오.',
      confirmBtn: '확인',
      finishBtn: '완료',
      ap: {
        authTitle: '인증 필요',
        authDescription: '계속하려면 AP 비밀번호를 입력하세요',
        authFailed: '잘못된 AP 비밀번호',
        passPlaceholder: 'AP 비밀번호',
        verifyBtn: '확인'
      }
    },
    desktop: {
      readOnly: '보기 전용',
      readOnlyTip:
        '이 계정은 대상 컴퓨터로 키보드나 마우스 입력을 보낼 수 없으므로 콘솔은 화면만 표시합니다.'
    },
    noConsole: {
      title: '이 계정에는 콘솔 권한이 없습니다',
      description:
        '다른 기능이 부여되어 있습니다. 사용할 수 있는 페이지를 열거나 관리자에게 콘솔 권한을 요청하세요.',
      nothing: '이 계정에는 아직 권한이 없습니다. 관리자에게 부여를 요청하세요.'
    },
    screen: {
      scale: '규모',
      title: '화면',
      video: '비디오 모드',
      videoDirectTips: '이 모드를 사용하려면 "설정 > 장치"에서 HTTPS를 활성화하세요',
      resolution: '해상도',
      controlRegion: {
        title: '마우스 보정',
        description:
          '제어 대상 장치가 16:9가 아닌 해상도를 사용하며 커서가 가로 또는 세로 방향으로 어긋날 때 이 설정을 사용하세요.',
        off: '끄기',
        auto: '자동',
        autoWarning: '사용자 애플리케이션의 배경이 완전히 검은색이면 보정에 실패할 수 있습니다.',
        manual: '수동',
        selectedResolution: '선택 영역 해상도',
        unused: '사용 안 함',
        originalResolution: '원본 해상도',
        selectResolution: '원본 해상도 선택',
        addResolution: '사용자 지정 해상도 추가',
        add: '추가',
        duplicateResolution: '이미 존재하는 해상도입니다.',
        width: '너비',
        height: '높이',
        apply: '계산 후 적용',
        invalidResolution: '비디오가 준비되면 올바른 원본 해상도를 입력하세요.',
        select: '영역 선택',
        clear: '자동으로 복원',
        saveFailed: '입력 영역을 저장하지 못했습니다.',
        tooSmall: '선택한 영역이 너무 작습니다.',
        previewUnavailable: '미리보기를 사용할 수 없습니다',
        clearConfirm: '자동 검은색 테두리 감지로 복원하시겠습니까?',
        dragHint: '드래그하여 원격 데스크톱 영역을 선택하세요',
        finish: '완료',
        confirm: '확인',
        cancel: '취소'
      },
      auto: '자동 설정',
      autoTips:
        '일부 해상도에서는 화면이 왜곡되거나 마우스 동작이 비정상적으로 나타날 수 있습니다. 원격 컴퓨터의 해상도를 변경하거나 자동 설정 대신 수동 설정을 사용해 보세요.',
      fps: 'FPS',
      customizeFps: '사용자 지정',
      quality: '품질',
      qualityLossless: '무손실',
      qualityHigh: '높음',
      qualityMedium: '중간',
      qualityLow: '낮음',
      frameDetect: '프레임 탐지',
      frameDetectTip:
        '프레임 간의 차이를 계산합니다. 원격 호스트 화면에 변경 사항이 감지되지 않으면 비디오 스트림 전송을 중지합니다.',
      resetHdmi: 'HDMI 초기화',
      mixedH264: {
        title: 'H.264 스트림 충돌',
        description:
          'H.264 Direct와 H.264 WebRTC가 동시에 사용되고 있습니다. 화면 찢어짐이나 손상된 영상이 발생할 수 있습니다. H.264 모드는 하나만 사용하세요.'
      },
      webrtcConnectionFailed: {
        title: 'WebRTC 연결에 실패했습니다',
        description: '네트워크 연결을 확인하거나 비디오 모드를 전환하세요.'
      },
      captureStatus: {
        hdmiError: 'HDMI 화면 오류',
        unsupportedResolution: '현재 해상도는 지원되지 않습니다',
        retrieving: '화면을 가져오는 중...',
        changingResolution: '해상도를 전환하는 중...',
        updateFailed: '지금은 화면을 업데이트할 수 없습니다',
        videoError: '비디오 표시 오류',
        noHdmi: 'HDMI 신호가 감지되지 않았습니다',
        unavailable: '지금은 화면을 표시할 수 없습니다'
      }
    },
    keyboard: {
      title: '키보드',
      paste: '붙여넣기',
      tips: '표준 키보드 문자 및 기호만 지원됩니다',
      placeholder: '입력하세요',
      submit: '전송',
      virtual: '키보드',
      readClipboard: '클립보드에서 읽기',
      clipboardPermissionDenied:
        '클립보드 권한이 거부되었습니다. 브라우저에서 클립보드 액세스를 허용해 주세요.',
      clipboardReadError: '클립보드를 읽지 못했습니다.',
      dropdownEnglish: '영어',
      dropdownGerman: '독일어',
      dropdownFrench: '프랑스어',
      dropdownRussian: '러시아어',
      dropdownSpanish: '스페인어',
      shortcut: {
        title: '바로가기',
        custom: '관습',
        capture: '바로가기를 캡처하려면 여기를 클릭하세요',
        clear: '클리어',
        save: '저장',
        captureTips: 'Windows 키와 같은 시스템 수준 키를 캡처하려면 전체 화면 권한이 필요합니다.',
        enterFullScreen: '전체 화면 모드를 전환합니다.'
      },
      leaderKey: {
        title: '리더 키',
        desc: '브라우저 제한을 우회하고 시스템 바로가기를 원격 호스트에 직접 보냅니다.',
        howToUse: '사용방법',
        simultaneous: {
          title: '동시 모드',
          desc1: '리더 키를 누른 상태에서 단축키를 누르세요.',
          desc2: '직관적이지만 시스템 단축키와 충돌할 수 있습니다.'
        },
        sequential: {
          title: '순차 모드',
          desc1: '리더 키를 누름 → 단축키를 순서대로 누름 → 리더 키를 다시 누름.',
          desc2: '더 많은 단계가 필요하지만 시스템 충돌을 완전히 방지합니다.'
        },
        enable: '리더 키 활성화',
        tip: '리더 키로 지정하면 이 키는 단축키 트리거로만 동작하며 기본 동작을 잃습니다.',
        placeholder: '리더 키를 누르세요',
        shiftRight: '오른쪽 Shift',
        ctrlRight: '오른쪽 Ctrl',
        metaRight: '오른쪽 Win',
        submit: '전송',
        recorder: {
          rec: 'REC',
          activate: '키 활성화',
          input: '단축키를 눌러주세요...'
        }
      }
    },
    mouse: {
      title: '마우스',
      cursor: '커서 스타일',
      default: '기본 커서',
      pointer: '포인터 커서',
      cell: '셀 커서',
      text: '텍스트 커서',
      grab: '잡기 커서',
      hide: '커서 숨기기',
      mode: '마우스 모드',
      absolute: '절대값 모드',
      relative: '상대값 모드',
      direction: '스크롤 휠 방향',
      scrollUp: '위로 스크롤',
      scrollDown: '아래로 스크롤',
      speed: '스크롤 휠 속도',
      fast: '빠름',
      slow: '느림',
      requestPointer: '상대값 모드를 사용 중입니다. 커서를 찾으려면 데스크톱을 클릭하세요.',
      resetHid: 'HID 초기화',
      hidOnly: {
        title: 'HID 전용 모드',
        desc: '마우스와 키보드가 응답하지 않고 HID 초기화도 도움이 되지 않는다면, NanoKVM과 장치 간의 호환성 문제일 수 있습니다. 더 나은 호환성을 위해 HID 전용 모드를 활성화해 보세요.',
        tip1: 'HID 전용 모드를 활성화하면 가상 USB와 가상 네트워크가 언마운트됩니다',
        tip2: 'HID 전용 모드에서는 이미지 마운트가 비활성화됩니다',
        tip3: '모드 전환 후 NanoKVM이 자동으로 재부팅됩니다',
        enable: 'HID 전용 모드 활성화',
        disable: 'HID 전용 모드 비활성화'
      }
    },
    storage: {
      cards: {
        mount: '디스크 마운트',
        share: '파일 공유'
      },
      close: '닫기',
      title: '이미지 및 파일 공유',
      empty:
        '아직 이미지가 없습니다. ISO 또는 IMG를 업로드하거나 대상 컴퓨터에서 디스크로 복사하세요.',
      notAttached: '마운트된 항목 없음',
      attached: '마운트됨: {{name}}',
      eject: '꺼내기',
      mount: '마운트',
      mountMode: '마운트 모드',
      mountModeDisk: '대용량 저장소',
      mountModeCdrom: 'CD-ROM',
      openManager: '파일 관리자 열기',
      refresh: '새로 고침',
      delete: '삭제',
      deleteTitle: '미디어 삭제',
      deleteConfirm: '{{name}}을(를) 삭제할까요? 안에 있는 파일이 사라집니다.',
      downloadImage: '이미지 다운로드',
      typePartition: '공유 파일',
      volumeLabel: '이동식 디스크',
      groups: {
        share: '파일 공유',
        images: '이미지'
      },
      failed: '작업 실패',
      hidOnly: 'HID 전용 모드: 가상 디스크를 사용할 수 없습니다',
      disabled: '가상 디스크가 꺼져 있습니다 (설정 - 장치)',
      force: {
        title: '미디어를 강제로 되찾을까요?',
        desc: '대상 컴퓨터가 아직 이 미디어를 사용하고 있습니다. 되찾으면 USB 장치가 다시 열거되고 아직 디스크에 기록하지 않은 내용이 사라질 수 있습니다.',
        menuHint:
          '대상 컴퓨터가 이 미디어를 사용하고 있습니다. 파일 관리자를 열어 강제로 되찾으세요.'
      },
      tips: {
        title: '업로드 방법',
        usb1: 'USB를 통해 NanoKVM을 컴퓨터에 연결하세요.',
        usb2: '이 페이지에서 공유 파일을 대용량 저장 장치 모드로 마운트합니다.',
        usb3: '컴퓨터에서 가상 디스크를 열고 이미지 파일을 가상 디스크의 루트 디렉토리로 복사하세요.',
        usb4: '복사가 끝나면 디스크를 꺼냅니다. 그러면 이미지가 목록에 나타납니다.',
        scp1: 'NanoKVM과 컴퓨터가 동일한 로컬 네트워크에 있는지 확인하세요.',
        scp2: '컴퓨터에서 터미널을 열고 SCP 명령을 사용하여 이미지 파일을 NanoKVM의 /data 디렉터리에 업로드하세요.',
        scp3: '예시: scp [이미지 파일 경로] root@[NanoKVM IP 주소]:/data',
        tfCard: 'TF 카드',
        tf1: '이 방법은 Linux 시스템에서 지원됩니다',
        tf2: 'NanoKVM에서 TF 카드를 가져옵니다(전체 버전의 경우 먼저 케이스를 분해하세요).',
        tf3: 'TF 카드를 카드 리더기에 삽입하고 컴퓨터에 연결하세요.',
        tf4: '이미지 파일을 TF 카드의 /data 디렉터리에 복사하세요.',
        tf5: 'TF 카드를 NanoKVM에 삽입하세요.'
      },
      job: {
        running: '{{name}} 처리 중'
      },
      enableDisk: {
        title: '가상 디스크를 켤까요?',
        desc: '미디어를 마운트하려면 현재 꺼져 있는 가상 디스크가 필요합니다. 지금 켤까요? 대상 컴퓨터의 키보드와 마우스가 잠시 연결 해제됩니다.',
        menuHint: '가상 디스크가 꺼져 있습니다. 설정 - 장치에서 켜세요.',
        askDevice: '가상 디스크가 꺼져 있습니다. 장치 권한이 있는 계정에서 먼저 켜야 합니다.'
      },
      add: {
        title: '미디어 추가',
        upload: 'ISO 또는 IMG 업로드',
        fromUrl: 'URL에서 다운로드',
        url: '이미지 URL',
        urlRequired: 'URL을 입력하세요',
        onlyImages: '.iso 및 .img 파일만 마운트할 수 있습니다',
        dropHint: 'ISO 또는 IMG를 여기로 끌어오거나 클릭하여 파일을 선택하세요',
        cdromOnlyIso: 'CD-ROM에는 ISO 9660 이미지만 넣을 수 있습니다',
        uploadFailed: '업로드 실패',
        downloadFailed: '다운로드 실패',
        uploading: '{{name}} 업로드 중',
        downloading: '{{name}} 다운로드 중',
        done: '{{name}} 준비 완료',
        checksumFailed: '이미지가 SHA-256 체크섬과 일치하지 않습니다.',
        blocked:
          '대상 컴퓨터가 디스크를 사용 중입니다. 대상 컴퓨터에서 가상 USB 드라이브를 안전하게 꺼낸 다음 설정 > 장치에서 가상 디스크 스위치를 끄세요.',
        copyHint:
          'SCP로 데이터 파티션에 이미지를 복사하거나 대상 컴퓨터에서 직접 복사할 수도 있습니다.'
      },
      files: {
        selectMedium: '미디어를 선택하면 안에 있는 파일을 볼 수 있습니다.',
        reasonAttached: '이 미디어는 대상 컴퓨터에 연결되어 있습니다.',
        reasonAttachedHint: '먼저 꺼내세요. 대상 컴퓨터가 디스크를 놓아야 파일을 읽을 수 있습니다.',
        reasonNotBrowsable: '이 미디어에는 파일 관리자가 열 수 없는 파일 시스템이 있습니다.',
        reasonNoLoop: '이 장치는 디스크 이미지를 마운트할 수 없습니다(loop 미지원).',
        reasonISOImage:
          'ISO 9660 이미지의 내용은 여기에서 볼 수 없습니다. 대상 컴퓨터에는 그대로 마운트할 수 있습니다.',
        empty: '이 폴더는 비어 있습니다',
        noMatch: '검색과 일치하는 파일이 없습니다.',
        free: '{{size}} 남음',
        search: '이 폴더에서 검색',
        sort: {
          name: '이름',
          size: '크기',
          type: '종류',
          asc: '오름차순',
          desc: '내림차순',
          modified: '수정한 날짜'
        },
        upload: '미디어에 파일 업로드',
        deleteFolderTitle: '폴더 삭제',
        deleteFolderConfirm:
          '폴더 {{name}}와(과) 그 안의 모든 내용을 삭제할까요? 되돌릴 수 없습니다.',
        uploading: '업로드 중…',
        uploadFailed: '업로드 실패',
        exists: '{{name}}이(가) 이미 존재합니다',
        download: '다운로드',
        delete: '삭제',
        deleteTitle: '파일 삭제',
        deleteConfirm: '미디어에서 {{name}}을(를) 삭제할까요?',
        folder: '폴더',
        itemCount: '{{count}}개 항목',
        up: '상위 폴더로 이동',
        uploadButton: '업로드',
        uploadFolder: '폴더 업로드',
        newFolder: '새 폴더',
        newFolderPlaceholder: '폴더 이름',
        create: '만들기',
        dropHint: '여기에 파일을 놓으면 이 폴더에 업로드됩니다',
        view: {
          list: '목록 보기',
          grid: '아이콘 보기'
        }
      },
      yes: '예',
      no: '아니요'
    },
    script: {
      title: '스크립트',
      upload: '업로드',
      run: '실행',
      runBackground: '백그라운드에서 실행',
      runFailed: '실행 실패',
      attention: '주의',
      delDesc: '이 파일을 정말로 삭제합니까?',
      confirm: '네',
      cancel: '아니오',
      delete: '삭제',
      close: '닫기'
    },
    terminal: {
      title: '터미널',
      nanokvm: 'NanoKVM 터미널',
      serial: '시리얼 포트 터미널',
      serialPort: '시리얼 포트',
      serialPortPlaceholder: '시리얼 포트를 입력하세요',
      baudrate: '전송 속도',
      parity: '패리티',
      parityNone: '없음',
      parityEven: '짝수',
      parityOdd: '홀수',
      flowControl: '흐름 제어',
      flowControlNone: '없음',
      flowControlSoft: '소프트웨어',
      flowControlHard: '하드웨어',
      dataBits: '데이터 비트',
      stopBits: '정지 비트',
      confirm: '확인',
      sessionUnavailable: '이 터미널 세션은 종료되었거나 존재하지 않습니다',
      sessionLimit: '터미널 세션 한도에 도달했습니다',
      sessionLimitHint: '다른 터미널을 열기 전에 기존 터미널 세션을 닫으세요.',
      newTerminal: '새 터미널 열기',
      selectSession: '터미널 세션 선택',
      newSession: '새 세션',
      noSessions: '이전 세션이 없습니다',
      reuseHint: '연결된 세션을 재사용하면 해당 페이지에서 세션을 가져옵니다.',
      takenOver: '이 터미널 세션은 다른 페이지에서 열렸습니다',
      takenOverHint: '한 세션은 한 번에 하나의 페이지에서만 사용할 수 있습니다.',
      unresponsive: '터미널이 응답하지 않습니다',
      lastResponse: '터미널의 마지막 응답: {{time}} ({{seconds}}초 전)',
      reconnect: '다시 연결',
      refreshPage: '페이지 새로 고침',
      closedRemotely: '이 터미널 세션은 설정 페이지에서 닫혔습니다',
      closedRemotelyHint: '세션이 원격으로 닫혔습니다. 계속하려면 새 터미널을 여세요.',
      sessionEnded: '터미널 세션이 종료되었습니다',
      sessionEndedHint: '세션이 장치에서 종료되었습니다. 계속하려면 새 터미널을 여세요.',
      remoteClosed: '원격 장치에서 연결을 끊었습니다',
      remoteClosedHint: '연결이 원격으로 닫혔습니다. 계속하려면 다시 연결하거나 새 터미널을 여세요.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: '패킷 전송 중...',
      sent: '패킷 전송 완료',
      input: 'MAC주소를 입력하세요.',
      ok: '확인'
    },
    download: {
      disabled:
        '대상 컴퓨터가 사용하는 동안 데이터 파티션은 읽기 전용입니다. 새 이미지는 쓸 수 없지만 기존 파일은 내려받을 수 있습니다.',
      sha256: 'SHA-256 (선택 사항)',
      sha256Placeholder: '64자 SHA-256 체크섬을 입력하세요',
      invalidSHA256: 'SHA-256은 64자의 16진수 문자열이어야 합니다',
      cancel: '취소',
      cancelFailed: '다운로드 취소 실패'
    },
    power: {
      title: '전원',
      showConfirm: '확인',
      showConfirmTip: '전원 작업에는 추가 확인이 필요합니다',
      reset: '리셋',
      power: '전원',
      powerShort: '전원 (짧게 누르기)',
      powerLong: '전원 (길게 누르기)',
      resetConfirm: '리셋 작업을 진행하시겠습니까?',
      powerConfirm: '전원 작업을 진행하시겠습니까?',
      okBtn: '네',
      cancelBtn: '아니오'
    },
    settings: {
      terminal: {
        sessionLimitHint: '최대 세션 수를 설정합니다. 0은 무제한입니다.',
        sessionLimit: '터미널 세션 수 제한',
        maxSessions: '최대 세션 수',
        sessionsUnit: '개',
        saveSessionLimit: '저장',
        sessionLimitSaved: '터미널 세션 수 제한을 저장했습니다',
        title: '터미널',
        description:
          '모든 페이지 또는 브라우저에서 열린 웹 터미널을 관리합니다. 세션을 닫으면 해당 터미널 페이지가 즉시 연결 해제됩니다.',
        refresh: '새로 고침',
        empty: '현재 열린 터미널 세션이 없습니다',
        shell: 'NanoKVM 터미널',
        serial: '직렬 터미널',
        serialParams: '{{port}} @ {{baud}}',
        close: '닫기',
        closeTitle: '이 터미널을 닫을까요?',
        closeDesc: '터미널 페이지가 즉시 연결 해제됩니다.',
        closeOk: '닫기',
        closeCancel: '취소',
        failed: '작업에 실패했습니다',
        startedAt: '세션 시작: {{time}} ({{duration}} 전)',
        elapsedSeconds: '{{seconds}}초',
        elapsedMinutes: '{{minutes}}분',
        elapsedHours: '{{hours}}시간 {{minutes}}분',
        reconnect: '다시 연결',
        attached: '연결됨',
        detached: '연결 해제됨',
        reconnectTitle: '이 터미널을 인계할까요?',
        reconnectDesc:
          '이 세션은 다른 페이지에 연결되어 있습니다. 다시 연결하면 해당 페이지가 연결 해제됩니다.',
        reconnectOk: '다시 연결',
        reconnectCancel: '취소',
        rename: '이름 바꾸기',
        renameTitle: '터미널 이름 바꾸기',
        renamePlaceholder: '기본 이름을 사용하려면 비워 두세요',
        renameOk: '저장',
        renameCancel: '취소'
      },
      title: '설정',
      mcp: {
        title: 'MCP 서비스',
        service: 'MCP 원격 제어',
        serviceDesc:
          '신뢰할 수 있는 MCP 클라이언트가 키보드와 마우스를 제어하고 스크린샷을 캡처하도록 허용합니다',
        securityWarning:
          '이 API 키를 가진 사람은 누구나 원격 호스트를 제어하고 화면을 볼 수 있습니다. HTTPS를 사용하고 신뢰할 수 있는 네트워크에서만 활성화하세요.',
        endpoint: '엔드포인트',
        apiKey: 'API 키',
        regenerateConfirmTitle: 'MCP API 키를 다시 생성하시겠습니까?',
        regenerateConfirmDesc: '현재 키는 즉시 작동을 중지합니다.',
        enableConfirmTitle: '외부 MCP 제어를 활성화하시겠습니까?',
        enableConfirmDesc:
          'MCP를 활성화하면 PicoClaw가 중지되고 활성 PicoClaw 세션이 모두 닫힙니다.',
        failed: 'MCP 작업에 실패했습니다',
        copyFailed: '복사에 실패했습니다. 수동으로 복사하세요.',
        okBtn: '확인',
        cancelBtn: '취소'
      },
      about: {
        title: 'NanoKVM 정보',
        information: '정보',
        ip: 'IP',
        mdns: 'mDNS',
        application: '펌웨어 버전',
        applicationTip: 'NanoKVM 웹 애플리케이션 버전',
        image: '이미지 버전',
        imageTip: 'NanoKVM 시스템 이미지 버전',
        deviceKey: '장치 키',
        community: '커뮤니티',
        hostname: '호스트 이름',
        hostnameUpdated: '호스트 이름이 업데이트되었습니다. 적용하려면 재부팅하세요.',
        ipType: {
          Wired: '유선',
          Wireless: '무선',
          Other: '기타'
        }
      },
      appearance: {
        title: '디자인',
        display: '표시',
        language: '언어',
        languageDesc: '인터페이스 언어를 선택하세요',
        webTitle: '웹 제목',
        webTitleDesc: '웹 페이지 제목 사용자 지정',
        menuBar: {
          title: '메뉴 바',
          mode: '표시 모드',
          modeDesc: '메뉴 바를 화면에 표시합니다',
          modeOff: '꺼짐',
          modeAuto: '자동 숨기기',
          modeAlways: '항상 보이기',
          keyboardLedStatus: '키보드 잠금 표시기',
          keyboardLedStatusDesc: '원격 컴퓨터의 Num Lock, Caps Lock, Scroll Lock 상태 표시',
          icons: '하위 메뉴 아이콘',
          iconsDesc: '메뉴 바에 하위 메뉴 아이콘을 표시합니다'
        }
      },
      keyboardLedStatus: {
        groupLabel: '원격 키보드 잠금 상태',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Num Lock',
        numLockShort: 'Num',
        capsLock: 'Caps Lock',
        capsLockShort: 'Caps',
        scrollLock: 'Scroll Lock',
        scrollLockShort: 'Scr',
        on: '켜짐',
        off: '꺼짐',
        unknown: '알 수 없음'
      },
      device: {
        title: '장치',
        oled: {
          title: 'OLED',
          description: 'OLED 화면 자동 절전',
          0: '사용 안 함',
          15: '15초',
          30: '30초',
          60: '1분',
          180: '3분',
          300: '5분',
          600: '10분',
          1800: '30분',
          3600: '1시간'
        },
        ssh: {
          description: 'SSH 원격 접속 활성화',
          tip: '활성화하기 전에 강력한 비밀번호를 설정하세요. (계정 - 비밀번호 변경)'
        },
        advanced: '고급 설정',
        swap: {
          title: '스왑',
          disable: '비활성화',
          description: '스왑 파일 크기 설정',
          tip: '이 기능을 활성화하면 SD 카드의 수명이 단축될 수 있습니다!'
        },
        mouseJiggler: {
          title: '마우스 흔들기',
          description: '원격 호스트가 절전 모드로 진입하는 것을 방지',
          disable: '비활성화',
          absolute: '절대값 모드',
          relative: '상대값 모드'
        },
        mdns: {
          description: 'mDNS 검색 서비스 활성화',
          tip: '사용하지 않는 경우 끄는 것이 좋습니다'
        },
        hdmi: {
          description: 'HDMI/모니터 출력 활성화',
          idleTimeoutTitle: '캡처 유휴 시간 제한',
          idleTimeoutDescription:
            '활성 시청자가 없는 상태가 다음 시간 동안 지속되면 HDMI 캡처 중지',
          minutes: '분'
        },
        autostart: {
          title: '자동 시작 스크립트 설정',
          description: '시스템 시작 시 자동으로 실행되는 스크립트를 관리합니다.',
          new: '새로운',
          deleteConfirm: '이 파일을 정말로 삭제합니까?',
          yes: '네',
          no: '아니오',
          scriptName: '자동 시작 스크립트 이름',
          scriptContent: '자동 시작 스크립트 내용',
          settings: '설정'
        },
        hidOnly: 'HID 전용 모드',
        hidOnlyDesc: '가상 장치 에뮬레이션을 중지하고 기본 HID 제어만 유지합니다.',
        disk: '가상 디스크',
        diskDesc: '원격 호스트에서 가상 USB를 마운트합니다.',
        network: '가상 네트워크',
        networkDesc: '원격 호스트에서 가상 네트워크 카드를 마운트합니다.',
        reboot: '재부팅',
        rebootDesc: 'NanoKVM을 재부팅하시겠습니까?',
        okBtn: '네',
        cancelBtn: '아니오',
        diskLocked: '이미지가 마운트된 동안 꺼짐 (켜면 마운트가 해제됩니다)',
        diskCancelMount:
          '가상 디스크를 켜면 마운트된 이미지가 해제되고 진행 중인 이미지 다운로드/업로드도 중단됩니다. 계속하시겠습니까?',
        diskBreakDownload: '가상 디스크를 켜면 이미지 다운로드가 중단됩니다. 계속하시겠습니까?',
        attention: '주의',
        updateFailed: '가상 장치를 업데이트하지 못했습니다'
      },
      network: {
        title: '네트워크',
        wifi: {
          title: 'Wi-Fi',
          description: 'Wi-Fi 설정',
          apMode: 'AP 모드가 활성화되었습니다. QR 코드를 스캔하여 Wi-Fi에 연결하세요',
          connect: 'Wi-Fi 연결',
          connectDesc1: '네트워크 SSID와 비밀번호를 입력하세요',
          connectDesc2: '이 네트워크에 연결할 비밀번호를 입력하세요',
          disconnect: '네트워크 연결을 끊으시겠습니까?',
          failed: '연결에 실패했습니다. 다시 시도하세요.',
          ssid: '이름',
          password: '비밀번호',
          joinBtn: '연결',
          confirmBtn: '확인',
          cancelBtn: '취소'
        },
        tls: {
          description: 'HTTPS 프로토콜 활성화',
          tip: '주의: HTTPS 사용 시 특히 MJPEG 비디오 모드에서 지연 시간이 증가할 수 있습니다.'
        },
        dns: {
          title: 'DNS',
          description: 'NanoKVM의 DNS 서버 설정',
          mode: '모드',
          dhcp: 'DHCP',
          manual: '수동',
          add: 'DNS 추가',
          save: '저장',
          invalid: '유효한 IP 주소를 입력하세요',
          noDhcp: '현재 사용 가능한 DHCP DNS가 없습니다',
          saved: 'DNS 설정이 저장되었습니다',
          saveFailed: 'DNS 설정 저장 실패',
          unsaved: '저장되지 않은 변경사항',
          maxServers: '최대 {{count}}개의 DNS 서버가 허용됩니다',
          dnsServers: 'DNS 서버',
          dhcpServersDescription: 'DNS 서버는 DHCP에서 자동으로 가져옵니다',
          manualServersDescription: 'DNS 서버를 수동으로 편집할 수 있습니다',
          networkDetails: '네트워크 세부 정보',
          interface: '인터페이스',
          ipAddress: 'IP 주소',
          subnetMask: '서브넷 마스크',
          router: '라우터',
          none: '없음'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: '메모리 최적화',
          tip: '메모리 사용량이 제한을 초과하면 가비지 컬렉션이 더 적극적으로 실행되어 메모리를 확보하려고 시도합니다. Tailscale을 사용할 경우 50MB로 설정하는 것이 좋습니다. 변경 사항을 적용하려면 Tailscale을 다시 시작해야 합니다.'
        },
        swap: {
          title: '스왑 메모리',
          tip: '메모리 최적화를 활성화한 후에도 문제가 지속되면 스왑 메모리를 활성화해 보세요. 이 설정은 스왑 파일 크기를 기본값으로 256MB로 설정하며, "설정 > 기기"에서 조정할 수 있습니다.'
        },
        restart: '정말로 Tailscale을 다시 시작하시겠습니까?',
        stop: '정말로 Tailscale을 중지하시겠습니까?',
        stopDesc: 'Tailscale에서 로그아웃하고 자동 시작을 비활성화합니다.',
        loading: '불러오는 중...',
        notInstall: 'Tailscale이 없습니다. 설치해주세요.',
        install: '설치',
        installing: '설치중',
        failed: '설치 실패',
        retry: '새로고침하고 다시 시도하거나, 수동으로 설치하세요',
        download: '다운로드 중 :',
        package: '패키지 설치',
        unzip: '압축 해제',
        upTailscale: 'tailscale을 NanoKVM의 /usr/bin/ 경로에 업로드 했습니다.',
        upTailscaled: 'tailscaled을 NanoKVM의 /usr/sbin/ 경로에 업로드 했습니다.',
        refresh: '현재 페이지 새로고침',
        notRunning: 'Tailscale이 실행되고 있지 않습니다. 계속하려면 시작해 주세요.',
        run: '시작',
        notLogin: '이 기기는 현재 연동 되지 않았습니다. 로그인해서 계정에 이 장치를 연동하세요.',
        urlPeriod: '이 주소는 10분간 유효합니다.',
        login: '로그인',
        loginSuccess: '로그인 성공',
        enable: 'Tailscale 활성화',
        deviceName: '장치 이름',
        deviceIP: '장치 IP',
        account: '계정',
        logout: '로그아웃',
        logoutDesc: '정말로 로그아웃 하시겠습니까?',
        uninstall: 'Tailscale 제거',
        uninstallDesc: '정말로 Tailscale을 제거할까요?',
        okBtn: '네',
        cancelBtn: '아니오'
      },
      update: {
        title: '업데이트 확인',
        queryFailed: '버전 확인 실패',
        updateFailed: '업데이트 실패, 재시도하세요.',
        isLatest: '이미 최신 버전입니다.',
        available: '업데이트가 가능합니다. 정말로 업데이트 할까요?',
        updating: '업데이트 시작. 잠시 기다려주세요...',
        confirm: '확인',
        cancel: '취소',
        preview: '미리보기 업데이트',
        previewDesc: '새로운 기능과 개선 사항에 미리 접근하세요',
        previewTip: '미리보기 버전에는 버그나 완성되지 않은 기능이 포함될 수 있으니 주의하세요!',
        customServer: {
          title: '사용자 지정 업데이트 서버',
          desc: '지정한 서버에서 온라인 업데이트를 확인하고 다운로드합니다',
          invalidUrl:
            '쿼리, 프래그먼트 또는 latest.json이 포함되지 않은 올바른 HTTP 또는 HTTPS 서버 디렉터리를 입력하세요.',
          loadFailed: '업데이트 서버 구성을 불러오지 못했습니다.',
          saveFailed: '업데이트 서버 구성을 저장하지 못했습니다.',
          saved: '업데이트 서버 구성을 저장했습니다.',
          save: '저장',
          confirmTitle: '사용자 지정 업데이트 서버를 사용하시겠습니까?',
          confirmDesc:
            'SHA-512는 패키지가 이 서버에서 제공한 매니페스트와 일치하는지만 확인합니다. 해당 패키지가 공식 NanoKVM 릴리스임을 보장하지는 않습니다. 결함이 있거나 악의적인 서버를 사용하면 장치를 사용할 수 없게 되거나, 데이터가 손실되거나, 시스템이 침해될 수 있습니다.',
          confirm: '그래도 사용',
          previewDisabled:
            '사용자 지정 업데이트 서버가 활성화되어 있는 동안에는 미리 보기 업데이트를 사용할 수 없습니다.'
        },
        offline: {
          title: '오프라인 업데이트',
          desc: '로컬 설치 패키지를 통한 업데이트',
          upload: '업로드',
          checksumPlaceholder: 'SHA-256 체크섬(선택 사항)',
          invalidChecksum: 'SHA-256 체크섬은 64개의 16진수 문자를 포함해야 합니다.',
          checksumMismatch: 'SHA-256 검증에 실패했습니다. 패키지가 손상되었을 수 있습니다.',
          invalidName: '유효하지 않은 파일 이름 형식입니다. GitHub 릴리즈에서 다운로드하세요.',
          updateFailed: '업데이트에 실패했습니다. 재시도하세요.'
        }
      },
      account: {
        title: '계정',
        webAccount: '웹 계정',
        password: '비밀번호',
        updateBtn: '업데이트',
        logoutBtn: '로그아웃',
        logoutDesc: '정말로 로그아웃 하시겠습니까?',
        okBtn: '네',
        cancelBtn: '아니오',
        role: '역할',
        roles: {
          admin: '관리자',
          user: '사용자'
        },
        users: {
          title: '사용자',
          create: '사용자 만들기',
          enabled: '사용',
          disabled: '사용 안 함',
          deviceOwner: '장치 소유자',
          resetPassword: '비밀번호 재설정',
          delete: '삭제',
          deleteConfirm: '이 사용자를 삭제하고 모든 세션을 취소할까요?',
          created: '사용자 생성됨',
          deleted: '사용자 삭제됨',
          passwordUpdated: '비밀번호 업데이트됨',
          loadFailed: '사용자를 불러오지 못했습니다',
          saveFailed: '사용자를 저장하지 못했습니다',
          deleteFailed: '사용자를 삭제하지 못했습니다',
          editPermissions: '권한',
          mcpLossTitle: 'MCP 접근 취소',
          mcpLossDesc:
            '{{name}} 계정이 MCP 접근 권한을 잃습니다. MCP API 키는 장치 전체가 공유하므로 복사된 키는 재생성할 때까지 계속 유효합니다. 재생성하면 새 키를 받을 때까지 모든 MCP 클라이언트의 연결이 끊어집니다.',
          mcpLossRotate: 'MCP API 키 재생성',
          mcpLossKeep:
            '현재 키는 계속 유효하며, 사본을 가진 사람은 여전히 키보드와 마우스를 제어할 수 있습니다. 나중에 MCP 설정에서 재생성할 수 있습니다.',
          mcpKeyRotated: 'MCP API 키를 재생성했습니다. MCP 클라이언트에 새 키가 필요합니다.'
        },
        permissions: {
          title: '권한',
          editTitle: '권한 편집',
          save: '저장',
          saved: '저장됨',
          close: '닫기',
          groupConsole: '콘솔',
          groupTarget: '대상 머신',
          groupLibrary: '미디어 라이브러리',
          groupHost: '이 장치',
          groupServices: '서비스',
          consoleView: '화면 보기',
          consoleControl: '키보드 및 마우스',
          power: '전원 및 깨우기',
          mediumAttach: '미디어 연결',
          libraryRead: '라이브러리 탐색',
          libraryWrite: '라이브러리 관리',
          terminal: '터미널 및 스크립트',
          device: '장치 설정',
          network: '네트워크 설정',
          update: '시스템 업데이트',
          mcp: 'MCP 서비스',
          tailscale: 'Tailscale',
          ai: 'AI 어시스턴트',
          effectConsoleView:
            '대상 화면을 표시하고 모든 시청자가 공유하는 비디오 모드, 해상도, 프레임 속도, 화질을 설정합니다.',
          effectConsoleControl: '키보드와 마우스 입력을 대상 머신으로 보냅니다.',
          effectPower:
            '대상 머신의 전원을 켜고 끄고 재설정하며, Wake-on-LAN 장치 목록을 관리합니다.',
          effectMediumAttach:
            '미디어를 대상 머신에 마운트하거나 분리하고, 공유 파티션을 통해 파일을 주고받습니다.',
          effectLibraryRead: '이미지와 그 안의 파일을 나열하고 내려받습니다.',
          effectLibraryWrite: '이미지를 업로드, 생성, 삭제하고 이미지 안의 파일을 변경합니다.',
          effectTerminal: '웹 세션을 거치지 않고 이 장치에서 root 셸을 제공합니다.',
          effectDevice:
            'SSH 활성화(역시 root), 장치 재부팅, 원시 데이터 파티션을 대상 머신에 제공, OLED·HDMI·mDNS·메모리·스왑 설정 변경이 가능합니다.',
          effectNetwork: 'Wi-Fi, DNS, TLS를 변경하며, 이 장치가 네트워크에서 끊길 수 있습니다.',
          effectUpdate: '펌웨어와 응용 프로그램 패키지를 설치합니다.',
          effectMcp:
            '장치 전체에 유효한 API 키를 발급하여 웹 세션 밖에서 키보드, 마우스, 스크린샷을 제어합니다. 이 권한을 취소해도 복사된 키는 재생성하지 않는 한 유효합니다(권한을 제거할 때 재생성 여부를 묻습니다).',
          effectTailscale: '이 장치를 VPN 메시에 연결합니다.',
          effectAi:
            '다른 권한의 제한을 받지 않는 로컬 인터페이스로 장치를 제어하므로 사실상 완전한 장치 제어 권한입니다.',
          fullControlWarning: '이 권한들은 장치에 대한 완전한 제어 권한에 해당합니다:',
          emptyWarning: '이 계정은 어떤 기능도 없이 로그인만 할 수 있습니다.',
          impliedBy: '{{name}}에 포함됨',
          grantCount_one: '권한 {{count}}개',
          grantCount: '권한 {{count}}개',
          adminAll: '관리자는 모든 권한을 가집니다',
          catalogFailed: '권한 목록을 불러오지 못했습니다. 창을 닫고 다시 시도하세요.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw 어시스턴트',
      empty: '패널을 열고 작업을 시작하세요.',
      inputPlaceholder: 'PicoClaw가 무엇을 하기를 원하는지 설명하세요',
      newConversation: '새 대화',
      processing: '처리 중...',
      agent: {
        defaultTitle: '일반 어시스턴트',
        defaultDescription: '일반 대화, 검색, 작업 공간 지원.',
        kvmTitle: '원격 제어',
        kvmDescription: 'NanoKVM을 통한 원격 호스트 제어.',
        switched: '에이전트 역할 변경됨',
        switchFailed: '에이전트 역할 변경에 실패했습니다'
      },
      send: '전송',
      cancel: '취소',
      status: {
        connecting: '게이트웨이 연결 중...',
        connected: 'PicoClaw 세션이 연결되었습니다',
        disconnected: 'PicoClaw 세션이 종료되었습니다',
        stopped: '중지 요청이 전송되었습니다',
        runtimeStarted: 'PicoClaw 런타임이 시작되었습니다',
        runtimeStartFailed: 'PicoClaw 런타임 시작에 실패했습니다',
        runtimeStopped: 'PicoClaw 런타임이 중지되었습니다',
        runtimeStopFailed: 'PicoClaw 런타임 중지에 실패했습니다',
        controlSwitchedToMCP: '제어가 외부 MCP 서비스로 전환되었습니다'
      },
      connection: {
        runtime: {
          checking: '확인 중',
          restoring: 'Restoring PicoClaw',
          ready: '런타임 준비됨',
          stopped: '런타임 중지됨',
          blockedByMCP: '외부 MCP 제어가 활성화되어 있습니다',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: '런타임 사용 불가',
          configError: '구성 에러'
        },
        transport: {
          connecting: '연결 중',
          connected: '연결됨',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: '대기',
          busy: '작업 중'
        }
      },
      message: {
        toolAction: '동작',
        observation: '관찰',
        screenshot: '스크린샷'
      },
      overlay: {
        locked: 'PicoClaw가 기기를 제어하고 있습니다. 수동 입력이 일시 중지됩니다.'
      },
      control: {
        picoclaw: '장치 제어: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: '장치 제어: 외부 MCP',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: '장치 제어: 꺼짐',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: '제어 권한 부여',
        release: '해제',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'PicoClaw 제어 권한이 부여되었습니다',
        released: 'PicoClaw 제어가 해제되었습니다',
        grantFailed: 'PicoClaw 제어 권한 부여에 실패했습니다',
        releaseFailed: 'PicoClaw 제어 해제에 실패했습니다',
        grantConfirmTitle: '장치 제어를 PicoClaw로 전환할까요?',
        grantConfirmDesc: '외부 MCP 장치 쓰기가 중단됩니다.'
      },
      install: {
        install: 'PicoClaw 설치',
        installing: 'PicoClaw 설치 중',
        success: 'PicoClaw가 성공적으로 설치되었습니다',
        failed: 'PicoClaw 설치에 실패했습니다',
        uninstalling: '런타임 삭제 중...',
        uninstalled: '런타임 삭제에 성공했습니다.',
        uninstallFailed: '삭제에 실패했습니다.',
        requiredTitle: 'PicoClaw가 설치되지 않았습니다',
        requiredDescription: 'PicoClaw 런타임을 시작하기 전에 PicoClaw를 설치하세요.',
        progressDescription: 'PicoClaw가 다운로드되고 설치되고 있습니다.',
        stages: {
          preparing: '준비 중',
          downloading: '다운로드 중',
          extracting: '압축 해제 중',
          verifying: '검증 중',
          installing: '설치 중',
          installed: '설치 완료',
          install_timeout: '시간 초과',
          install_failed: '실패'
        }
      },
      model: {
        requiredTitle: '모델 구성이 필요합니다',
        requiredDescription: 'PicoClaw 채팅을 사용하기 전에 PicoClaw 모델을 구성하세요.',
        docsTitle: '구성 가이드',
        docsDesc: '지원하는 모델과 프로트콜',
        menuLabel: '모델 구성',
        modelIdentifier: '모델 식별자',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'API 키',
        apiKeyPlaceholder: '모델 API 키를 입력하세요',
        save: '저장',
        saving: '저장 중',
        saved: '모델 구성이 저장되었습니다',
        saveFailed: '모델 구성 저장에 실패했습니다',
        invalid: '모델 식별자, API Base URL, API 키가 필요합니다'
      },
      uninstall: {
        menuLabel: '제거',
        confirmTitle: 'PicoClaw 제거',
        confirmContent: 'PicoClaw를 정말로 제거할까요? 실행 파일과 모든 구성 파일이 삭제됩니다.',
        confirmOk: '제거',
        confirmCancel: '취소'
      },
      history: {
        title: '기록',
        loading: '기록 불러오는 중...',
        emptyTitle: '기록 없음',
        emptyDescription: '이전 PicoClaw 세션은 여기에 표시됩니다.',
        loadFailed: '세션 기록을 불러오지 못했습니다',
        deleteFailed: '세션 삭제에 실패했습니다',
        deleteConfirmTitle: '세션 삭제',
        deleteConfirmContent: '정말로 "{{title}}"를 삭제할까요?',
        deleteConfirmOk: '삭제',
        deleteConfirmCancel: '취소',
        messageCount_one: '{{count}}개의 메시지',
        messageCount_other: '{{count}}개의 메시지',
        messageCount: '{{count}}개의 메시지'
      },
      config: {
        startRuntime: 'PicoClaw 시작',
        stopRuntime: 'PicoClaw 중지'
      },
      start: {
        enableConfirmTitle: '제어를 PicoClaw로 전환하시겠습니까?',
        enableConfirmDesc: 'PicoClaw를 시작하면 외부 MCP 서비스가 비활성화됩니다.',
        enableConfirmOk: 'PicoClaw 시작',
        enableConfirmCancel: '취소',
        title: 'PicoClaw 시작',
        description: '런타임을 시작하여 PicoClaw 어시스턴트 사용을 시작하세요.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: '문제가 발생했습니다.',
      refresh: '새로고침'
    },
    fullscreen: {
      toggle: '전체 화면 전환'
    },
    menu: {
      collapse: '메뉴 접기',
      expand: '메뉴 펼치기'
    }
  }
};

export default ko;

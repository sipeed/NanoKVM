const es = {
  translation: {
    head: {
      desktop: 'Escritorio remoto',
      login: 'Inicio de sesión',
      changePassword: 'Cambiar contraseña',
      terminal: 'Consola',
      wifi: 'Wi-Fi',
      storage: 'Imágenes y uso compartido de archivos'
    },
    auth: {
      login: 'Iniciar sesión',
      placeholderUsername: 'Introduce tu nombre de usuario',
      placeholderPassword: 'Introduce tu contraseña',
      placeholderPassword2: 'Introduce tu contraseña de nuevo',
      noEmptyUsername: 'El nombre de usuario no puede estar vacío',
      noEmptyPassword: 'La contraseña no puede estar vacía',
      noAccount:
        'No se ha encontrado la cuenta. Por favor, recarga la página o recupera tu contraseña.',
      invalidUser: 'Nombre de usuario o contraseña incorrectos',
      locked: 'Demasiados inicios de sesión, inténtalo de nuevo más tarde',
      globalLocked: 'Sistema bajo protección, inténtelo nuevamente más tarde',
      error: 'Error inesperado',
      changePassword: 'Cambiar contraseña',
      changePasswordDesc:
        'Para la seguridad de su dispositivo, por favor, modifique la contraseña de inicio de sesión en la web.',
      differentPassword: 'Las contraseñas no coinciden',
      illegalUsername: 'El  nombre de usuario contiene caracteres no permitidos',
      illegalPassword: 'La contraseña contiene caracteres no permitidos',
      forgetPassword: 'Contraseña olvidada',
      ok: 'Aceptar',
      cancel: 'Cancelar',
      loginButtonText: 'Iniciar sesión',
      tips: {
        reset1:
          'Para restablecer las contraseñas, mantén pulsado el botón BOOT del NanoKVM durante 10 segundos.',
        reset2: 'Para ver los pasos detallados, consulta este documento:',
        reset3: 'Cuenta predeterminada de la interfaz web:',
        reset4: 'Cuenta predeterminada de SSH:',
        change1: 'Ten en cuenta que esta acción cambiará las siguientes contraseñas:',
        change2: 'Contraseña de acceso web',
        change3: 'Contraseña root del sistema (contraseña de acceso por SSH)',
        change4: 'Para restablecer las contraseñas, mantén pulsado el botón BOOT del NanoKVM.'
      },
      placeholderCurrentPassword: 'Contraseña actual',
      passwordLength: 'La contraseña debe tener entre 8 y 72 caracteres',
      invalidCurrentPassword: 'La contraseña actual no es correcta'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Configura el Wi-Fi para el NanoKVM',
      success: 'Comprueba el estado de red del NanoKVM y accede a la nueva dirección IP.',
      failed: 'La operación ha fallado, vuelve a intentarlo.',
      invalidMode:
        'El modo actual no admite la configuración de red. Vaya a su dispositivo y habilite el modo de configuración Wi-Fi.',
      confirmBtn: 'Aceptar',
      finishBtn: 'Finalizado',
      ap: {
        authTitle: 'Autenticación requerida',
        authDescription: 'Por favor ingrese la contraseña AP para continuar',
        authFailed: 'Contraseña AP no válida',
        passPlaceholder: 'AP contraseña',
        verifyBtn: 'Verificar'
      }
    },
    desktop: {
      readOnly: 'Solo lectura',
      readOnlyTip:
        'Esta cuenta no puede enviar entrada de teclado ni de ratón al equipo de destino, por lo que la consola solo muestra la pantalla.'
    },
    noConsole: {
      title: 'Esta cuenta no tiene acceso a la consola',
      description:
        'Se le concedieron otras capacidades. Abra una de las páginas que puede usar o pida a un administrador acceso a la consola.',
      nothing: 'Esta cuenta aún no tiene permisos. Pida a un administrador que le conceda alguno.'
    },
    screen: {
      scale: 'Escala',
      title: 'Pantalla',
      video: 'Modo de vídeo',
      videoDirectTips: 'Habilita HTTPS en "Ajustes > Dispositivo" para usar este modo',
      resolution: 'Resolución',
      controlRegion: {
        title: 'Calibración del ratón',
        description:
          'Utilice este ajuste cuando el dispositivo controlado use una resolución distinta de 16:9 y el cursor esté desalineado horizontal o verticalmente.',
        off: 'Desactivado',
        auto: 'Automático',
        autoWarning:
          'La calibración puede fallar si la aplicación del usuario tiene un fondo completamente negro.',
        manual: 'Manual',
        selectedResolution: 'Resolución del área seleccionada',
        unused: 'Sin usar',
        originalResolution: 'Resolución original',
        selectResolution: 'Seleccionar resolución original',
        addResolution: 'Añadir resolución personalizada',
        add: 'Añadir',
        duplicateResolution: 'Esta resolución ya existe.',
        width: 'Ancho',
        height: 'Alto',
        apply: 'Calcular y aplicar',
        invalidResolution: 'Introduzca una resolución original válida cuando el vídeo esté listo.',
        select: 'Seleccionar área',
        clear: 'Restaurar detección automática',
        saveFailed: 'No se pudo guardar el área de entrada.',
        tooSmall: 'El área seleccionada es demasiado pequeña.',
        previewUnavailable: 'Vista previa no disponible',
        clearConfirm: '¿Restaurar la detección automática de bordes negros?',
        dragHint: 'Arrastre para seleccionar el área del escritorio remoto',
        finish: 'Listo',
        confirm: 'Confirmar',
        cancel: 'Cancelar'
      },
      auto: 'Automático',
      autoTips:
        'En determinadas resoluciones pueden producirse rasgado de imagen (tearing) o desplazamiento del ratón. Prueba a ajustar la resolución del host remoto o desactiva el modo automático.',
      fps: 'FPS',
      customizeFps: 'Personalizar',
      quality: 'Calidad',
      qualityLossless: 'Sin pérdida',
      qualityHigh: 'Alto',
      qualityMedium: 'Medio',
      qualityLow: 'Bajo',
      frameDetect: 'Detectar fotogramas',
      frameDetectTip:
        'Calcula la diferencia entre fotogramas. Para de transmitir vídeo cuando no se detectan cambios en la pantalla del host remoto.',
      resetHdmi: 'Reiniciar HDMI',
      mixedH264: {
        title: 'Conflicto de flujo H.264',
        description:
          'H.264 Direct y H.264 WebRTC se están utilizando al mismo tiempo. Esto puede causar tearing de pantalla o vídeo corrupto. Utilice solo un modo H.264.'
      },
      webrtcConnectionFailed: {
        title: 'Error de conexión de WebRTC',
        description: 'Compruebe la conexión de red o cambie el modo de vídeo.'
      },
      captureStatus: {
        hdmiError: 'Error de imagen HDMI',
        unsupportedResolution: 'La resolución actual no es compatible',
        retrieving: 'Obteniendo pantalla...',
        changingResolution: 'Cambiando resolución...',
        updateFailed: 'La pantalla no puede actualizarse ahora',
        videoError: 'Error de visualización de video',
        noHdmi: 'No se detectó señal HDMI',
        unavailable: 'La pantalla no puede mostrarse ahora'
      }
    },
    keyboard: {
      title: 'Teclado',
      paste: 'Pegar',
      tips: 'Sólo están soportadas las letras y símbolos estándar del teclado',
      placeholder: 'Por favor, introduce el texto',
      submit: 'Enviar',
      virtual: 'Teclado virtual',
      readClipboard: 'Leer del portapapeles',
      clipboardPermissionDenied:
        'Permiso de portapapeles denegado. Por favor, permite el acceso al portapapeles en tu navegador.',
      clipboardReadError: 'Error al leer del portapapeles',
      dropdownEnglish: 'Inglés',
      dropdownGerman: 'Alemán',
      dropdownFrench: 'Francés',
      dropdownRussian: 'ruso',
      dropdownSpanish: 'Español',
      shortcut: {
        title: 'Atajos',
        custom: 'Personalizado',
        capture: 'Haga clic aquí para capturar el acceso directo',
        clear: 'Borrar',
        save: 'Guardar',
        captureTips:
          'Capturar teclas del sistema (como la tecla Windows) requiere permiso de pantalla completa.',
        enterFullScreen: 'Alternar el modo de pantalla completa.'
      },
      leaderKey: {
        title: 'Tecla líder',
        desc: 'Omite las restricciones del navegador y envía accesos directos al sistema directamente al host remoto.',
        howToUse: 'Cómo utilizar',
        simultaneous: {
          title: 'Modo Simultáneo',
          desc1: 'Mantenga pulsada la tecla líder y luego pulse el atajo.',
          desc2: 'Intuitivo, pero puede entrar en conflicto con los atajos del sistema.'
        },
        sequential: {
          title: 'Modo Secuencial',
          desc1:
            'Pulse la tecla líder → pulse el atajo en secuencia → vuelva a pulsar la tecla líder.',
          desc2: 'Requiere más pasos, pero evita por completo conflictos del sistema.'
        },
        enable: 'Habilitar tecla líder',
        tip: 'Al asignarse como tecla líder, esta tecla funciona únicamente como activador de atajos y pierde su comportamiento predeterminado.',
        placeholder: 'Pulse la tecla líder',
        shiftRight: 'Shift derecho',
        ctrlRight: 'Ctrl derecho',
        metaRight: 'Win derecho',
        submit: 'Enviar',
        recorder: {
          rec: 'REC',
          activate: 'Activar teclas',
          input: 'Por favor presione el atajo...'
        }
      }
    },
    mouse: {
      title: 'Ratón',
      cursor: 'Estilo de cursor',
      default: 'Cursor por defecto',
      pointer: 'Cursor de puntero',
      cell: 'Cursor de celda',
      text: 'Cursor de texto',
      grab: 'Cursor de agarre',
      hide: 'Ocultar cursor',
      mode: 'Modo de ratón',
      absolute: 'Modo absoluto',
      relative: 'Modo relativo',
      direction: 'Dirección de la rueda de desplazamiento',
      scrollUp: 'Desplazarse hacia arriba',
      scrollDown: 'Desplácese hacia abajo',
      speed: 'Velocidad de la rueda de desplazamiento',
      fast: 'Rápida',
      slow: 'Lenta',
      requestPointer:
        'Usando modo relativo. Por favor, haz clic en el escritorio para obtener el cursor del ratón.',
      resetHid: 'Restablecer HID',
      hidOnly: {
        title: 'Modo solo HID',
        desc: 'Si tu ratón y teclado dejan de responder y restablecer el HID no ayuda, podría ser un problema de compatibilidad entre el NanoKVM y el dispositivo. Prueba a habilitar el modo sólo HID para mejorar la compatibilidad.',
        tip1: 'Habilitar el modo sólo HID desmontará el disco virtual y la red virtual',
        tip2: 'En modo sólo HID, el montaje de imágenes está deshabilitado',
        tip3: 'El NanoKVM se reiniciará automáticamente después de cambiar de modo',
        enable: 'Habilitar modo sólo HID',
        disable: 'Desactivar modo sólo HID'
      }
    },
    storage: {
      cards: {
        mount: 'Montar disco',
        share: 'Compartir archivos'
      },
      close: 'Cerrar',
      title: 'Imágenes y uso compartido de archivos',
      empty:
        'Aún no hay imágenes. Sube una ISO o IMG, o copia una en el disco desde el equipo remoto.',
      notAttached: 'Nada montado',
      attached: 'Montado: {{name}}',
      eject: 'Expulsar',
      mount: 'Montar',
      mountMode: 'Modo de montaje',
      mountModeDisk: 'Almacenamiento masivo',
      mountModeCdrom: 'CD-ROM',
      openManager: 'Abrir el gestor de archivos',
      refresh: 'Actualizar',
      delete: 'Eliminar',
      deleteTitle: 'Eliminar el medio',
      deleteConfirm: '¿Eliminar {{name}}? Los archivos que contiene se perderán.',
      downloadImage: 'Descargar la imagen',
      typePartition: 'Archivos compartidos',
      volumeLabel: 'Disco extraíble',
      groups: {
        share: 'Uso compartido de archivos',
        images: 'Imágenes'
      },
      failed: 'La operación ha fallado',
      hidOnly: 'Modo solo HID: el disco virtual no está disponible',
      disabled: 'El disco virtual está desactivado (Ajustes - Dispositivo)',
      force: {
        title: '¿Recuperar el medio por la fuerza?',
        desc: 'El equipo remoto todavía está usando este medio. Recuperarlo vuelve a enumerar el dispositivo USB y puede perder todo lo que aún no ha escrito en el disco.',
        menuHint:
          'El equipo remoto está usando este medio. Abre el gestor de archivos para recuperarlo por la fuerza.'
      },
      tips: {
        title: 'Cómo subir imágenes',
        usb1: 'Conecta el NanoKVM a tu computadora mediante USB.',
        usb2: 'En esta página, monta los archivos compartidos en modo de almacenamiento masivo.',
        usb3: 'Abre el disco virtual en tu computadora y copia el archivo de imagen en el directorio raíz del disco virtual.',
        usb4: 'Expulsa el disco cuando termine la copia: la imagen aparecerá entonces en la lista.',
        scp1: 'Asegúrate de que el NanoKVM y tu computadora estén en la misma red local.',
        scp2: 'Abre una terminal en tu computadora y usa el comando SCP para subir el archivo de imagen al directorio /data en el NanoKVM.',
        scp3: 'Ejemplo: scp tu-ruta-de-imagen root@tu-ip-del-nanokvm:/data',
        tfCard: 'Tarjeta SD',
        tf1: 'Este método es compatible con el sistema Linux',
        tf2: 'Obtén la tarjeta SD del NanoKVM (para la versión FULL, desmonta la carcasa primero).',
        tf3: 'Inserta la tarjeta SD en un lector de tarjetas y conéctalo a tu computadora.',
        tf4: 'Copia el archivo de imagen en el directorio /data de la tarjeta SD.',
        tf5: 'Inserta la tarjeta SD en el NanoKVM.'
      },
      job: {
        running: 'Procesando {{name}}'
      },
      enableDisk: {
        title: '¿Activar el disco virtual?',
        desc: 'Para montar un medio se necesita el disco virtual, que ahora está desactivado. ¿Activarlo ahora? El teclado y el ratón del equipo remoto se desconectarán un momento.',
        menuHint: 'El disco virtual está desactivado. Actívalo en Ajustes - Dispositivo.',
        askDevice:
          'El disco virtual está desactivado. Una cuenta con el permiso de dispositivo debe activarlo primero.'
      },
      add: {
        title: 'Añadir medio',
        upload: 'Subir una ISO o IMG',
        fromUrl: 'Descargar desde una URL',
        url: 'URL de la imagen',
        urlRequired: 'Introduce una URL',
        onlyImages: 'Solo se pueden montar archivos .iso y .img',
        dropHint: 'Arrastra una ISO o IMG aquí, o haz clic para elegir un archivo',
        cdromOnlyIso: 'Un CD-ROM solo puede contener una imagen ISO 9660',
        uploadFailed: 'La subida ha fallado',
        downloadFailed: 'La descarga ha fallado',
        uploading: 'Subiendo {{name}}',
        downloading: 'Descargando {{name}}',
        done: '{{name}} está listo',
        checksumFailed: 'La imagen no coincide con la suma de comprobación SHA-256.',
        blocked:
          'El equipo remoto está usando el disco. Expulsa de forma segura la unidad USB virtual en el equipo remoto y después apaga el interruptor Disco virtual en Ajustes > Dispositivo.',
        copyHint:
          'También puedes copiar una imagen a la partición de datos por SCP, o desde el equipo remoto.'
      },
      files: {
        selectMedium: 'Selecciona un medio para ver los archivos que contiene.',
        reasonAttached: 'Este medio está conectado al equipo remoto.',
        reasonAttachedHint:
          'Expúlsalo primero: el equipo remoto debe liberar el disco antes de que se puedan leer sus archivos.',
        reasonNotBrowsable:
          'Este medio contiene un sistema de archivos que el gestor no puede abrir.',
        reasonNoLoop: 'Este dispositivo no puede montar imágenes de disco (sin soporte de loop).',
        reasonISOImage:
          'Una imagen ISO 9660 no se puede explorar aquí. Se puede montar igualmente en el equipo remoto.',
        empty: 'Esta carpeta está vacía',
        noMatch: 'Ningún archivo coincide con la búsqueda.',
        free: '{{size}} libres',
        search: 'Buscar en esta carpeta',
        sort: {
          name: 'Nombre',
          size: 'Tamaño',
          type: 'Tipo',
          asc: 'Ascendente',
          desc: 'Descendente',
          modified: 'Modificado'
        },
        upload: 'Subir un archivo al medio',
        deleteFolderTitle: 'Eliminar carpeta',
        deleteFolderConfirm:
          '¿Eliminar la carpeta {{name}} y todo su contenido? Esta acción no se puede deshacer.',
        uploading: 'Subiendo…',
        uploadFailed: 'La subida ha fallado',
        exists: '{{name}} ya existe',
        download: 'Descargar',
        delete: 'Eliminar',
        deleteTitle: 'Eliminar el archivo',
        deleteConfirm: '¿Eliminar {{name}} del medio?',
        folder: 'Carpeta',
        itemCount: 'Elementos: {{count}}',
        up: 'Ir a la carpeta superior',
        uploadButton: 'Subir',
        uploadFolder: 'Subir carpeta',
        newFolder: 'Nueva carpeta',
        newFolderPlaceholder: 'Nombre de la carpeta',
        create: 'Crear',
        dropHint: 'Suelta archivos aquí para subirlos a esta carpeta',
        view: {
          list: 'Vista de lista',
          grid: 'Vista de iconos'
        }
      },
      yes: 'Sí',
      no: 'No'
    },
    script: {
      title: 'Script',
      upload: 'Subir',
      run: 'Ejecutar',
      runBackground: 'Ejecutar en segundo plano',
      runFailed: 'Ejecución fallida',
      attention: 'Atención',
      delDesc: '¿Estás seguro de que deseas eliminar este archivo?',
      confirm: 'Sí',
      cancel: 'No',
      delete: 'Eliminar',
      close: 'Cerrar'
    },
    terminal: {
      title: 'Consola',
      nanokvm: 'Consola del NanoKVM',
      serial: 'Consola del Puerto Serie',
      serialPort: 'Puerto Serie',
      serialPortPlaceholder: 'Por favor, introduce el puerto serie',
      baudrate: 'Tasa de baudios',
      parity: 'Paridad',
      parityNone: 'Ninguna',
      parityEven: 'Par',
      parityOdd: 'Impar',
      flowControl: 'Control de flujo',
      flowControlNone: 'Ninguno',
      flowControlSoft: 'Software',
      flowControlHard: 'Hardware',
      dataBits: 'Bits de datos',
      stopBits: 'Bits de parada',
      confirm: 'Confirmar',
      sessionUnavailable: 'Esta sesión de terminal finalizó o no existe',
      sessionLimit: 'Se alcanzó el límite de sesiones de terminal',
      sessionLimitHint: 'Cierra una sesión de terminal existente antes de abrir otra.',
      newTerminal: 'Abrir un terminal nuevo',
      selectSession: 'Seleccionar una sesión de terminal',
      newSession: 'Nueva sesión',
      noSessions: 'No hay sesiones anteriores',
      reuseHint: 'Reutilizar una sesión conectada la toma de su página.',
      takenOver: 'Esta sesión de terminal se abrió en otra página',
      takenOverHint: 'Una sesión solo puede usarse en una página a la vez.',
      unresponsive: 'El terminal no responde',
      lastResponse:
        'El terminal respondió por última vez a las {{time}} (hace {{seconds}} segundos)',
      reconnect: 'Reconectar',
      refreshPage: 'Actualizar página',
      closedRemotely: 'Esta sesión de terminal se cerró desde la página de configuración',
      closedRemotelyHint:
        'La sesión se cerró de forma remota. Abre un terminal nuevo para continuar.',
      sessionEnded: 'La sesión de terminal finalizó',
      sessionEndedHint:
        'La sesión finalizó en el dispositivo. Abre un terminal nuevo para continuar.',
      remoteClosed: 'Desconectado por el dispositivo remoto',
      remoteClosedHint:
        'La conexión se cerró de forma remota. Reconecta o abre un terminal nuevo para continuar.'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Enviando comando...',
      sent: 'Comando enviado',
      input: 'Por favor, introduce la dirección MAC',
      ok: 'Aceptar'
    },
    download: {
      disabled:
        'La partición de datos es de solo lectura mientras la usa el equipo remoto: no se pueden escribir imágenes nuevas, pero los archivos existentes se siguen pudiendo descargar.',
      sha256: 'SHA-256 (opcional)',
      sha256Placeholder: 'Introduzca una suma de comprobación SHA-256 de 64 caracteres',
      invalidSHA256: 'SHA-256 debe ser una cadena hexadecimal de 64 caracteres',
      cancel: 'Cancelar',
      cancelFailed: 'No se pudo cancelar la descarga'
    },
    power: {
      title: 'Encender / Apagar',
      showConfirm: 'Confirmación',
      showConfirmTip: 'Las operaciones de encendido requieren confirmación adicional',
      reset: 'Reiniciar',
      power: 'Encender / Apagar',
      powerShort: 'Encender / Apagar (pulsación corta)',
      powerLong: 'Encendido/Apagado (pulsación larga)',
      resetConfirm: '¿Desea proceder con la operación de reinicio?',
      powerConfirm: '¿Desea proceder con la operación de encendido?',
      okBtn: 'Sí',
      cancelBtn: 'No'
    },
    settings: {
      terminal: {
        sessionLimitHint: 'Establece el número máximo de sesiones; 0 significa que no hay límite.',
        sessionLimit: 'Límite de sesiones del terminal',
        maxSessions: 'Número máximo de sesiones',
        sessionsUnit: 'sesiones',
        saveSessionLimit: 'Guardar',
        sessionLimitSaved: 'Límite de sesiones del terminal guardado',
        title: 'Terminal',
        description:
          'Administra los terminales web abiertos desde cualquier página o navegador. Cerrar una sesión desconecta inmediatamente su página de terminal.',
        refresh: 'Actualizar',
        empty: 'No hay ninguna sesión de terminal abierta',
        shell: 'Terminal NanoKVM',
        serial: 'Terminal serie',
        serialParams: '{{port}} @ {{baud}}',
        close: 'Cerrar',
        closeTitle: '¿Cerrar este terminal?',
        closeDesc: 'La página de terminal se desconectará inmediatamente.',
        closeOk: 'Cerrar',
        closeCancel: 'Cancelar',
        failed: 'La operación falló',
        startedAt: 'Sesión iniciada {{time}} (hace {{duration}})',
        elapsedSeconds: '{{seconds}} s',
        elapsedMinutes: '{{minutes}} min',
        elapsedHours: '{{hours}} h {{minutes}} min',
        reconnect: 'Reconectar',
        attached: 'Conectada',
        detached: 'Desconectada',
        reconnectTitle: '¿Tomar el control de este terminal?',
        reconnectDesc:
          'Esta sesión está conectada en otra página. Al reconectar se desconectará esa página.',
        reconnectOk: 'Reconectar',
        reconnectCancel: 'Cancelar',
        rename: 'Cambiar nombre',
        renameTitle: 'Cambiar el nombre del terminal',
        renamePlaceholder: 'Déjalo vacío para usar el nombre predeterminado',
        renameOk: 'Guardar',
        renameCancel: 'Cancelar'
      },
      title: 'Ajustes',
      mcp: {
        title: 'Servicio MCP',
        service: 'Control remoto MCP',
        serviceDesc:
          'Permitir que clientes MCP de confianza controlen el teclado y el ratón y realicen capturas de pantalla',
        securityWarning:
          'Cualquier persona con esta clave API puede controlar el host remoto y ver su pantalla. Utiliza HTTPS y actívalo solo en redes de confianza.',
        endpoint: 'Punto de conexión',
        apiKey: 'Clave API',
        regenerateConfirmTitle: '¿Volver a generar la clave API de MCP?',
        regenerateConfirmDesc: 'La clave actual dejará de funcionar inmediatamente.',
        enableConfirmTitle: '¿Activar el control MCP externo?',
        enableConfirmDesc:
          'Al activar MCP se detendrá PicoClaw y se cerrará cualquier sesión activa de PicoClaw.',
        failed: 'Error en la operación MCP',
        copyFailed: 'Error al copiar. Copia manualmente.',
        okBtn: 'Confirmar',
        cancelBtn: 'Cancelar'
      },
      about: {
        title: 'Sobre NanoKVM',
        information: 'Información',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Versión de la aplicación',
        applicationTip: 'Versión de la aplicación web NanoKVM',
        image: 'Versión de la imagen',
        imageTip: 'Versión de la imagen del sistema NanoKVM',
        deviceKey: 'Clave del dispositivo',
        community: 'Comunidad',
        hostname: 'Nombre del host',
        hostnameUpdated: 'Nombre del host actualizado. Reinicia para aplicar.',
        ipType: {
          Wired: 'Cableada',
          Wireless: 'Inalámbrica',
          Other: 'Otra'
        }
      },
      appearance: {
        title: 'Apariencia',
        display: 'Pantalla',
        language: 'Idioma',
        languageDesc: 'Seleccionar el idioma de la interfaz',
        webTitle: 'Título web',
        webTitleDesc: 'Personaliza el título de la página web',
        menuBar: {
          title: 'Barra de menú',
          mode: 'Modo de visualización',
          modeDesc: 'Mostrar barra de menú en la pantalla',
          modeOff: 'Apagado',
          modeAuto: 'Ocultar automáticamente',
          modeAlways: 'Siempre visible',
          keyboardLedStatus: 'Indicadores de bloqueo del teclado',
          keyboardLedStatusDesc:
            'Mostrar el estado de Bloq Num, Bloq Mayús y Bloq Despl del equipo remoto',
          icons: 'Iconos del submenú',
          iconsDesc: 'Mostrar iconos de submenú en la barra de menú'
        }
      },
      keyboardLedStatus: {
        groupLabel: 'Estado de bloqueos del teclado remoto',
        indicatorLabel: '{{label}}: {{state}}',
        numLock: 'Bloq Num',
        numLockShort: 'Num',
        capsLock: 'Bloq Mayús',
        capsLockShort: 'May',
        scrollLock: 'Bloq Despl',
        scrollLockShort: 'Despl',
        on: 'Activado',
        off: 'Desactivado',
        unknown: 'Desconocido'
      },
      device: {
        title: 'Dispositivo',
        oled: {
          title: 'OLED',
          description: 'La pantalla OLED entra en reposo automáticamente',
          0: 'Nunca',
          15: '15 s',
          30: '30 s',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 hora'
        },
        ssh: {
          description: 'Habilitar acceso remoto SSH',
          tip: 'Establece una contraseña segura antes de habilitar (Cuenta - Cambiar contraseña)'
        },
        advanced: 'Ajustes avanzados',
        swap: {
          title: 'Memoria Swap',
          disable: 'Desactivar',
          description: 'Establece el tamaño del archivo swap',
          tip: 'Habilitar esta función podría acortar la vida útil de tu tarjeta SD.'
        },
        mouseJiggler: {
          title: 'Mouse Jiggler',
          description: 'Evitar que el host remoto entre en reposo',
          disable: 'Desactivar',
          absolute: 'Modo absoluto',
          relative: 'Modo relativo'
        },
        mdns: {
          description: 'Habilitar servicio de descubrimiento mDNS',
          tip: 'Desactívalo si no es necesario'
        },
        hdmi: {
          description: 'Habilitar salida HDMI/monitor',
          idleTimeoutTitle: 'Tiempo de espera de captura inactiva',
          idleTimeoutDescription:
            'Detener la captura HDMI después de no haber espectadores activos durante',
          minutes: 'min'
        },
        autostart: {
          title: 'Configuración de scripts de inicio automático',
          description: 'Administrar scripts que se ejecutan automáticamente al iniciar el sistema',
          new: 'Nuevo',
          deleteConfirm: '¿Estás seguro de que deseas eliminar este archivo?',
          yes: 'Sí',
          no: 'No',
          scriptName: 'Nombre del script de inicio automático',
          scriptContent: 'Contenido del script de inicio automático',
          settings: 'Ajustes'
        },
        hidOnly: 'Modo sólo HID',
        hidOnlyDesc:
          'Dejar de emular dispositivos virtuales y conservar solo el control básico HID',
        disk: 'Disco Virtual',
        diskDesc: 'Montar disco virtual en el host remoto',
        network: 'Red Virtual',
        networkDesc: 'Montar tarjeta de red virtual en el host remoto',
        reboot: 'Reiniciar',
        rebootDesc: '¿Estás seguro de que deseas reiniciar el NanoKVM?',
        okBtn: 'Sí',
        cancelBtn: 'No',
        diskLocked: 'Desactivado mientras hay una imagen montada (activarlo cancela el montaje)',
        diskCancelMount:
          'Activar el disco virtual cancela la imagen montada e interrumpe una descarga o subida de imagen en curso. ¿Continuar?',
        diskBreakDownload:
          'Activar el disco virtual interrumpe la descarga de imágenes. ¿Continuar?',
        attention: 'Atención',
        updateFailed: 'No se pudo actualizar el dispositivo virtual'
      },
      network: {
        title: 'Red',
        wifi: {
          title: 'Wi-Fi',
          description: 'Configura el Wi-Fi',
          apMode: 'El modo AP está activado; conéctate al Wi-Fi escaneando el código QR',
          connect: 'Conectar Wi-Fi',
          connectDesc1: 'Introduce el SSID de la red y la contraseña',
          connectDesc2: 'Introduce la contraseña para unirte a esta red',
          disconnect: '¿Seguro que quieres desconectar la red?',
          failed: 'Error de conexión, inténtalo de nuevo.',
          ssid: 'Nombre',
          password: 'Contraseña',
          joinBtn: 'Unirse',
          confirmBtn: 'Aceptar',
          cancelBtn: 'Cancelar'
        },
        tls: {
          description: 'Habilitar protocolo HTTPS',
          tip: 'Aviso: Usar HTTPS puede aumentar la latencia, especialmente en modo de vídeo MJPEG.'
        },
        dns: {
          title: 'DNS',
          description: 'Configura los servidores DNS para NanoKVM',
          mode: 'Modo',
          dhcp: 'DHCP',
          manual: 'Manual',
          add: 'Añadir DNS',
          save: 'Guardar',
          invalid: 'Introduce una dirección IP válida',
          noDhcp: 'No hay DNS DHCP disponible actualmente',
          saved: 'Configuración DNS guardada',
          saveFailed: 'No se pudo guardar la configuración DNS',
          unsaved: 'Cambios sin guardar',
          maxServers: 'Se permiten como máximo {{count}} servidores DNS',
          dnsServers: 'Servidores DNS',
          dhcpServersDescription: 'Los servidores DNS se obtienen automáticamente por DHCP',
          manualServersDescription: 'Los servidores DNS se pueden editar manualmente',
          networkDetails: 'Detalles de red',
          interface: 'Interfaz',
          ipAddress: 'Dirección IP',
          subnetMask: 'Máscara de subred',
          router: 'Router',
          none: 'Ninguno'
        }
      },
      tailscale: {
        title: 'Tailscale',
        memory: {
          title: 'Optimización de memoria',
          tip: 'Cuando el uso de memoria supera el límite, la recolección de basura se ejecuta de forma más agresiva para intentar liberar memoria. Es necesario reiniciar Tailscale para que el cambio surta efecto.'
        },
        swap: {
          title: 'Memoria Swap',
          tip: 'Si los problemas persisten después de habilitar la optimización de memoria, prueba a activar la memoria swap. Esto establece el tamaño del archivo swap en 256 MB por defecto, que se puede ajustar en "Ajustes > Dispositivo".'
        },
        restart: '¿Seguro que deseas reiniciar Tailscale?',
        stop: '¿Seguro que deseas detener Tailscale?',
        stopDesc: 'Cerrar sesión en Tailscale y desactivar su inicio automático al arrancar.',
        loading: 'Cargando...',
        notInstall: '¡Tailscale no encontrado! Por favor, instálalo.',
        install: 'Instalar',
        installing: 'Instalando',
        failed: 'La instalación falló',
        retry:
          'Por favor, actualiza la página e inténtalo de nuevo. O intenta instalarlo manualmente',
        download: 'Descargar el',
        package: 'paquete de instalación',
        unzip: 'y descomprimirlo',
        upTailscale: 'Sube tailscale al directorio /usr/bin/ del NanoKVM',
        upTailscaled: 'Sube tailscaled al directorio /usr/sbin/ del NanoKVM',
        refresh: 'Actualizar la página actual',
        notRunning: 'Tailscale no se está ejecutando. Por favor, inícialo para continuar.',
        run: 'Iniciar',
        notLogin:
          'El dispositivo aún no ha sido vinculado. Por favor, inicia sesión y vincula este dispositivo a tu cuenta.',
        urlPeriod: 'Esta URL es válida por 10 minutos',
        login: 'Iniciar sesión',
        loginSuccess: 'Inicio de sesión exitoso',
        enable: 'Habilitar Tailscale',
        deviceName: 'Nombre del dispositivo',
        deviceIP: 'IP del dispositivo',
        account: 'Cuenta',
        logout: 'Cerrar sesión',
        logoutDesc: '¿Estás seguro de que deseas cerrar sesión?',
        uninstall: 'Desinstalar Tailscale',
        uninstallDesc: '¿Estás seguro de que deseas desinstalar Tailscale?',
        okBtn: 'Sí',
        cancelBtn: 'No'
      },
      update: {
        title: 'Buscar actualizaciones',
        queryFailed: 'Error al obtener la versión',
        updateFailed: 'La actualización falló. Por favor, inténtalo de nuevo.',
        isLatest: 'Ya tienes la última versión.',
        available: 'Hay una actualización disponible. ¿Estás seguro de que quieres actualizar?',
        updating: 'Actualización iniciada. Por favor, espera...',
        confirm: 'Confirmar',
        cancel: 'Cancelar',
        preview: 'Vista previa de actualizaciones',
        previewDesc: 'Accede anticipadamente a nuevas funciones y mejoras',
        previewTip:
          'Ten en cuenta que las versiones de vista previa pueden contener errores o funcionalidades incompletas',
        customServer: {
          title: 'Servidor de actualizaciones personalizado',
          desc: 'Buscar y descargar actualizaciones en línea desde un servidor especificado',
          invalidUrl:
            'Introduce un directorio de servidor HTTP o HTTPS válido, sin parámetros de consulta, fragmentos ni latest.json.',
          loadFailed: 'No se pudo cargar la configuración del servidor de actualizaciones.',
          saveFailed: 'No se pudo guardar la configuración del servidor de actualizaciones.',
          saved: 'Se ha guardado la configuración del servidor de actualizaciones.',
          save: 'Guardar',
          confirmTitle: '¿Usar un servidor de actualizaciones personalizado?',
          confirmDesc:
            'SHA-512 solo comprueba que el paquete coincide con el manifiesto proporcionado por este servidor. No demuestra que el paquete sea una versión oficial de NanoKVM. Un servidor defectuoso o malicioso puede inutilizar el dispositivo, provocar la pérdida de datos o comprometer el sistema.',
          confirm: 'Usar de todos modos',
          previewDisabled:
            'Las actualizaciones preliminares no están disponibles mientras esté activado un servidor de actualizaciones personalizado.'
        },
        offline: {
          title: 'Actualizaciones sin conexión',
          desc: 'Actualización a través del paquete de instalación local',
          upload: 'Subir',
          checksumPlaceholder: 'Suma de comprobación SHA-256 (opcional)',
          invalidChecksum:
            'La suma de comprobación SHA-256 debe contener 64 caracteres hexadecimales.',
          checksumMismatch:
            'La verificación SHA-256 ha fallado. Es posible que el paquete esté dañado.',
          invalidName:
            'Formato de nombre de archivo no válido. Descargue desde las versiones de GitHub.',
          updateFailed: 'La actualización falló. Por favor, inténtalo de nuevo.'
        }
      },
      account: {
        title: 'Cuenta',
        webAccount: 'Nombre de la cuenta web',
        password: 'Contraseña',
        updateBtn: 'Actualizar',
        logoutBtn: 'Cerrar sesión',
        logoutDesc: '¿Estás seguro de que deseas cerrar sesión?',
        okBtn: 'Sí',
        cancelBtn: 'No',
        role: 'Rol',
        roles: {
          admin: 'Administrador',
          user: 'Usuario'
        },
        users: {
          title: 'Usuarios',
          create: 'Crear usuario',
          enabled: 'Activado',
          disabled: 'Desactivado',
          deviceOwner: 'Propietario del dispositivo',
          resetPassword: 'Restablecer contraseña',
          delete: 'Eliminar',
          deleteConfirm: '¿Eliminar este usuario y revocar todas sus sesiones?',
          created: 'Usuario creado',
          deleted: 'Usuario eliminado',
          passwordUpdated: 'Contraseña actualizada',
          loadFailed: 'No se pudieron cargar los usuarios',
          saveFailed: 'No se pudo guardar el usuario',
          deleteFailed: 'No se pudo eliminar el usuario',
          editPermissions: 'Permisos',
          mcpLossTitle: 'Retirar el acceso MCP',
          mcpLossDesc:
            '{{name}} perderá el acceso MCP. La clave API de MCP la comparte todo el dispositivo, así que una copia sigue funcionando hasta que se regenere. Regenerarla desconecta a todos los clientes MCP hasta que reciban la nueva clave.',
          mcpLossRotate: 'Regenerar la clave API de MCP',
          mcpLossKeep:
            'La clave actual sigue siendo válida y quien tenga una copia aún puede controlar el teclado y el ratón. Puede regenerarla más tarde en los ajustes de MCP.',
          mcpKeyRotated: 'Clave API de MCP regenerada. Los clientes MCP necesitan la nueva clave.'
        },
        permissions: {
          title: 'Permisos',
          editTitle: 'Editar permisos',
          save: 'Guardar',
          saved: 'Guardado',
          close: 'Cerrar',
          groupConsole: 'Consola',
          groupTarget: 'Máquina de destino',
          groupLibrary: 'Biblioteca de medios',
          groupHost: 'Este dispositivo',
          groupServices: 'Servicios',
          consoleView: 'Ver la pantalla',
          consoleControl: 'Teclado y ratón',
          power: 'Encendido y activación',
          mediumAttach: 'Conectar un medio',
          libraryRead: 'Explorar la biblioteca',
          libraryWrite: 'Gestionar la biblioteca',
          terminal: 'Terminal y scripts',
          device: 'Ajustes del dispositivo',
          network: 'Ajustes de red',
          update: 'Actualización del sistema',
          mcp: 'Servicio MCP',
          tailscale: 'Tailscale',
          ai: 'Asistente de IA',
          effectConsoleView:
            'Muestra la pantalla de destino y define el modo de vídeo, la resolución, los fps y la calidad que comparten todos los espectadores.',
          effectConsoleControl: 'Envía entrada de teclado y ratón a la máquina de destino.',
          effectPower:
            'Enciende, apaga y reinicia la máquina de destino, y gestiona la lista de dispositivos de Wake-on-LAN.',
          effectMediumAttach:
            'Monta y expulsa medios en la máquina de destino, e intercambia archivos con ella mediante la partición compartida.',
          effectLibraryRead: 'Lista y descarga las imágenes y los archivos que contienen.',
          effectLibraryWrite:
            'Sube, crea y elimina imágenes, y modifica los archivos que contienen.',
          effectTerminal:
            'Ofrece un shell de root en este dispositivo, sin pasar por la sesión web.',
          effectDevice:
            'Permite activar SSH (también root), reiniciar el dispositivo, entregar la partición de datos sin formato a la máquina de destino y cambiar OLED, HDMI, mDNS, memoria y swap.',
          effectNetwork: 'Cambia Wi-Fi, DNS y TLS, lo que puede dejar este dispositivo sin red.',
          effectUpdate: 'Instala firmware y paquetes de aplicación.',
          effectMcp:
            'Emite una clave API de todo el dispositivo que controla teclado, ratón y capturas fuera de la sesión web; una copia sigue funcionando tras revocar el permiso salvo que se regenere la clave, algo que se ofrece al retirar el permiso.',
          effectTailscale: 'Une este dispositivo a una malla VPN.',
          effectAi:
            'Controla el dispositivo mediante una interfaz local que los demás permisos no limitan, por lo que equivale al control total del dispositivo.',
          fullControlWarning: 'Estos permisos equivalen al control total del dispositivo:',
          emptyWarning: 'Esta cuenta no tendrá ninguna función y solo podrá iniciar sesión.',
          impliedBy: 'Incluido por {{name}}',
          grantCount_one: '{{count}} permiso',
          grantCount: '{{count}} permisos',
          adminAll: 'Los administradores tienen todos los permisos',
          catalogFailed:
            'No se pudo cargar la lista de permisos. Cierre este diálogo e inténtelo de nuevo.'
        }
      }
    },
    picoclaw: {
      title: 'PicoClaw Asistente',
      empty: 'Abre el panel e inicia una tarea para comenzar.',
      inputPlaceholder: 'Describe lo que quieres que haga el PicoClaw',
      newConversation: 'Nueva conversación',
      processing: 'Procesando...',
      agent: {
        defaultTitle: 'Asistente general',
        defaultDescription: 'Ayuda general para chat, búsqueda y espacio de trabajo.',
        kvmTitle: 'Control remoto',
        kvmDescription: 'Opere el host remoto a través de NanoKVM.',
        switched: 'Rol de agente cambiado',
        switchFailed: 'No se pudo cambiar la función del agente'
      },
      send: 'Enviar',
      cancel: 'Cancelar',
      status: {
        connecting: 'Conectándose a la puerta de enlace...',
        connected: 'Sesión de PicoClaw conectada',
        disconnected: 'Sesión de PicoClaw cerrada',
        stopped: 'Solicitud de detención enviada',
        runtimeStarted: 'Tiempo de ejecución de PicoClaw iniciado',
        runtimeStartFailed: 'Error al iniciar el tiempo de ejecución de PicoClaw',
        runtimeStopped: 'Tiempo de ejecución de PicoClaw detenido',
        runtimeStopFailed: 'No se pudo detener el tiempo de ejecución de PicoClaw',
        controlSwitchedToMCP: 'El control se ha transferido al servicio MCP externo'
      },
      connection: {
        runtime: {
          checking: 'Comprobando',
          restoring: 'Restoring PicoClaw',
          ready: 'Tiempo de ejecución listo',
          stopped: 'Tiempo de ejecución detenido',
          blockedByMCP: 'El control MCP externo está activo',
          readyBlockedByMCP:
            'The runtime is running, but external MCP currently controls device input.',
          readyWithoutControl:
            'The runtime is running. Grant PicoClaw device control before reconnecting.',
          unavailable: 'Tiempo de ejecución no disponible',
          configError: 'Error de configuración'
        },
        transport: {
          connecting: 'Conectando',
          connected: 'Conectado',
          disconnected: 'Disconnected',
          reconnect: 'Reconnect',
          reconnectDescription: 'Reconnect to the running PicoClaw session.',
          reconnectBlocked: 'PicoClaw needs device control before reconnecting.'
        },
        run: {
          idle: 'Inactivo',
          busy: 'Ocupado'
        }
      },
      message: {
        toolAction: 'Acción',
        observation: 'Observación',
        screenshot: 'Captura de pantalla'
      },
      overlay: {
        locked: 'PicoClaw está controlando el dispositivo. La entrada manual está en pausa.'
      },
      control: {
        picoclaw: 'Control del dispositivo: PicoClaw',
        picoclawDescription: 'PicoClaw can write keyboard and mouse input. Manual input may pause.',
        mcp: 'Control del dispositivo: MCP externo',
        mcpDescription: 'External MCP can write to the device. PicoClaw will not take over input.',
        off: 'Control del dispositivo: desactivado',
        offDescription:
          'AI will not write keyboard or mouse input. Manual control remains available.',
        transitioning: 'Device control: switching',
        transitioningDescription: 'Device control is syncing. Please wait.',
        grant: 'Conceder control',
        release: 'Liberar',
        releasing: 'Releasing...',
        switching: 'Switching...',
        releasingLabel: 'Device control: releasing',
        releasingDescription:
          'Device control is being returned. PicoClaw has stopped current writes.',
        granted: 'Control de PicoClaw concedido',
        released: 'Control de PicoClaw liberado',
        grantFailed: 'No se pudo conceder el control de PicoClaw',
        releaseFailed: 'No se pudo liberar el control de PicoClaw',
        grantConfirmTitle: '¿Cambiar el control del dispositivo a PicoClaw?',
        grantConfirmDesc: 'Se interrumpirán las escrituras de dispositivo del MCP externo.'
      },
      install: {
        install: 'Instalar PicoClaw',
        installing: 'Instalando PicoClaw',
        success: 'PicoClaw instalado correctamente',
        failed: 'Error al instalar PicoClaw',
        uninstalling: 'Desinstalando el tiempo de ejecución...',
        uninstalled: 'El tiempo de ejecución se desinstaló exitosamente.',
        uninstallFailed: 'Falló la desinstalación.',
        requiredTitle: 'PicoClaw no está instalado',
        requiredDescription:
          'Instala PicoClaw antes de iniciar el tiempo de ejecución de PicoClaw.',
        progressDescription: 'PicoClaw se está descargando e instalando.',
        stages: {
          preparing: 'Preparando',
          downloading: 'Descargando',
          extracting: 'Extrayendo',
          verifying: 'Verificando',
          installing: 'Instalando',
          installed: 'Instalado',
          install_timeout: 'Tiempo de espera agotado',
          install_failed: 'Falló'
        }
      },
      model: {
        requiredTitle: 'Se requiere configuración del modelo',
        requiredDescription: 'Configure el modelo PicoClaw antes de usar el chat PicoClaw.',
        docsTitle: 'Guía de configuración',
        docsDesc: 'Modelos y protocolos compatibles',
        menuLabel: 'Configurar modelo',
        modelIdentifier: 'Identificador de modelo',
        modelIdentifierPlaceholder: 'openai/gpt-5.4',
        apiBase: 'API Base URL',
        apiBasePlaceholder: 'https://api.example.com/v1',
        apiKey: 'Clave API',
        apiKeyPlaceholder: 'Introduzca la clave API del modelo',
        save: 'Guardar',
        saving: 'Guardando',
        saved: 'Configuración del modelo guardada',
        saveFailed: 'No se pudo guardar la configuración del modelo',
        invalid: 'Se requieren el identificador del modelo, API Base URL y la clave API'
      },
      uninstall: {
        menuLabel: 'Desinstalar',
        confirmTitle: 'Desinstalar PicoClaw',
        confirmContent:
          '¿Está seguro de que desea desinstalar PicoClaw? Esto eliminará el ejecutable y todos los archivos de configuración.',
        confirmOk: 'Desinstalar',
        confirmCancel: 'Cancelar'
      },
      history: {
        title: 'Historial',
        loading: 'Cargando sesiones...',
        emptyTitle: 'Aún no hay historial',
        emptyDescription: 'Las sesiones PicoClaw anteriores aparecerán aquí.',
        loadFailed: 'Error al cargar el historial de sesiones',
        deleteFailed: 'No se pudo eliminar la sesión',
        deleteConfirmTitle: 'Eliminar sesión',
        deleteConfirmContent: '¿Está seguro de que desea eliminar "{{title}}"?',
        deleteConfirmOk: 'Eliminar',
        deleteConfirmCancel: 'Cancelar',
        messageCount_one: '{{count}} mensaje',
        messageCount_other: '{{count}} mensajes',
        messageCount: '{{count}} mensajes'
      },
      config: {
        startRuntime: 'Iniciar PicoClaw',
        stopRuntime: 'Detener PicoClaw'
      },
      start: {
        enableConfirmTitle: '¿Cambiar el control a PicoClaw?',
        enableConfirmDesc: 'Al iniciar PicoClaw se desactivará el servicio MCP externo.',
        enableConfirmOk: 'Iniciar PicoClaw',
        enableConfirmCancel: 'Cancelar',
        title: 'Iniciar PicoClaw',
        description:
          'Inicia el tiempo de ejecución para comenzar a utilizar el asistente PicoClaw.',
        switchFromMCP: 'Switch to PicoClaw and start',
        takeoverAndStart: 'Take over and start'
      }
    },
    error: {
      title: 'Hemos encontrado un problema',
      refresh: 'Actualizar'
    },
    fullscreen: {
      toggle: 'Activar/Desactivar pantalla completa'
    },
    menu: {
      collapse: 'Colapsar menú',
      expand: 'Expandir menú'
    }
  }
};

export default es;

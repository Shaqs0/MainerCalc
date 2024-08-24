declare global {
    interface Window {
      Telegram: {
        WebApp: {
          initData: string;
          initDataUnsafe: {
            query_id?: string;
            user?: {
              id: number;
              first_name: string;
              last_name?: string;
              username?: string;
              language_code?: string;
              is_premium?: boolean;
              photo_url?: string;
            };
            chat?: {
              id: number;
              type: string;
              title?: string;
              username?: string;
              photo_url?: string;
            };
            chat_type?: string;
            auth_date: number;
            hash: string;
          };
          version: string;
          platform: string;
          colorScheme: 'light' | 'dark';
          themeParams: {
            bg_color?: string;
            text_color?: string;
            hint_color?: string;
            link_color?: string;
            button_color?: string;
            button_text_color?: string;
            secondary_bg_color?: string;
          };
          isExpanded: boolean;
          viewportHeight: number;
          viewportStableHeight: number;
          headerColor: string;
          backgroundColor: string;
          BackButton: {
            isVisible: boolean;
            show: () => void;
            hide: () => void;
            onClick: (callback: () => void) => void;
          };
          MainButton: {
            text: string;
            color: string;
            textColor: string;
            isVisible: boolean;
            isActive: boolean;
            isProgressVisible: boolean;
            setText: (text: string) => void;
            onClick: (callback: () => void) => void;
            offClick: (callback: () => void) => void;
            show: () => void;
            hide: () => void;
            enable: () => void;
            disable: () => void;
            showProgress: (leaveActive?: boolean) => void;
            hideProgress: () => void;
            setParams: (params: { text?: string; color?: string; text_color?: string }) => void;
          };
          HapticFeedback: {
            impactOccurred: (style?: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
            notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
            selectionChanged: () => void;
          };
          expand: () => void;
          close: () => void;
          showPopup: (params: {
            title?: string;
            message: string;
            buttons?: {
              id: string;
              type: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
              text: string;
            }[];
          }) => void;
          showAlert: (message: string, callback?: () => void) => void;
          showConfirm: (message: string, callback: (confirmed: boolean) => void) => void;
          onEvent: (eventType: 'themeChanged' | 'viewportChanged' | 'mainButtonClicked' | 'backButtonClicked' | 'settingsButtonClicked' | 'invoiceClosed', eventHandler: () => void) => void;
          offEvent: (eventType: 'themeChanged' | 'viewportChanged' | 'mainButtonClicked' | 'backButtonClicked' | 'settingsButtonClicked' | 'invoiceClosed', eventHandler: () => void) => void;
          sendData: (data: string) => void;
        };
      };
    }
  }
  
export {};
  
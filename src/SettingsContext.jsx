import { createContext, useContext, useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { WHATSAPP_LINK as DEFAULT_WHATSAPP_LINK } from '../lib/constants';

const SettingsContext = createContext({
  whatsapp_link: DEFAULT_WHATSAPP_LINK,
  loaded: false
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    whatsapp_link: DEFAULT_WHATSAPP_LINK,
    loaded: false
  });

  useEffect(() => {
    let alive = true;
    apiCall('getSettings')
      .then((s) => {
        if (!alive) return;
        setSettings({
          whatsapp_link: (s && s.whatsapp_link) ? s.whatsapp_link : DEFAULT_WHATSAPP_LINK,
          loaded: true
        });
      })
      .catch(() => {
        if (!alive) return;
        setSettings((prev) => ({ ...prev, loaded: true }));
      });
    return () => { alive = false; };
  }, []);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}

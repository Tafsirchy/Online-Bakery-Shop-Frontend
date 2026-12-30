'use client';

import { useEffect, useState } from 'react';
import axios from '@/lib/axios';
import { SITE_DEFAULTS } from './siteConfig';

let cachedSettings = null;
let inflightPromise = null;

export function useStoreSettings() {
  const [settings, setSettings] = useState(cachedSettings || SITE_DEFAULTS);

  useEffect(() => {
    if (cachedSettings) {
      return;
    }

    if (!inflightPromise) {
      inflightPromise = axios
        .get('/settings')
        .then((res) => {
          const merged = {
            ...SITE_DEFAULTS,
            ...(res.data?.data || {}),
            socialLinks: {
              ...SITE_DEFAULTS.socialLinks,
              ...(res.data?.data?.socialLinks || {}),
            },
          };
          cachedSettings = merged;
          return merged;
        })
        .catch(() => SITE_DEFAULTS)
        .finally(() => {
          inflightPromise = null;
        });
    }

    let active = true;
    inflightPromise.then((data) => {
      if (active) setSettings(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return settings;
}

export function invalidateStoreSettingsCache() {
  cachedSettings = null;
}

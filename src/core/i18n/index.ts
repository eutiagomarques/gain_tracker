import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { ptBR } from './locales/pt-BR';

/** The product ships in pt-BR only. Another language is one more resource here. */
void i18next.use(initReactI18next).init({
  lng: 'pt-BR',
  resources: { 'pt-BR': { translation: ptBR } },
  interpolation: { escapeValue: false },
  // Bundled resources: synchronous init avoids a first frame without text.
  initAsync: false,
});

export { useTranslation } from 'react-i18next';

import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { ptBR } from './pt-br';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof ptBR };
  }
}

// Resources are bundled, so this finishes synchronously, before the first render.
void i18next.use(initReactI18next).init({
  lng: 'pt-BR',
  fallbackLng: 'pt-BR',
  initAsync: false,
  resources: { 'pt-BR': { translation: ptBR } },
  interpolation: { escapeValue: false },
});

export { useTranslation } from 'react-i18next';

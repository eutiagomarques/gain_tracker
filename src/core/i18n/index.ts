import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { ptBR } from './locales/pt-BR';

/** O produto existe só em pt-BR. Outro idioma entra como mais um recurso aqui. */
void i18next.use(initReactI18next).init({
  lng: 'pt-BR',
  resources: { 'pt-BR': { translation: ptBR } },
  interpolation: { escapeValue: false },
  // Recursos locais: iniciar de forma síncrona evita uma primeira tela sem texto.
  initAsync: false,
});

export { useTranslation } from 'react-i18next';

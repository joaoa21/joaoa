// Idiomas do site além do português. Idioma novo: crie a pasta com common.mjs e pages/, os
// endereços em urls.mjs e acrescente-o aqui e no seletor (switch.mjs).
import * as en from './en/common.mjs';
import * as es from './es/common.mjs';

export const LANGS = {
  en: { ...en, nome: 'inglês', ogLocale: 'en_US', ogAlternates: ['pt_BR'] },
  // es_LA: o "espanhol da América Latina" do Open Graph (es_419 não está na lista do Facebook)
  es: { ...es, nome: 'espanhol', ogLocale: 'es_LA', ogAlternates: ['pt_BR', 'en_US'] },
};

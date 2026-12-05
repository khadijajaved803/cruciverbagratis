// Hidden-word lists for the crucipuzzle game, grouped by theme.
// All words are uppercase, no accents, 3-10 letters.

export interface WordTheme {
  id: string;
  label: string;
  words: string[];
}

export const WORD_THEMES: WordTheme[] = [
  {
    id: 'animali',
    label: 'Animali',
    words: [
      'CANE', 'GATTO', 'LEONE', 'LUPO', 'ORSO', 'TOPO', 'APE', 'PESCE',
      'CAVALLO', 'CONIGLIO', 'BALENA', 'MUCCA', 'PECORA', 'GALLO', 'ANATRA',
      'VOLPE', 'CERVO', 'RANA', 'FARFALLA', 'LUMACA',
    ],
  },
  {
    id: 'cibo',
    label: 'Cibo',
    words: [
      'MELA', 'PANE', 'LATTE', 'MIELE', 'RISO', 'UOVO', 'PIZZA', 'PASTA',
      'FORMAGGIO', 'MINESTRA', 'CAROTA', 'PATATA', 'BANANA', 'ARANCIA',
      'GELATO', 'TORTA', 'SALE', 'ZUCCHERO', 'BURRO', 'CAFFE',
    ],
  },
  {
    id: 'natura',
    label: 'Natura',
    words: [
      'MARE', 'MONTE', 'FIUME', 'BOSCO', 'FIORE', 'ERBA', 'NEVE', 'SOLE',
      'LUNA', 'STELLA', 'NUVOLA', 'PIOGGIA', 'ALBERO', 'FOGLIA', 'SASSO',
      'SPIAGGIA', 'DESERTO', 'VULCANO', 'LAGO', 'CIELO',
    ],
  },
  {
    id: 'scuola',
    label: 'Scuola e casa',
    words: [
      'LIBRO', 'MATITA', 'PENNA', 'SCUOLA', 'MAESTRA', 'BANCO', 'QUADERNO',
      'CASA', 'TAVOLO', 'SEDIA', 'LETTO', 'PORTA', 'FINESTRA', 'CUCINA',
      'BAGNO', 'GIARDINO', 'CHIAVE', 'OROLOGIO', 'TELEFONO', 'COMPUTER',
    ],
  },
];

// Test del link condiviso: codifica e decodifica devono dare lo stesso
// cruciverba, e il link di 30 parole deve restare corto.
// Uso: npx tsx scripts/test-share.ts
import {
  encodeSharedPuzzle,
  decodeSharedPuzzle,
  buildShareUrl,
  validateSharedPuzzle,
  encodePositions,
  decodePositions,
  type SharedPuzzleData,
} from '../src/lib/sharePuzzle';

let passed = 0;
let failed = 0;
function check(name: string, condition: boolean, extra = '') {
  if (condition) {
    passed++;
    console.log(`  OK ${name}`);
  } else {
    failed++;
    console.log(`  NO ${name} ${extra}`);
  }
}

// 30 parole con definizioni lunghe (il caso peggiore per la lunghezza).
const WORDS30: [string, string][] = [
  ['SOLE', 'La stella che illumina il giorno e scalda la terra con i suoi raggi'],
  ['LUNA', 'Il satellite della Terra che si vede di notte e cambia forma ogni mese'],
  ['MARE', 'La grande distesa di acqua salata che bagna le spiagge e le coste'],
  ['MONTE', 'Un rilievo alto del terreno, più alto di una collina e con la cima'],
  ['FIUME', 'Un corso di acqua dolce che scorre dalla sorgente fino alla foce'],
  ['BOSCO', 'Un luogo pieno di alberi, dove vivono molti animali e si respira aria buona'],
  ['PIZZA', 'Il piatto italiano con pomodoro e mozzarella, cotto nel forno a legna'],
  ['PASTA', 'Il cibo italiano per eccellenza, da condire con sugo o con burro e salvia'],
  ['LIBRO', 'Un insieme di pagine con una storia, da leggere per imparare o sognare'],
  ['SCUOLA', 'Il luogo dove i bambini vanno ogni mattina per imparare a leggere e contare'],
  ['CASA', 'Il posto dove si vive con la famiglia, con stanze, porte e finestre'],
  ['TRENO', 'Un mezzo di trasporto che viaggia sui binari e ferma in ogni stazione'],
  ['AEREO', 'Un mezzo che vola nel cielo e porta le persone lontano in poche ore'],
  ['BANCA', 'Il luogo dove si tengono i soldi e si chiede un prestito quando serve'],
  ['MEDICO', 'La persona che cura chi sta male e visita i pazienti in ambulatorio'],
  ['MAESTRO', 'Chi insegna a scuola e spiega le cose con pazienza ogni giorno'],
  ['GIARDINO', 'Uno spazio verde con piante e fiori, dove si gioca e si sta all aperto'],
  ['STRADA', 'La via su cui camminano le persone e passano le macchine e i pullman'],
  ['PONTE', 'La costruzione che attraversa un fiume e unisce le due sponde lontane'],
  ['CASTELLO', 'Un grande edificio antico con torri e mura, dove vivevano re e regine'],
  ['MERCATO', 'Il luogo con le bancarelle dove si comprano frutta, verdura e formaggi'],
  ['TEATRO', 'Il posto con il palcoscenico dove gli attori recitano e il pubblico guarda'],
  ['MUSEO', 'Il luogo dove si conservano opere d arte e oggetti antichi da visitare'],
  ['FESTA', 'Un giorno di gioia con musica, balli e dolci da condividere con gli amici'],
  ['VIAGGIO', 'Un percorso lontano da casa, per vedere posti nuovi e conoscere persone'],
  ['AMICO', 'Una persona cara con cui si gioca, si ride e si condividono i segreti'],
  ['FAMIGLIA', 'Le persone con cui si vive, genitori e fratelli, che si vogliono bene'],
  ['STELLA', 'Un punto luminoso nel cielo notturno, lontano anni luce dalla Terra'],
  ['NUVOLE', 'Le masse bianche nel cielo che portano pioggia e ombra nelle giornate calde'],
  ['ARCOBALENO', 'I colori nel cielo dopo la pioggia, dal rosso al viola in un grande arco'],
];
const big: SharedPuzzleData = {
  t: 'Cruciverba grande di prova con trenta parole e definizioni lunghe',
  s: 21,
  w: WORDS30,
  h: 'VACANZE',
};

console.log('Codifica e decodifica (30 parole, definizioni lunghe)');
const payload = encodeSharedPuzzle(big);
const url = buildShareUrl(payload);
console.log(`  link di ${url.length} caratteri (definizioni lunghe, caso peggiore)`);
check('link di 30 parole con definizioni lunghe sotto 2000 caratteri', url.length < 2000, `lunghezza ${url.length}`);
const back = decodeSharedPuzzle(payload);
check('decodifica identica all originale', JSON.stringify(back) === JSON.stringify(big), JSON.stringify(back)?.slice(0, 120));
check('validazione accetta il cruciverba', validateSharedPuzzle(back) === true);

// 30 parole con definizioni corte e realistiche (il caso normale:
// le definizioni degli utenti sono di solito 20-30 caratteri).
const shortClues: [string, string][] = WORDS30.map(([a, c]) => [a, c.split(',')[0].slice(0, 30)] as [string, string]);
const typical: SharedPuzzleData = { t: 'Cruciverba di prova', s: 21, w: shortClues, h: 'VACANZE' };
const typicalUrl = buildShareUrl(encodeSharedPuzzle(typical));
console.log(`  link di ${typicalUrl.length} caratteri (definizioni corte, caso normale)`);
check('link di 30 parole con definizioni corte sotto 1000 caratteri', typicalUrl.length < 1000, `lunghezza ${typicalUrl.length}`);
check('decodifica identica (definizioni corte)', JSON.stringify(decodeSharedPuzzle(encodeSharedPuzzle(typical))) === JSON.stringify(typical));

// Esempio piccolo (come quello del creatore).
const small: SharedPuzzleData = {
  t: 'Cruciverba di laurea',
  s: 15,
  w: [
    ['TESI', 'Il documento più salvato del computer'],
    ['RELATORE', 'Chi segue la tesi'],
    ['PIZZA', 'Con pomodoro e mozzarella'],
    ['CAFFE', 'La bevanda scura delle lunghe notti di studio'],
    ['TRENO', 'Viaggia sui binari'],
    ['AULA', 'Quella giusta era al piano di sopra'],
  ],
  h: 'LAUREATO',
};
const smallUrl = buildShareUrl(encodeSharedPuzzle(small));
console.log(`  link di esempio: ${smallUrl.length} caratteri`);
check('esempio: decodifica identica', JSON.stringify(decodeSharedPuzzle(encodeSharedPuzzle(small))) === JSON.stringify(small));
console.log(`  link di esempio: ${smallUrl}`);

console.log('Link rotti rifiutati');
check('stringa vuota -> null', decodeSharedPuzzle('') === null);
check('testo a caso -> null', decodeSharedPuzzle('non-un-link-valido!!!') === null);
check('payload troncato -> null', decodeSharedPuzzle(payload.slice(0, Math.floor(payload.length / 2))) === null);
check('payload con un carattere cambiato -> null', decodeSharedPuzzle(`A${payload.slice(1)}`) === null);
check('payload troppo lungo -> null', decodeSharedPuzzle('A'.repeat(10001)) === null);

console.log('Validazione rifiuta i formati sbagliati');
check('una sola parola -> falso', validateSharedPuzzle({ t: 'X', s: 15, w: [['PIZZA', 'C']], h: '' }) === false);
check('31 parole -> falso', validateSharedPuzzle({ t: 'X', s: 15, w: Array.from({ length: 31 }, (_, i) => [`P${i}`, 'C'] as [string, string]), h: '' }) === false);
check('risposta minuscola -> falso', validateSharedPuzzle({ t: 'X', s: 15, w: [['Pizza', 'C'], ['TRENO', 'C']], h: '' }) === false);
check('definizione con tag -> falso', validateSharedPuzzle({ t: 'X', s: 15, w: [['PIZZA', 'C<script>'], ['TRENO', 'C']], h: '' }) === false);
check('dimensione 13 -> falso', validateSharedPuzzle({ t: 'X', s: 13, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '' }) === false);
check('titolo vuoto -> falso', validateSharedPuzzle({ t: ' ', s: 15, w: [['PIZZA', 'C'], ['TRENO', 'C']], h: '' }) === false);

// Le posizioni: le stesse 30 parole con riga, colonna e direzione, in una
// stringa corta di 2 caratteri per parola.
console.log('Link con posizioni (30 parole)');
const WORDS30_META = WORDS30.map(([,], i) =>
  i % 2 === 0
    ? { row: i % 21, col: (i * 2) % 10, direction: 'across' as const }
    : { row: (i * 2) % 10, col: i % 21, direction: 'down' as const },
);
const bigPos: SharedPuzzleData = { t: big.t, s: 21, w: WORDS30, h: 'VACANZE', p: encodePositions(WORDS30_META) };
const bigPosUrl = buildShareUrl(encodeSharedPuzzle(bigPos));
console.log(`  link con posizioni di ${bigPosUrl.length} caratteri (definizioni lunghe, caso peggiore)`);
check('link di 30 parole con posizioni e definizioni lunghe sotto 2000 caratteri', bigPosUrl.length < 2000, `lunghezza ${bigPosUrl.length}`);
check('decodifica con posizioni identica', JSON.stringify(decodeSharedPuzzle(encodeSharedPuzzle(bigPos))) === JSON.stringify(bigPos));
const typicalPos: SharedPuzzleData = { t: 'Cruciverba di prova', s: 21, w: shortClues, h: 'VACANZE', p: encodePositions(WORDS30_META) };
const typicalPosUrl = buildShareUrl(encodeSharedPuzzle(typicalPos));
console.log(`  link con posizioni di ${typicalPosUrl.length} caratteri (definizioni corte, caso normale)`);
check('link di 30 parole con posizioni e definizioni corte sotto 1100 caratteri', typicalPosUrl.length < 1100, `lunghezza ${typicalPosUrl.length}`);
check('decodifica con posizioni identica (definizioni corte)', JSON.stringify(decodeSharedPuzzle(encodeSharedPuzzle(typicalPos))) === JSON.stringify(typicalPos));
check('le posizioni si decodificano', JSON.stringify(decodePositions(bigPos)) === JSON.stringify(WORDS30_META));
check('senza posizioni -> null', decodePositions(big) === null);

console.log('Validazione delle posizioni');
const pos2 = (w: [string, string][], p?: string) => ({ t: 'X', s: 15, w, h: '', p });
const twoWords: [string, string][] = [['PIZZA', 'C'], ['TRENO', 'C']];
check('posizioni valide', validateSharedPuzzle(pos2(twoWords, encodePositions([{ row: 7, col: 5, direction: 'across' }, { row: 2, col: 3, direction: 'down' }]))) === true);
check('stringa troppo corta -> falso', validateSharedPuzzle(pos2(twoWords, 'ab')) === false);
check('stringa troppo lunga -> falso', validateSharedPuzzle(pos2(twoWords, 'abcdef')) === false);
check('carattere fuori alfabeto -> falso', validateSharedPuzzle(pos2(twoWords, 'a!cd')) === false);
check('riga fuori griglia -> falso', validateSharedPuzzle(pos2(twoWords, encodePositions([{ row: 15, col: 5, direction: 'across' }, { row: 2, col: 3, direction: 'down' }]))) === false);
check('parola che non entra -> falso', validateSharedPuzzle(pos2(twoWords, encodePositions([{ row: 7, col: 12, direction: 'across' }, { row: 2, col: 3, direction: 'down' }]))) === false);
check('senza posizioni è valido (link vecchio)', validateSharedPuzzle(pos2(twoWords)) === true);

console.log(`\n${passed} superati, ${failed} falliti`);
process.exit(failed === 0 ? 0 : 1);

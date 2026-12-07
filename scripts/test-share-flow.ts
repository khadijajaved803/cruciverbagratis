// Test end-to-end del flusso condiviso: creatore -> link -> pagina di gioco.
// La griglia che si apre dal link deve essere IDENTICA a quella del creatore:
// stesse righe, stesse posizioni, stessi numeri, stessa parola nascosta.
// E i link vecchi (parole senza posizione) devono funzionare ancora.
// Uso: npx tsx scripts/test-share-flow.ts
import { buildPuzzle, buildPuzzleFromPositions, parseWordList } from '../src/lib/crosswordBuilder';
import {
  encodeSharedPuzzle,
  decodeSharedPuzzle,
  buildShareUrl,
  hasPositions,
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

const TEXT = [
  'TESI: Il documento più salvato del computer',
  'RELATORE: Chi segue la tesi',
  'PIZZA: Con pomodoro e mozzarella',
  'CAFFE: La bevanda scura delle lunghe notti di studio',
  'TRENO: Viaggia sui binari',
  'AULA: Quella giusta era al piano di sopra',
].join('\n');

console.log('Creatore -> link con posizioni -> gioco');
const { entries } = parseWordList(TEXT);
check('6 parole lette dalla lista', entries.length === 6, String(entries.length));
const built = buildPuzzle(entries, 15, 'LAUREATO');
check('il creatore costruisce il cruciverba', built !== null);
if (built) {
  // Come fa ora il creatore: le parole con le posizioni esatte, in una
  // stringa corta di 2 caratteri per parola.
  const data: SharedPuzzleData = {
    t: 'Cruciverba di laurea',
    s: built.puzzle.size,
    w: built.puzzle.words.map((w) => [w.answer, w.clue] as [string, string]),
    h: 'LAUREATO',
    p: encodePositions(built.puzzle.words),
  };
  const url = buildShareUrl(encodeSharedPuzzle(data));
  console.log(`  link di ${url.length} caratteri`);
  const payload = url.split('#p=')[1];
  const back = decodeSharedPuzzle(payload);
  check('il link si decodifica', back !== null);
  check('il link ha le posizioni', back !== null && hasPositions(back));
  if (back && hasPositions(back)) {
    // La pagina di gioco ricostruisce la griglia dalle posizioni.
    const positions = decodePositions(back);
    check('le posizioni si decodificano', positions !== null);
    if (positions) {
      const rebuilt = buildPuzzleFromPositions(
        back.w.map(([answer, clue], i) => ({
          answer,
          clue,
          row: positions[i].row,
          col: positions[i].col,
          dir: positions[i].direction === 'across' ? 0 : 1,
        })),
        back.s,
        back.h,
      );
      check('la pagina di gioco ricostruisce il cruciverba', rebuilt !== null);
      if (rebuilt) {
        check(
          'la griglia ricostruita è identica a quella del creatore',
          JSON.stringify(rebuilt.puzzle.grid) === JSON.stringify(built.puzzle.grid),
          `creatore ${JSON.stringify(built.puzzle.grid)} ricostruita ${JSON.stringify(rebuilt.puzzle.grid)}`,
        );
        check(
          'le parole hanno le stesse posizioni e gli stessi numeri',
          JSON.stringify(rebuilt.puzzle.words) === JSON.stringify(built.puzzle.words),
          `creatore ${JSON.stringify(built.puzzle.words)} ricostruite ${JSON.stringify(rebuilt.puzzle.words)}`,
        );
        check(
          'la parola nascosta è nelle stesse caselle',
          JSON.stringify(rebuilt.hiddenCells) === JSON.stringify(built.hiddenCells),
          `creatore ${JSON.stringify(built.hiddenCells)} ricostruite ${JSON.stringify(rebuilt.hiddenCells)}`,
        );
        check('nessuna parola non inserita', rebuilt.unplaced.length === 0, `non inserite ${rebuilt.unplaced.length}`);
        // La stessa griglia si ritrova anche con le parole in ordine diverso.
        const shuffled = buildPuzzleFromPositions(
          [...back.w]
            .reverse()
            .map(([answer, clue], j) => {
              const pos = positions[back.w.length - 1 - j];
              return { answer, clue, row: pos.row, col: pos.col, dir: pos.direction === 'across' ? 0 : 1 };
            }),
          back.s,
          back.h,
        );
        check(
          'l ordine delle parole nel link non cambia la griglia',
          shuffled !== null && JSON.stringify(shuffled.puzzle.grid) === JSON.stringify(built.puzzle.grid),
        );
      }
    }
  }
}

console.log('Link vecchio (senza posizioni) funziona ancora');
const oldData: SharedPuzzleData = {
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
const oldBack = decodeSharedPuzzle(encodeSharedPuzzle(oldData));
check('il link vecchio si decodifica', oldBack !== null);
check('il link vecchio non ha posizioni', oldBack !== null && !hasPositions(oldBack));
if (oldBack && !hasPositions(oldBack)) {
  const rebuiltOld = buildPuzzle(
    oldBack.w.map(([answer, clue]) => ({ answer, clue })),
    oldBack.s,
    oldBack.h,
  );
  check('la pagina di gioco ricostruisce il cruciverba vecchio', rebuiltOld !== null);
  if (rebuiltOld) {
    const original = new Set(built?.puzzle.words.map((w) => w.answer) ?? []);
    const again = new Set(rebuiltOld.puzzle.words.map((w) => w.answer));
    check('le parole ricostruite sono le stesse', [...original].every((a) => again.has(a)));
    check('la parola nascosta si ritrova', rebuiltOld.hiddenCells.length > 0, `celle ${rebuiltOld.hiddenCells.length}`);
  }
}

console.log('Posizioni rotte rifiutate');
if (built) {
  const pos = built.puzzle.words.map((w) => ({
    answer: w.answer,
    clue: w.clue,
    row: w.row,
    col: w.col,
    dir: w.direction === 'across' ? 0 : 1,
  }));
  // Una lettera diversa su un incrocio: la ricostruzione deve fallire.
  const clash = pos.map((p) => ({ ...p }));
  clash[0] = { ...clash[0], answer: clash[0].answer.slice(0, -1) + (clash[0].answer.slice(-1) === 'A' ? 'B' : 'A') };
  check('lettera che non combacia -> null', buildPuzzleFromPositions(clash, 15, '') === null);
  // Una parola fuori griglia.
  const outside = pos.map((p) => ({ ...p }));
  outside[0] = { ...outside[0], row: 14, col: 14 };
  check('parola fuori griglia -> null', buildPuzzleFromPositions(outside, 15, '') === null);
  // Due parole uguali.
  const dup = pos.map((p) => ({ ...p }));
  dup[1] = { ...dup[1], answer: dup[0].answer };
  check('parola duplicata -> null', buildPuzzleFromPositions(dup, 15, '') === null);
}

console.log(`\n${passed} superati, ${failed} falliti`);
process.exit(failed === 0 ? 0 : 1);

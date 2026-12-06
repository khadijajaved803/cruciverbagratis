// Test end-to-end del flusso condiviso: creatore -> link -> pagina di gioco.
// Uso: npx tsx scripts/test-share-flow.ts
import { buildPuzzle, parseWordList } from '../src/lib/crosswordBuilder';
import {
  encodeSharedPuzzle,
  decodeSharedPuzzle,
  buildShareUrl,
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

console.log('Creatore -> link -> gioco');
const { entries } = parseWordList(TEXT);
check('6 parole lette dalla lista', entries.length === 6, String(entries.length));
const built = buildPuzzle(entries, 15, 'LAUREATO');
check('il creatore costruisce il cruciverba', built !== null);
if (built) {
  const data: SharedPuzzleData = {
    t: 'Cruciverba di laurea',
    s: built.puzzle.size,
    w: built.puzzle.words.map((w) => [w.answer, w.clue] as [string, string]),
    h: 'LAUREATO',
  };
  const url = buildShareUrl(encodeSharedPuzzle(data));
  console.log(`  link di ${url.length} caratteri`);
  const payload = url.split('#p=')[1];
  const back = decodeSharedPuzzle(payload);
  check('il link si decodifica', back !== null);
  if (back) {
    // La pagina di gioco ricostruisce la griglia dalle parole del link.
    const rebuilt = buildPuzzle(
      back.w.map(([answer, clue]) => ({ answer, clue })),
      back.s,
      back.h,
    );
    check('la pagina di gioco ricostruisce il cruciverba', rebuilt !== null);
    if (rebuilt) {
      const original = new Set(built.puzzle.words.map((w) => w.answer));
      const again = new Set(rebuilt.puzzle.words.map((w) => w.answer));
      const same = [...original].every((a) => again.has(a));
      check('le parole ricostruite sono le stesse', same, `originarie ${[...original].join(',')} ricostruite ${[...again].join(',')}`);
      check('la parola nascosta si ritrova', rebuilt.hiddenCells.length > 0, `celle ${rebuilt.hiddenCells.length}`);
      // La griglia ricostruita è una griglia valida (ogni parola è una riga).
      const gridOk = rebuilt.puzzle.words.every((w) => {
        for (let i = 0; i < w.answer.length; i++) {
          const r = w.direction === 'across' ? w.row : w.row + i;
          const c = w.direction === 'across' ? w.col + i : w.col;
          if (rebuilt.puzzle.grid[r][c] !== w.answer[i]) return false;
        }
        return true;
      });
      check('la griglia ricostruita contiene tutte le parole', gridOk);
    }
  }
}

console.log(`\n${passed} superati, ${failed} falliti`);
process.exit(failed === 0 ? 0 : 1);

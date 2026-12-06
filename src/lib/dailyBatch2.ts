// Scelta del giorno per i giochi del secondo lotto (catena di parole,
// cinque indizi, quattro gruppi): la data è il seme, così tutti vedono lo
// stesso gioco nello stesso giorno e domani il gioco è diverso. Le liste si
// leggono in modo generico, quindi aggiungere set non richiede modifiche qui.

import { CATENA_CHAINS, type CatenaChain } from '../data/catenaChains';
import { CINQUE_INDIZI_SETS, type CinqueIndiziSet } from '../data/cinqueIndiziSets';
import { QUATTRO_GRUPPI_SETS, type QuattroGruppiSet } from '../data/quattroGruppiSets';
import { dateSeed, seededShuffle, todayStr } from './dailyGame';
import { mulberry32 } from './wordSearch';

/** Maiuscole senza accenti, solo lettere: gli accenti non contano. */
export function normalizeWord(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

/** Indice che ruota con il giorno dell'anno: giorni consecutivi danno
 *  sempre set diversi e in 60 (o 70) giorni si passa per tutti i set. */
function dayIndex(date: Date, len: number, salt: string): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start.getTime()) / 86400000);
  // Ogni gioco parte da un punto diverso della rotazione, così i tre
  // giochi non mostrano sempre il set con lo stesso numero.
  const offset = dateSeed('offset', salt) % len;
  return (((doy + offset) % len) + len) % len;
}

/** La catena del giorno: una delle 60, in rotazione con il giorno. */
export function pickDailyChain(date: Date): CatenaChain {
  return CATENA_CHAINS[dayIndex(date, CATENA_CHAINS.length, 'catena')];
}

/** Il set di cinque indizi del giorno: uno dei 60, in rotazione. */
export function pickDailyIndiziSet(date: Date): CinqueIndiziSet {
  return CINQUE_INDIZI_SETS[dayIndex(date, CINQUE_INDIZI_SETS.length, 'cinque-indizi')];
}

/**
 * Il set di quattro gruppi del giorno: uno dei 70, in rotazione con il
 * giorno, con le 16 parole mescolate con il seme della data, così la
 * griglia è uguale per tutti nello stesso giorno.
 */
export function pickDailyGruppiSet(date: Date): { set: QuattroGruppiSet; words: string[] } {
  const set = QUATTRO_GRUPPI_SETS[dayIndex(date, QUATTRO_GRUPPI_SETS.length, 'quattro-gruppi')];
  const rng = mulberry32(dateSeed(todayStr(date), 'quattro-gruppi'));
  const words = seededShuffle(
    set.groups.flatMap((g) => g.words),
    rng,
  );
  return { set, words };
}

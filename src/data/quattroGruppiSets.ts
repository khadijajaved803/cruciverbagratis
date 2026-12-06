// Quattro gruppi: ogni set ha 4 gruppi di 4 parole. `difficulty` 1 = giallo
// (il più facile), 4 = viola (il più difficile), uno per gruppo. `trap` è
// una parola di ogni gruppo: le 4 parole della trappola sembrano un gruppo
// ma non lo sono. Per aggiungere set: appendere una riga a
// QUATTRO_GRUPPI_SETS, nient'altro.
export interface QuattroGruppiGroup {
  /** Il nome del gruppo, cioè il legame (es. "Frutti", "Cose che si aprono"). */
  name: string;
  /** Esattamente 4 parole. */
  words: string[];
  /** Difficoltà 1 (giallo, facile) - 4 (viola, difficile), una per gruppo. */
  difficulty: number;
  /** Una delle 4 parole, quella che fa parte della trappola. */
  trap: string;
}

export interface QuattroGruppiSet {
  groups: QuattroGruppiGroup[];
  /** Il nome che la trappola sembra avere (rivelato alla fine). */
  trapName: string;
}

export const QUATTRO_GRUPPI_SETS: QuattroGruppiSet[] = [
  { trapName: 'Dopo "porta"', groups: [
    { name: 'Cose di carta', words: ['FOGLIO', 'LIBRO', 'GIORNALE', 'QUADERNO'], difficulty: 1, trap: 'FOGLIO' },
    { name: 'Cose in borsa', words: ['CHIAVI', 'TELEFONO', 'OCCHIALI', 'FAZZOLETTO'], difficulty: 2, trap: 'CHIAVI' },
    { name: 'Cose per la pioggia', words: ['OMBRELLO', 'IMPERMEABILE', 'STIVALI', 'CAPPUCCIO'], difficulty: 3, trap: 'OMBRELLO' },
    { name: 'Cose che si spediscono', words: ['LETTERE', 'PACCO', 'CARTOLINA', 'RACCOMANDATA'], difficulty: 4, trap: 'LETTERE' },
  ] },
  { trapName: 'Dopo "alto"', groups: [
    { name: 'Luoghi dove si nuota', words: ['MARE', 'LAGO', 'FIUME', 'PISCINA'], difficulty: 1, trap: 'MARE' },
    { name: 'Cose in cucina', words: ['FORNO', 'FRIGO', 'FORNELLO', 'LAVELLO'], difficulty: 2, trap: 'FORNO' },
    { name: 'Cose che fanno rumore', words: ['PARLANTE', 'CAMPANELLO', 'SIRENA', 'CLACSON'], difficulty: 3, trap: 'PARLANTE' },
    { name: 'Arte', words: ['RILIEVO', 'AFFRESCO', 'MOSAICO', 'SCULTURA'], difficulty: 4, trap: 'RILIEVO' },
  ] },
  { trapName: 'Dopo "mezzo"', groups: [
    { name: 'Forme', words: ['CERCHIO', 'QUADRATO', 'TRIANGOLO', 'TONDO'], difficulty: 1, trap: 'TONDO' },
    { name: 'Parti del corpo', words: ['TESTA', 'BRACCIO', 'GAMBA', 'BUSTO'], difficulty: 2, trap: 'BUSTO' },
    { name: 'Momenti della giornata', words: ['MATTINA', 'POMERIGGIO', 'SERA', 'GIORNO'], difficulty: 3, trap: 'GIORNO' },
    { name: 'Cose della notte', words: ['LUNA', 'STELLE', 'SILENZIO', 'NOTTE'], difficulty: 4, trap: 'NOTTE' },
  ] },
  { trapName: 'Dopo "acqua"', groups: [
    { name: 'Figure religiose', words: ['SANTA', 'PRETE', 'SUORA', 'FRATE'], difficulty: 1, trap: 'SANTA' },
    { name: 'Luoghi di mare', words: ['SPIAGGIA', 'PORTO', 'MARINA', 'MOLO'], difficulty: 2, trap: 'MARINA' },
    { name: 'Piante', words: ['VITE', 'ROSA', 'ULIVO', 'CIPRESSO'], difficulty: 3, trap: 'VITE' },
    { name: 'Come è una persona', words: ['FORTE', 'GENTILE', 'TIMIDO', 'ALLEGRO'], difficulty: 4, trap: 'FORTE' },
  ] },
  { trapName: 'Dopo "ferro"', groups: [
    { name: 'Animali da fattoria', words: ['CAVALLO', 'MUCCA', 'PECORA', 'GALLINA'], difficulty: 1, trap: 'CAVALLO' },
    { name: 'Cose in città', words: ['VIA', 'PIAZZA', 'VICOLO', 'STRADA'], difficulty: 2, trap: 'VIA' },
    { name: 'Lavori di casa', words: ['STIRO', 'BUCATO', 'PULIZIE', 'SPESA'], difficulty: 3, trap: 'STIRO' },
    { name: 'Preparazioni in cucina', words: ['BATTUTO', 'SOFFRITTO', 'BRODO', 'MARINATA'], difficulty: 4, trap: 'BATTUTO' },
  ] },
  { trapName: 'Dopo "capo"', groups: [
    { name: 'Cose a tavola', words: ['TAVOLA', 'PIATTO', 'BICCHIERE', 'TOVAGLIA'], difficulty: 1, trap: 'TAVOLA' },
    { name: 'Luoghi di viaggio', words: ['STAZIONE', 'AEROPORTO', 'PORTO', 'FERMATA'], difficulty: 2, trap: 'STAZIONE' },
    { name: 'Forme e linee', words: ['LINEA', 'CURVA', 'CERCHIO', 'RETTA'], difficulty: 3, trap: 'LINEA' },
    { name: 'Attività', words: ['LAVORO', 'STUDIO', 'SPORT', 'LETTURA'], difficulty: 4, trap: 'LAVORO' },
  ] },
  { trapName: 'Dopo "buon"', groups: [
    { name: 'Feste', words: ['NATALE', 'PASQUA', 'CAPODANNO', 'CARNEVALE'], difficulty: 1, trap: 'NATALE' },
    { name: 'Unità di tempo', words: ['ANNO', 'MESE', 'SETTIMANA', 'GIORNO'], difficulty: 2, trap: 'ANNO' },
    { name: 'Momenti del giorno', words: ['MATTINA', 'POMERIGGIO', 'SERA', 'MEZZOGIORNO'], difficulty: 3, trap: 'SERA' },
    { name: 'Cose della notte', words: ['NOTTE', 'LUNA', 'SONNO', 'SOGNO'], difficulty: 4, trap: 'NOTTE' },
  ] },
  { trapName: 'Dopo "gran"', groups: [
    { name: 'Lingue', words: ['TURCO', 'ITALIANO', 'FRANCESE', 'SPAGNOLO'], difficulty: 1, trap: 'TURCO' },
    { name: 'Cose che si vincono', words: ['PREMIO', 'COPPA', 'MEDAGLIA', 'TROFEO'], difficulty: 2, trap: 'PREMIO' },
    { name: 'Edifici pubblici', words: ['CASINO', 'TEATRO', 'CINEMA', 'MUSEO'], difficulty: 3, trap: 'CASINO' },
    { name: 'Parti di un contenitore', words: ['FONDO', 'COPERCHIO', 'MANICO', 'BORDO'], difficulty: 4, trap: 'FONDO' },
  ] },
  { trapName: 'Dopo "lungo"', groups: [
    { name: 'Cose che scorrono', words: ['FIUME', 'TORRENTE', 'RUSCELLO', 'CANALE'], difficulty: 1, trap: 'FIUME' },
    { name: 'Cose con la sabbia', words: ['MARE', 'SPIAGGIA', 'OMBRELLONE', 'SECCHIELLO'], difficulty: 2, trap: 'MARE' },
    { name: 'Luoghi di vacanza', words: ['LAGO', 'MONTAGNA', 'CAMPAGNA', 'COLLINA'], difficulty: 3, trap: 'LAGO' },
    { name: 'Cose del cinema', words: ['METRAGGIO', 'REGIA', 'COPIONE', 'MONTAGGIO'], difficulty: 4, trap: 'METRAGGIO' },
  ] },
  { trapName: 'Dopo "retro"', groups: [
    { name: 'Negozi', words: ['BOTTEGA', 'PANETTERIA', 'MACELLERIA', 'FARMACIA'], difficulty: 1, trap: 'BOTTEGA' },
    { name: 'Cose del teatro', words: ['SCENA', 'PALCO', 'SIPARIO', 'PLATEA'], difficulty: 2, trap: 'SCENA' },
    { name: 'Mestieri di sicurezza', words: ['GUARDIA', 'POLIZIOTTO', 'VIGILE', 'CARABINIERE'], difficulty: 3, trap: 'GUARDIA' },
    { name: 'Cose militari', words: ['MARCIA', 'PARATA', 'CORTEO', 'SFILATA'], difficulty: 4, trap: 'MARCIA' },
  ] },
  { trapName: 'Dopo "anti"', groups: [
    { name: 'Pasti della giornata', words: ['PASTO', 'COLAZIONE', 'PRANZO', 'CENA'], difficulty: 1, trap: 'PASTO' },
    { name: 'Tempo atmosferico', words: ['GRANDINE', 'PIOGGIA', 'NEVE', 'VENTO'], difficulty: 2, trap: 'GRANDINE' },
    { name: 'Emergenze', words: ['INCENDIO', 'ALLUVIONE', 'TERREMOTO', 'INCIDENTE'], difficulty: 3, trap: 'INCENDIO' },
    { name: 'Reati', words: ['FURTO', 'RAPINA', 'TRUFFA', 'OMICIDIO'], difficulty: 4, trap: 'FURTO' },
  ] },
  { trapName: 'Dopo "auto"', groups: [
    { name: 'Luoghi dove si impara', words: ['SCUOLA', 'UNIVERSITA', 'BIBLIOTECA', 'CORSO'], difficulty: 1, trap: 'SCUOLA' },
    { name: 'Cose del calcio', words: ['GOL', 'RIGORE', 'FALLO', 'FUORIGIOCO'], difficulty: 2, trap: 'GOL' },
    { name: 'Cose in città', words: ['STRADA', 'ROTATORIA', 'MARCIAPIEDE', 'SEMAFORO'], difficulty: 3, trap: 'STRADA' },
    { name: 'Tipi di fotografia', words: ['RITRATTO', 'PAESAGGIO', 'MACRO', 'REPORTAGE'], difficulty: 4, trap: 'RITRATTO' },
  ] },
  { trapName: 'Dopo "sotto"', groups: [
    { name: 'Vestiti', words: ['VESTE', 'CAMICIA', 'PANTALONI', 'GIACCA'], difficulty: 1, trap: 'VESTE' },
    { name: 'Parti del corpo', words: ['BRACCIO', 'MANO', 'SPALLA', 'GOMITO'], difficulty: 2, trap: 'BRACCIO' },
    { name: 'Parole di economia', words: ['COSTO', 'PREZZO', 'SCONTO', 'TASSA'], difficulty: 3, trap: 'COSTO' },
    { name: 'Azioni in auto', words: ['PASSAGGIO', 'SORPASSO', 'CURVA', 'FRENATA'], difficulty: 4, trap: 'PASSAGGIO' },
  ] },
  { trapName: 'Dopo "contro"', groups: [
    { name: 'Fonti di luce', words: ['LUCE', 'LAMPADA', 'CANDELA', 'TORCIA'], difficulty: 1, trap: 'LUCE' },
    { name: 'Forme', words: ['FIGURA', 'TRIANGOLO', 'QUADRATO', 'RETTANGOLO'], difficulty: 2, trap: 'FIGURA' },
    { name: 'Cose elettriche', words: ['CORRENTE', 'SPINA', 'PRESA', 'CAVO'], difficulty: 3, trap: 'CORRENTE' },
    { name: 'Parti del corpo', words: ['MANO', 'DITO', 'UNGHIA', 'PALMO'], difficulty: 4, trap: 'MANO' },
  ] },
  { trapName: 'Dopo "fuori"', groups: [
    { name: 'Cose della scuola', words: ['CLASSE', 'BANCO', 'LAVAGNA', 'CATTEDRA'], difficulty: 1, trap: 'CLASSE' },
    { name: 'Luoghi di sport', words: ['PISTA', 'CAMPO', 'PALESTRA', 'PISCINA'], difficulty: 2, trap: 'PISTA' },
    { name: 'Cose della strada', words: ['STRADA', 'INCROCIO', 'SVINCOLO', 'GALLERIA'], difficulty: 3, trap: 'STRADA' },
    { name: 'Parole per un posto', words: ['LUOGO', 'POSTO', 'ZONA', 'AREA'], difficulty: 4, trap: 'LUOGO' },
  ] },
  { trapName: 'Parole che iniziano con la S', groups: [
    { name: 'Cose in cucina', words: ['SALE', 'PEPE', 'OLIO', 'ACETO'], difficulty: 1, trap: 'SALE' },
    { name: 'Cose in cielo', words: ['SOLE', 'LUNA', 'STELLA', 'NUVOLA'], difficulty: 2, trap: 'SOLE' },
    { name: 'Mobili', words: ['SEDIA', 'TAVOLO', 'LETTO', 'ARMADIO'], difficulty: 3, trap: 'SEDIA' },
    { name: 'Animali', words: ['SERPENTE', 'SCOIATTOLO', 'SCIMMIA', 'SALMONE'], difficulty: 4, trap: 'SERPENTE' },
  ] },
  { trapName: 'Parole che iniziano con la P', groups: [
    { name: 'Frutti', words: ['PESCA', 'MELA', 'PERA', 'BANANA'], difficulty: 1, trap: 'PESCA' },
    { name: 'Cose che si aprono', words: ['PORTA', 'FINESTRA', 'LIBRO', 'SCATOLA'], difficulty: 2, trap: 'PORTA' },
    { name: 'Animali', words: ['PINGUINO', 'CANE', 'GATTO', 'TOPO'], difficulty: 3, trap: 'PINGUINO' },
    { name: 'Mestieri', words: ['PANETTIERE', 'POSTINO', 'PITTORE', 'PILOTA'], difficulty: 4, trap: 'PANETTIERE' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Cose in camera', words: ['LETTO', 'CUSCINO', 'COPERTA', 'MATERASSO'], difficulty: 1, trap: 'LETTO' },
    { name: 'Cibi', words: ['PIZZA', 'PASTA', 'BURRO', 'FORMAGGIO'], difficulty: 2, trap: 'PIZZA' },
    { name: 'Animali', words: ['GATTO', 'GALLO', 'CAVALLO', 'CONIGLIO'], difficulty: 3, trap: 'GATTO' },
    { name: 'Giochi da tavolo', words: ['CARTE', 'DAMA', 'SCACCHI', 'DOMINO'], difficulty: 4, trap: 'SCACCHI' },
  ] },
  { trapName: 'Parole di quattro lettere', groups: [
    { name: 'Colori', words: ['ROSA', 'ROSSO', 'BLU', 'VERDE'], difficulty: 1, trap: 'ROSA' },
    { name: 'Animali', words: ['ORSO', 'LUPO', 'LEONE', 'TIGRE'], difficulty: 2, trap: 'ORSO' },
    { name: 'Frutti', words: ['PERA', 'MELA', 'FICO', 'UVA'], difficulty: 3, trap: 'PERA' },
    { name: 'Cose in casa', words: ['VASO', 'LUME', 'PIATTO', 'TAZZA'], difficulty: 4, trap: 'VASO' },
  ] },
  { trapName: 'Parole che finiscono in -A', groups: [
    { name: 'Cose che si mangiano', words: ['PASTA', 'PIZZA', 'CARNE', 'PESCE'], difficulty: 1, trap: 'PASTA' },
    { name: 'Animali', words: ['ZEBRA', 'GIRAFFA', 'PANTERA', 'TIGRE'], difficulty: 2, trap: 'ZEBRA' },
    { name: 'Fiori', words: ['ROSA', 'MARGHERITA', 'VIOLETTA', 'GIRASOLE'], difficulty: 3, trap: 'ROSA' },
    { name: 'Cose in casa', words: ['LAMPADA', 'POLTRONA', 'TENDA', 'CUCINA'], difficulty: 4, trap: 'LAMPADA' },
  ] },
  { trapName: 'Dopo "mezza"', groups: [
    { name: 'Stagioni', words: ['STAGIONE', 'PRIMAVERA', 'ESTATE', 'INVERNO'], difficulty: 1, trap: 'STAGIONE' },
    { name: 'Cose in cielo', words: ['LUNA', 'SOLE', 'COMETA', 'PIANETA'], difficulty: 2, trap: 'LUNA' },
    { name: 'Entrate', words: ['PENSIONE', 'STIPENDIO', 'SALARIO', 'BONUS'], difficulty: 3, trap: 'PENSIONE' },
    { name: 'Momenti', words: ['NOTTE', 'ALBA', 'MEZZANOTTE', 'CREPUSCOLO'], difficulty: 4, trap: 'NOTTE' },
  ] },
  { trapName: 'Dopo "piano"', groups: [
    { name: 'Pianeti', words: ['TERRA', 'MARTE', 'VENERE', 'GIOVE'], difficulty: 1, trap: 'TERRA' },
    { name: 'Locali', words: ['BAR', 'RISTORANTE', 'PUB', 'CAFFETTERIA'], difficulty: 2, trap: 'BAR' },
    { name: 'Cose di difesa', words: ['FORTE', 'CASTELLO', 'MURA', 'TORRE'], difficulty: 3, trap: 'FORTE' },
    { name: 'Cose in ordine', words: ['SEQUENZA', 'SERIE', 'SUCCESSIONE', 'ELENCO'], difficulty: 4, trap: 'SEQUENZA' },
  ] },
  { trapName: 'Parole che iniziano con la C', groups: [
    { name: 'Cose che si bevono', words: ['CAFFE', 'LATTE', 'ACQUA', 'SUCCO'], difficulty: 1, trap: 'CAFFE' },
    { name: 'Animali da fattoria', words: ['CAVALLO', 'ASINO', 'BUE', 'CAPRA'], difficulty: 2, trap: 'CAVALLO' },
    { name: 'Cose in cucina', words: ['COLTELLO', 'FORCHETTA', 'CUCCHIAIO', 'PENTOLA'], difficulty: 3, trap: 'COLTELLO' },
    { name: 'Mestieri', words: ['CUOCO', 'CAMERIERE', 'CASSIERE', 'COMMESSO'], difficulty: 4, trap: 'CUOCO' },
  ] },
  { trapName: 'Parole che iniziano con la B', groups: [
    { name: 'Animali', words: ['BALENA', 'ORSO', 'LUPO', 'VOLPE'], difficulty: 1, trap: 'BALENA' },
    { name: 'Cose in bagno', words: ['BAGNO', 'DOCCIA', 'SPECCHIO', 'ASCIUGAMANO'], difficulty: 2, trap: 'BAGNO' },
    { name: 'Cibi', words: ['BANANA', 'MELA', 'ARANCIA', 'LIMONE'], difficulty: 3, trap: 'BANANA' },
    { name: 'Sport', words: ['BASKET', 'CALCIO', 'TENNIS', 'PALLAVOLO'], difficulty: 4, trap: 'BASKET' },
  ] },
  { trapName: 'Parole che finiscono in -O', groups: [
    { name: 'Animali', words: ['GATTO', 'CANE', 'TOPO', 'CONIGLIO'], difficulty: 1, trap: 'GATTO' },
    { name: 'Frutti', words: ['FICO', 'MANGO', 'KIWI', 'LIMONE'], difficulty: 2, trap: 'FICO' },
    { name: 'Cose in casa', words: ['TAVOLO', 'DIVANO', 'LETTO', 'COMODINO'], difficulty: 3, trap: 'TAVOLO' },
    { name: 'Mestieri', words: ['MEDICO', 'AVVOCATO', 'INGEGNERE', 'MAESTRO'], difficulty: 4, trap: 'MEDICO' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Alimenti', words: ['BURRO', 'FORMAGGIO', 'MOZZARELLA', 'PANNA'], difficulty: 1, trap: 'BURRO' },
    { name: 'Animali', words: ['FARFALLA', 'LIBELLULA', 'CICALA', 'APE'], difficulty: 2, trap: 'FARFALLA' },
    { name: 'Cose che si indossano', words: ['CAPPELLO', 'MAGLIONE', 'GIACCA', 'SCARPE'], difficulty: 3, trap: 'CAPPELLO' },
    { name: 'Edifici', words: ['CASTELLO', 'CHIESA', 'PALAZZO', 'TORRE'], difficulty: 4, trap: 'CASTELLO' },
  ] },
  { trapName: 'Parole che iniziano con la M', groups: [
    { name: 'Animali del mare', words: ['MEDUSA', 'SQUALO', 'DELFINO', 'POLPO'], difficulty: 1, trap: 'MEDUSA' },
    { name: 'Mestieri', words: ['MURATORE', 'IDRAULICO', 'ELETTRICISTA', 'FALEGNAME'], difficulty: 2, trap: 'MURATORE' },
    { name: 'Cibi', words: ['MIELE', 'ZUCCHERO', 'SALE', 'PEPE'], difficulty: 3, trap: 'MIELE' },
    { name: 'Strumenti musicali', words: ['MANDOLINO', 'CHITARRA', 'PIANOFORTE', 'VIOLINO'], difficulty: 4, trap: 'MANDOLINO' },
  ] },
  { trapName: 'Parole che iniziano con la T', groups: [
    { name: 'Cose a tavola', words: ['TOVAGLIA', 'PIATTO', 'FORCHETTA', 'BICCHIERE'], difficulty: 1, trap: 'TOVAGLIA' },
    { name: 'Animali', words: ['TIGRE', 'LEONE', 'ELEFANTE', 'ZEBRA'], difficulty: 2, trap: 'TIGRE' },
    { name: 'Sport', words: ['TENNIS', 'CALCIO', 'RUGBY', 'GOLF'], difficulty: 3, trap: 'TENNIS' },
    { name: 'Cose in camera', words: ['TENDA', 'LETTO', 'COMODINO', 'SPECCHIO'], difficulty: 4, trap: 'TENDA' },
  ] },
  { trapName: 'Parole di cinque lettere', groups: [
    { name: 'Colori', words: ['VERDE', 'ROSSO', 'NERO', 'BIANCO'], difficulty: 1, trap: 'VERDE' },
    { name: 'Animali', words: ['TIGRE', 'ZEBRA', 'ORSO', 'PANTERA'], difficulty: 2, trap: 'TIGRE' },
    { name: 'Frutti', words: ['MANGO', 'PESCA', 'CILIEGIA', 'MELONE'], difficulty: 3, trap: 'MANGO' },
    { name: 'Cose in casa', words: ['LETTO', 'TAVOLO', 'SEDIA', 'LAMPADA'], difficulty: 4, trap: 'LETTO' },
  ] },
  { trapName: 'Dopo "mal"', groups: [
    { name: 'Sentimenti', words: ['UMORE', 'GIOIA', 'RABBIA', 'PAURA'], difficulty: 1, trap: 'UMORE' },
    { name: 'Tempo atmosferico', words: ['TEMPO', 'SOLE', 'PIOGGIA', 'NEVE'], difficulty: 2, trap: 'TEMPO' },
    { name: 'Direzioni', words: ['DESTRO', 'SINISTRO', 'AVANTI', 'INDIETRO'], difficulty: 3, trap: 'DESTRO' },
    { name: 'Eventi', words: ['FATTO', 'ACCADUTO', 'EPISODIO', 'CASO'], difficulty: 4, trap: 'FATTO' },
  ] },
  { trapName: 'Parole che iniziano con la A', groups: [
    { name: 'Animali', words: ['APE', 'FARFALLA', 'ZANZARA', 'MOSCA'], difficulty: 1, trap: 'APE' },
    { name: 'Cose in casa', words: ['ARMADIO', 'COMODINO', 'SCRIVANIA', 'LIBRERIA'], difficulty: 2, trap: 'ARMADIO' },
    { name: 'Frutti', words: ['ARANCIA', 'MELA', 'PERA', 'BANANA'], difficulty: 3, trap: 'ARANCIA' },
    { name: 'Strumenti musicali', words: ['ARPA', 'VIOLINO', 'FLAUTO', 'TAMBURO'], difficulty: 4, trap: 'ARPA' },
  ] },
  { trapName: 'Parole che iniziano con la D', groups: [
    { name: 'Cose in casa', words: ['DIVANO', 'POLTRONA', 'TAVOLO', 'LAMPADA'], difficulty: 1, trap: 'DIVANO' },
    { name: 'Animali del mare', words: ['DELFINO', 'SQUALO', 'BALENA', 'POLPO'], difficulty: 2, trap: 'DELFINO' },
    { name: 'Cibi dolci', words: ['DOLCE', 'TORTA', 'GELATO', 'BISCOTTO'], difficulty: 3, trap: 'DOLCE' },
    { name: 'Giochi', words: ['DAMA', 'BINGO', 'CARTE', 'TOMBOLA'], difficulty: 4, trap: 'DAMA' },
  ] },
  { trapName: 'Parole che finiscono in -E', groups: [
    { name: 'Animali', words: ['LEONE', 'TIGRE', 'VOLPE', 'SERPENTE'], difficulty: 1, trap: 'LEONE' },
    { name: 'Cose che si mangiano', words: ['CARNE', 'PESCE', 'VERDURE', 'FRUTTA'], difficulty: 2, trap: 'CARNE' },
    { name: 'Parti del corpo', words: ['TESTA', 'MANO', 'PIEDE', 'CUORE'], difficulty: 3, trap: 'CUORE' },
    { name: 'Mestieri', words: ['INGEGNERE', 'CAMERIERE', 'POSTINO', 'CUOCO'], difficulty: 4, trap: 'INGEGNERE' },
  ] },
  { trapName: 'Dopo "sopra"', groups: [
    { name: 'Vestiti', words: ['ABITO', 'GONNA', 'CAMICIA', 'MAGLIONE'], difficulty: 1, trap: 'ABITO' },
    { name: 'Mobili', words: ['MOBILE', 'COMODINO', 'SCRIVANIA', 'LIBRERIA'], difficulty: 2, trap: 'MOBILE' },
    { name: 'Parti del viso', words: ['CIGLIO', 'OCCHIO', 'NASO', 'BOCCA'], difficulty: 3, trap: 'CIGLIO' },
    { name: 'Quantità', words: ['TUTTO', 'NIENTE', 'POCO', 'TANTO'], difficulty: 4, trap: 'TUTTO' },
  ] },
  { trapName: 'Dopo "tele"', groups: [
    { name: 'Stanze della casa', words: ['CAMERA', 'CUCINA', 'BAGNO', 'SALOTTO'], difficulty: 1, trap: 'CAMERA' },
    { name: 'Cose da leggere', words: ['GIORNALE', 'LIBRO', 'RIVISTA', 'FUMETTO'], difficulty: 2, trap: 'GIORNALE' },
    { name: 'Sensi', words: ['VISIONE', 'UDITO', 'OLFATTO', 'GUSTO'], difficulty: 3, trap: 'VISIONE' },
    { name: 'Ordini', words: ['COMANDO', 'ORDINE', 'ISTRUZIONE', 'DIRETTIVA'], difficulty: 4, trap: 'COMANDO' },
  ] },
  { trapName: 'Parole che iniziano con la G', groups: [
    { name: 'Animali', words: ['GATTO', 'LEONE', 'TIGRE', 'PANTERA'], difficulty: 1, trap: 'GATTO' },
    { name: 'Fiori', words: ['GIRASOLE', 'ROSA', 'TULIPANO', 'MARGHERITA'], difficulty: 2, trap: 'GIRASOLE' },
    { name: 'Cibi', words: ['GELATO', 'TORTA', 'BISCOTTO', 'CARAMELLA'], difficulty: 3, trap: 'GELATO' },
    { name: 'Sport', words: ['GOLF', 'TENNIS', 'CALCIO', 'BASKET'], difficulty: 4, trap: 'GOLF' },
  ] },
  { trapName: 'Parole che iniziano con la L', groups: [
    { name: 'Cose in cielo', words: ['LUNA', 'SOLE', 'STELLA', 'COMETA'], difficulty: 1, trap: 'LUNA' },
    { name: 'Animali', words: ['LEONE', 'TIGRE', 'ELEFANTE', 'GIRAFFA'], difficulty: 2, trap: 'LEONE' },
    { name: 'Cibi', words: ['LIMONE', 'ARANCIA', 'MELA', 'KIWI'], difficulty: 3, trap: 'LIMONE' },
    { name: 'Mestieri', words: ['LIBRAIO', 'FORNAIO', 'MACELLAIO', 'FIORISTA'], difficulty: 4, trap: 'LIBRAIO' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Animali', words: ['GALLO', 'GATTO', 'CAVALLO', 'FARFALLA'], difficulty: 1, trap: 'GALLO' },
    { name: 'Cibi', words: ['PIZZA', 'BURRO', 'FORMAGGIO', 'MOZZARELLA'], difficulty: 2, trap: 'PIZZA' },
    { name: 'Mobili', words: ['LETTO', 'ARMADIO', 'COMODINO', 'SCRIVANIA'], difficulty: 3, trap: 'LETTO' },
    { name: 'Verbi di ogni giorno', words: ['CORRERE', 'LEGGERE', 'SCRIVERE', 'NUOTARE'], difficulty: 4, trap: 'LEGGERE' },
  ] },
  { trapName: 'Parole di sei lettere', groups: [
    { name: 'Colori', words: ['GIALLO', 'ROSSO', 'BLU', 'VERDE'], difficulty: 1, trap: 'GIALLO' },
    { name: 'Frutti', words: ['BANANA', 'ARANCIA', 'LIMONE', 'KIWI'], difficulty: 2, trap: 'BANANA' },
    { name: 'Mobili', words: ['TAVOLO', 'POLTRONA', 'DIVANO', 'COMODINO'], difficulty: 3, trap: 'TAVOLO' },
    { name: 'Sport', words: ['TENNIS', 'NUOTO', 'CORSA', 'SCHERMA'], difficulty: 4, trap: 'TENNIS' },
  ] },
  { trapName: 'Parole che iniziano con la V', groups: [
    { name: 'Animali', words: ['VOLPE', 'ORSO', 'LUPO', 'CERVO'], difficulty: 1, trap: 'VOLPE' },
    { name: 'Cose in cucina', words: ['VASSOIO', 'PIATTO', 'BICCHIERE', 'TAZZA'], difficulty: 2, trap: 'VASSOIO' },
    { name: 'Verdure', words: ['VERZA', 'CAVOLO', 'CAROTA', 'ZUCCA'], difficulty: 3, trap: 'VERZA' },
    { name: 'Strumenti musicali', words: ['VIOLINO', 'CHITARRA', 'FLAUTO', 'ARPA'], difficulty: 4, trap: 'VIOLINO' },
  ] },
  { trapName: 'Parole che iniziano con la F', groups: [
    { name: 'Frutti', words: ['FICO', 'BANANA', 'ARANCIA', 'LIMONE'], difficulty: 1, trap: 'FICO' },
    { name: 'Animali', words: ['FARFALLA', 'VESPA', 'BOMBO', 'CALABRONE'], difficulty: 2, trap: 'FARFALLA' },
    { name: 'Mestieri', words: ['FALEGNAME', 'MURATORE', 'IDRAULICO', 'PITTORE'], difficulty: 3, trap: 'FALEGNAME' },
    { name: 'Cose in casa', words: ['FINESTRA', 'PORTA', 'MURO', 'TETTO'], difficulty: 4, trap: 'FINESTRA' },
  ] },
  { trapName: 'Parole che iniziano con la N', groups: [
    { name: 'Cose della natura', words: ['NEVE', 'PIOGGIA', 'VENTO', 'SOLE'], difficulty: 1, trap: 'NEVE' },
    { name: 'Frutti', words: ['NOCE', 'MELA', 'PERA', 'MANDORLA'], difficulty: 2, trap: 'NOCE' },
    { name: 'Parti del corpo', words: ['NASO', 'BOCCA', 'OCCHIO', 'ORECCHIO'], difficulty: 3, trap: 'NASO' },
    { name: 'Sport', words: ['NUOTO', 'CALCIO', 'TENNIS', 'CORSA'], difficulty: 4, trap: 'NUOTO' },
  ] },
  { trapName: 'Parole che finiscono in -I', groups: [
    { name: 'Frutti', words: ['KIWI', 'MELA', 'PERA', 'BANANA'], difficulty: 1, trap: 'KIWI' },
    { name: 'Uccelli', words: ['CANARINI', 'PAPPAGALLI', 'PASSERI', 'COLOMBI'], difficulty: 2, trap: 'CANARINI' },
    { name: 'Mobili', words: ['SCAFFALI', 'TAVOLI', 'SEDIE', 'LETTI'], difficulty: 3, trap: 'SCAFFALI' },
    { name: 'Sport invernali', words: ['SCI', 'SLITTINO', 'PATTINAGGIO', 'HOCKEY'], difficulty: 4, trap: 'SCI' },
  ] },
  { trapName: 'Parole che iniziano con la R', groups: [
    { name: 'Animali', words: ['RANA', 'TOPO', 'GATTO', 'CANE'], difficulty: 1, trap: 'RANA' },
    { name: 'Fiori', words: ['ROSA', 'TULIPANO', 'MARGHERITA', 'VIOLETTA'], difficulty: 2, trap: 'ROSA' },
    { name: 'Cibi', words: ['RISO', 'PASTA', 'PANE', 'PATATE'], difficulty: 3, trap: 'RISO' },
    { name: 'Mestieri', words: ['RAGIONIERE', 'MEDICO', 'AVVOCATO', 'INSEGNANTE'], difficulty: 4, trap: 'RAGIONIERE' },
  ] },
  { trapName: 'Parole che iniziano con la E', groups: [
    { name: 'Animali', words: ['ELEFANTE', 'GIRAFFA', 'RINOCERONTE', 'IPPOPOTAMO'], difficulty: 1, trap: 'ELEFANTE' },
    { name: 'Stagioni', words: ['ESTATE', 'PRIMAVERA', 'AUTUNNO', 'INVERNO'], difficulty: 2, trap: 'ESTATE' },
    { name: 'Cose di protezione', words: ['ELMETTO', 'GUANTI', 'MASCHERA', 'CASCO'], difficulty: 3, trap: 'ELMETTO' },
    { name: 'Cose in giardino', words: ['ERBA', 'FIORE', 'ALBERO', 'CESPUGLIO'], difficulty: 4, trap: 'ERBA' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Alimenti', words: ['BURRO', 'LATTE', 'UOVA', 'FARINA'], difficulty: 1, trap: 'BURRO' },
    { name: 'Animali', words: ['CAVALLO', 'GATTO', 'GALLO', 'MUCCA'], difficulty: 2, trap: 'CAVALLO' },
    { name: 'Cose in casa', words: ['MATERASSO', 'CUSCINO', 'LENZUOLA', 'COPERTA'], difficulty: 3, trap: 'MATERASSO' },
    { name: 'Luoghi', words: ['CASTELLO', 'VILLAGGIO', 'PALAZZO', 'CHIESA'], difficulty: 4, trap: 'VILLAGGIO' },
  ] },
  { trapName: 'Parole di tre lettere', groups: [
    { name: 'Insetti', words: ['APE', 'VESPA', 'BOMBO', 'CALABRONE'], difficulty: 1, trap: 'APE' },
    { name: 'Frutti', words: ['UVA', 'BANANA', 'ARANCIA', 'LIMONE'], difficulty: 2, trap: 'UVA' },
    { name: 'Metalli', words: ['ORO', 'FERRO', 'RAME', 'ARGENTO'], difficulty: 3, trap: 'ORO' },
    { name: 'Parti di un uccello', words: ['ALA', 'BECCO', 'PIUMA', 'CODA'], difficulty: 4, trap: 'ALA' },
  ] },
  { trapName: 'Parole che iniziano con la I', groups: [
    { name: 'Animali', words: ['ISTRICE', 'TOPO', 'GATTO', 'CANE'], difficulty: 1, trap: 'ISTRICE' },
    { name: 'Cose in casa', words: ['INGRESSO', 'SALOTTO', 'CUCINA', 'BAGNO'], difficulty: 2, trap: 'INGRESSO' },
    { name: 'Mestieri', words: ['INSEGNANTE', 'MEDICO', 'AVVOCATO', 'CUOCO'], difficulty: 3, trap: 'INSEGNANTE' },
    { name: 'Cose di scuola', words: ['INCHIOSTRO', 'PENNA', 'MATITA', 'GOMMA'], difficulty: 4, trap: 'INCHIOSTRO' },
  ] },
  { trapName: 'Parole che iniziano con la O', groups: [
    { name: 'Animali', words: ['ORSO', 'TIGRE', 'LEONE', 'PANTERA'], difficulty: 1, trap: 'ORSO' },
    { name: 'Cose del mare', words: ['OSTRICA', 'PESCE', 'GRANCHIO', 'MEDUSA'], difficulty: 2, trap: 'OSTRICA' },
    { name: 'Cibi', words: ['OLIO', 'ACETO', 'LIMONE', 'SENAPE'], difficulty: 3, trap: 'OLIO' },
    { name: 'Parti del corpo', words: ['OCCHIO', 'CIGLIO', 'SOPRACCIGLIO', 'PALPEBRA'], difficulty: 4, trap: 'OCCHIO' },
  ] },
  { trapName: 'Parole che finiscono in -A', groups: [
    { name: 'Verdure', words: ['ZUCCA', 'CAROTA', 'PATATA', 'CIPOLLA'], difficulty: 1, trap: 'ZUCCA' },
    { name: 'Animali', words: ['GIRAFFA', 'ZEBRA', 'PANTERA', 'VOLPE'], difficulty: 2, trap: 'GIRAFFA' },
    { name: 'Cose in casa', words: ['POLTRONA', 'LAMPADA', 'TAPPETO', 'SPECCHIO'], difficulty: 3, trap: 'POLTRONA' },
    { name: 'Dolci', words: ['TORTA', 'CROSTATA', 'STRUDEL', 'PANETTONE'], difficulty: 4, trap: 'TORTA' },
  ] },
  { trapName: 'Parole che iniziano con la U', groups: [
    { name: 'Animali', words: ['UCCELLO', 'CANE', 'GATTO', 'TOPO'], difficulty: 1, trap: 'UCCELLO' },
    { name: 'Frutti', words: ['UVA', 'MELA', 'PERA', 'PESCA'], difficulty: 2, trap: 'UVA' },
    { name: 'Alberi', words: ['ULIVO', 'QUERCIA', 'PINO', 'ABETE'], difficulty: 3, trap: 'ULIVO' },
    { name: 'Cibi', words: ['UOVO', 'LATTE', 'FORMAGGIO', 'BURRO'], difficulty: 4, trap: 'UOVO' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Animali', words: ['FARFALLA', 'APE', 'MOSCA', 'LIBELLULA'], difficulty: 1, trap: 'FARFALLA' },
    { name: 'Cibi', words: ['PIZZA', 'PASTA', 'PANE', 'RISO'], difficulty: 2, trap: 'PIZZA' },
    { name: 'Cose in camera', words: ['LETTO', 'CUSCINO', 'COPERTA', 'LENZUOLA'], difficulty: 3, trap: 'LETTO' },
    { name: 'Giochi da tavolo', words: ['SCACCHI', 'DAMA', 'CARTE', 'BINGO'], difficulty: 4, trap: 'SCACCHI' },
  ] },
  { trapName: 'Dopo "super"', groups: [
    { name: 'Luoghi dove si compra', words: ['MERCATO', 'NEGOZIO', 'BOUTIQUE', 'FIERA'], difficulty: 1, trap: 'MERCATO' },
    { name: 'Cose in città', words: ['STRADA', 'PIAZZA', 'VICOLO', 'CORSO'], difficulty: 2, trap: 'STRADA' },
    { name: 'Parti della casa', words: ['ATTICO', 'CANTINA', 'GARAGE', 'TERRAZZO'], difficulty: 3, trap: 'ATTICO' },
    { name: 'Personaggi', words: ['EROE', 'CAVALIERE', 'MAGO', 'DRAGO'], difficulty: 4, trap: 'EROE' },
  ] },
  { trapName: 'Parole che iniziano con la Z', groups: [
    { name: 'Animali', words: ['ZEBRA', 'GIRAFFA', 'PANTERA', 'LEOPARDO'], difficulty: 1, trap: 'ZEBRA' },
    { name: 'Verdure', words: ['ZUCCA', 'MELANZANA', 'PEPERONE', 'CETRIOLO'], difficulty: 2, trap: 'ZUCCA' },
    { name: 'Dolci', words: ['ZABAIONE', 'TORTA', 'GELATO', 'BISCOTTO'], difficulty: 3, trap: 'ZABAIONE' },
    { name: 'Cose in casa', words: ['ZERBINO', 'TAPPETO', 'TENDA', 'LAMPADA'], difficulty: 4, trap: 'ZERBINO' },
  ] },
  { trapName: 'Parole che finiscono in -O', groups: [
    { name: 'Animali', words: ['TOPO', 'RANA', 'LUCERTOLA', 'SERPENTE'], difficulty: 1, trap: 'TOPO' },
    { name: 'Frutti', words: ['MANGO', 'ANANAS', 'PAPAYA', 'MELONE'], difficulty: 2, trap: 'MANGO' },
    { name: 'Cose in casa', words: ['DIVANO', 'POLTRONA', 'SEDIA', 'TAPPETO'], difficulty: 3, trap: 'DIVANO' },
    { name: 'Mestieri', words: ['MAESTRO', 'INSEGNANTE', 'PROFESSORE', 'PRESIDE'], difficulty: 4, trap: 'MAESTRO' },
  ] },
  { trapName: 'Parole che iniziano con la Q', groups: [
    { name: 'Alberi', words: ['QUERCIA', 'CASTAGNO', 'FAGGIO', 'SALICE'], difficulty: 1, trap: 'QUERCIA' },
    { name: 'Cose di scuola', words: ['QUADERNO', 'PENNA', 'MATITA', 'LIBRO'], difficulty: 2, trap: 'QUADERNO' },
    { name: 'Cose in casa', words: ['QUADRO', 'SPECCHIO', 'LAMPADA', 'TENDA'], difficulty: 3, trap: 'QUADRO' },
    { name: 'Uccelli', words: ['QUAGLIA', 'PICCIONE', 'PASSERO', 'GABBIANO'], difficulty: 4, trap: 'QUAGLIA' },
  ] },
  { trapName: 'Parole di quattro lettere', groups: [
    { name: 'Colori', words: ['ROSA', 'NERO', 'BLU', 'GRIGIO'], difficulty: 1, trap: 'ROSA' },
    { name: 'Animali', words: ['LUPO', 'TIGRE', 'LEONE', 'PANTERA'], difficulty: 2, trap: 'LUPO' },
    { name: 'Frutti', words: ['FICO', 'PERA', 'MELA', 'KIWI'], difficulty: 3, trap: 'FICO' },
    { name: 'Cose in cucina', words: ['VASO', 'TAZZA', 'PIATTO', 'VASSOIO'], difficulty: 4, trap: 'VASO' },
  ] },
  { trapName: 'Parole che iniziano con la S', groups: [
    { name: 'Cose in cucina', words: ['SALE', 'ZUCCHERO', 'FARINA', 'LIEVITO'], difficulty: 1, trap: 'SALE' },
    { name: 'Animali', words: ['SERPENTE', 'TOPO', 'GATTO', 'CANE'], difficulty: 2, trap: 'SERPENTE' },
    { name: 'Mobili', words: ['SEDIA', 'TAVOLO', 'LETTO', 'DIVANO'], difficulty: 3, trap: 'SEDIA' },
    { name: 'Sport', words: ['SCI', 'CALCIO', 'TENNIS', 'NUOTO'], difficulty: 4, trap: 'SCI' },
  ] },
  { trapName: 'Parole che finiscono in -E', groups: [
    { name: 'Animali', words: ['VIPERA', 'COBRA', 'SERPENTE', 'LUCERTOLA'], difficulty: 1, trap: 'SERPENTE' },
    { name: 'Cose che si mangiano', words: ['CARNE', 'PESCE', 'PANE', 'RISO'], difficulty: 2, trap: 'PESCE' },
    { name: 'Organi interni', words: ['CUORE', 'FEGATO', 'POLMONE', 'RENE'], difficulty: 3, trap: 'CUORE' },
    { name: 'Mestieri', words: ['CAMERIERE', 'BARISTA', 'CUOCO', 'FORNAIO'], difficulty: 4, trap: 'CAMERIERE' },
  ] },
  { trapName: 'Parole che iniziano con la B', groups: [
    { name: 'Animali', words: ['BALENA', 'MEDUSA', 'GRANCHIO', 'PESCE'], difficulty: 1, trap: 'BALENA' },
    { name: 'Cose in bagno', words: ['BAGNO', 'DOCCIA', 'SPECCHIO', 'SAPONE'], difficulty: 2, trap: 'BAGNO' },
    { name: 'Cibi', words: ['BANANA', 'ANANAS', 'PAPAYA', 'MANGO'], difficulty: 3, trap: 'BANANA' },
    { name: 'Mestieri', words: ['BARBIERE', 'MEDICO', 'AVVOCATO', 'MAESTRO'], difficulty: 4, trap: 'BARBIERE' },
  ] },
  { trapName: 'Parole che iniziano con la C', groups: [
    { name: 'Cose che si bevono', words: ['CAFFE', 'LATTE', 'ACQUA', 'VINO'], difficulty: 1, trap: 'CAFFE' },
    { name: 'Animali', words: ['COBRA', 'TIGRE', 'LEONE', 'PANTERA'], difficulty: 2, trap: 'COBRA' },
    { name: 'Cose in cucina', words: ['COLTELLO', 'PENTOLA', 'PADELLA', 'TEGLIA'], difficulty: 3, trap: 'COLTELLO' },
    { name: 'Mestieri', words: ['CUOCO', 'PIZZAIOLO', 'PASTICCERE', 'MACELLAIO'], difficulty: 4, trap: 'CUOCO' },
  ] },
  { trapName: 'Parole con la doppia', groups: [
    { name: 'Alimenti', words: ['FORMAGGIO', 'BURRO', 'LATTE', 'UOVA'], difficulty: 1, trap: 'FORMAGGIO' },
    { name: 'Animali', words: ['GALLO', 'GALLINA', 'PULCINO', 'TACCHINO'], difficulty: 2, trap: 'GALLO' },
    { name: 'Cose in casa', words: ['LETTO', 'ARMADIO', 'COMODINO', 'SPECCHIO'], difficulty: 3, trap: 'LETTO' },
    { name: 'Verbi di ogni giorno', words: ['CORRERE', 'LEGGERE', 'SCRIVERE', 'MANGIARE'], difficulty: 4, trap: 'CORRERE' },
  ] },
  { trapName: 'Parole di cinque lettere', groups: [
    { name: 'Colori', words: ['ROSSO', 'GIALLO', 'BLU', 'VIOLA'], difficulty: 1, trap: 'ROSSO' },
    { name: 'Animali', words: ['ZEBRA', 'TIGRE', 'PANTERA', 'COBRA'], difficulty: 2, trap: 'ZEBRA' },
    { name: 'Frutti', words: ['PESCA', 'MANGO', 'ANANAS', 'MELONE'], difficulty: 3, trap: 'PESCA' },
    { name: 'Mobili', words: ['SEDIA', 'POLTRONA', 'DIVANO', 'COMODINO'], difficulty: 4, trap: 'SEDIA' },
  ] },
  { trapName: 'Parole che iniziano con la P', groups: [
    { name: 'Frutti', words: ['PESCA', 'MANGO', 'ANANAS', 'KIWI'], difficulty: 1, trap: 'PESCA' },
    { name: 'Cose che si aprono', words: ['PORTA', 'CASSETTO', 'ARMADIO', 'VALIGIA'], difficulty: 2, trap: 'PORTA' },
    { name: 'Animali', words: ['PINGUINO', 'ORSO', 'LUPO', 'VOLPE'], difficulty: 3, trap: 'PINGUINO' },
    { name: 'Mestieri', words: ['POSTINO', 'MEDICO', 'AVVOCATO', 'MAESTRO'], difficulty: 4, trap: 'POSTINO' },
  ] },
  { trapName: 'Parole che finiscono in -A', groups: [
    { name: 'Cose che si mangiano', words: ['PIZZA', 'LASAGNA', 'POLENTA', 'FOCACCIA'], difficulty: 1, trap: 'PIZZA' },
    { name: 'Animali', words: ['PANTERA', 'VOLPE', 'LUPO', 'ORSO'], difficulty: 2, trap: 'PANTERA' },
    { name: 'Fiori', words: ['VIOLETTA', 'TULIPANO', 'ORCHIDEA', 'LAVANDA'], difficulty: 3, trap: 'VIOLETTA' },
    { name: 'Cose in casa', words: ['TENDA', 'TAPPETO', 'DIVANO', 'SPECCHIO'], difficulty: 4, trap: 'TENDA' },
  ] },
  { trapName: 'Parole che iniziano con la D', groups: [
    { name: 'Cose in casa', words: ['DIVANO', 'LETTO', 'SEDIA', 'COMODINO'], difficulty: 1, trap: 'DIVANO' },
    { name: 'Animali del mare', words: ['DELFINO', 'SQUALO', 'BALENA', 'MEDUSA'], difficulty: 2, trap: 'DELFINO' },
    { name: 'Dolci', words: ['DOLCE', 'CARAMELLA', 'CIOCCOLATO', 'LIQUIRIZIA'], difficulty: 3, trap: 'DOLCE' },
    { name: 'Giochi', words: ['DAMA', 'DOMINO', 'CARTE', 'BINGO'], difficulty: 4, trap: 'DAMA' },
  ] },
  { trapName: 'Parole che iniziano con la M', groups: [
    { name: 'Animali del mare', words: ['MEDUSA', 'PESCE', 'GRANCHIO', 'POLPO'], difficulty: 1, trap: 'MEDUSA' },
    { name: 'Mestieri', words: ['MURATORE', 'CARPENTIERE', 'IMBIANCHINO', 'GIARDINIERE'], difficulty: 2, trap: 'MURATORE' },
    { name: 'Cibi', words: ['MIELE', 'CIOCCOLATO', 'CARAMELLO', 'ZUCCHERO'], difficulty: 3, trap: 'MIELE' },
    { name: 'Strumenti musicali', words: ['MANDOLINO', 'ARPA', 'FLAUTO', 'TAMBURO'], difficulty: 4, trap: 'MANDOLINO' },
  ] },
  { trapName: 'Parole che iniziano con la T', groups: [
    { name: 'Cose a tavola', words: ['TOVAGLIA', 'TOVAGLIOLO', 'PIATTO', 'BICCHIERE'], difficulty: 1, trap: 'TOVAGLIA' },
    { name: 'Animali', words: ['TIGRE', 'PANTERA', 'LEOPARDO', 'GIAGUARO'], difficulty: 2, trap: 'TIGRE' },
    { name: 'Sport', words: ['TENNIS', 'PALLAVOLO', 'BASKET', 'PALLANUOTO'], difficulty: 3, trap: 'TENNIS' },
    { name: 'Cose in camera', words: ['TENDA', 'LAMPADA', 'TAPPETO', 'CUSCINO'], difficulty: 4, trap: 'TENDA' },
  ] },
  { trapName: 'Parole che finiscono in -O', groups: [
    { name: 'Animali', words: ['GATTO', 'VOLPE', 'LUPO', 'ORSO'], difficulty: 1, trap: 'GATTO' },
    { name: 'Frutti', words: ['FICO', 'ARANCIA', 'BANANA', 'PESCA'], difficulty: 2, trap: 'FICO' },
    { name: 'Cose in casa', words: ['TAVOLO', 'SEDIA', 'POLTRONA', 'LIBRERIA'], difficulty: 3, trap: 'TAVOLO' },
    { name: 'Mestieri', words: ['MEDICO', 'INFERMIERE', 'FARMACISTA', 'DENTISTA'], difficulty: 4, trap: 'MEDICO' },
  ] },
  { trapName: 'Parole che iniziano con la G', groups: [
    { name: 'Animali', words: ['GATTO', 'VOLPE', 'LUPO', 'CERVO'], difficulty: 1, trap: 'GATTO' },
    { name: 'Fiori', words: ['GIRASOLE', 'ORCHIDEA', 'LAVANDA', 'VIOLETTA'], difficulty: 2, trap: 'GIRASOLE' },
    { name: 'Cibi', words: ['GELATO', 'GRANITA', 'SORBETTO', 'BUDINO'], difficulty: 3, trap: 'GELATO' },
    { name: 'Sport', words: ['GOLF', 'RUGBY', 'HOCKEY', 'BASEBALL'], difficulty: 4, trap: 'GOLF' },
  ] },
];

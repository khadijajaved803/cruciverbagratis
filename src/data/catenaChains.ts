// Catena di parole: catene di 8 parole. Ogni coppia di parole consecutive
// forma un'espressione italiana reale (modo di dire, parola composta o
// espressione fissa). La prima e l'ultima parola sono mostrate, le 6 in
// mezzo sono nascoste. Per aggiungere catene: appendere una riga a
// CATENA_CHAINS, nient'altro.
export interface CatenaChain {
  /** Le 8 parole della catena, in ordine, maiuscole senza accenti. */
  words: string[];
  /** Le 7 espressioni: phrases[i] è formata da words[i] + words[i+1]. */
  phrases: string[];
}

export const CATENA_CHAINS: CatenaChain[] = [
  { words: ['ALTO', 'MARE', 'APERTO', 'CIELO', 'SERENO', 'MATTINA', 'PRESTO', 'LETTO'], phrases: ['alto mare', 'mare aperto', 'cielo aperto', 'cielo sereno', 'mattina serena', 'di mattina presto', 'presto a letto'] },
  { words: ['PIANO', 'FORTE', 'VENTO', 'FREDDO', 'INVERNO', 'LUNGO', 'VIAGGIO', 'NOTTE'], phrases: ['pianoforte', 'vento forte', 'vento freddo', 'inverno freddo', 'inverno lungo', 'lungo viaggio', 'viaggio di notte'] },
  { words: ['COLPO', 'SCENA', 'APERTA', 'MENTE', 'LUCIDA', 'IDEA', 'CHIARA', 'LUCE'], phrases: ['colpo di scena', 'scena aperta', 'mente aperta', 'mente lucida', 'idea lucida', 'idea chiara', 'luce chiara'] },
  { words: ['PORTA', 'FOGLIO', 'BIANCO', 'NEVE', 'FRESCA', 'ARIA', 'APERTA', 'FINESTRA'], phrases: ['portafoglio', 'foglio bianco', 'bianco neve', 'neve fresca', 'aria fresca', 'aria aperta', 'finestra aperta'] },
  { words: ['CAPO', 'LAVORO', 'SQUADRA', 'CALCIO', 'ANGOLO', 'STRADA', 'LUNGA', 'NOTTE'], phrases: ['capolavoro', 'lavoro di squadra', 'squadra di calcio', "calcio d'angolo", 'angolo della strada', 'strada lunga', 'notte lunga'] },
  { words: ['MEZZO', 'GIORNO', 'LUNGO', 'VIAGGIO', 'TRENO', 'NOTTURNO', 'UCCELLO', 'RARO'], phrases: ['mezzogiorno', 'giorno lungo', 'lungo viaggio', 'viaggio in treno', 'treno notturno', 'uccello notturno', 'uccello raro'] },
  { words: ['BUON', 'GIORNO', 'SOLE', 'ALTO', 'MONTE', 'VERDE', 'PRATO', 'FIORITO'], phrases: ['buongiorno', 'giorno di sole', 'sole alto', 'monte alto', 'monte verde', 'prato verde', 'prato fiorito'] },
  { words: ['FERRO', 'VIA', 'LUNGA', 'STRADA', 'CHIUSA', 'PORTA', 'CHIAVE', 'INGLESE'], phrases: ['ferrovia', 'via lunga', 'strada lunga', 'strada chiusa', 'porta chiusa', 'portachiavi', 'chiave inglese'] },
  { words: ['CASSA', 'FORTE', 'VENTO', 'LEGGERO', 'ARIA', 'FRESCA', 'ACQUA', 'CHIARA'], phrases: ['cassaforte', 'vento forte', 'vento leggero', 'aria leggera', 'aria fresca', 'acqua fresca', 'acqua chiara'] },
  { words: ['PARA', 'CADUTE', 'LIBERA', 'MANO', 'APERTA', 'FINESTRA', 'GRANDE', 'PIAZZA'], phrases: ['paracadute', 'caduta libera', 'mano libera', 'mano aperta', 'finestra aperta', 'finestra grande', 'piazza grande'] },
  { words: ['SALVA', 'GENTE', 'ALLEGRA', 'FESTA', 'GRANDE', 'CASA', 'VUOTA', 'STANZA'], phrases: ['salvagente', 'gente allegra', 'festa allegra', 'festa grande', 'casa grande', 'casa vuota', 'stanza vuota'] },
  { words: ['GIRA', 'SOLE', 'ALTO', 'CIELO', 'STELLATO', 'NOTTE', 'FONDA', 'VALLE'], phrases: ['girasole', 'sole alto', 'cielo alto', 'cielo stellato', 'notte stellata', 'notte fonda', 'fondovalle'] },
  { words: ['TESTA', 'DURA', 'PIETRA', 'PREZIOSA', 'GEMMA', 'RARA', 'FIORE', 'FRESCO'], phrases: ['testa dura', 'pietra dura', 'pietra preziosa', 'gemma preziosa', 'gemma rara', 'fiore raro', 'fiore fresco'] },
  { words: ['CUORE', 'ORO', 'NERO', 'GATTO', 'RANDAGIO', 'CANE', 'FEDELE', 'AMICO'], phrases: ["cuore d'oro", 'oro nero', 'gatto nero', 'gatto randagio', 'cane randagio', 'cane fedele', 'amico fedele'] },
  { words: ['PANE', 'FRESCO', 'LATTE', 'CALDO', 'SOLE', 'COCENTE', 'ESTATE', 'LUNGA'], phrases: ['pane fresco', 'latte fresco', 'latte caldo', 'sole caldo', 'sole cocente', 'estate cocente', 'estate lunga'] },
  { words: ['VINO', 'DOLCE', 'SOGNO', 'BELLO', 'CIELO', 'AZZURRO', 'MARE', 'CALMO'], phrases: ['vino dolce', 'sogno dolce', 'sogno bello', 'cielo bello', 'cielo azzurro', 'mare azzurro', 'mare calmo'] },
  { words: ['CAFFE', 'CORRETTO', 'CONTO', 'TONDO', 'NUMERO', 'PRIMO', 'POSTO', 'LIBERO'], phrases: ['caffè corretto', 'conto corretto', 'conto tondo', 'numero tondo', 'numero primo', 'primo posto', 'posto libero'] },
  { words: ['LATTE', 'MACCHIATO', 'VESTITO', 'NUOVO', 'ANNO', 'BISESTILE', 'GIORNO', 'SANTO'], phrases: ['latte macchiato', 'vestito macchiato', 'vestito nuovo', 'anno nuovo', 'anno bisestile', 'giorno bisestile', 'giorno santo'] },
  { words: ['FORMAGGIO', 'STAGIONATO', 'LEGNO', 'DURO', 'SASSO', 'BIANCO', 'PANE', 'CALDO'], phrases: ['formaggio stagionato', 'legno stagionato', 'legno duro', 'duro come un sasso', 'sasso bianco', 'pane bianco', 'pane caldo'] },
  { words: ['PROSCIUTTO', 'CRUDO', 'VERDURA', 'FRESCA', 'FRUTTA', 'MATURA', 'STAGIONE', 'CALDA'], phrases: ['prosciutto crudo', 'verdura cruda', 'verdura fresca', 'frutta fresca', 'frutta matura', 'stagione matura', 'stagione calda'] },
  { words: ['OLIO', 'NUOVO', 'ABITO', 'ELEGANTE', 'SERATA', 'GALA', 'BALLO', 'MASCHERA'], phrases: ['olio nuovo', 'abito nuovo', 'abito elegante', 'serata elegante', 'serata di gala', 'ballo di gala', 'ballo in maschera'] },
  { words: ['SALE', 'FINO', 'VINO', 'PREGIATO', 'GIOIELLO', 'RARO', 'LIBRO', 'ANTICO'], phrases: ['sale fino', 'vino fino', 'vino pregiato', 'gioiello pregiato', 'gioiello raro', 'libro raro', 'libro antico'] },
  { words: ['ZUCCHERO', 'CANNA', 'PESCA', 'SPORTIVA', 'AUTO', 'VELOCE', 'TRENO', 'DIRETTO'], phrases: ['zucchero di canna', 'canna da pesca', 'pesca sportiva', 'auto sportiva', 'auto veloce', 'treno veloce', 'treno diretto'] },
  { words: ['MIELE', 'DOLCE', 'VITA', 'BREVE', 'SOSTA', 'FORZATA', 'FERMATA', 'OBBLIGATA'], phrases: ['miele dolce', 'vita dolce', 'vita breve', 'sosta breve', 'sosta forzata', 'fermata forzata', 'fermata obbligata'] },
  { words: ['CIOCCOLATO', 'FONDENTE', 'CUORE', 'SPEZZATO', 'SPECCHIO', 'ROTTO', 'VETRO', 'COLORATO'], phrases: ['cioccolato fondente', 'cuore fondente', 'cuore spezzato', 'specchio spezzato', 'specchio rotto', 'vetro rotto', 'vetro colorato'] },
  { words: ['BIRRA', 'BIONDA', 'CAPELLI', 'LUNGHI', 'ANNI', 'LONTANI', 'TEMPI', 'ANDATI'], phrases: ['birra bionda', 'capelli biondi', 'capelli lunghi', 'anni lunghi', 'anni lontani', 'tempi lontani', 'tempi andati'] },
  { words: ['GELATO', 'ARTIGIANALE', 'LAVORO', 'MANUALE', 'ABILITA', 'NATURALE', 'TALENTO', 'PURO'], phrases: ['gelato artigianale', 'lavoro artigianale', 'lavoro manuale', 'abilità manuale', 'abilità naturale', 'talento naturale', 'talento puro'] },
  { words: ['TORTA', 'SOFFICE', 'CUSCINO', 'MORBIDO', 'LETTO', 'COMODO', 'POLTRONA', 'VUOTA'], phrases: ['torta soffice', 'cuscino soffice', 'cuscino morbido', 'letto morbido', 'letto comodo', 'poltrona comoda', 'poltrona vuota'] },
  { words: ['PIZZA', 'NAPOLETANA', 'CITTA', 'VECCHIA', 'STORIA', 'ANTICA', 'ROMA', 'ETERNA'], phrases: ['pizza napoletana', 'città napoletana', 'città vecchia', 'storia vecchia', 'storia antica', 'Roma antica', 'Roma eterna'] },
  { words: ['MATITA', 'ROSSA', 'CROCE', 'SEGNO', 'PARTICOLARE', 'CASO', 'UNICO', 'PEZZO'], phrases: ['matita rossa', 'croce rossa', 'segno di croce', 'segno particolare', 'caso particolare', 'caso unico', 'pezzo unico'] },
  { words: ['MARE', 'CALMO', 'ALBA', 'ROSA', 'TRAMONTO', 'ROSSO', 'VINO', 'BIANCO'], phrases: ['mare calmo', 'alba calma', 'alba rosa', 'tramonto rosa', 'tramonto rosso', 'vino rosso', 'vino bianco'] },
  { words: ['BOSCO', 'FITTO', 'BUIO', 'PESTO', 'SALSA', 'VERDE', 'INSALATA', 'RUSSA'], phrases: ['bosco fitto', 'buio fitto', 'buio pesto', 'salsa al pesto', 'salsa verde', 'insalata verde', 'insalata russa'] },
  { words: ['CHIESA', 'ANTICA', 'STORIA', 'SACRA', 'SETTIMANA', 'SANTA', 'PASQUA', 'PROSSIMA'], phrases: ['chiesa antica', 'storia antica', 'storia sacra', 'settimana sacra', 'settimana santa', 'Santa Pasqua', 'Pasqua prossima'] },
  { words: ['CHIARO', 'SEGNO', 'EVIDENTE', 'PROVA', 'SCHIACCIANTE', 'VITTORIA', 'MERITATA', 'RIPOSO'], phrases: ['chiaro segno', 'segno evidente', 'prova evidente', 'prova schiacciante', 'vittoria schiacciante', 'vittoria meritata', 'meritato riposo'] },
  { words: ['GRANDE', 'ATTORE', 'FAMOSO', 'CANTANTE', 'LIRICO', 'POETA', 'MALEDETTO', 'DESTINO'], phrases: ['grande attore', 'attore famoso', 'cantante famoso', 'cantante lirico', 'poeta lirico', 'poeta maledetto', 'destino maledetto'] },
  { words: ['VECCHIO', 'STILE', 'NUOVO', 'MONDO', 'INTERO', 'ANNO', 'SABBATICO', 'VIAGGIO'], phrases: ['vecchio stile', 'stile nuovo', 'mondo nuovo', 'mondo intero', 'anno intero', 'anno sabbatico', 'viaggio sabbatico'] },
  { words: ['PRIMO', 'PIANO', 'TERRA', 'PROMESSA', 'MANTENUTA', 'PAROLA', 'DATA', 'SCADENZA'], phrases: ['primo piano', 'piano terra', 'terra promessa', 'promessa mantenuta', 'parola mantenuta', 'parola data', 'data di scadenza'] },
  { words: ['ALTA', 'FEDELTA', 'ASSOLUTA', 'VERITA', 'SCOMODA', 'POSIZIONE', 'CHIAVE', 'INGLESE'], phrases: ['alta fedeltà', 'fedeltà assoluta', 'verità assoluta', 'verità scomoda', 'posizione scomoda', 'posizione chiave', 'chiave inglese'] },
  { words: ['BUON', 'SENSO', 'COMUNE', 'CASA', 'MADRE', 'NATURA', 'MORTA', 'STAGIONE'], phrases: ['buon senso', 'senso comune', 'casa comune', 'casa madre', 'madre natura', 'natura morta', 'stagione morta'] },
  { words: ['FORTE', 'EMOZIONE', 'VIVA', 'GIOIA', 'PURA', 'FEDE', 'CIECA', 'FIDUCIA'], phrases: ['forte emozione', 'viva emozione', 'viva gioia', 'gioia pura', 'pura fede', 'cieca fede', 'cieca fiducia'] },
  { words: ['BRUTTA', 'COPIA', 'FEDELE', 'TRADUZIONE', 'LETTERALE', 'SENSO', 'UNICO', 'FIGLIO'], phrases: ['brutta copia', 'copia fedele', 'traduzione fedele', 'traduzione letterale', 'senso letterale', 'senso unico', 'figlio unico'] },
  { words: ['BREVE', 'ATTESA', 'ESTENUANTE', 'GIORNATA', 'PIOVOSA', 'DOMENICA', 'SERA', 'TRANQUILLA'], phrases: ['breve attesa', 'attesa estenuante', 'giornata estenuante', 'giornata piovosa', 'domenica piovosa', 'domenica sera', 'sera tranquilla'] },
  { words: ['PIENA', 'FIDUCIA', 'ASSOLUTA', 'SICUREZZA', 'TOTALE', 'SILENZIO', 'ASSOLUTO', 'POTERE'], phrases: ['piena fiducia', 'fiducia assoluta', 'sicurezza assoluta', 'sicurezza totale', 'silenzio totale', 'silenzio assoluto', 'potere assoluto'] },
  { words: ['PICCOLA', 'STORIA', 'BREVE', 'PAUSA', 'PRANZO', 'DOMENICALE', 'RIPOSO', 'MERITATO'], phrases: ['piccola storia', 'storia breve', 'breve pausa', 'pausa pranzo', 'pranzo domenicale', 'riposo domenicale', 'riposo meritato'] },
  { words: ['NUOVA', 'RICETTA', 'ORIGINALE', 'IDEA', 'BRILLANTE', 'FUTURO', 'INCERTO', 'DOMANI'], phrases: ['nuova ricetta', 'ricetta originale', 'idea originale', 'idea brillante', 'futuro brillante', 'futuro incerto', 'domani incerto'] },
  { words: ['ROSSA', 'CROCE', 'SEGNO', 'PARTICOLARE', 'CASO', 'DISPERATO', 'AMORE', 'VERO'], phrases: ['croce rossa', 'segno di croce', 'segno particolare', 'caso particolare', 'caso disperato', 'amore disperato', 'vero amore'] },
  { words: ['BUONA', 'SALUTE', 'MENTALE', 'SFORZO', 'ENORME', 'SUCCESSO', 'CLAMOROSO', 'FLOP'], phrases: ['buona salute', 'salute mentale', 'sforzo mentale', 'sforzo enorme', 'enorme successo', 'successo clamoroso', 'flop clamoroso'] },
  { words: ['CALDA', 'ACCOGLIENZA', 'CORDIALE', 'SALUTO', 'FORMALE', 'ABITO', 'SCURO', 'VESTITO'], phrases: ['calda accoglienza', 'accoglienza cordiale', 'saluto cordiale', 'saluto formale', 'abito formale', 'abito scuro', 'vestito scuro'] },
  { words: ['SGUARDO', 'TRISTE', 'NOTIZIA', 'INASPETTATA', 'VISITA', 'GRADITA', 'SORPRESA', 'PIACEVOLE'], phrases: ['sguardo triste', 'triste notizia', 'notizia inaspettata', 'visita inaspettata', 'visita gradita', 'gradita sorpresa', 'sorpresa piacevole'] },
  { words: ['LEGGERA', 'BREZZA', 'MARINA', 'ACCADEMIA', 'MILITARE', 'SERVIZIO', 'CIVILE', 'GUERRA'], phrases: ['brezza leggera', 'brezza marina', 'accademia marina', 'accademia militare', 'servizio militare', 'servizio civile', 'guerra civile'] },
  { words: ['ULTIMA', 'SPERANZA', 'VANA', 'ATTESA', 'INUTILE', 'SFORZO', 'SPRECATO', 'TEMPO'], phrases: ['ultima speranza', 'vana speranza', 'vana attesa', 'attesa inutile', 'sforzo inutile', 'sforzo sprecato', 'tempo sprecato'] },
  { words: ['SECONDA', 'MANO', 'PESANTE', 'VALIGIA', 'PIENA', 'GIORNATA', 'FATICOSA', 'SALITA'], phrases: ['seconda mano', 'mano pesante', 'valigia pesante', 'valigia piena', 'giornata piena', 'giornata faticosa', 'salita faticosa'] },
  { words: ['TERZA', 'ETA', 'MEDIA', 'STAGIONE', 'ESTIVA', 'VESTITO', 'LEGGERO', 'PESO'], phrases: ['terza età', 'età media', 'media stagione', 'stagione estiva', 'vestito estivo', 'vestito leggero', 'peso leggero'] },
  { words: ['QUARTA', 'PARETE', 'BIANCA', 'CAMICIA', 'PULITA', 'COSCIENZA', 'SPORCA', 'FEDINA'], phrases: ['quarta parete', 'parete bianca', 'camicia bianca', 'camicia pulita', 'coscienza pulita', 'coscienza sporca', 'fedina sporca'] },
  { words: ['ALTA', 'MODA', 'VECCHIA', 'SIGNORA', 'GENTILE', 'PAROLA', 'ULTIMA', 'SERA'], phrases: ['alta moda', 'moda vecchia', 'vecchia signora', 'signora gentile', 'parola gentile', 'ultima parola', 'ultima sera'] },
  { words: ['BASSA', 'MAREA', 'ALTA', 'QUOTA', 'MASSIMA', 'CURA', 'INTENSIVA', 'TERAPIA'], phrases: ['bassa marea', 'alta marea', 'alta quota', 'quota massima', 'massima cura', 'cura intensiva', 'terapia intensiva'] },
  { words: ['VERA', 'AMICA', 'CARA', 'PERSONA', 'GENTILE', 'RISPOSTA', 'SECCA', 'LEGNA'], phrases: ['vera amica', 'amica cara', 'cara persona', 'persona gentile', 'risposta gentile', 'risposta secca', 'legna secca'] },
  { words: ['FALSA', 'PARTENZA', 'LENTA', 'ANDATURA', 'PESANTE', 'ARIA', 'PULITA', 'CASA'], phrases: ['falsa partenza', 'partenza lenta', 'andatura lenta', 'andatura pesante', 'aria pesante', 'aria pulita', 'casa pulita'] },
  { words: ['BUON', 'GUSTO', 'PESSIMO', 'ESEMPIO', 'UNICO', 'OCCASIONE', 'ORO', 'ETA'], phrases: ['buon gusto', 'pessimo gusto', 'pessimo esempio', 'esempio unico', 'occasione unica', "occasione d'oro", "età dell'oro"] },
  { words: ['PRIMA', 'COLAZIONE', 'ABBONDANTE', 'PRANZO', 'LEGGERO', 'SONNO', 'PROFONDO', 'BLU'], phrases: ['prima colazione', 'colazione abbondante', 'pranzo abbondante', 'pranzo leggero', 'sonno leggero', 'sonno profondo', 'blu profondo'] },
];

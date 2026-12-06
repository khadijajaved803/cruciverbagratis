// Pool dei puzzle per bambini: 60 schemi distinti per tema, generati con
// scripts/generate-kids-pool.ts dal generatore di cruciverba (stessa logica
// del gioco del giorno). La pagina dei bambini ne prende uno al giorno in
// rotazione, così lo schema è nuovo ogni giorno e non si ripete per 60
// giorni. Le definizioni hanno tutte l'emoji illustrata. Per schemi sempre
// nuovi servono più parole per tema: la lista di Cibo ne ha solo 13 e i
// suoi schemi da 6 parole sono al massimo una settantina.
import type { KidsPuzzle } from './kidsPuzzles';

export const KIDS_PUZZLE_POOL: Record<string, KidsPuzzle[]> = {
  "animali": [
    {
      "id": "bambini-animali-1",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R##T#",
        "#GATTO#",
        "##N##P#",
        "#GALLO#",
        "###U###",
        "###P###",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-2",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "#CANE##",
        "##N##V#",
        "#GATTO#",
        "###O#L#",
        "###P#P#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-3",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#G###C#",
        "#APE#A#",
        "#L###N#",
        "#LEONE#",
        "#O#R###",
        "###S###",
        "TOPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-4",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "##APE##",
        "##N##V#",
        "#GALLO#",
        "###U#L#",
        "###P#P#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-5",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#######",
        "#GATTO#",
        "##P####",
        "#LEONE#",
        "#U#R###",
        "#P#S###",
        "TOPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-6",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#######",
        "#GALLO#",
        "##P####",
        "#LEONE#",
        "#U#R###",
        "#P#S###",
        "TOPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-7",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "##APE##",
        "##N##V#",
        "#GALLO#",
        "###U#L#",
        "###P#P#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-8",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "GATTO##",
        "##O##A#",
        "##P##P#",
        "#VOLPE#",
        "###U###",
        "###P###",
        "ORSO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-9",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#####C#",
        "##A##A#",
        "##P##N#",
        "#LEONE#",
        "#U#R###",
        "#P#S###",
        "TOPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-10",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##VOLPE",
        "#G#R###",
        "#A#S#P#",
        "#LEONE#",
        "#L###S#",
        "TOPO#C#",
        "#####E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-11",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "##APE##",
        "##N##T#",
        "#GALLO#",
        "###U#P#",
        "###P#O#",
        "ORSO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-12",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##O##C#",
        "##RANA#",
        "##S##N#",
        "#VOLPE#",
        "###U###",
        "###P###",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-13",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#####C#",
        "##A##A#",
        "##P##N#",
        "#LEONE#",
        "#U#R###",
        "#PESCE#",
        "#O#O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-14",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#GATTO#",
        "#A#O###",
        "#L#P#P#",
        "#LEONE#",
        "#O###S#",
        "#####C#",
        "#VOLPE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        }
      ]
    },
    {
      "id": "bambini-animali-15",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "LEONE##",
        "##R####",
        "##S##P#",
        "#VOLPE#",
        "###U#S#",
        "###P#C#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-16",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#######",
        "#GATTO#",
        "##P####",
        "#LEONE#",
        "#U#R###",
        "#PESCE#",
        "#O#O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-17",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##O##C#",
        "##RANA#",
        "##S##N#",
        "#VOLPE#",
        "###U###",
        "#TOPO##",
        "###O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-18",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##TOPO#",
        "#V#R###",
        "#O#S#P#",
        "#LEONE#",
        "#P###S#",
        "#E###C#",
        "##CANE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        }
      ]
    },
    {
      "id": "bambini-animali-19",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##GATTO",
        "#####O#",
        "##C##P#",
        "#GALLO#",
        "##N#U##",
        "APE#P##",
        "####O##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-20",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##C####",
        "##APE##",
        "##N##P#",
        "#LEONE#",
        "#U#R#S#",
        "#P#S#C#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-21",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#######",
        "#RANA##",
        "##P##P#",
        "#LEONE#",
        "#U#R#S#",
        "#P#S#C#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-22",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R##T#",
        "#GATTO#",
        "##N##P#",
        "#GALLO#",
        "###U###",
        "##APE##",
        "###O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-23",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R##T#",
        "#GATTO#",
        "##N##P#",
        "#GALLO#",
        "###U###",
        "VOLPE##",
        "###O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        }
      ]
    },
    {
      "id": "bambini-animali-24",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##TOPO#",
        "#####R#",
        "##C##S#",
        "#GALLO#",
        "##N#U##",
        "APE#P##",
        "####O##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-25",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "TOPO#C#",
        "###R#A#",
        "###S#N#",
        "#LEONE#",
        "#U#####",
        "#PESCE#",
        "#O#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-26",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "MUCCA##",
        "##A##A#",
        "##N##P#",
        "#LEONE#",
        "#U#R###",
        "#P#S###",
        "TOPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "MUCCA",
          "clue": "🐮 Fa muu"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-27",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#V#####",
        "TOPO###",
        "#L#R#L#",
        "#PESCE#",
        "#E#O#O#",
        "#####N#",
        "###APE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-28",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "MUCCA##",
        "##A####",
        "##N##P#",
        "#LEONE#",
        "###R#S#",
        "###S#C#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "MUCCA",
          "clue": "🐮 Fa muu"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-29",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##C####",
        "#RANA##",
        "##N##P#",
        "#LEONE#",
        "#U#R#S#",
        "#P#S#C#",
        "TOPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-30",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TOPO##",
        "##R##A#",
        "##S##P#",
        "#VOLPE#",
        "###U###",
        "###P###",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-31",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##C####",
        "#RANA##",
        "##N##P#",
        "#LEONE#",
        "#U###S#",
        "#P###C#",
        "#O#APE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-32",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##C####",
        "##APE##",
        "##N####",
        "#LEONE#",
        "#U#R###",
        "#PESCE#",
        "#O#O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-33",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#ORSO##",
        "##A##L#",
        "##N##E#",
        "#GATTO#",
        "###O#N#",
        "###P#E#",
        "LUPO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        }
      ]
    },
    {
      "id": "bambini-animali-34",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "GATTO##",
        "##O##A#",
        "##P##P#",
        "#VOLPE#",
        "###U###",
        "###P###",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-35",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "###T#C#",
        "ORSO#A#",
        "###P#N#",
        "#LEONE#",
        "#U#####",
        "APE####",
        "#O#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-36",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#G###C#",
        "#APE#A#",
        "#L###N#",
        "#LEONE#",
        "#O#R###",
        "###S###",
        "##VOLPE"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        }
      ]
    },
    {
      "id": "bambini-animali-37",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#V#####",
        "TOPO###",
        "#L#R#L#",
        "#PESCE#",
        "#E#O#O#",
        "#####N#",
        "##CANE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        }
      ]
    },
    {
      "id": "bambini-animali-38",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#ORSO##",
        "##A####",
        "##N##V#",
        "#GATTO#",
        "###O#L#",
        "###P#P#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-39",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##O####",
        "##RANA#",
        "##S##P#",
        "#VOLPE#",
        "###U###",
        "#TOPO##",
        "###O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-40",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "GATTO##",
        "##O####",
        "##P##P#",
        "#VOLPE#",
        "###U#S#",
        "###P#C#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-41",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##O##C#",
        "##RANA#",
        "##S##N#",
        "#VOLPE#",
        "###U###",
        "##APE##",
        "###O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-42",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R##T#",
        "#GATTO#",
        "##N##P#",
        "#GALLO#",
        "###U###",
        "###P###",
        "ORSO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-43",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##C####",
        "#GALLO#",
        "##N####",
        "#LEONE#",
        "###R##A",
        "###S##P",
        "##VOLPE"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 4,
          "col": 6,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        }
      ]
    },
    {
      "id": "bambini-animali-44",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#GATTO#",
        "#####R#",
        "##C##S#",
        "#GALLO#",
        "##N#U##",
        "APE#P##",
        "###TOPO"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 7,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        }
      ]
    },
    {
      "id": "bambini-animali-45",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#GALLO#",
        "#####R#",
        "##C##S#",
        "#GATTO#",
        "##N#O##",
        "APE#P##",
        "####O##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-46",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TOPO##",
        "##R####",
        "##S##P#",
        "#VOLPE#",
        "###U#S#",
        "###P#C#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-47",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##GALLO",
        "#####U#",
        "##C##P#",
        "#GATTO#",
        "##N#O##",
        "APE#P##",
        "####O##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-48",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "GATTO##",
        "###O#A#",
        "###P#P#",
        "#LEONE#",
        "#U#####",
        "#PESCE#",
        "#O#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-49",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "TOPO#C#",
        "###R#A#",
        "###S#N#",
        "#LEONE#",
        "#U#####",
        "APE####",
        "#O#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-50",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "GATTO##",
        "###O#A#",
        "###P#P#",
        "#LEONE#",
        "#U#####",
        "#P#####",
        "#ORSO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-51",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##VOLPE",
        "###R###",
        "###S#P#",
        "#LEONE#",
        "#U###S#",
        "#P###C#",
        "#O#APE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-52",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "##APE##",
        "##N##V#",
        "#GATTO#",
        "###O#L#",
        "###P#P#",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    },
    {
      "id": "bambini-animali-53",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##VOLPE",
        "###R###",
        "###S#P#",
        "#LEONE#",
        "#U###S#",
        "APE##C#",
        "#O###E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-54",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#GATTO#",
        "#A#O###",
        "#L#P#P#",
        "#LEONE#",
        "#O###S#",
        "#####C#",
        "##CANE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "GATTO",
          "clue": "🐱 Fa miao"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        }
      ]
    },
    {
      "id": "bambini-animali-55",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##T####",
        "LEONE##",
        "##P##P#",
        "#VOLPE#",
        "###U#S#",
        "###P#C#",
        "ORSO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-56",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "#G#####",
        "RANA###",
        "#L###P#",
        "#LEONE#",
        "#O#R#S#",
        "###S#C#",
        "LUPO#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        }
      ]
    },
    {
      "id": "bambini-animali-57",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "###T###",
        "ORSO#A#",
        "###P#P#",
        "#LEONE#",
        "#U#####",
        "#PESCE#",
        "#O#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        }
      ]
    },
    {
      "id": "bambini-animali-58",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##R####",
        "#CANE##",
        "##N##T#",
        "#GALLO#",
        "###U#P#",
        "###P#O#",
        "ORSO###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "CANE",
          "clue": "🐶 Fa bau bau"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "GALLO",
          "clue": "🐓 Canta all'alba"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        }
      ]
    },
    {
      "id": "bambini-animali-59",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##TOPO#",
        "#V#R###",
        "#O#S#P#",
        "#LEONE#",
        "#P###S#",
        "#E###C#",
        "###APE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "TOPO",
          "clue": "🐭 Il gatto lo rincorre"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PESCE",
          "clue": "🐟 Nuota nel mare"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        }
      ]
    },
    {
      "id": "bambini-animali-60",
      "theme": "Animali",
      "level": "facile",
      "size": 7,
      "grid": [
        "##O####",
        "##RANA#",
        "##S##P#",
        "#VOLPE#",
        "###U###",
        "###P###",
        "#LEONE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ORSO",
          "clue": "🐻 Dorme in letargo"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "RANA",
          "clue": "🐸 Salta nello stagno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "APE",
          "clue": "🐝 Fa il miele"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 1,
          "answer": "VOLPE",
          "clue": "🦊 Ha la coda rossa e folta"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUPO",
          "clue": "🐺 Ulula di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LEONE",
          "clue": "🦁 Il re della savana"
        }
      ]
    }
  ],
  "cibo": [
    {
      "id": "bambini-cibo-1",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#S#P#",
        "BANANA#",
        "###L#S#",
        "PANE#T#",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-2",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E##A##",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-3",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M#C#",
        "PANE#A#",
        "#L#L#R#",
        "GELATO#",
        "#####T#",
        "BANANA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        }
      ]
    },
    {
      "id": "bambini-cibo-4",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M#U###",
        "#E#O###",
        "#L#V#P#",
        "CAROTA#",
        "##I##S#",
        "##S##T#",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-5",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#L#P#",
        "BANANA#",
        "###T#S#",
        "###T#T#",
        "SALE#A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-6",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#S#",
        "CAROTA#",
        "#N###L#",
        "MELA#E#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-7",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M###",
        "PANE###",
        "#L#L#T#",
        "GELATO#",
        "#####R#",
        "#####T#",
        "#PIZZA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "PIZZA",
          "clue": "🍕 La preferita dei bambini"
        }
      ]
    },
    {
      "id": "bambini-cibo-8",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E##A##",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-9",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M###",
        "PANE###",
        "#L#L#T#",
        "GELATO#",
        "#####R#",
        "#CAROTA",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        }
      ]
    },
    {
      "id": "bambini-cibo-10",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#S#",
        "CAROTA#",
        "#S###L#",
        "#T###E#",
        "LATTE##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-11",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##P##",
        "#E#SALE",
        "#L##S##",
        "CAROTA#",
        "##I#A##",
        "##S####",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-12",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##P##",
        "#E#SALE",
        "#L##S##",
        "CAROTA#",
        "##I#A##",
        "##S####",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-13",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M###",
        "SALE###",
        "#N#L#T#",
        "GELATO#",
        "#####R#",
        "##LATTE",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-14",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M#C#",
        "SALE#A#",
        "#N#L#R#",
        "GELATO#",
        "#####T#",
        "#TORTA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-15",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##P##",
        "#E#PANE",
        "#L##S##",
        "CAROTA#",
        "##I#A##",
        "##S####",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-16",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M#C#",
        "PANE#A#",
        "#L#L#R#",
        "GELATO#",
        "#####T#",
        "#PASTA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        }
      ]
    },
    {
      "id": "bambini-cibo-17",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#L#",
        "BANANA#",
        "###S#T#",
        "###T#T#",
        "##SALE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-18",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#L#",
        "CAROTA#",
        "#N###T#",
        "MELA#T#",
        "#####E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-19",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#P#",
        "BANANA#",
        "###N#S#",
        "SALE#T#",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-20",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#L#",
        "BANANA#",
        "###S#T#",
        "###T#T#",
        "##PANE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-21",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M###",
        "PANE###",
        "#L#L#T#",
        "GELATO#",
        "#####R#",
        "##PASTA",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        }
      ]
    },
    {
      "id": "bambini-cibo-22",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#S#",
        "BANANA#",
        "###S#L#",
        "#LATTE#",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-23",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#P#",
        "CAROTA#",
        "#N###S#",
        "MELA#T#",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-24",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M#C#",
        "PANE#A#",
        "#L#L#R#",
        "GELATO#",
        "#####T#",
        "#TORTA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-25",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M#U###",
        "#E#O###",
        "#L#V#P#",
        "CAROTA#",
        "##I##N#",
        "##SALE#",
        "##O####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-26",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#P#",
        "BANANA#",
        "###S#N#",
        "#LATTE#",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-27",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#PIZZA#",
        "#A#####",
        "#N#L#U#",
        "GELATO#",
        "###T#V#",
        "###T#O#",
        "SALE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "PIZZA",
          "clue": "🍕 La preferita dei bambini"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-28",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#T#S#",
        "CAROTA#",
        "###R#L#",
        "#LATTE#",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-29",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M#C#",
        "PANE#A#",
        "#L#L#R#",
        "GELATO#",
        "#####T#",
        "#PIZZA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PIZZA",
          "clue": "🍕 La preferita dei bambini"
        }
      ]
    },
    {
      "id": "bambini-cibo-30",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#S#S#L#",
        "CAROTA#",
        "#L###T#",
        "MELA#T#",
        "#####E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-31",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M###",
        "PANE###",
        "#L#L#T#",
        "GELATO#",
        "#####R#",
        "#####T#",
        "BANANA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        }
      ]
    },
    {
      "id": "bambini-cibo-32",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M#C#",
        "SALE#A#",
        "#N#L#R#",
        "GELATO#",
        "#####T#",
        "#PASTA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        }
      ]
    },
    {
      "id": "bambini-cibo-33",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##L##",
        "#E#PANE",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-34",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M#C#",
        "SALE#A#",
        "#N#L#R#",
        "GELATO#",
        "#####T#",
        "#PIZZA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "PIZZA",
          "clue": "🍕 La preferita dei bambini"
        }
      ]
    },
    {
      "id": "bambini-cibo-35",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#L#P#",
        "BANANA#",
        "###T#N#",
        "###T#E#",
        "SALE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-36",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#L#",
        "CAROTA#",
        "#S###T#",
        "#T###T#",
        "PANE#E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-37",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#L#S#",
        "BANANA#",
        "###T#L#",
        "###T#E#",
        "PANE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-38",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##P##",
        "#E#PANE",
        "#L##S##",
        "CAROTA#",
        "##I#A##",
        "##S####",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-39",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##L##",
        "#E#PANE",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-40",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#S#S#P#",
        "CAROTA#",
        "#L###S#",
        "MELA#T#",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-41",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M#C#",
        "SALE#A#",
        "#N#L#R#",
        "GELATO#",
        "#####T#",
        "BANANA#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        }
      ]
    },
    {
      "id": "bambini-cibo-42",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#S#S#P#",
        "CAROTA#",
        "#L###N#",
        "MELA#E#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-43",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#L#P#",
        "BANANA#",
        "###T#S#",
        "###T#T#",
        "PANE#A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-44",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#T#P#",
        "CAROTA#",
        "###R#N#",
        "#LATTE#",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-45",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M###",
        "SALE###",
        "#N#L#T#",
        "GELATO#",
        "#####R#",
        "#####T#",
        "#PIZZA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "PIZZA",
          "clue": "🍕 La preferita dei bambini"
        }
      ]
    },
    {
      "id": "bambini-cibo-46",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#P#L#",
        "BANANA#",
        "###N#T#",
        "SALE#T#",
        "#####E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-47",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#S#M###",
        "PANE###",
        "#L#L#T#",
        "GELATO#",
        "#####R#",
        "##LATTE",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    },
    {
      "id": "bambini-cibo-48",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#S#L#",
        "BANANA#",
        "###L#T#",
        "PANE#T#",
        "#####E#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-49",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M###",
        "SALE###",
        "#N#L#T#",
        "GELATO#",
        "#####R#",
        "#####T#",
        "BANANA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "BANANA",
          "clue": "🍌 Frutto giallo"
        }
      ]
    },
    {
      "id": "bambini-cibo-50",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M###",
        "SALE###",
        "#N#L#T#",
        "GELATO#",
        "#####R#",
        "#CAROTA",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        }
      ]
    },
    {
      "id": "bambini-cibo-51",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#P#",
        "CAROTA#",
        "#S###N#",
        "#T###E#",
        "SALE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-52",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#S#S#L#",
        "CAROTA#",
        "#L###T#",
        "#E###T#",
        "##PANE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        }
      ]
    },
    {
      "id": "bambini-cibo-53",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##L##",
        "#E#SALE",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#TORTA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        }
      ]
    },
    {
      "id": "bambini-cibo-54",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#M##L##",
        "#E#SALE",
        "#L##T##",
        "CAROTA#",
        "##I#E##",
        "##S####",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 3,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-55",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#P#M###",
        "SALE###",
        "#N#L#T#",
        "GELATO#",
        "#####R#",
        "##PASTA",
        "#####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "GELATO",
          "clue": "🍦 Freddo e dolce"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        }
      ]
    },
    {
      "id": "bambini-cibo-56",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#L#",
        "CAROTA#",
        "#N###T#",
        "#E###T#",
        "##SALE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        }
      ]
    },
    {
      "id": "bambini-cibo-57",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#L#S#P#",
        "CAROTA#",
        "#T###S#",
        "#T###T#",
        "MELA#A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        }
      ]
    },
    {
      "id": "bambini-cibo-58",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L#U#S#",
        "CAROTA#",
        "###V#L#",
        "RISO#E#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        }
      ]
    },
    {
      "id": "bambini-cibo-59",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MIELE#",
        "#E#####",
        "#L###S#",
        "CAROTA#",
        "##I##L#",
        "##S##E#",
        "#UOVO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MIELE",
          "clue": "🍯 Dolce, lo fanno le api"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "MELA",
          "clue": "🍎 Una al giorno toglie il medico di torno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SALE",
          "clue": "🧂 Rende saporito"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "UOVO",
          "clue": "🥚 Lo fa la gallina"
        }
      ]
    },
    {
      "id": "bambini-cibo-60",
      "theme": "Cibo",
      "level": "facile",
      "size": 7,
      "grid": [
        "#TORTA#",
        "###I###",
        "#P#S#P#",
        "CAROTA#",
        "#S###N#",
        "#T###E#",
        "LATTE##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "TORTA",
          "clue": "🎂 Dolce di compleanno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "RISO",
          "clue": "🍚 Bianco, si mangia con il cucchiaio"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PASTA",
          "clue": "🍝 La mangi con il sugo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PANE",
          "clue": "🍞 Si mangia con la marmellata"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "CAROTA",
          "clue": "🥕 La mangia il coniglio"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "LATTE",
          "clue": "🥛 Lo dà la mucca"
        }
      ]
    }
  ],
  "scuola": [
    {
      "id": "bambini-scuola-1",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z####E#",
        "A#LIBRO",
        "I####B#",
        "NUVOLA#",
        "O###U##",
        "####N##",
        "#CASA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        }
      ]
    },
    {
      "id": "bambini-scuola-2",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##MARE#",
        "C####R#",
        "A####B#",
        "STELLA#",
        "A##U###",
        "###NEVE",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 3,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        }
      ]
    },
    {
      "id": "bambini-scuola-3",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z####E#",
        "A#LIBRO",
        "I####B#",
        "NUVOLA#",
        "O###U##",
        "####N##",
        "SEDIA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        }
      ]
    },
    {
      "id": "bambini-scuola-4",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#####C#",
        "#SEDIA#",
        "#####S#",
        "STELLA#",
        "O#R####",
        "L#B####",
        "E#ACQUA"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        }
      ]
    },
    {
      "id": "bambini-scuola-5",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "SEDIA##",
        "#R#####",
        "#B#L#B#",
        "MATITA#",
        "###B#R#",
        "###R#C#",
        "NUVOLA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        }
      ]
    },
    {
      "id": "bambini-scuola-6",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z#GIOCO",
        "A####A#",
        "I####S#",
        "NUVOLA#",
        "O###U##",
        "####N##",
        "BARCA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        }
      ]
    },
    {
      "id": "bambini-scuola-7",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "NEVE###",
        "#R#####",
        "#B#G#B#",
        "MATITA#",
        "###O#R#",
        "###C#C#",
        "NUVOLA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        }
      ]
    },
    {
      "id": "bambini-scuola-8",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "TRENO##",
        "###E#F#",
        "P##V#I#",
        "ALBERO#",
        "L####R#",
        "LUNA#E#",
        "A######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 0,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        }
      ]
    },
    {
      "id": "bambini-scuola-9",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "###SOLE",
        "C####U#",
        "A#F##N#",
        "SCUOLA#",
        "A#O####",
        "##C####",
        "FIORE##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        }
      ]
    },
    {
      "id": "bambini-scuola-10",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##N####",
        "TRENO##",
        "##V##P#",
        "STELLA#",
        "O####L#",
        "L####L#",
        "ERBA#A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-11",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MARE##",
        "C#C####",
        "A#Q##P#",
        "SCUOLA#",
        "A#A##L#",
        "#####L#",
        "FOGLIA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "FOGLIA",
          "clue": "🍂 Cade dall'albero"
        }
      ]
    },
    {
      "id": "bambini-scuola-12",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#LIBRO#",
        "#U#####",
        "#N#G#B#",
        "MATITA#",
        "###O#R#",
        "###C#C#",
        "SCUOLA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        }
      ]
    },
    {
      "id": "bambini-scuola-13",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "ACQUA##",
        "#A#####",
        "#S#L###",
        "MATITA#",
        "A##B###",
        "R#TRENO",
        "E##O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        }
      ]
    },
    {
      "id": "bambini-scuola-14",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "SEDIA##",
        "#R#####",
        "#B#F#P#",
        "MATITA#",
        "###O#L#",
        "###R#L#",
        "NEVE#A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        }
      ]
    },
    {
      "id": "bambini-scuola-15",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "####F##",
        "#SEDIA#",
        "B#R#O##",
        "ALBERO#",
        "R#A#E##",
        "C######",
        "ACQUA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 4,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 0,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        }
      ]
    },
    {
      "id": "bambini-scuola-16",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#L#SOLE",
        "#U#E###",
        "#N#D#Z#",
        "MATITA#",
        "###A#I#",
        "#####N#",
        "#LIBRO#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 0,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        }
      ]
    },
    {
      "id": "bambini-scuola-17",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#BARCA#",
        "C#C####",
        "A#Q##Z#",
        "SCUOLA#",
        "A#A##I#",
        "#####N#",
        "#FUOCO#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        }
      ]
    },
    {
      "id": "bambini-scuola-18",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#B###C#",
        "MARE#A#",
        "#R###S#",
        "SCUOLA#",
        "#A##U##",
        "####N##",
        "#ERBA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-19",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "SCUOLA#",
        "#A#####",
        "#S#F#M#",
        "MATITA#",
        "###O#R#",
        "###R#E#",
        "SOLE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        }
      ]
    },
    {
      "id": "bambini-scuola-20",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#SCUOLA",
        "#####U#",
        "#####N#",
        "STELLA#",
        "O#R####",
        "L#B####",
        "E#ACQUA"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        }
      ]
    },
    {
      "id": "bambini-scuola-21",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#E#####",
        "TRENO##",
        "#B###P#",
        "MATITA#",
        "A####L#",
        "R##SOLE",
        "E####A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        }
      ]
    },
    {
      "id": "bambini-scuola-22",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "SEDIA##",
        "#R#####",
        "#B#F#Z#",
        "MATITA#",
        "###O#I#",
        "##TRENO",
        "###E#O#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        }
      ]
    },
    {
      "id": "bambini-scuola-23",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##GIOCO",
        "#F###A#",
        "#U###S#",
        "FOGLIA#",
        "#C#U###",
        "#O#N###",
        "##ZAINO"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "FOGLIA",
          "clue": "🍂 Cade dall'albero"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        }
      ]
    },
    {
      "id": "bambini-scuola-24",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#B###E#",
        "#ALBERO",
        "#R###B#",
        "SCUOLA#",
        "#A##U##",
        "####N##",
        "SEDIA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        }
      ]
    },
    {
      "id": "bambini-scuola-25",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#STELLA",
        "C####U#",
        "A#F##N#",
        "SCUOLA#",
        "A#O####",
        "##C####",
        "#SOLE##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        }
      ]
    },
    {
      "id": "bambini-scuola-26",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "ALBERO#",
        "#U#####",
        "#N#L#Z#",
        "MATITA#",
        "###B#I#",
        "###R#N#",
        "#GIOCO#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        }
      ]
    },
    {
      "id": "bambini-scuola-27",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#C#####",
        "ZAINO##",
        "#S###P#",
        "MATITA#",
        "A####L#",
        "R####L#",
        "E#ERBA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-28",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "TRENO##",
        "###U###",
        "#A#V#B#",
        "SCUOLA#",
        "#Q#L#R#",
        "LUNA#C#",
        "#A###A#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        }
      ]
    },
    {
      "id": "bambini-scuola-29",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#FIORE#",
        "C####R#",
        "A#S##B#",
        "STELLA#",
        "A#D####",
        "#LIBRO#",
        "##A####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        }
      ]
    },
    {
      "id": "bambini-scuola-30",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#SCUOLA",
        "#####U#",
        "#Z#G#N#",
        "MATITA#",
        "#I#O###",
        "#N#CASA",
        "#O#O###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 3,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        }
      ]
    },
    {
      "id": "bambini-scuola-31",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "C##N###",
        "A##E#G#",
        "S##V#I#",
        "ALBERO#",
        "#U###C#",
        "#N###O#",
        "ZAINO##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 5,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        }
      ]
    },
    {
      "id": "bambini-scuola-32",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#####E#",
        "#ALBERO",
        "#####B#",
        "FOGLIA#",
        "###U###",
        "###NEVE",
        "CASA###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "FOGLIA",
          "clue": "🍂 Cade dall'albero"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 3,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        }
      ]
    },
    {
      "id": "bambini-scuola-33",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "CASA###",
        "##O####",
        "##L##Z#",
        "STELLA#",
        "###U#I#",
        "###N#N#",
        "ERBA#O#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-34",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##SOLE#",
        "#G###R#",
        "#I###B#",
        "FOGLIA#",
        "#C#U###",
        "#O#N###",
        "##CASA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "GIOCO",
          "clue": "🧸 Ci si diverte"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "FOGLIA",
          "clue": "🍂 Cade dall'albero"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        }
      ]
    },
    {
      "id": "bambini-scuola-35",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##N##C#",
        "##ERBA#",
        "##V##S#",
        "STELLA#",
        "###U###",
        "ZAINO##",
        "###A###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        }
      ]
    },
    {
      "id": "bambini-scuola-36",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "C##N###",
        "A##E###",
        "S##V#S#",
        "ALBERO#",
        "#U###L#",
        "#N###E#",
        "MARE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 1,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        }
      ]
    },
    {
      "id": "bambini-scuola-37",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#####L#",
        "C#ACQUA",
        "A####N#",
        "STELLA#",
        "A#R####",
        "##B####",
        "#ZAINO#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        }
      ]
    },
    {
      "id": "bambini-scuola-38",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "SEDIA##",
        "#R#####",
        "#B#L#Z#",
        "MATITA#",
        "###B#I#",
        "##TRENO",
        "###O#O#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        }
      ]
    },
    {
      "id": "bambini-scuola-39",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#NUVOLA",
        "#####U#",
        "#B#F#N#",
        "MATITA#",
        "#R#O###",
        "#C#R###",
        "#A#ERBA"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 3,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-40",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "NEVE###",
        "#R#####",
        "#B#L#B#",
        "MATITA#",
        "###B#R#",
        "###R#C#",
        "SCUOLA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        }
      ]
    },
    {
      "id": "bambini-scuola-41",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##SOLE#",
        "#####R#",
        "#P#F#B#",
        "MATITA#",
        "#L#O###",
        "#L#R###",
        "MARE###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        }
      ]
    },
    {
      "id": "bambini-scuola-42",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "###M#S#",
        "##BARCA",
        "Z##R#U#",
        "ALBERO#",
        "I####L#",
        "NUVOLA#",
        "O######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        }
      ]
    },
    {
      "id": "bambini-scuola-43",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "BARCA##",
        "#C#####",
        "#Q#S#M#",
        "NUVOLA#",
        "#A#L#R#",
        "##NEVE#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        }
      ]
    },
    {
      "id": "bambini-scuola-44",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##NEVE#",
        "#S###R#",
        "#C#S#B#",
        "NUVOLA#",
        "#O#L###",
        "ALBERO#",
        "#A#####"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 1,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 0,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        }
      ]
    },
    {
      "id": "bambini-scuola-45",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z####E#",
        "A#FIORE",
        "I####B#",
        "NUVOLA#",
        "O###U##",
        "####N##",
        "SEDIA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        }
      ]
    },
    {
      "id": "bambini-scuola-46",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z#FUOCO",
        "A####A#",
        "I##S#S#",
        "NUVOLA#",
        "O##L###",
        "#STELLA",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        }
      ]
    },
    {
      "id": "bambini-scuola-47",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#SCUOLA",
        "#####U#",
        "###S#N#",
        "NUVOLA#",
        "E##L###",
        "V##ERBA",
        "E######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 3,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        }
      ]
    },
    {
      "id": "bambini-scuola-48",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#C#SOLE",
        "MARE###",
        "#S#D#P#",
        "MATITA#",
        "###A#L#",
        "#####L#",
        "STELLA#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 0,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 3,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        }
      ]
    },
    {
      "id": "bambini-scuola-49",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##FUOCO",
        "L####A#",
        "U##S#S#",
        "NUVOLA#",
        "A##L###",
        "##SEDIA",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "FUOCO",
          "clue": "🔥 Scalda e brucia"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "SEDIA",
          "clue": "🪑 Ci si siede"
        }
      ]
    },
    {
      "id": "bambini-scuola-50",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "ACQUA##",
        "#A#####",
        "#S#L###",
        "MATITA#",
        "A##B###",
        "R##R###",
        "E#SOLE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 0,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        }
      ]
    },
    {
      "id": "bambini-scuola-51",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##PALLA",
        "#####U#",
        "#####N#",
        "STELLA#",
        "O#R####",
        "L#B####",
        "E#ACQUA"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 2,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        }
      ]
    },
    {
      "id": "bambini-scuola-52",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z####E#",
        "A#LIBRO",
        "I####B#",
        "NUVOLA#",
        "O###U##",
        "####N##",
        "BARCA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 2,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        }
      ]
    },
    {
      "id": "bambini-scuola-53",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#C###E#",
        "#A###R#",
        "#S#F#B#",
        "MATITA#",
        "A##O###",
        "R#TRENO",
        "E##E###"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 5,
          "col": 2,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        }
      ]
    },
    {
      "id": "bambini-scuola-54",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#B###E#",
        "#ALBERO",
        "#R###B#",
        "SCUOLA#",
        "#A##U##",
        "####N##",
        "#CASA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 1,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 1,
          "col": 1,
          "answer": "ALBERO",
          "clue": "🌳 Ha foglie e rami"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        }
      ]
    },
    {
      "id": "bambini-scuola-55",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#STELLA",
        "#####U#",
        "#M#L#N#",
        "MATITA#",
        "#R#B###",
        "#E#R###",
        "##SOLE#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 1,
          "answer": "MARE",
          "clue": "🌊 Ci si fa il bagno d'estate"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        }
      ]
    },
    {
      "id": "bambini-scuola-56",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##NEVE#",
        "#####R#",
        "#####B#",
        "STELLA#",
        "O##U###",
        "L##N###",
        "E#PALLA"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 3,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 6,
          "col": 2,
          "answer": "PALLA",
          "clue": "⚽ Rotola e rimbalza"
        }
      ]
    },
    {
      "id": "bambini-scuola-57",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#MATITA",
        "C#C####",
        "A#Q##Z#",
        "SCUOLA#",
        "A#A##I#",
        "#####N#",
        "#LIBRO#"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "MATITA",
          "clue": "✏️ Serve per scrivere"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 5,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 1,
          "answer": "LIBRO",
          "clue": "📖 Si legge"
        }
      ]
    },
    {
      "id": "bambini-scuola-58",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "Z#BARCA",
        "A####A#",
        "I##S#S#",
        "NUVOLA#",
        "O##L###",
        "#TRENO#",
        "#######"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 0,
          "answer": "ZAINO",
          "clue": "🎒 Ci stanno i libri"
        },
        {
          "number": 2,
          "direction": "across",
          "row": 0,
          "col": 2,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 2,
          "col": 3,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "NUVOLA",
          "clue": "☁️ Porta la pioggia"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 5,
          "col": 1,
          "answer": "TRENO",
          "clue": "🚂 Viaggia sui binari"
        }
      ]
    },
    {
      "id": "bambini-scuola-59",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "##A##E#",
        "C#C##R#",
        "A#Q##B#",
        "SCUOLA#",
        "A#A#U##",
        "####N##",
        "BARCA##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "down",
          "row": 0,
          "col": 2,
          "answer": "ACQUA",
          "clue": "💧 Si beve"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 1,
          "col": 0,
          "answer": "CASA",
          "clue": "🏠 Ci abitiamo"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "SCUOLA",
          "clue": "🏫 Ci vanno i bambini"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        },
        {
          "number": 6,
          "direction": "across",
          "row": 6,
          "col": 0,
          "answer": "BARCA",
          "clue": "⛵ Galleggia sull'acqua"
        }
      ]
    },
    {
      "id": "bambini-scuola-60",
      "theme": "Scuola e natura",
      "level": "facile",
      "size": 7,
      "grid": [
        "#FIORE#",
        "#####R#",
        "##N##B#",
        "STELLA#",
        "O#V#U##",
        "L#E#N##",
        "E###A##"
      ],
      "words": [
        {
          "number": 1,
          "direction": "across",
          "row": 0,
          "col": 1,
          "answer": "FIORE",
          "clue": "🌸 Profuma in primavera"
        },
        {
          "number": 2,
          "direction": "down",
          "row": 0,
          "col": 5,
          "answer": "ERBA",
          "clue": "🌱 Cresce nel prato"
        },
        {
          "number": 3,
          "direction": "down",
          "row": 2,
          "col": 2,
          "answer": "NEVE",
          "clue": "❄️ Bianca e fredda"
        },
        {
          "number": 4,
          "direction": "across",
          "row": 3,
          "col": 0,
          "answer": "STELLA",
          "clue": "⭐ Brilla nel cielo di notte"
        },
        {
          "number": 4,
          "direction": "down",
          "row": 3,
          "col": 0,
          "answer": "SOLE",
          "clue": "☀️ Scalda di giorno"
        },
        {
          "number": 5,
          "direction": "down",
          "row": 3,
          "col": 4,
          "answer": "LUNA",
          "clue": "🌙 Brilla di notte"
        }
      ]
    }
  ]
};

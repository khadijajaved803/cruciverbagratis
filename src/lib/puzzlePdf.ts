import type { Puzzle } from '../data/puzzles';

export interface HiddenCellRef {
  row: number;
  col: number;
  index: number;
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'cruciverba'
  );
}

/** jsPDF's built-in fonts are WinAnsi; keep accents, drop the em/en dash. */
function clean(text: string): string {
  return text.replace(/—/g, '-').replace(/–/g, '-');
}

/**
 * Downloads the puzzle as a PDF with only the game in it: title, blank grid
 * with all the clues on page one, the solution (filled grid + answers +
 * hidden word) on the following pages. jsPDF is loaded lazily, only when
 * the user clicks download, so it never slows down the normal page load.
 */
export async function downloadPuzzlePdf(
  puzzle: Puzzle,
  title: string,
  hiddenCells?: HiddenCellRef[],
): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const pageW = 210;
  const pageH = 297;
  const margin = 15;
  const contentW = pageW - margin * 2;
  const size = puzzle.size;

  const numbers = new Map<string, number>();
  for (const w of puzzle.words) numbers.set(`${w.row},${w.col}`, w.number);
  const hiddenByPos = new Map<string, number>();
  for (const h of hiddenCells ?? []) hiddenByPos.set(`${h.row},${h.col}`, h.index);
  const hiddenWord = (hiddenCells ?? [])
    .slice()
    .sort((a, b) => a.index - b.index)
    .map((h) => puzzle.grid[h.row]?.[h.col] ?? '')
    .join('');
  const across = puzzle.words
    .filter((w) => w.direction === 'across')
    .sort((a, b) => a.number - b.number);
  const down = puzzle.words
    .filter((w) => w.direction === 'down')
    .sort((a, b) => a.number - b.number);

  const drawGrid = (yTop: number, filled: boolean): number => {
    const cell = contentW / size;
    // Inset every cell a little: adjacent black cells stay distinct boxes
    // separated by a thin white line, instead of merging into one solid block.
    const inset = 0.3;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const x = margin + c * cell + inset;
        const y = yTop + r * cell + inset;
        const w = cell - inset * 2;
        const ch = puzzle.grid[r][c];
        if (ch === '#') {
          doc.setFillColor(0, 0, 0);
          doc.rect(x, y, w, w, 'F');
        } else {
          doc.setDrawColor(0, 0, 0);
          doc.setLineWidth(0.2);
          doc.rect(x, y, w, w, 'S');
          const num = numbers.get(`${r},${c}`);
          if (num !== undefined) {
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(6);
            doc.text(String(num), x + 1, y + 3.5);
          }
          const hi = hiddenByPos.get(`${r},${c}`);
          if (hi !== undefined) {
            doc.setDrawColor(179, 39, 45);
            doc.setLineWidth(0.3);
            doc.circle(x + w - 2.8, y + 2.8, 2.2, 'S');
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(6);
            doc.setTextColor(179, 39, 45);
            doc.text(String(hi), x + w - 2.8, y + 4.8, { align: 'center' });
            doc.setTextColor(0, 0, 0);
          }
          if (filled) {
            const fs = Math.max(7, w * 0.55);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(fs);
            doc.text(ch, x + w / 2, y + w / 2 + fs * 0.35, { align: 'center' });
          }
        }
      }
    }
    return yTop + cell * size;
  };

  const clueText = (w: Puzzle['words'][number], withAnswer: boolean): string =>
    withAnswer ? `${w.number}. ${w.answer}` : `${w.number}. ${w.clue} (${w.answer.length})`;

  const measureClues = (withAnswer: boolean): number => {
    const colW = (contentW - 8) / 2;
    const countLines = (items: Puzzle['words']): number => {
      let n = 0;
      for (const w of items) n += doc.splitTextToSize(clean(clueText(w, withAnswer)), colW).length;
      return n;
    };
    const lines = Math.max(countLines(across), countLines(down));
    // heading + lines + small gaps
    return 8 + lines * 5 + (across.length + down.length) * 0.5;
  };

  const drawClues = (yStart: number, withAnswer: boolean): number => {
    const colW = (contentW - 8) / 2;
    const leftX = margin;
    const rightX = margin + colW + 8;
    const lineH = 5;
    const drawColumn = (
      x: number,
      heading: string,
      items: Puzzle['words'],
      y0: number,
    ): number => {
      let cy = y0;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(heading, x, cy);
      cy += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      for (const w of items) {
        const lines = doc.splitTextToSize(clean(clueText(w, withAnswer)), colW);
        for (const line of lines) {
          if (cy > pageH - margin - 4) {
            doc.addPage();
            cy = margin + 4;
          }
          doc.text(line, x, cy);
          cy += lineH;
        }
        cy += 0.5;
      }
      return cy;
    };
    const yLeft = drawColumn(leftX, 'Orizzontali', across, yStart);
    const yRight = drawColumn(rightX, 'Verticali', down, yStart);
    return Math.max(yLeft, yRight);
  };

  const drawHiddenBoxes = (yStart: number): number => {
    if (!hiddenCells || hiddenCells.length === 0) return yStart;
    let y = yStart + 4;
    if (y > pageH - margin - 18) {
      doc.addPage();
      y = margin + 4;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Parola nascosta', margin, y);
    y += 3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Completa la griglia, poi ricopia qui le lettere delle caselle cerchiate, in ordine.', margin, y);
    y += 5;
    const box = 9;
    const sorted = [...hiddenCells].sort((a, b) => a.index - b.index);
    sorted.forEach((h, i) => {
      const x = margin + i * (box + 1.5);
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.2);
      doc.rect(x, y, box, box, 'S');
      doc.setFontSize(6);
      doc.text(String(h.index), x + box / 2, y + box - 1.5, { align: 'center' });
    });
    return y + box + 4;
  };

  // ---- Page 1: blank grid + clues ----
  const cleanTitle = clean(title);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(cleanTitle, margin, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`${size} x ${size} - ${puzzle.words.length} definizioni`, margin, 27);
  doc.text('Griglia vuota e definizioni qui sotto, soluzione alla pagina dopo.', margin, 32);
  let y = drawGrid(38, false) + 6;
  if (y + measureClues(false) > pageH - margin) {
    doc.addPage();
    y = margin + 4;
  }
  y = drawClues(y, false);
  drawHiddenBoxes(y);

  // ---- Solution page: filled grid + answers + hidden word ----
  doc.addPage();
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(`Soluzione - ${cleanTitle}`, margin, 20);
  let sy = drawGrid(28, true) + 6;
  if (sy + measureClues(true) > pageH - margin) {
    doc.addPage();
    sy = margin + 4;
  }
  sy = drawClues(sy, true);
  if (hiddenWord) {
    if (sy > pageH - margin - 10) {
      doc.addPage();
      sy = margin + 4;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(`Parola nascosta: ${hiddenWord}`, margin, sy + 4);
  }

  doc.save(`${slugify(title)}.pdf`);
}

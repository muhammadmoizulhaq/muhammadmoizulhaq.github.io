import { EXPERIENCES, PROFILE, PROJECTS, SKILLS } from "@/lib/portfolio-data";

type PdfPage = { commands: string[]; y: number };
type CvItem = { text: string; bold?: boolean; bullet?: boolean };

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const PAGE_LEFT = 42;
const PAGE_RIGHT = PAGE_WIDTH - 42;
const LABEL_X = PAGE_LEFT;
const LABEL_WIDTH = 104;
const BODY_X = 164;
const BODY_WIDTH = PAGE_RIGHT - BODY_X;
const BOTTOM = 42;
const FIRST_PAGE_TOP = 660;
const NEXT_PAGE_TOP = PAGE_HEIGHT - 66;

const NAVY = "0.13 0.15 0.17";
const CYAN = "0.50 0.74 0.77";
const INK = "0.16 0.17 0.18";
const MUTED = "0.37 0.39 0.40";

function pdfText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[–—]/g, "-")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)");
}

function wrap(text: string, fontSize: number, width: number): string[] {
  const maxChars = Math.max(12, Math.floor(width / (fontSize * 0.49)));
  const result: string[] = [];
  let line = "";

  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (!line) {
      line = word;
    } else if (`${line} ${word}`.length <= maxChars) {
      line += ` ${word}`;
    } else {
      result.push(line);
      line = word;
    }
  }
  if (line) result.push(line);
  return result;
}

function textCommand(
  text: string,
  x: number,
  y: number,
  size: number,
  bold = false,
  color = INK,
): string {
  return `BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${pdfText(text)}) Tj ET`;
}

function startPage(pages: PdfPage[], first: boolean): PdfPage {
  const page: PdfPage = {
    commands: [],
    y: first ? FIRST_PAGE_TOP : NEXT_PAGE_TOP,
  };
  pages.push(page);

  if (first) {
    page.commands.push(`q ${NAVY} rg 0 ${PAGE_HEIGHT - 151} ${PAGE_WIDTH} 151 re f Q`);
    page.commands.push(`q ${CYAN} rg 0 ${PAGE_HEIGHT - 151} ${PAGE_WIDTH} 4 re f Q`);
    page.commands.push(textCommand("MUHAMMAD MOIZ", PAGE_LEFT, PAGE_HEIGHT - 59, 25, true, "1 1 1"));
    page.commands.push(textCommand("UL HAQ", PAGE_LEFT, PAGE_HEIGHT - 90, 25, true, "1 1 1"));
    page.commands.push(textCommand("Gameplay & Systems Engineer", PAGE_LEFT, PAGE_HEIGHT - 119, 12, false, CYAN));

    const contactX = 363;
    page.commands.push(textCommand(PROFILE.location, contactX, PAGE_HEIGHT - 59, 8.5, false, "1 1 1"));
    page.commands.push(textCommand(PROFILE.email, contactX, PAGE_HEIGHT - 80, 8.5, false, "1 1 1"));
    page.commands.push(textCommand("+971 55 719 1072", contactX, PAGE_HEIGHT - 101, 8.5, false, "1 1 1"));
    page.commands.push(textCommand("Open to remote opportunities", contactX, PAGE_HEIGHT - 122, 8.5, false, "1 1 1"));
  } else {
    page.commands.push(`q ${NAVY} rg 0 ${PAGE_HEIGHT - 44} ${PAGE_WIDTH} 44 re f Q`);
    page.commands.push(textCommand("MUHAMMAD MOIZ UL HAQ", PAGE_LEFT, PAGE_HEIGHT - 28, 10, true, "1 1 1"));
    page.commands.push(textCommand("CURRICULUM VITAE", PAGE_RIGHT - 115, PAGE_HEIGHT - 28, 8, false, "1 1 1"));
  }
  return page;
}

function drawSectionLabel(page: PdfPage, label: string, continued: boolean): void {
  const displayLabel = continued ? `${label} (cont.)` : label;
  const lines = wrap(displayLabel, 11, LABEL_WIDTH);
  lines.forEach((line, index) => {
    page.commands.push(textCommand(line, LABEL_X, page.y - index * 14, 11, false, INK));
  });
  page.commands.push(`q ${CYAN} RG 1.4 w ${BODY_X} ${(page.y - 7).toFixed(2)} m ${PAGE_RIGHT} ${(page.y - 7).toFixed(2)} l S Q`);
  page.y -= Math.max(lines.length * 14, 14) + 10;
}

/** Generate a searchable Europass-inspired CV PDF and download it as moiz-cv.pdf. */
export function downloadGeneratedCv(): void {
  const pages: PdfPage[] = [];
  let page = startPage(pages, true);

  const continuePage = (sectionLabel: string) => {
    page = startPage(pages, false);
    drawSectionLabel(page, sectionLabel, true);
  };

  const section = (label: string, items: CvItem[]) => {
    const itemLines = items.map((item) => ({
      ...item,
      lines: wrap(item.text, item.bullet ? 9.3 : 9.5, BODY_WIDTH - (item.bullet ? 15 : 0)),
    }));
    const sectionHeaderHeight = 24;
    const firstItemHeight = itemLines.length ? itemLines[0].lines.length * 13 + 5 : 0;
    if (page.y - sectionHeaderHeight - firstItemHeight < BOTTOM) {
      page = startPage(pages, false);
    }
    drawSectionLabel(page, label, false);

    for (const item of itemLines) {
      const lineHeight = 13;
      const itemHeight = item.lines.length * lineHeight + 5;
      if (page.y - itemHeight < BOTTOM) continuePage(label);

      const textX = BODY_X + (item.bullet ? 14 : 0);
      if (item.bullet) {
        page.commands.push(`q ${CYAN} rg ${BODY_X} ${(page.y + 1).toFixed(2)} 4 4 re f Q`);
      }
      item.lines.forEach((line, index) => {
        page.commands.push(
          textCommand(line, textX, page.y - index * lineHeight, item.bullet ? 9.3 : 9.5, Boolean(item.bold) && index === 0, item.bold ? INK : MUTED),
        );
      });
      page.y -= itemHeight;
    }
    page.y -= 8;
  };

  section("Objective:", [
    { text: "Gameplay and systems engineer with 5+ years of experience creating performance-critical features for immersive products and multiplayer experiences." },
    { text: "Specialized in scalable gameplay systems, C++ performance, and networking, with a focus on shipping reliable, engaging software across gaming and simulation." },
  ]);

  section("Skills:", [
    { text: "Languages: C / C++ (expert), Python", bullet: true },
    { text: "Game engines: Unreal Engine 5, Blueprints, Gameplay Framework", bullet: true },
    { text: "Core: Multiplayer networking, system architecture, performance profiling, memory optimization", bullet: true },
    { text: "Practices: REST APIs, code review, mentoring, cross-functional collaboration", bullet: true },
  ]);

  section("Work Experience:", EXPERIENCES.flatMap((experience) => [
    { text: `${experience.period} | ${experience.role}`, bold: true },
    { text: `${experience.company} | ${experience.location}` },
    ...experience.highlights.map((highlight) => ({ text: highlight, bullet: true })),
  ]));

  section("Selected Projects:", PROJECTS.slice(0, 6).flatMap((project) => [
    { text: `${project.title} | ${project.category}`, bold: true },
    { text: project.description, bullet: true },
  ]));

  section("Digital Skills:", [
    { text: SKILLS.map((skill) => skill.name).join(" | "), bullet: true },
    { text: "Unreal Engine, C++, Python, Git, Visual Studio, Rider, Perforce", bullet: true },
  ]);

  const objects: string[] = [];
  const addObject = (value: string) => {
    objects.push(value);
    return objects.length;
  };
  const catalogId = addObject("");
  const pagesId = addObject("");
  const regularFontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const boldFontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const pageIds: number[] = [];

  for (const pdfPage of pages) {
    const stream = pdfPage.commands.join("\n");
    const streamId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 ${regularFontId} 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${streamId} 0 R >>`);
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let index = 0; index < objects.length; index++) {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const objectUrl = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = "moiz-cv.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

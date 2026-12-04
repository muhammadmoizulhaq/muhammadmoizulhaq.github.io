import { EXPERIENCES, PROFILE, PROJECTS, SKILLS } from "@/lib/portfolio-data";

type PdfPage = { commands: string[]; y: number };

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const LEFT = 42;
const RIGHT = 553.28;
const LABEL_X = 42;
const BODY_X = 164;
const BODY_WIDTH = RIGHT - BODY_X;
const BOTTOM = 42;

const NAVY = "0.09 0.14 0.37";
const BLUE = "0.16 0.29 0.67";
const CYAN = "0.50 0.74 0.89";
const INK = "0.13 0.15 0.23";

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
  const limit = Math.max(20, Math.floor(width / (fontSize * 0.53)));
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > limit) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function textCommand(text: string, x: number, y: number, size: number, bold = false, color = INK): string {
  return `BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${pdfText(text)}) Tj ET`;
}

function addFirstHeader(page: PdfPage): void {
  page.commands.push(`q ${NAVY} rg 0 ${PAGE_HEIGHT - 151} ${PAGE_WIDTH} 151 re f Q`);
  page.commands.push(`q ${CYAN} rg 0 ${PAGE_HEIGHT - 151} ${PAGE_WIDTH} 4 re f Q`);
  page.commands.push(textCommand("MUHAMMAD MOIZ", LEFT, PAGE_HEIGHT - 60, 25, true, "1 1 1"));
  page.commands.push(textCommand("UL HAQ", LEFT, PAGE_HEIGHT - 91, 25, true, "1 1 1"));
  page.commands.push(textCommand("Gameplay & Systems Engineer", LEFT, PAGE_HEIGHT - 119, 12, false, CYAN));

  const contactX = 365;
  page.commands.push(textCommand(PROFILE.location, contactX, PAGE_HEIGHT - 58, 8.5, false, "1 1 1"));
  page.commands.push(textCommand(PROFILE.email, contactX, PAGE_HEIGHT - 78, 8.5, false, "1 1 1"));
  page.commands.push(textCommand("+971 55 719 1072", contactX, PAGE_HEIGHT - 98, 8.5, false, "1 1 1"));
  page.commands.push(textCommand("Nationality: Pakistani", contactX, PAGE_HEIGHT - 118, 8.5, true, "1 1 1"));
}

function startPage(pages: PdfPage[], first: boolean): PdfPage {
  const page: PdfPage = { commands: [], y: first ? 660 : 785 };
  pages.push(page);
  if (first) addFirstHeader(page);
  else {
    page.commands.push(`q ${NAVY} rg 0 ${PAGE_HEIGHT - 48} ${PAGE_WIDTH} 48 re f Q`);
    page.commands.push(textCommand("MUHAMMAD MOIZ UL HAQ  |  CURRICULUM VITAE", LEFT, PAGE_HEIGHT - 30, 11, true, "1 1 1"));
  }
  return page;
}

export function downloadGeneratedCv(): void {
  const pages: PdfPage[] = [];
  let page = startPage(pages, true);

  const ensureSpace = (height: number) => {
    if (page.y - height < BOTTOM) page = startPage(pages, false);
  };

  const section = (label: string, blocks: Array<{ text: string; bold?: boolean; bullet?: boolean }>) => {
    const prepared = blocks.map((block) => ({
      ...block,
      lines: wrap(block.text, 9.2, BODY_WIDTH - (block.bullet ? 12 : 0)),
    }));
    const total = 22 + prepared.reduce((sum, block) => sum + block.lines.length * 13 + 4, 0);
    ensureSpace(Math.min(total, PAGE_HEIGHT - BOTTOM - 65));

    page.commands.push(textCommand(label, LABEL_X, page.y, 10.5, false, BLUE));
    page.commands.push(`q ${CYAN} RG 0.7 w ${BODY_X} ${(page.y - 5).toFixed(2)} m ${RIGHT} ${(page.y - 5).toFixed(2)} l S Q`);
    page.y -= 19;

    for (const block of prepared) {
      const x = BODY_X + (block.bullet ? 12 : 0);
      if (block.bullet) page.commands.push(textCommand("-", BODY_X, page.y, 9, true, CYAN));
      for (let i = 0; i < block.lines.length; i++) {
        if (page.y < BOTTOM + 15) page = startPage(pages, false);
        page.commands.push(textCommand(block.lines[i], x, page.y, 9.2, Boolean(block.bold) && i === 0));
        page.y -= 13;
      }
      page.y -= 4;
    }
    page.y -= 8;
  };

  section("Objective:", [
    { text: "Greetings! I'm Muhammad Moiz ul haq, a gameplay and systems engineer passionate about building immersive experiences and robust multiplayer products." },
    { text: "I design scalable gameplay systems, optimize C++ performance and networking, and collaborate with teams to ship reliable, engaging software across gaming and simulation projects." },
  ]);

  section("Education:", [
    { text: "October 2019 - September 2020: Unreal Engine and C++ development, Services Hospital, Lahore, Pakistan", bold: true },
  ]);

  section("Skills:", [
    { text: "Languages: C / C++ (expert), Python", bullet: true },
    { text: "Engines: Unreal Engine 5, Blueprints, Gameplay Framework", bullet: true },
    { text: "Specialisms: Multiplayer networking, system architecture, performance profiling and memory optimisation", bullet: true },
  ]);

  section("Digital Skills:", [
    { text: "Unreal Engine, C++, Python, Git, Visual Studio, Rider, Perforce", bullet: true },
    { text: "Multiplayer replication, REST APIs, profiling and optimisation", bullet: true },
  ]);

  section("Additional Skills:", [
    { text: "Technical research and R&D", bullet: true },
    { text: "Cross-functional collaboration and team mentoring", bullet: true },
  ]);

  section("Work Experience:", EXPERIENCES.flatMap((experience) => [
    { text: `${experience.period}: ${experience.role}, ${experience.company}, ${experience.location}`, bold: true },
    ...experience.highlights.map((highlight) => ({ text: highlight, bullet: true })),
  ]));

  section("Selected Projects:", PROJECTS.slice(0, 6).flatMap((project) => [
    { text: `${project.title} - ${project.category}`, bold: true },
    { text: project.description, bullet: true },
  ]));

  section("Technical Profile:", [
    { text: `Core strengths: ${SKILLS.map((skill) => skill.name).join(", ")}`, bullet: true },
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
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "moiz-cv.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

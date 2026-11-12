import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import {
  education,
  experience,
  projects,
  siteConfig,
  skillGroups,
} from "../lib/data";

const outputPath = path.join(
  process.cwd(),
  "public",
  "resume-online.pdf",
);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 42, bottom: 42, left: 44, right: 44 },
  bufferPages: true,
  info: {
    Title: `${siteConfig.name} - Resume`,
    Author: siteConfig.name,
    Subject: "Full Stack Developer Resume",
    Keywords:
      "React JS, Next.js, NestJS, TypeScript, PostgreSQL, Prisma, REST APIs",
  },
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const contentWidth =
  doc.page.width - doc.page.margins.left - doc.page.margins.right;
const ink = "#0f172a";
const body = "#334155";
const muted = "#64748b";
const accent = "#0891b2";

function pageBottom() {
  return doc.page.height - doc.page.margins.bottom;
}

function ensureSpace(height: number) {
  if (doc.y + height > pageBottom()) {
    doc.addPage();
  }
}

function sectionHeading(title: string) {
  ensureSpace(34);
  doc.moveDown(0.7);
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(ink)
    .text(title.toUpperCase(), { characterSpacing: 1.1 });
  doc
    .moveTo(doc.page.margins.left, doc.y + 3)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y + 3)
    .strokeColor("#cbd5e1")
    .lineWidth(0.6)
    .stroke();
  doc.moveDown(0.5);
}

function bullet(text: string, size = 9) {
  const width = contentWidth - 12;
  doc.font("Helvetica").fontSize(size);
  const height = doc.heightOfString(text, { width, lineGap: 1 });
  ensureSpace(height + 4);
  const y = doc.y;
  doc.fillColor(accent).text("•", doc.page.margins.left, y, { width: 10 });
  doc
    .fillColor(body)
    .text(text, doc.page.margins.left + 12, y, { width, lineGap: 1 });
  doc.y = y + height + 2;
}

doc
  .font("Helvetica-Bold")
  .fontSize(24)
  .fillColor(ink)
  .text(siteConfig.name);
doc.moveDown(0.15);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(accent)
  .text(`${siteConfig.role}  |  React JS + Node JS`);
doc.moveDown(0.4);
doc
  .font("Helvetica")
  .fontSize(8.5)
  .fillColor(muted)
  .text(
    `${siteConfig.email}  |  ${siteConfig.phone}  |  ${siteConfig.location}`,
  );
doc
  .font("Helvetica")
  .fontSize(8.5)
  .fillColor(muted)
  .text(`${siteConfig.linkedin}  |  ${siteConfig.github}`);

sectionHeading("Professional Summary");
doc
  .font("Helvetica")
  .fontSize(9.2)
  .fillColor(body)
  .text(`${siteConfig.summary} ${siteConfig.summarySecondary}`, {
    lineGap: 1.5,
  });

sectionHeading("Skills");
for (const group of skillGroups) {
  ensureSpace(16);
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(ink)
    .text(`${group.title}: `, { continued: true });
  doc
    .font("Helvetica")
    .fillColor(body)
    .text(group.skills.join(", "), { lineGap: 1 });
}

sectionHeading("Professional Experience");
for (const job of experience) {
  ensureSpace(58);
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(ink)
    .text(`${job.role} — ${job.company}`);
  doc
    .font("Helvetica")
    .fontSize(8.5)
    .fillColor(muted)
    .text(`${job.location}  •  ${job.period}`);
  doc.moveDown(0.35);
  for (const item of job.bullets) {
    bullet(item);
  }
  doc.moveDown(0.35);
}

sectionHeading("Projects");
for (const project of projects) {
  ensureSpace(40);
  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(ink)
    .text(project.title);
  doc
    .font("Helvetica-Oblique")
    .fontSize(8.5)
    .fillColor(muted)
    .text(project.tech.join("  ·  "));
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(body)
    .text(project.description, { lineGap: 1 });
  doc.moveDown(0.2);
  for (const item of project.highlights) {
    bullet(item, 8.8);
  }
  doc.moveDown(0.35);
}

sectionHeading("Education");
for (const item of education) {
  ensureSpace(28);
  doc
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .fillColor(ink)
    .text(item.degree);
  doc
    .font("Helvetica")
    .fontSize(8.8)
    .fillColor(muted)
    .text(`${item.school}${item.period ? `  •  ${item.period}` : ""}`);
  doc.moveDown(0.25);
}

const range = doc.bufferedPageRange();
for (let index = range.start; index < range.start + range.count; index += 1) {
  doc.switchToPage(index);
  const originalBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  doc
    .font("Helvetica")
    .fontSize(7.5)
    .fillColor("#94a3b8")
    .text(
      `${siteConfig.name} — Resume  •  Page ${index + 1} of ${range.count}`,
      doc.page.margins.left,
      doc.page.height - 28,
      { width: contentWidth, align: "center", lineBreak: false },
    );
  doc.page.margins.bottom = originalBottom;
}

stream.on("finish", () => {
  const { size } = fs.statSync(outputPath);
  console.log(
    `Wrote ${outputPath} (${(size / 1024).toFixed(1)} KB, ${range.count} page${
      range.count === 1 ? "" : "s"
    })`,
  );
});
stream.on("error", (error) => {
  console.error(error);
  process.exitCode = 1;
});

doc.end();

import type { ThesisPlan, UserData } from '../types';

// These are expected to be available globally from the CDN scripts in index.html
declare const docx: any;
declare const saveAs: any;

export const generateDocx = (plan: ThesisPlan, userData: UserData): void => {
  const { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType, TableOfContents } = docx;

  const doc = new Document({
    creator: "AI Thesis Tutor",
    title: `Propuesta de Tesis - ${userData.q1.split('/').pop()?.trim() || 'Tesis'}` ,
    description: "Plantilla de tesis generada por AI Thesis Tutor.",
    styles: {
      paragraphStyles: [
        {
          id: "normalPara",
          name: "Normal Para",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: {
            font: "Calibri",
            size: 24, // 12pt
          },
          paragraph: {
            spacing: {
              line: 276, // 1.15 line spacing
              after: 200, // 10pt after
            },
          },
        },
      ],
    },
  });

  // --- Cover Page ---
  const coverPage = [
    new Paragraph({
      children: [new TextRun({ text: userData.q4.split(',')[0]?.trim() || "Nombre de la Universidad", bold: true, size: 36 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
     new Paragraph({
      children: [new TextRun({ text: "Facultad de [Nombre de la Facultad]", bold: true, size: 32 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
     new Paragraph({
      children: [new TextRun({ text: "Carrera de [Nombre de la Carrera]", bold: true, size: 32 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 1200 },
    }),
    new Paragraph({
      children: [new TextRun({ text: userData.q1, bold: true, size: 48 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 800 },
    }),
    new Paragraph({
      children: [new TextRun({ text: "Tesis para optar por el título de [Título Profesional]", size: 28 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 2400 },
    }),
     new Paragraph({
      children: [new TextRun({ text: "Autor: [Tu Nombre Completo]", size: 28 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
    new Paragraph({
      children: [new TextRun({ text: `Tutor: [Nombre del Tutor]`, size: 28 })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 1200 },
    }),
    new Paragraph({
        children: [new TextRun({ text: `[Ciudad], [Año]`, size: 24 })],
        alignment: AlignmentType.CENTER,
    }),
  ];

  // --- Table of Contents ---
  const toc = new TableOfContents("Índice", {
      hyperlink: true,
      headingStyleRange: "1-3",
  });

  // --- Chapters ---
  const chapters = plan.esquema.flatMap(item => [
      new Paragraph({
          text: item.capitulo,
          heading: HeadingLevel.HEADING_1,
          style: "default",
      }),
      new Paragraph({
          children: [new TextRun({ text: item.contenido, italics: true, color: "888888" })],
          style: "normalPara",
      }),
      new Paragraph({ text: "[Empieza a escribir aquí...]", style: "normalPara" }),
  ]);

  doc.addSection({
    children: [
        ...coverPage,
        new Paragraph({ pageBreakBefore: true }),
        toc,
        new Paragraph({ pageBreakBefore: true }),
        ...chapters
    ],
  });

  Packer.toBlob(doc).then(blob => {
    saveAs(blob, "Plantilla_Tesis_AI.docx");
  });
};
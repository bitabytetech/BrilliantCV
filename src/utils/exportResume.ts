'use client';

import { toJpeg, toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { ExportFormat, ResumeData } from '@/types/resume';

function sanitizeFileName(name: string): string {
  return (name || 'BrilliantCV_Resume')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

async function exportAsPdf(element: HTMLElement, fileName: string) {
  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 2.5,
    backgroundColor: '#ffffff',
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgProps = pdf.getImageProperties(dataUrl);
  const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(dataUrl, 'PNG', 0, position, pdfWidth, imgHeight);
  heightLeft -= pdfHeight;

  while (heightLeft > 2) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(dataUrl, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(`${fileName}.pdf`);
}

async function exportAsImage(
  element: HTMLElement,
  fileName: string,
  format: 'jpg' | 'png'
) {
  if (format === 'jpg') {
    const dataUrl = await toJpeg(element, {
      quality: 0.95,
      pixelRatio: 2.5,
      backgroundColor: '#ffffff',
    });
    saveAs(dataUrl, `${fileName}.jpg`);
  } else {
    const dataUrl = await toPng(element, {
      quality: 1,
      pixelRatio: 2.5,
      backgroundColor: '#ffffff',
    });
    saveAs(dataUrl, `${fileName}.png`);
  }
}

async function exportAsDocx(data: ResumeData, fileName: string) {
  const sectionHeading = (title: string) =>
    new Paragraph({
      text: title.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 100 },
      border: {
        bottom: { color: 'CBD5E1', space: 4, style: BorderStyle.SINGLE, size: 6 },
      },
    });

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: data.personal.fullName || 'Your Name',
          bold: true,
          size: 36,
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: data.personal.jobTitle || '',
          bold: true,
          size: 22,
          color: '2563EB',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: [
            data.personal.email,
            data.personal.phone,
            data.personal.location,
            data.personal.linkedin,
            data.personal.github,
          ]
            .filter(Boolean)
            .join('  •  '),
          size: 18,
          color: '475569',
        }),
      ],
    }),
  ];

  if (data.personal.summary) {
    children.push(sectionHeading('Professional Summary'));
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: data.personal.summary, size: 21 })],
      })
    );
  }

  if (data.experience.length > 0) {
    children.push(sectionHeading('Work Experience'));
    for (const exp of data.experience) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({ text: `${exp.role} — ${exp.company}`, bold: true, size: 22 }),
            new TextRun({
              text: `   (${exp.startDate} – ${exp.current ? 'Present' : exp.endDate})`,
              size: 19,
              color: '64748B',
            }),
          ],
        })
      );
      for (const bullet of exp.highlights.filter(Boolean)) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 40 },
            children: [new TextRun({ text: bullet, size: 20 })],
          })
        );
      }
    }
  }

  if (data.projects.length > 0) {
    children.push(sectionHeading('Projects'));
    for (const proj of data.projects) {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 30 },
          children: [
            new TextRun({ text: proj.name, bold: true, size: 21 }),
            proj.tech
              ? new TextRun({ text: ` (${proj.tech})`, size: 19, color: '64748B' })
              : new TextRun({ text: '' }),
          ],
        })
      );
      if (proj.description) {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [new TextRun({ text: proj.description, size: 20 })],
          })
        );
      }
    }
  }

  if (data.education.length > 0) {
    children.push(sectionHeading('Education'));
    for (const edu of data.education) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          children: [
            new TextRun({ text: edu.degree, bold: true, size: 21 }),
            new TextRun({
              text: ` — ${edu.school} (${edu.startDate} – ${edu.endDate})${
                edu.gpa ? ` • ${edu.gpa}` : ''
              }`,
              size: 20,
            }),
          ],
        })
      );
    }
  }

  if (data.skills.length > 0) {
    children.push(sectionHeading('Skills'));
    for (const group of data.skills) {
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${group.category}: `, bold: true, size: 20 }),
            new TextRun({ text: group.items.join(', '), size: 20 }),
          ],
        })
      );
    }
  }

  if (data.certifications.length > 0) {
    children.push(sectionHeading('Certifications'));
    for (const cert of data.certifications) {
      children.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [
            new TextRun({ text: cert.name, bold: true, size: 20 }),
            new TextRun({ text: ` — ${cert.issuer} (${cert.date})`, size: 20 }),
          ],
        })
      );
    }
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${fileName}.docx`);
}

function exportAsDoc(data: ResumeData, fileName: string) {
  const contact = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.github,
  ]
    .filter(Boolean)
    .join(' • ');

  const html = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${data.personal.fullName || 'Resume'}</title>
    <style>
      body { font-family: Calibri, Arial, sans-serif; color: #1e293b; line-height: 1.45; }
      h1 { font-size: 22pt; margin-bottom: 2px; text-align: center; }
      .subtitle { font-size: 12pt; color: #2563eb; text-align: center; margin-top: 0; }
      .contact { font-size: 10pt; color: #475569; text-align: center; margin-bottom: 14px; }
      h2 { font-size: 11pt; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-top: 14px; color: #0f172a; }
      p, li { font-size: 10.5pt; }
    </style></head>
    <body>
      <h1>${data.personal.fullName || 'Your Name'}</h1>
      <p class='subtitle'>${data.personal.jobTitle || ''}</p>
      <p class='contact'>${contact}</p>
      ${data.personal.summary ? `<h2>Professional Summary</h2><p>${data.personal.summary}</p>` : ''}
      ${
        data.experience.length
          ? `<h2>Work Experience</h2>${data.experience
              .map(
                (e) =>
                  `<p><strong>${e.role}</strong> — ${e.company} (${e.startDate} – ${
                    e.current ? 'Present' : e.endDate
                  })</p><ul>${e.highlights
                    .filter(Boolean)
                    .map((h) => `<li>${h}</li>`)
                    .join('')}</ul>`
              )
              .join('')}`
          : ''
      }
      ${
        data.projects.length
          ? `<h2>Projects</h2>${data.projects
              .map((p) => `<p><strong>${p.name}</strong> (${p.tech})<br/>${p.description}</p>`)
              .join('')}`
          : ''
      }
      ${
        data.education.length
          ? `<h2>Education</h2>${data.education
              .map(
                (ed) =>
                  `<p><strong>${ed.degree}</strong> — ${ed.school} (${ed.startDate} – ${ed.endDate}) ${
                    ed.gpa ? `• ${ed.gpa}` : ''
                  }</p>`
              )
              .join('')}`
          : ''
      }
      ${
        data.skills.length
          ? `<h2>Skills</h2>${data.skills
              .map((s) => `<p><strong>${s.category}:</strong> ${s.items.join(', ')}</p>`)
              .join('')}`
          : ''
      }
    </body></html>
  `;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  saveAs(blob, `${fileName}.doc`);
}

export async function exportResume(
  format: ExportFormat,
  data: ResumeData,
  canvasElementId = 'resume-a4-canvas'
) {
  const fileName = sanitizeFileName(data.personal.fullName || data.title || 'BrilliantCV_Resume');
  const el = document.getElementById(canvasElementId);

  if (format === 'docx') {
    await exportAsDocx(data, fileName);
    return;
  }

  if (format === 'doc') {
    exportAsDoc(data, fileName);
    return;
  }

  if (!el) {
    throw new Error('Resume preview canvas not found.');
  }

  if (format === 'pdf') {
    await exportAsPdf(el, fileName);
  } else if (format === 'jpg' || format === 'png') {
    await exportAsImage(el, fileName, format);
  }
}

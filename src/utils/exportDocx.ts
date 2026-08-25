import { Document, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Packer } from 'docx';
import type { ResumeData, ThemeConfig } from '../types/resume';

export async function exportToDocx(data: ResumeData, theme: ThemeConfig): Promise<void> {
  const { personalInfo, experiences, educations, skills, projects, certifications, customSections } = data;

  const children: Paragraph[] = [];

  // Helper for section headings
  const createSectionHeading = (title: string) => {
    return new Paragraph({
      text: title.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 120 },
      border: {
        bottom: {
          color: theme.primaryColor.replace('#', '') || '2563EB',
          space: 2,
          style: BorderStyle.SINGLE,
          size: 12,
        },
      },
    });
  };

  // Header: Full Name
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: personalInfo.fullName || 'Full Name',
          bold: true,
          size: 32, // 16pt
          color: theme.primaryColor.replace('#', '') || '2563EB',
        }),
      ],
    })
  );

  // Subtitle / Target Role
  if (personalInfo.title) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: personalInfo.title,
            bold: true,
            size: 24, // 12pt
            color: '475569',
          }),
        ],
      })
    );
  }

  // Contact Info Line
  const contactParts: string[] = [];
  if (personalInfo.location) contactParts.push(personalInfo.location);
  if (personalInfo.phone) contactParts.push(personalInfo.phone);
  if (personalInfo.email) contactParts.push(personalInfo.email);
  if (personalInfo.linkedin) contactParts.push(personalInfo.linkedin);
  if (personalInfo.github) contactParts.push(personalInfo.github);
  if (personalInfo.website) contactParts.push(personalInfo.website);

  if (contactParts.length > 0) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: contactParts.join(' | '),
            size: 18, // 9pt
            color: '64748B',
          }),
        ],
      })
    );
  }

  // Professional Summary
  if (personalInfo.summary) {
    children.push(createSectionHeading('Professional Summary'));
    children.push(
      new Paragraph({
        spacing: { after: 140 },
        children: [
          new TextRun({
            text: personalInfo.summary,
            size: 20, // 10pt
          }),
        ],
      })
    );
  }

  // Experience
  if (experiences.length > 0) {
    children.push(createSectionHeading('Work Experience'));
    experiences.forEach((exp) => {
      // Role & Dates
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: exp.position || 'Role',
              bold: true,
              size: 22,
            }),
            new TextRun({
              text: ` | ${exp.company || 'Company'}`,
              bold: true,
              color: '334155',
              size: 22,
            }),
            new TextRun({
              text: ` (${exp.startDate || ''} - ${exp.isCurrent ? 'Present' : exp.endDate || 'Present'})`,
              italics: true,
              size: 18,
              color: '64748B',
            }),
          ],
        })
      );

      if (exp.location) {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: exp.location,
                italics: true,
                size: 18,
                color: '64748B',
              }),
            ],
          })
        );
      }

      // Bullet points
      exp.highlights.filter((h) => h.trim()).forEach((bullet) => {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: bullet,
                size: 20,
              }),
            ],
          })
        );
      });
    });
  }

  // Skills
  if (skills.length > 0) {
    children.push(createSectionHeading('Skills & Proficiencies'));
    const skillList = skills.map((s) => (s.level ? `${s.name} (${s.level})` : s.name)).join(' • ');
    children.push(
      new Paragraph({
        spacing: { after: 140 },
        children: [
          new TextRun({
            text: skillList,
            size: 20,
          }),
        ],
      })
    );
  }

  // Projects
  if (projects.length > 0) {
    children.push(createSectionHeading('Key Projects'));
    projects.forEach((proj) => {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: proj.title,
              bold: true,
              size: 22,
            }),
            proj.role
              ? new TextRun({
                  text: ` (${proj.role})`,
                  italics: true,
                  size: 20,
                  color: '475569',
                })
              : new TextRun({ text: '' }),
          ],
        })
      );

      if (proj.technologies && proj.technologies.length > 0) {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Tech Stack: ${proj.technologies.join(', ')}`,
                italics: true,
                size: 18,
                color: '64748B',
              }),
            ],
          })
        );
      }

      proj.highlights.filter((h) => h.trim()).forEach((bullet) => {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: bullet,
                size: 20,
              }),
            ],
          })
        );
      });
    });
  }

  // Education
  if (educations.length > 0) {
    children.push(createSectionHeading('Education'));
    educations.forEach((edu) => {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 40 },
          children: [
            new TextRun({
              text: `${edu.degree}${edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}`,
              bold: true,
              size: 22,
            }),
            new TextRun({
              text: ` - ${edu.institution}`,
              size: 20,
            }),
            new TextRun({
              text: ` (${edu.startDate || ''} - ${edu.isCurrent ? 'Present' : edu.endDate || 'Present'})`,
              italics: true,
              size: 18,
              color: '64748B',
            }),
          ],
        })
      );
      if (edu.gpa || edu.honors) {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: [edu.gpa ? `GPA: ${edu.gpa}` : '', edu.honors ? `Honors: ${edu.honors}` : '']
                  .filter(Boolean)
                  .join(' | '),
                italics: true,
                size: 18,
                color: '64748B',
              }),
            ],
          })
        );
      }
    });
  }

  // Certifications
  if (certifications.length > 0) {
    children.push(createSectionHeading('Certifications'));
    certifications.forEach((cert) => {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: `${cert.name} - ${cert.issuer} (${cert.issueDate})`,
              size: 20,
            }),
          ],
        })
      );
    });
  }

  // Custom Sections
  customSections.forEach((sec) => {
    children.push(createSectionHeading(sec.title));
    sec.items.forEach((item) => {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 30 },
          children: [
            new TextRun({
              text: item.title,
              bold: true,
              size: 20,
            }),
            item.date
              ? new TextRun({
                  text: ` (${item.date})`,
                  italics: true,
                  size: 18,
                  color: '64748B',
                })
              : new TextRun({ text: '' }),
          ],
        })
      );
      if (item.description) {
        children.push(
          new Paragraph({
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: item.description,
                size: 18,
              }),
            ],
          })
        );
      }
    });
  });

  // Create Docx Document
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720, // 0.5 inch
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children,
      },
    ],
  });

  // Generate Blob and Trigger Download
  const blob = await Packer.toBlob(doc);
  const downloadUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const filename = `${(personalInfo.fullName || 'Resume').replace(/\s+/g, '_')}_CV.docx`;
  anchor.href = downloadUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(downloadUrl);
}

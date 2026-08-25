// PDF Export and Print Utilities with Zero Header Clipping & Exact A4 Geometry

export async function downloadPdfFromElement(elementId: string, filename: string = 'resume.pdf'): Promise<boolean> {
  const sourceElement = document.getElementById(elementId);
  if (!sourceElement) {
    console.error(`Element with id "${elementId}" not found for PDF export.`);
    return false;
  }

  // Create an isolated sandbox clone to eliminate zoom, transform scale, and viewport scroll offsets
  const sandbox = document.createElement('div');
  sandbox.style.position = 'fixed';
  sandbox.style.top = '0';
  sandbox.style.left = '-10000px';
  sandbox.style.width = '210mm';
  sandbox.style.minHeight = '297mm';
  sandbox.style.zIndex = '-9999';
  sandbox.style.transform = 'none';
  sandbox.style.margin = '0';
  sandbox.style.padding = '0';
  sandbox.style.boxShadow = 'none';
  sandbox.style.backgroundColor = '#ffffff';

  const clonedElement = sourceElement.cloneNode(true) as HTMLElement;
  clonedElement.style.transform = 'none';
  clonedElement.style.margin = '0';
  clonedElement.style.boxShadow = 'none';
  clonedElement.style.width = '210mm';
  clonedElement.style.minHeight = '297mm';

  sandbox.appendChild(clonedElement);
  document.body.appendChild(sandbox);

  try {
    // Dynamically import html2pdf
    // @ts-ignore
    const html2pdfModule = await import('html2pdf.js');
    const html2pdf = html2pdfModule.default || html2pdfModule;

    const opt = {
      margin: 0,
      filename: filename.endsWith('.pdf') ? filename : `${filename}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: {
        scale: 2.5,
        useCORS: true,
        letterRendering: true,
        logging: false,
        scrollY: 0,
        scrollX: 0,
        y: 0,
        x: 0,
        windowWidth: 794,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait' as const,
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    await html2pdf().set(opt).from(clonedElement).save();
    return true;
  } catch (error) {
    console.error('Error generating PDF download:', error);
    window.print();
    return false;
  } finally {
    if (document.body.contains(sandbox)) {
      document.body.removeChild(sandbox);
    }
  }
}

export function triggerPrintDialog() {
  window.print();
}

/**
 * PDF Export – two strategies:
 *
 * 1. printPDF()   → triggers window.print() with @media print CSS.
 *                   Result: pixel-perfect A4, fully selectable text.
 *                   (Recommended — browser handles everything.)
 *
 * 2. html2pdfExport() → uses html2pdf.js for single-file download.
 *                   Text is rasterised at 2× scale; visual quality is high.
 */

export function printPDF(): void {
  if (typeof window === 'undefined') return
  window.print()
}

export async function html2pdfExport(
  elementId: string,
  filename: string = 'resume.pdf'
): Promise<void> {
  if (typeof window === 'undefined') return

  // Dynamic import keeps the 280kB bundle out of the initial load
  const html2pdf = (await import('html2pdf.js')).default
  const el = document.getElementById(elementId)
  if (!el) return

  // Temporarily remove the CSS transform so the capture is at 1:1
  const prevTransform = (el as HTMLElement).style.transform
  ;(el as HTMLElement).style.transform = 'scale(1)'

  const opt = {
    margin:      0,
    filename,
    image:       { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true, logging: false },
    jsPDF:       { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    pagebreak:   { mode: ['css', 'legacy'] as string[] },
  }

  await html2pdf().set(opt).from(el).save()

  ;(el as HTMLElement).style.transform = prevTransform
}

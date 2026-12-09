import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Преобразует строку с простым markdown (**жирный**, *курсив*) в React-элементы без звёздочек.
 */
export function formatRuleLines(text = '') {
  return String(text)
    .split('\n')
    .map((line) => {
      const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
      return parts.map((part) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return { type: 'bold', value: part.slice(2, -2) };
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return { type: 'italic', value: part.slice(1, -1) };
        }
        return { type: 'text', value: part };
      });
    });
}

/**
 * Рендерит переданный DOM-узел в многостраничный A4 PDF и сразу скачивает файл.
 */
export async function downloadElementAsPdf(sourceEl, filename = 'pamyatka.pdf') {
  if (!sourceEl) return;

  // Клонируем во временный невидимый контейнер шириной A4 (794px при 96 DPI)
  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-10000px';
  wrapper.style.top = '0';
  wrapper.style.width = '794px';
  wrapper.style.background = '#ffffff';
  wrapper.style.color = '#000000';
  wrapper.style.zIndex = '-1';

  const clone = sourceEl.cloneNode(true);
  clone.classList.remove('hidden');
  clone.style.display = 'block';
  clone.style.width = '794px';
  clone.style.background = '#ffffff';
  clone.style.color = '#000000';
  clone.style.padding = '36px';

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  try {
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      windowWidth: 794,
    });

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const imgData = canvas.toDataURL('image/png');

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 1) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
  } finally {
    document.body.removeChild(wrapper);
  }
}

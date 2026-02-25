import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from "html2canvas";

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {

  constructor() { }

  generatePdfHtml(table: any, fileName: string, info: string = '', orientation?: string, imgSize?: { x: number; y: number; minus: number }, pageSizeFormat?: string): void {
    const doc = new jsPDF({
      orientation: orientation ? orientation : 'landscape',
      format: pageSizeFormat ? pageSizeFormat : 'a4',
    } as any);
    const dateGenerated = new Date();
    const dateGenString =
      'Generated on ' +
      dateGenerated.toISOString().slice(0, 10) +
      ' ' +
      dateGenerated.getHours() +
      ':' +
      dateGenerated.getMinutes() +
      ':' +
      dateGenerated.getSeconds();

    const img = new Image();
    img.src = "assets/images/onnet_header.png";

    img.onload = () => {
      const pageSize = doc.internal.pageSize;
      const pageHeight = pageSize.getHeight() + 10;
      const pageWidth = pageSize.getWidth() + 10;
      const padding = 20;

      const aspectRatio = img.width / img.height;

      let imgWidth = imgSize && imgSize.x ? imgSize.x : pageWidth - 50;
      let imgHeight = imgWidth / aspectRatio;

      if (imgHeight > (imgSize && imgSize.y ? imgSize.y : 40)) {
        imgHeight = imgSize && imgSize.y ? imgSize.y : 40;
        imgWidth = imgHeight * aspectRatio;
      }

      if (imgSize) {
        if (pageSizeFormat) {
          doc.addImage(img, 'jpg', 100, 10, imgWidth, imgHeight);
        } else {
          doc.addImage(img, 'jpg', imgSize.x ? imgSize.x : 25, imgSize.y ? imgSize.y : 8, imgWidth, imgHeight);
        }
      } else {
        if (orientation) {
          if (pageSizeFormat) {
            doc.addImage(img, 'jpg', 100, 10, imgWidth, imgHeight);
          } else {
            doc.addImage(img, 'jpg', 40, 10, imgWidth, imgHeight);
          }
        } else {
          if (pageSizeFormat) {
            doc.addImage(img, 'jpg', 110, 20, imgWidth, imgHeight);
          } else {
            doc.addImage(img, 'jpg', 60, 20, imgWidth, imgHeight);
          }
        }
      }

      const headingTitle = fileName.split('_').map((each) => {
        return each.charAt(0).toUpperCase() + each.slice(1);
      });
      doc.text(headingTitle.join(' '), 31, 59);

      doc.setFontSize(10);
      doc.text(info, 31, 65);

      autoTable(doc, {
        html: table,
        startY: 70,
        tableWidth: 'auto',
        margin: { left: padding, right: padding },
        styles: { halign: 'justify' },
        headStyles: { fillColor: [103, 104, 116], cellWidth: 'wrap' },
        useCss: true,
      });

      for (let i = 1; i <= doc.getNumberOfPages(); i++) {
        doc.setPage(i);
        doc.text('IPTV OnSMS v0.1.3', padding, pageHeight - 10);
        doc.text(`Page ${i}`, Math.round(pageWidth / 2), pageHeight - 10);
        doc.text(dateGenString, pageWidth - 85, pageHeight - 10);
      }

      doc.save(`${fileName}_${dateGenerated.getTime()}.pdf`);
    };
  }


  generatePdfHtmlForReconcilation(tables: any[], fileName: string, info: string = '', orientation?: string, pageSizeFormat?: string): void {
  const doc = new jsPDF({
    orientation: orientation ? orientation : 'landscape',
    format: pageSizeFormat ? pageSizeFormat : 'a4',
  } as any);

  const dateGenerated = new Date();
  const dateGenString =
    'Generated on ' +
    dateGenerated.toISOString().slice(0, 10) +
    ' ' +
    dateGenerated.getHours().toString().padStart(2, "0") + ':' +
    dateGenerated.getMinutes().toString().padStart(2, "0") + ':' +
    dateGenerated.getSeconds().toString().padStart(2, "0");

  const img = new Image();
  img.src = "assets/images/onnet_header.png";

  img.onload = () => {
    const pageSize = doc.internal.pageSize;
    const pageHeight = pageSize.getHeight();
    const pageWidth = pageSize.getWidth();
    const padding = 20;

    // === 1. Logo ===
    const aspectRatio = img.width / img.height;
    let imgWidth = 60;
    let imgHeight = imgWidth / aspectRatio;
    doc.addImage(img, 'PNG', padding, 10, imgWidth, imgHeight);

    // === 2. Heading ===
    const headingTitle = fileName.split('_').map((each) =>
      each.charAt(0).toUpperCase() + each.slice(1)
    );
    doc.setFontSize(14);
    doc.text(headingTitle.join(' '), padding, 50);

    doc.setFontSize(10);
    doc.text(info, padding, 58);

    // === 3. Each table separately ===
    let startY = 70;

    tables.forEach((table, index) => {
      // Title
      doc.setFontSize(12);
      doc.setFont(undefined, "bold");
      doc.text(table.title, padding, startY);
      doc.setFont(undefined, "normal");

      if (!table.data || table.data.length === 0) {
        autoTable(doc, {
          startY: startY + 5,
          head: [['SMS Channel ID', 'DRM Channel ID', 'Status']],
          body: [['No Records Found', '', '']],
          theme: 'grid',
          margin: { left: padding, right: padding },
          styles: { halign: 'center' },
        });
      } else {
        autoTable(doc, {
          startY: startY + 5,
          head: [['SMS Channel ID', 'DRM Channel ID', 'Status']],
          body: table.data.map((row: any) => [
            row.sms_channel_id || 'N/A',
            row.drm_channel_id || 'N/A',
            row.result || 'N/A'
          ]),
          theme: 'grid',
          margin: { left: padding, right: padding },
          styles: { fontSize: 9 },
          headStyles: { fillColor: [103, 104, 116], halign: 'center' },
        });
      }

      startY = (doc as any).lastAutoTable.finalY + 20; // move below last table
    });

    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text('IPTV OnSMS v0.1.3', padding, pageHeight - 10);
      doc.text(`Page ${i} of ${pageCount}`, Math.round(pageWidth / 2), pageHeight - 10, { align: 'center' });
      doc.text(dateGenString, pageWidth - 70, pageHeight - 10);
    }

    doc.save(`${fileName}_${dateGenerated.getTime()}.pdf`);
  };

  }
  generatePDFForLongTable(fileName: string, info?: string, windowWidth?: number) {
    const pdf = new jsPDF({
      orientation: 'landscape',
      format: 'letter',
    });

    const element = document.getElementById('reportTable');
    console.log(element);

    const pw = pdf.internal.pageSize.width;

    // Add heading text (adjusted Y positions since image is removed)
    pdf.text(fileName, 31, 20);
    pdf.setFontSize(10);
    pdf.text(info || '', 31, 26);

    pdf.html(element!, {
      callback: (doc) => {
        doc.save(fileName + new Date());
      },
      width: pw - 10,
      windowWidth: windowWidth || 1200,
      y: 30, // adjusted Y value to start content lower after heading
      x: 5,
    });
  }

}

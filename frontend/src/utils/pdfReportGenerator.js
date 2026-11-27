import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getInstituteBranding, getReportThemeColors } from './instituteBranding';

/**
 * Universal High-Quality PDF Report Generator for LMS Student
 */
export const generatePdfReport = ({
  title = 'LMS Report',
  subtitle = '',
  filename = 'report',
  headers = [],
  rows = [],
  orientation = 'auto',
  filterInfo = [],
  summaryCards = [],
  columnStyles = {},
  generatedBy = 'Student Portal',
  instituteName: customInstName,
  logoDataUrl: customLogoDataUrl
}) => {
  try {
    const branding = getInstituteBranding();
    const instName = (customInstName || branding.name || 'EDUCO INSTITUTE').toUpperCase();
    const logoData = customLogoDataUrl || branding.logoDataUrl;
    const themeColors = branding.theme || getReportThemeColors();

    const resolvedOrientation =
      orientation === 'auto'
        ? headers.length > 6
          ? 'landscape'
          : 'portrait'
        : orientation;

    const doc = new jsPDF({
      orientation: resolvedOrientation,
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginLeft = 14;
    const marginRight = 14;
    const contentWidth = pageWidth - marginLeft - marginRight;

    const primaryNavy = [11, 16, 36];
    const brandBlue = themeColors.primaryRgb || [3, 105, 161];
    const brandDark = themeColors.primaryHoverRgb || [7, 89, 133];
    const accentSky = themeColors.brandAccentRgb || [56, 189, 248];
    const brandTint = themeColors.brandTintRgb || [240, 249, 255];
    const brandBorderTint = themeColors.brandBorderTintRgb || [186, 230, 253];
    const darkGray = [30, 41, 59];
    const mutedGray = [100, 116, 139];
    const lightBorder = [226, 232, 240];

    doc.setFillColor(...brandBlue);
    doc.rect(0, 0, pageWidth, 4, 'F');
    doc.setFillColor(...accentSky);
    doc.rect(0, 3.2, pageWidth, 0.8, 'F');

    let currentY = 12;

    let textX = marginLeft;
    if (logoData) {
      try {
        doc.addImage(logoData, 'PNG', marginLeft, currentY - 5, 12, 12);
        textX = marginLeft + 15;
      } catch (e) {
        doc.setFillColor(...brandBlue);
        doc.roundedRect(marginLeft, currentY - 5, 11, 11, 2, 2, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(255, 255, 255);
        doc.text(branding.initial, marginLeft + 5.5, currentY + 2.5, { align: 'center' });
        textX = marginLeft + 14;
      }
    } else {
      doc.setFillColor(...brandBlue);
      doc.roundedRect(marginLeft, currentY - 5, 11, 11, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(255, 255, 255);
      doc.text(branding.initial, marginLeft + 5.5, currentY + 2.5, { align: 'center' });
      textX = marginLeft + 14;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(...primaryNavy);
    doc.text(instName, textX, currentY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...mutedGray);
    doc.text(
      'Learning Management System (LMS) • Official Document',
      textX,
      currentY + 4.5
    );

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    const formattedTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...brandBlue);
    doc.text(`OFFICIAL REPORT`, pageWidth - marginRight, currentY, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...mutedGray);
    doc.text(
      `Generated: ${formattedDate} at ${formattedTime}`,
      pageWidth - marginRight,
      currentY + 4.2,
      { align: 'right' }
    );
    doc.text(`Issuer: ${generatedBy}`, pageWidth - marginRight, currentY + 8, {
      align: 'right'
    });

    currentY += 14;

    doc.setDrawColor(...lightBorder);
    doc.setLineWidth(0.4);
    doc.line(marginLeft, currentY, pageWidth - marginRight, currentY);
    currentY += 7;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...brandBlue);
    const titleLines = doc.splitTextToSize(title, contentWidth);
    doc.text(titleLines, marginLeft, currentY);
    currentY += titleLines.length > 1 ? (titleLines.length - 1) * 5 + 5 : 5;

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...mutedGray);
      let resolvedSub = subtitle;
      if (typeof resolvedSub === 'string') {
        resolvedSub = resolvedSub
          .replace(/Educo Institute of Higher Education/gi, instName)
          .replace(/Educo Institute/gi, instName)
          .replace(/Educo LMS/gi, `${instName} LMS`)
          .replace(/Educo/gi, instName);
      }
      const subLines = doc.splitTextToSize(resolvedSub, contentWidth);
      doc.text(subLines, marginLeft, currentY);
      currentY += subLines.length > 1 ? (subLines.length - 1) * 4 + 5 : 5;
    } else {
      currentY += 2;
    }

    if (summaryCards && summaryCards.length > 0) {
      const cardGap = 4;
      const numCards = summaryCards.length;
      const cardWidth = (contentWidth - cardGap * (numCards - 1)) / numCards;
      const cardHeight = 14;

      summaryCards.forEach((c, idx) => {
        const cardX = marginLeft + idx * (cardWidth + cardGap);

        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(...lightBorder);
        doc.roundedRect(cardX, currentY, cardWidth, cardHeight, 1.5, 1.5, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(...mutedGray);
        doc.text(String(c.label || '').toUpperCase(), cardX + 3.5, currentY + 4.8);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        if (c.color === 'green') doc.setTextColor(22, 163, 74);
        else if (c.color === 'red') doc.setTextColor(220, 38, 38);
        else if (c.color === 'blue') doc.setTextColor(...brandBlue);
        else doc.setTextColor(...darkGray);

        doc.text(String(c.value ?? '-'), cardX + 3.5, currentY + 10.8);
      });

      currentY += cardHeight + 6;
    }

    if (filterInfo && filterInfo.length > 0) {
      const filterStrings = filterInfo.map((f) =>
        typeof f === 'string' ? f : `${f.label}: ${f.value}`
      );
      const filterText = `Applied Filters: ${filterStrings.join('  •  ')}`;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      const filterLines = doc.splitTextToSize(filterText, contentWidth - 6);
      const lineHeight = 3.6;
      const boxHeight = Math.max(6.5, filterLines.length * lineHeight + 3);

      doc.setFillColor(...brandTint);
      doc.setDrawColor(...brandBorderTint);
      doc.roundedRect(marginLeft, currentY, contentWidth, boxHeight, 1, 1, 'FD');

      doc.setTextColor(...brandBlue);
      doc.text(filterLines, marginLeft + 3, currentY + 4.2);

      currentY += boxHeight + 4;
    }

    const formattedHeaders = [headers];
    const formattedRows = rows.map((row) =>
      row.map((cell) => (cell === null || cell === undefined ? '-' : String(cell)))
    );

    autoTable(doc, {
      startY: currentY,
      head: formattedHeaders,
      body: formattedRows,
      theme: 'plain',
      tableWidth: contentWidth,
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: { top: 2.8, right: 2.5, bottom: 2.8, left: 2.5 },
        textColor: darkGray,
        lineColor: lightBorder,
        lineWidth: 0.2,
        valign: 'middle',
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: brandBlue,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8.2,
        lineWidth: 0.3,
        lineColor: brandBlue
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      columnStyles: columnStyles,
      margin: { left: marginLeft, right: marginRight, bottom: 16 }
    });

    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);

      doc.setDrawColor(...lightBorder);
      doc.setLineWidth(0.3);
      doc.line(marginLeft, pageHeight - 11, pageWidth - marginRight, pageHeight - 11);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...mutedGray);
      doc.text(
        `${instName} • LMS Official Record`,
        marginLeft,
        pageHeight - 6.5
      );

      doc.setFont('helvetica', 'bold');
      doc.text(
        `Page ${i} of ${totalPages}`,
        pageWidth - marginRight,
        pageHeight - 6.5,
        { align: 'right' }
      );
    }

    const safeFilename = filename.toLowerCase().endsWith('.pdf')
      ? filename
      : `${filename}.pdf`;

    doc.save(safeFilename);
    return true;
  } catch (error) {
    console.error('Error generating PDF report:', error);
    throw error;
  }
};

export default generatePdfReport;

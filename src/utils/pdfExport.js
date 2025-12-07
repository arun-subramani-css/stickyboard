import jsPDF from 'jspdf';

export const exportProjectToPDF = async (project) => {
  try {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Set up colors
    const primaryColor = [139, 92, 246]; // violet-600
    const secondaryColor = [168, 85, 247]; // purple-600
    
    // Add header
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, doc.internal.pageSize.getWidth(), 20, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(project.name, 15, 15);
    
    // Add metadata
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const createdDate = new Date(project.createdAt).toLocaleDateString();
    const updatedDate = new Date(project.updatedAt).toLocaleDateString();
    doc.text(`Created: ${createdDate} | Updated: ${updatedDate}`, 15, 25);
    doc.text(`Total Notes: ${project.notes?.length || 0}`, 15, 30);
    
    // Draw a line
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(0.5);
    doc.line(15, 35, doc.internal.pageSize.getWidth() - 15, 35);
    
    // Add notes
    let yPosition = 45;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const noteWidth = (pageWidth - margin * 3) / 2;
    const noteHeight = 40;
    let xPosition = margin;
    let noteIndex = 0;

    project.notes?.forEach((note, index) => {
      // Check if we need a new page
      if (yPosition + noteHeight > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
        xPosition = margin;
      }

      // Alternate between left and right columns
      if (noteIndex % 2 === 0) {
        xPosition = margin;
      } else {
        xPosition = margin + noteWidth + margin;
        yPosition += noteHeight + 5;
      }

      // Draw note background with color
      const noteColor = hexToRgb(note.color || '#fef08a');
      doc.setFillColor(noteColor.r, noteColor.g, noteColor.b);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.roundedRect(xPosition, yPosition, noteWidth, noteHeight, 2, 2, 'FD');
      
      // Add note content
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      
      // Split text into lines
      const maxWidth = noteWidth - 10;
      const lines = doc.splitTextToSize(note.content || '(Empty note)', maxWidth);
      const startY = yPosition + 8;
      
      lines.slice(0, 4).forEach((line, lineIndex) => {
        doc.text(line, xPosition + 5, startY + (lineIndex * 5));
      });
      
      // Add note metadata
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      const noteDate = new Date(note.createdAt).toLocaleDateString();
      doc.text(noteDate, xPosition + 5, yPosition + noteHeight - 5);

      noteIndex++;
    });

    // Add footer
    const pageCount = doc.internal.pages.length - 1;
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${i} of ${pageCount} | StickyBoard`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
    }

    // Save the PDF
    const fileName = `${project.name.replace(/[^a-z0-9]/gi, '_')}.pdf`;
    doc.save(fileName);
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    alert('Failed to export project as PDF. Please try again.');
  }
};

// Helper function to convert hex to RGB
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 254, g: 240, b: 138 }; // Default yellow
};


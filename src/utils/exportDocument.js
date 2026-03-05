import jsPDF from "jspdf";

/**
 * Exports the document as a professional, book-style PDF file.
 * @param {string} title - The document title
 * @param {Array<{title: string, content: string}>} pages - Array of page objects with HTML content and title
 */
export async function exportDocumentAsPDF(title, pages) {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
    putOnlyUsedFonts: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 60;
  const contentWidth = pageWidth - margin * 2;
  const footerHeight = 40;

  /** 1️⃣ COVER PAGE - Enhanced 2D dark gradient background for a professional look **/
  // Define subtle gradient colors
 // Fill entire page with solid black background
doc.setFillColor(0, 0, 0);
doc.rect(0, 0, pageWidth, pageHeight, "F");

// Optional subtle dark gradient stripes for slight 3D effect (very dark grays)
const gradientSteps = 15;
for (let i = 0; i < gradientSteps; i++) {
  // Use very dark grays between black and almost black (e.g., 0 to 30)
  const gray = Math.round(i * 2); // 0, 2, 4, ... 28
  doc.setFillColor(gray, gray, gray);
  doc.rect(0, (pageHeight / gradientSteps) * i, pageWidth, pageHeight / gradientSteps, "F");
}

// Title shadow for subtle depth (dark gray, slightly offset)
const shadowOffset = 2;
doc.setFont("times", "bold");
doc.setFontSize(44);
doc.setTextColor(15, 15, 15); // very dark gray shadow
const titleLines = doc.splitTextToSize(title || "Untitled", contentWidth);
doc.text(titleLines, pageWidth / 2 + shadowOffset, pageHeight / 2 - 32 + shadowOffset, { align: "center" });

// Main title in pure white
doc.setFont("times", "bold");
doc.setFontSize(42);
doc.setTextColor(255, 255, 255);
if (doc.setCharSpace) doc.setCharSpace(0.6);
doc.text(titleLines, pageWidth / 2, pageHeight / 2 - 32, { align: "center" });
if (doc.setCharSpace) doc.setCharSpace(0);



// Footer text in medium gray (no white backgrounds)
doc.setFont("helvetica", "italic");
doc.setFontSize(17);
doc.setTextColor(150, 150, 150);
doc.text(
  "Made in Torna — a product by Tushar Desai",
  pageWidth / 2,
  pageHeight - 70,
  { align: "center" }
);

  /** 2️⃣ TABLE OF CONTENTS **/
  doc.addPage();
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(40, 40, 60);
  doc.text("Table of Contents", margin, margin + 10);

  const tocStartPage = 2;
  const chapterStartPages = [];
  let tocY = margin + 50;

  /** Footer Renderer **/
  function renderFooter(pageNum) {
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.setTextColor(120, 120, 120);
    doc.text(`Page ${pageNum}`, pageWidth / 2, pageHeight - 20, { align: "center" });
    doc.setTextColor(0, 0, 0);
  }

  /** Heading Renderer **/
  function renderChapterHeading(pageTitle, y) {
    doc.setFont("times", "bold");
    doc.setFontSize(20);
    doc.setTextColor(30, 30, 60);

    const lines = doc.splitTextToSize(pageTitle, contentWidth);
    doc.text(lines, margin, y);
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(margin, y + 6, pageWidth - margin, y + 6);
    doc.setTextColor(0, 0, 0);
  }

  /** 3️⃣ PAGES **/
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    doc.addPage();

    let y = margin + 30;
    const pageFirstPage = doc.internal.getNumberOfPages();
    chapterStartPages.push(pageFirstPage);

    renderChapterHeading(page.title, y);
    y += 40;

    y = renderHtmlToPDFWithPaging(
      doc,
      page.content,
      margin,
      y,
      contentWidth,
      pageHeight,
      margin,
      footerHeight,
      () => {
        doc.addPage();
        renderFooter(doc.internal.getNumberOfPages());
        return margin;
      }
    );

    renderFooter(doc.internal.getNumberOfPages());
  }

  /** 4️⃣ Fill TOC **/
  doc.setPage(tocStartPage);
  tocY = margin + 50;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(60, 60, 80);

  for (let i = 0; i < pages.length; i++) {
    const pageTitle = pages[i].title;
    const pageNum = chapterStartPages[i];

    const titleClean = pageTitle.length > 70 ? pageTitle.slice(0, 67) + "..." : pageTitle;
    const dots = ".".repeat(Math.max(0, 90 - titleClean.length));
    doc.text(`${titleClean} ${dots} ${pageNum}`, margin, tocY);
    tocY += 24;

    if (tocY > pageHeight - margin - 40) {
      doc.addPage();
      tocY = margin;
    }
  }

  // Footers on TOC
  for (let i = tocStartPage; i <= doc.internal.getNumberOfPages(); i++) {
    doc.setPage(i);
    renderFooter(i);
  }

  doc.save(`${title || "Untitled"}_Torna.pdf`);
}

/**
 * Render HTML content to PDF with paging, flowing like a book.
 */
function renderHtmlToPDFWithPaging(
  doc,
  html,
  x,
  y,
  maxWidth,
  pageHeight,
  margin,
  footerHeight,
  onPageBreak
) {
  if (!html) return y;

  const parser = new DOMParser();
  const body = parser.parseFromString(html, "text/html").body;

  function renderNode(node, curX, curY) {
    const bottomLimit = pageHeight - margin - footerHeight;

    if (curY > bottomLimit) curY = onPageBreak();

    if (node.nodeType === 3) {
      const text = node.textContent.trim();
      if (!text) return curY;

      const lines = doc.splitTextToSize(text, maxWidth);
      doc.setFont("times", "normal");
      doc.setFontSize(13);
      for (const line of lines) {
        if (curY > bottomLimit) curY = onPageBreak();
        doc.text(line, curX, curY);
        curY += 18;
      }
      return curY;
    }

    if (node.nodeType !== 1) return curY;

    const tag = node.nodeName.toLowerCase();

    if (["p", "div"].includes(tag)) {
      curY += 6;
      for (let child of node.childNodes) curY = renderNode(child, curX, curY);
      curY += 8;
      return curY;
    }

    if (tag === "br") return curY + 18;

    if (["ul", "ol"].includes(tag)) {
      Array.from(node.children).forEach((li, i) => {
        const bullet = tag === "ul" ? "•" : `${i + 1}.`;
        if (curY > bottomLimit) curY = onPageBreak();
        doc.setFont("times", "normal");
        doc.setFontSize(13);
        doc.text(bullet, curX, curY);
        curY = renderNode(li, curX + 18, curY);
      });
      curY += 6;
      return curY;
    }

    if (tag === "li") {
      for (let child of node.childNodes) curY = renderNode(child, curX, curY);
      curY += 6;
      return curY;
    }

    // Inline formatting
    const prevFont = doc.getFont();
    const prevSize = doc.getFontSize();

    if (tag === "b" || tag === "strong") doc.setFont(undefined, "bold");
    if (tag === "i" || tag === "em") doc.setFont(undefined, "italic");
    if (tag === "u") doc.setTextColor(0, 0, 255);

    for (let child of node.childNodes) curY = renderNode(child, curX, curY);

    doc.setFont(prevFont.fontName, prevFont.fontStyle);
    doc.setFontSize(prevSize);
    if (tag === "u") doc.setTextColor(0, 0, 0);

    return curY;
  }

  let curY = y;
  Array.from(body.childNodes).forEach(node => {
    curY = renderNode(node, x, curY);
  });

  return curY;
}
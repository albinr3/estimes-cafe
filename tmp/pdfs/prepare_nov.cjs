const fs = require('fs');
const { pathToFileURL } = require('url');

let html = fs.readFileSync('REPORTE-MENSUAL-NOVIEMBRE-2026-ESTIMES-CAFE.html', 'utf8');

const printCss = `<base href="${pathToFileURL(process.cwd() + '/').href}">
<style>
@page {
  size: A4;
  margin: 11mm 11mm;
}
@media print {
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { padding: 0 !important; background: #ffffff !important; font-size: 12px !important; }
  .container { max-width: none !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; overflow: visible !important; }
  .top-bar { padding: 20px 24px !important; break-inside: avoid; }
  .content { padding: 18px 10px 10px !important; }

  /* Keep sections from splitting awkwardly across pages */
  .section-title { break-after: avoid; page-break-after: avoid; margin: 18px 0 10px 0 !important; font-size: 15px !important; }
  .section-title.page-start { break-before: page; page-break-before: always; margin-top: 0 !important; }

  .kpi-row { gap: 12px !important; margin-bottom: 18px !important; break-inside: avoid; page-break-inside: avoid; }
  .kpi-card { padding: 14px 16px !important; }
  .highlight-card { padding: 16px 18px !important; margin-bottom: 16px !important; break-inside: avoid; page-break-inside: avoid; }

  .panel { padding: 14px 16px !important; margin-bottom: 14px !important; break-inside: avoid; page-break-inside: avoid; }
  .panel-header { margin-bottom: 10px !important; padding-bottom: 8px !important; }
  .notice-box { padding: 12px 14px !important; margin-bottom: 14px !important; break-inside: avoid; page-break-inside: avoid; }

  /* Compact tables so Section 1 & Section 3 tables fit cleanly on single pages */
  table { font-size: 11.2px !important; }
  th { padding: 7px 9px !important; font-size: 10px !important; }
  td { padding: 7px 9px !important; }
  tr { break-inside: avoid; page-break-inside: avoid; }
  .table-responsive { overflow: visible !important; }
  thead { display: table-header-group; }

  /* Section 4: 3 GBP charts in 2-col */
  .grid-3 { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
  .chart-proof-card, .geogrid-card, .featured-task-card, .task-item, .footer { break-inside: avoid; page-break-inside: avoid; }
  .chart-proof-img img { max-height: 210px; width: 100%; object-fit: contain; }
  .geogrid-img-wrapper img { max-height: 330px; width: 100%; object-fit: contain; }

  /* Section 6 Dark Ledger: featured milestones on page 12, Col 1 on page 13, Col 2 + footer on page 14 */
  .tasks-page-section { padding: 16px 16px !important; margin-top: 0 !important; break-before: page; page-break-before: always; border-radius: 10px !important; }
  .tasks-header, .featured-tasks-header { break-inside: avoid; break-after: avoid; }
  .tasks-header { padding-bottom: 10px !important; margin-bottom: 12px !important; }
  .featured-tasks-section { padding: 14px !important; margin-bottom: 10px !important; break-inside: avoid; }
  .featured-tasks-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
  .featured-task-card { padding: 12px 14px !important; }
  .worklog-header-break { break-before: page; page-break-before: always; break-after: avoid; page-break-after: avoid; margin-top: 0 !important; }
  .task-col-header { break-after: avoid; page-break-after: avoid; margin-bottom: 6px !important; padding-bottom: 5px !important; font-size: 12px !important; }
  .tasks-col-break { break-before: page; page-break-before: always; }
  .tasks-footer-bar { break-inside: avoid; margin-top: 10px !important; padding-top: 8px !important; }
  .task-item { padding: 5.5px 9px !important; margin-bottom: 4.5px !important; }
  .task-item-title { font-size: 11.2px !important; margin-bottom: 1.5px !important; }
  .task-item-desc { font-size: 10.2px !important; line-height: 1.3 !important; }
  .footer { padding: 12px 18px !important; }

  .grid-2, .grid-4, .tasks-grid { break-inside: auto; }
  div[style*="border-left: 5px solid var(--primary)"] { break-inside: avoid; }
  p { orphans: 3; widows: 3; }
  #imageModal { display: none !important; }
}
</style>`;

html = html.replace('</head>', printCss + '</head>');
for (const sec of ['1.', '2.', '3.', '4.', '5.']) {
  html = html.replace(`<div class="section-title">${sec}`, `<div class="section-title page-start">${sec}`);
}
html = html.replace(
  '<!-- DETAILED LEDGER HEADER -->\r\n      <div style="margin: 24px 0 14px;',
  '<!-- DETAILED LEDGER HEADER -->\r\n      <div class="worklog-header-break" style="margin: 24px 0 10px;'
);
html = html.replace(
  '<!-- DETAILED LEDGER HEADER -->\n      <div style="margin: 24px 0 14px;',
  '<!-- DETAILED LEDGER HEADER -->\n      <div class="worklog-header-break" style="margin: 24px 0 10px;'
);
html = html.replace(
  '        <!-- Column 2: Google Business Profile, Strategy & Google Ads Readiness -->\r\n        <div>',
  '        <!-- Column 2: Google Business Profile, Strategy & Google Ads Readiness -->\r\n        <div class="tasks-col-break">'
);
html = html.replace(
  '        <!-- Column 2: Google Business Profile, Strategy & Google Ads Readiness -->\n        <div>',
  '        <!-- Column 2: Google Business Profile, Strategy & Google Ads Readiness -->\n        <div class="tasks-col-break">'
);

fs.writeFileSync('tmp/pdfs/noviembre-print.html', html, 'utf8');
console.log('Prepared tmp/pdfs/noviembre-print.html');

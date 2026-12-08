const fs = require('fs');
const {pathToFileURL} = require('url');
let html = fs.readFileSync('REPORTE-MENSUAL-OCTUBRE-2026-ESTIMES-CAFE.html','utf8');
const css = `<base href="${pathToFileURL(process.cwd() + '/').href}"><style>
@page { size: A4; margin: 13mm 12mm; }
@media print {
 * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
 body { padding: 0 !important; background: white !important; }
 .container { max-width: none; border: 0; border-radius: 0; box-shadow: none; overflow: visible; }
 .content { padding: 20px 12px; }
 .top-bar { break-inside: avoid; }
 .section-title { break-after: avoid; page-break-after: avoid; }
 .section-title + div { break-inside: avoid; }
 .footer { break-inside: avoid; }
 .task-col-header { break-after: avoid; }
 .tasks-header, .featured-tasks-header, div[style*="border-left: 5px solid var(--primary)"] { break-inside: avoid; }
 .task-item { break-inside: avoid; }
 .section-title:nth-of-type(1) { break-before: auto; }
 p { orphans: 3; widows: 3; }
 .kpi-row, .highlight-card, .panel, .geogrid-card, .chart-proof-card, .task-card, .featured-task-card, tr { break-inside: avoid; page-break-inside: avoid; }
 .grid-2, .grid-3, .grid-4, .tasks-grid, .featured-tasks-grid { break-inside: auto; }
 .geogrid-img-wrapper img { max-height: 390px; width: 100%; object-fit: contain; }
 .table-responsive { overflow: visible !important; }
 thead { display: table-header-group; }
 #imageModal { display: none !important; }
}
</style>`;
html=html.replace('</head>',css+'</head>'); html=html.replace('<div class="section-title">5.','<div class="section-title" style="break-before:page">5.');
fs.writeFileSync('tmp/pdfs/octubre-print.html',html);




import pypdfium2 as pdfium
from PIL import Image, ImageDraw
import glob, os

for f in glob.glob('tmp/pdfs/nov-page-*.png'):
    os.remove(f)

p = pdfium.PdfDocument('output/pdf/ESTIMES-CAFE-MONTHLY-REPORT-NOVEMBER-2026.pdf')
print(f'Total PDF pages: {len(p)}')
thumbs = []
for i, page in enumerate(p):
    im = page.render(scale=1.2).to_pil().convert('RGB')
    im.save(f'tmp/pdfs/nov-page-{i+1:02}.png')
    im.thumbnail((340, 480))
    canvas = Image.new('RGB', (360, 510), '#cccccc')
    canvas.paste(im, ((360 - im.width) // 2, 15))
    ImageDraw.Draw(canvas).text((8, 490), f'Page {i+1}', fill='black')
    thumbs.append(canvas)

rows = (len(thumbs) + 2) // 3
out = Image.new('RGB', (360 * 3, 510 * rows), 'white')
for i, im in enumerate(thumbs):
    out.paste(im, ((i % 3) * 360, (i // 3) * 510))
out.save('tmp/pdfs/nov-contact.png')
print('Saved tmp/pdfs/nov-contact.png')

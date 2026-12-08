import pypdfium2 as pdfium
from PIL import Image,ImageOps,ImageDraw
p=pdfium.PdfDocument('output/pdf/REPORTE-MENSUAL-OCTUBRE-2026-ESTIMES-CAFE.pdf')
thumbs=[]
for i,page in enumerate(p):
 im=page.render(scale=1).to_pil().convert('RGB'); im.save(f'tmp/pdfs/page-{i+1:02}.png')
 im.thumbnail((340,480)); canvas=Image.new('RGB',(360,510),'#cccccc'); canvas.paste(im,((360-im.width)//2,15)); ImageDraw.Draw(canvas).text((8,490),str(i+1),fill='black'); thumbs.append(canvas)
out=Image.new('RGB',(360*3,510*((len(thumbs)+2)//3)),'white')
for i,im in enumerate(thumbs): out.paste(im,((i%3)*360,(i//3)*510))
out.save('tmp/pdfs/contact.png')

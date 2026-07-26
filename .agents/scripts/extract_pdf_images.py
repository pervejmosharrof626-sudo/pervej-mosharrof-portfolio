import fitz
import os

pdf_path = "attached_assets/Real_Client_Project_1785063323537.pdf"
out_dir = ".agents/outputs/pdf-images"
os.makedirs(out_dir, exist_ok=True)

doc = fitz.open(pdf_path)
print(f"Pages: {doc.page_count}")

# First render all pages to see what's there
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
    path = f"{out_dir}/page-{i+1:02d}.png"
    pix.save(path)
    print(f"Saved page {i+1}: {path} ({pix.width}x{pix.height})")

# Also extract embedded images
img_count = 0
for i, page in enumerate(doc):
    images = page.get_images(full=True)
    print(f"Page {i+1}: {len(images)} embedded images")
    for j, img in enumerate(images):
        xref = img[0]
        base = doc.extract_image(xref)
        ext = base["ext"]
        img_data = base["image"]
        out_path = f"{out_dir}/embedded-p{i+1:02d}-{j+1:02d}.{ext}"
        with open(out_path, "wb") as f:
            f.write(img_data)
        size_kb = len(img_data) // 1024
        print(f"  → {out_path} ({size_kb}KB)")
        img_count += 1

print(f"\nTotal embedded images: {img_count}")

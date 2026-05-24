from rembg import remove
from PIL import Image

input_path = 'd:\\drKirankumarr\\public\\kirang.jpg'
output_path = 'd:\\drKirankumarr\\public\\kirang_nobg.png'

input_img = Image.open(input_path)
output_img = remove(input_img)
output_img.save(output_path)
print("Done!")

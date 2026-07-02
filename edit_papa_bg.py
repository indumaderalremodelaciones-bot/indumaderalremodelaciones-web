#!/usr/bin/env python3
"""
Script para remover fondo de papa.jpg y añadir fondo profesional
"""
from PIL import Image, ImageFilter, ImageDraw
from rembg import remove
import os

input_path = 'assets/images/papa.jpg'
output_path = 'assets/images/papa.jpg'  # sobrescribir original
temp_png = 'temp_papa.png'

print("Procesando foto de papá...")

# 1. Leer imagen original
with open(input_path, 'rb') as f:
    input_data = f.read()

# 2. Remover fondo
print("  → Removiendo fondo...")
output_data = remove(input_data)

with open(temp_png, 'wb') as f:
    f.write(output_data)

# 3. Abrir imagen sin fondo (con transparencia)
img = Image.open(temp_png).convert('RGBA')
width, height = img.size

# 4. Crear fondo profesional con gradiente (gris-beige cálido)
print("  → Creando fondo profesional...")
bg = Image.new('RGB', (width, height), (240, 235, 225))  # beige cálido

# Aplicar desenfoque ligero para efecto profesional
bg_blur = bg.filter(ImageFilter.GaussianBlur(8))

# 5. Pegar imagen sin fondo sobre el fondo
bg_blur.paste(img, (0, 0), img)

# 6. Guardar resultado
print("  → Guardando imagen editada...")
bg_blur.save(output_path, quality=95)

# Limpiar archivo temporal
if os.path.exists(temp_png):
    os.remove(temp_png)

print("✅ Foto de papá procesada exitosamente!")
print(f"   Guardada en: {output_path}")

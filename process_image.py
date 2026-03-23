import sys
import os

try:
    from rembg import remove
    from PIL import Image
    print("Imports successful.")
except ImportError as e:
    print(f"Failed to import: {e}")
    sys.exit(1)

input_path = "public/darshan.png"
output_path = "public/darshan-processed.png"

print("Opening image...")
input_image = Image.open(input_path)

print("Removing background (this may download models)...")
# Using the u2net model by default
output_image = remove(input_image)

print("Finding bounding box...")
bbox = output_image.getbbox()
if bbox:
    print(f"Original bounding box: {bbox}")
    width = bbox[2] - bbox[0]
    height = bbox[3] - bbox[1]
    
    # 5% padding on top/bottom, 15% padding on sides for nice framing
    pad_w = int(width * 0.15)
    pad_h = int(height * 0.05)
    
    # Crop top from the top of the head, and bottom near the waist/legs to "zoom in"
    left = max(0, bbox[0] - pad_w)
    top = max(0, bbox[1] - pad_h)
    right = min(output_image.width, bbox[2] + pad_w)
    
    # The image is originally full body. The bounding box will cover the head to the knees.
    # To "zoom in" on the picture, we might want to cut off the bottom part.
    # We will just center it on the upper body. Let's crop from the top to top + width * 1.2 for a portrait ratio to zoom in on the torso/face.
    
    portrait_height = int((right - left) * 1.25) # 4:5 ratio
    
    # If portrait_height goes beyond the bottom of the bounding box, adjust it
    bottom = min(output_image.height, top + portrait_height)
    
    crop_box = (left, top, right, bottom)
    print(f"Cropping to: {crop_box}")
    output_image = output_image.crop(crop_box)
else:
    print("Could not find bounding box, skipping crop.")

print("Saving...")
output_image.save(output_path)
print(f"Successfully processed and saved to {output_path}")

from PIL import Image
import sys, os

def convert_to_png(input_path):
    output_path = os.path.splitext(input_path)[0] + '.png'
    img = Image.open(input_path).convert('RGBA')
    img.save(output_path, 'PNG')
    print(f"変換完了: {output_path}")
    return output_path

if __name__ == '__main__':
    convert_to_png(sys.argv[1])
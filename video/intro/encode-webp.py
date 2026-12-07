"""Encode an MP4 as a looping animated WebP with libwebp's WebPAnimEncoder (through Pillow).

ffmpeg's libwebp_anim leaves ghosting in lossy frames, so frames are piped out of ffmpeg raw and encoded here.
Usage: python3 encode-webp.py <in.mp4> <out.webp> [width] [fps] [quality]
"""
import subprocess
import sys

from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
width = int(sys.argv[3]) if len(sys.argv) > 3 else 1280
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
quality = int(sys.argv[5]) if len(sys.argv) > 5 else 72
height = width * 9 // 16

raw = subprocess.run(
    ['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={fps},scale={width}:{height}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
    check=True, capture_output=True,
).stdout
size = width * height * 3
frames = [Image.frombytes('RGB', (width, height), raw[i:i + size]) for i in range(0, len(raw), size)]
frames[0].save(
    dst, save_all=True, append_images=frames[1:], duration=round(1000 / fps), loop=0,
    lossless=False, quality=quality, method=6, kmin=fps - 1, kmax=fps, minimize_size=False, allow_mixed=False,
)
print(f'{dst}: {len(frames)} frames')

import urllib.request
import os

base_dir = r"C:\Users\yaziz\.gemini\antigravity\scratch\bj-automaten\images"
os.makedirs(base_dir, exist_ok=True)

images = {
    "hero.jpg": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop",
    "incup.jpg": "https://images.unsplash.com/photo-1520087619250-584c0abe3580?q=80&w=800&auto=format&fit=crop",
    "stand.jpg": "https://images.unsplash.com/photo-1587280501635-a19d97bd94b9?q=80&w=800&auto=format&fit=crop",
    "kalt.jpg": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop",
    "snack.jpg": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop",
    "wasser.jpg": "https://images.unsplash.com/photo-1548839140-29a749e1bc4c?q=80&w=800&auto=format&fit=crop",
    "about.jpg": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop"
}

opener = urllib.request.build_opener()
opener.addheaders = [('User-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')]
urllib.request.install_opener(opener)

for filename, url in images.items():
    filepath = os.path.join(base_dir, filename)
    print(f"Downloading {filename}...")
    try:
        urllib.request.urlretrieve(url, filepath)
        print(f"Success: {filename}")
    except Exception as e:
        print(f"Failed to download {filename}: {e}")

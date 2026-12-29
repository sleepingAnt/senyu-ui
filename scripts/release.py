"""Create a reproducible offline copy of the gallery and its full source tree."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent.parent
files = [
    'index.html', 'example.html', 'example.js', 'gallery.css', 'gallery.js', 'nature.css',
    'nature.js', 'README.md', 'LICENSE', '.gitignore', 'package.json',
    'package-lock.json',
]
for folder in ['src', 'site', 'scripts', 'tests', 'docs', '.github']:
    files.extend(
        path.relative_to(root).as_posix()
        for path in (root / folder).rglob('*')
        if path.suffix in {'.md', '.html', '.py', '.js', '.yml'}
    )
with ZipFile(root / 'senyu-ui.zip', 'w') as bundle:
    for filename in sorted(files):
        info = ZipInfo(filename)
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        bundle.writestr(info, (root / filename).read_bytes(), compress_type=ZIP_DEFLATED)
print(f'Packaged {len(files)} files into senyu-ui.zip')


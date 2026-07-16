const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const sourceDir = path.join(__dirname, 'photos');
const outPath = path.join(__dirname, 'photos.zip');

if (!fs.existsSync(sourceDir)) {
  console.error('La carpeta "photos" no existe. Crea la carpeta y añade imágenes.');
  process.exit(1);
}

const output = fs.createWriteStream(outPath);
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`Creado ${outPath} (${archive.pointer()} bytes en total)`);
});

archive.on('warning', err => {
  if (err.code === 'ENOENT') console.warn(err);
  else throw err;
});

archive.on('error', err => { throw err; });

archive.pipe(output);
archive.directory(sourceDir, false);
archive.finalize();

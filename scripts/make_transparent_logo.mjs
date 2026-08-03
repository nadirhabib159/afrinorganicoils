import fs from 'fs';
import { PNG } from 'pngjs';
import path from 'path';

const inputPath = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-original.png';
const headerLogoPath = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-header.png';
const blueLogoPath = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-transparent.png';

fs.createReadStream(inputPath)
  .pipe(new PNG({ filterType: 4 }))
  .on('parsed', function() {
    // Create header white logo
    const headerPng = new PNG({ width: this.width, height: this.height });
    const bluePng = new PNG({ width: this.width, height: this.height });

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const idx = (this.width * y + x) << 2;
        const r = this.data[idx];
        const g = this.data[idx + 1];
        const b = this.data[idx + 2];
        const a = this.data[idx + 3];

        // Detect white background
        const isWhiteBg = (r > 200 && g > 200 && b > 200);

        if (isWhiteBg || a < 50) {
          // Set transparent
          headerPng.data[idx] = 0;
          headerPng.data[idx + 1] = 0;
          headerPng.data[idx + 2] = 0;
          headerPng.data[idx + 3] = 0;

          bluePng.data[idx] = 0;
          bluePng.data[idx + 1] = 0;
          bluePng.data[idx + 2] = 0;
          bluePng.data[idx + 3] = 0;
        } else {
          // Header Logo -> Crisp Solid White
          headerPng.data[idx] = 255;
          headerPng.data[idx + 1] = 255;
          headerPng.data[idx + 2] = 255;
          headerPng.data[idx + 3] = 255;

          // Blue Logo -> Original Blue
          bluePng.data[idx] = r;
          bluePng.data[idx + 1] = g;
          bluePng.data[idx + 2] = b;
          bluePng.data[idx + 3] = 255;
        }
      }
    }

    headerPng.pack().pipe(fs.createWriteStream(headerLogoPath)).on('finish', () => {
      console.log('✅ Created crisp white transparent header logo at public/afrin-logo-header.png');
    });

    bluePng.pack().pipe(fs.createWriteStream(blueLogoPath)).on('finish', () => {
      console.log('✅ Created transparent blue logo at public/afrin-logo-transparent.png');
    });
  });

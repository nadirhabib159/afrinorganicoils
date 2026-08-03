import fs from 'fs';
import { PNG } from 'pngjs';

const inputPath = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-original.png';
const headerHdLogoPath = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-header.png';

fs.createReadStream(inputPath)
  .pipe(new PNG({ filterType: 4 }))
  .on('parsed', function() {
    const scale = 3; // 3x HD Supersampling for Retina Displays
    const hdWidth = this.width * scale;
    const hdHeight = this.height * scale;
    const hdPng = new PNG({ width: hdWidth, height: hdHeight });

    for (let y = 0; y < hdHeight; y++) {
      for (let x = 0; x < hdWidth; x++) {
        const origX = Math.floor(x / scale);
        const origY = Math.floor(y / scale);
        const origIdx = (this.width * origY + origX) << 2;
        const hdIdx = (hdWidth * y + x) << 2;

        const r = this.data[origIdx];
        const g = this.data[origIdx + 1];
        const b = this.data[origIdx + 2];
        const a = this.data[origIdx + 3];

        const isWhiteBg = (r > 200 && g > 200 && b > 200);

        if (isWhiteBg || a < 50) {
          hdPng.data[hdIdx] = 0;
          hdPng.data[hdIdx + 1] = 0;
          hdPng.data[hdIdx + 2] = 0;
          hdPng.data[hdIdx + 3] = 0;
        } else {
          // HD Solid White Crisp Text
          hdPng.data[hdIdx] = 255;
          hdPng.data[hdIdx + 1] = 255;
          hdPng.data[hdIdx + 2] = 255;
          hdPng.data[hdIdx + 3] = 255;
        }
      }
    }

    hdPng.pack().pipe(fs.createWriteStream(headerHdLogoPath)).on('finish', () => {
      console.log('✅ Generated 3x High-DPI Crisp Transparent Header Logo PNG!');
    });
  });

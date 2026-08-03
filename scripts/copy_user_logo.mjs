import fs from 'fs';
import path from 'path';

const src = 'C:\\Users\\NB LAPTOP\\.gemini\\antigravity\\brain\\f12cc993-a1ca-476e-87e6-8d32bb8248b2\\.user_uploaded\\media__1785759929419.png';
const dest = 'D:\\APPs\\afrinorganicoils\\public\\afrin-logo-original.png';

try {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log('✅ User logo PNG copied successfully to public/afrin-logo-original.png!');
  } else {
    console.log('src not found');
  }
} catch (e) {
  console.error(e.message);
}

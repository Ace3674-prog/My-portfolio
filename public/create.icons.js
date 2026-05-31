// create-icons.js - Run with: node create-icons.js
const sharp = require('sharp');
const fs = require('fs');

// Create public folder if it doesn't exist
if (!fs.existsSync('./public')) {
  fs.mkdirSync('./public');
}

// Create a simple gradient circle with text
async function createIcon(size, filename) {
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#8b5cf6"/>
          <stop offset="100%" style="stop-color:#06b6d4"/>
        </linearGradient>
      </defs>
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 4}" fill="url(#grad)"/>
      <text x="${size/2}" y="${size/2 + size/6}" font-size="${size/2}" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">R</text>
    </svg>
  `;
  
  await sharp(Buffer.from(svg))
    .png()
    .toFile(`./public/${filename}`);
  
  console.log(`Created ${filename}`);
}

// Install sharp first: npm install sharp
// Then run: node create-icons.js
createIcon(192, 'android-chrome-192x192.png');
createIcon(512, 'android-chrome-512x512.png');
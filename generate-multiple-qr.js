const QRCode = require('qrcode');
const fs = require('fs');

const BASE_URL = process.argv[2] || 'http://localhost:3000';

async function generateAllQRCodes() {
  console.log('🎯 Generating 6 QR Codes for Problem Statements...\n');

  if (!fs.existsSync('qr-codes')) {
    fs.mkdirSync('qr-codes');
  }

  for (let i = 1; i <= 6; i++) {
    const url = `${BASE_URL}/p/${i}`;
    const filename = `qr-codes/problem-${i}.png`;
    
    await QRCode.toFile(filename, url, {
      width: 500,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    
    console.log(`✅ Generated: ${filename}`);
    console.log(`   URL: ${url}\n`);
  }

  console.log('🎉 All QR codes generated successfully!');
  console.log(`📁 Check the 'qr-codes' folder\n`);
  console.log('📱 To test: Open camera app and scan any QR code');
  console.log('   When you see the URL, TAP IT to open in browser');
}

generateAllQRCodes().catch(console.error);

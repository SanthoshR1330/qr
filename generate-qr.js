const QRCode = require('qrcode');

// Change this to your actual URL
const url = process.argv[2] || 'http://localhost:3000';

console.log(`\nGenerating QR Code for: ${url}\n`);

// Generate QR code in terminal
QRCode.toString(url, { type: 'terminal', small: true }, function (err, qrCode) {
  if (err) {
    console.error('Error generating QR code:', err);
    return;
  }
  console.log('Scan this QR code:\n');
  console.log(qrCode);
  console.log(`URL: ${url}\n`);
});

// Save QR code as PNG file
QRCode.toFile('qr-code.png', url, {
  width: 400,
  margin: 2,
  color: {
    dark: '#000000',
    light: '#FFFFFF'
  }
}, function (err) {
  if (err) {
    console.error('Error saving QR code file:', err);
  } else {
    console.log('✅ QR code saved as qr-code.png\n');
    console.log('Usage: node generate-qr.js [url]');
    console.log('Example: node generate-qr.js http://192.168.1.100:3000\n');
  }
});

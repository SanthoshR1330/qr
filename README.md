# QR Code Problem Distribution System for Hackathon

A web-based system that uses a single QR code to randomly distribute problem statements to hackathon teams. Each coordinator/team scans the QR code and receives a unique problem statement.

## Features

✅ **Single QR Code** - One QR code for all teams
✅ **Random Assignment** - Randomly assigns unused problem statements
✅ **No Repeats** - Each problem statement is assigned only once
✅ **Auto-Disable** - System disables after all problems are assigned
✅ **Real-time Status** - Shows remaining problems in real-time
✅ **Admin Panel** - View all assignments and manage the system
✅ **Reset Functionality** - Admin can reset all assignments
✅ **Duplicate Prevention** - Same coordinator gets the same assignment if they scan again

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### 3. Generate QR Code

Create a QR code that points to: `http://localhost:3000`

**For production**: Replace `localhost:3000` with your actual server URL.

#### Quick QR Code Generation Options:

- **Online**: Use [qr-code-generator.com](https://www.qr-code-generator.com/) or [qr.io](https://qr.io/)
- **Command Line**: `npm install -g qrcode-terminal` then run `qrcode "http://localhost:3000"`
- **Node.js**: See the bonus QR generator script below

### 4. Access the System

- **Participant Page**: `http://localhost:3000` (point your QR code here)
- **Admin Panel**: `http://localhost:3000/admin.html`

## How It Works

1. **Scan QR Code** - Coordinators scan the QR code with their phones
2. **Enter Name** - Enter coordinator or group name
3. **Get Assignment** - System randomly assigns an unused problem statement
4. **View Assignment** - Problem statement is displayed and saved
5. **Repeat** - Process continues until all 6 problems are assigned

## Customization

### Change Problem Statements

Edit the problem statements in [server.js](server.js) in the `initializeData()` function:

```javascript
problemStatements: [
  { id: 1, title: "Your Problem 1", description: "Description here", assigned: false },
  { id: 2, title: "Your Problem 2", description: "Description here", assigned: false },
  // Add more problems...
]
```

### Change Number of Problems

Simply add or remove problem statements from the array. The system automatically adjusts to any number of problems.

### Change Port

Edit the `PORT` variable in [server.js](server.js):

```javascript
const PORT = 3000; // Change to your desired port
```

## API Endpoints

### GET `/api/status`
Get current system status (total problems, assigned count, remaining)

### POST `/api/submit`
Submit coordinator name and get a problem statement
```json
{
  "coordinatorName": "Group A"
}
```

### GET `/api/assignments`
Get all current assignments (admin only)

### POST `/api/reset`
Reset all assignments (admin only)

## File Structure

```
QR/
├── server.js              # Backend server
├── package.json           # Dependencies
├── data.json             # Auto-generated data storage
├── public/
│   ├── index.html        # Main submission page
│   └── admin.html        # Admin panel
└── README.md             # This file
```

## Data Persistence

All assignments are stored in `data.json`. This file is automatically created when you first start the server. To completely reset the system, delete this file and restart the server.

## Production Deployment

### Deploy to a Server

1. **Setup**: Copy all files to your server
2. **Install**: Run `npm install`
3. **Environment**: Set `PORT` environment variable if needed
4. **Start**: Run `npm start` or use a process manager like PM2
5. **QR Code**: Generate QR code with your public URL

### Using PM2 (Recommended for Production)

```bash
npm install -g pm2
pm2 start server.js --name "qr-hackathon"
pm2 save
pm2 startup
```

### Deploy to Cloud Platforms

#### Heroku
```bash
# Add Procfile with: web: node server.js
heroku create your-app-name
git push heroku main
```

#### Vercel/Railway/Render
Simply connect your GitHub repository and deploy!

## Bonus: Generate QR Code in Terminal

Create a file `generate-qr.js`:

```javascript
const QRCode = require('qrcode');

const url = 'http://localhost:3000'; // Change to your URL

QRCode.toString(url, { type: 'terminal' }, function (err, qrCode) {
  if (err) throw err;
  console.log(qrCode);
});

QRCode.toFile('qr-code.png', url, function (err) {
  if (err) throw err;
  console.log('QR code saved as qr-code.png');
});
```

Install qrcode package: `npm install qrcode`

Run: `node generate-qr.js`

## Troubleshooting

### Port Already in Use
Change the PORT in server.js or kill the process using that port.

### Can't Access from Phone
- Ensure your phone and computer are on the same network
- Use your computer's local IP instead of `localhost` (e.g., `http://192.168.1.100:3000`)
- For production, use a public domain/IP

### Data Not Persisting
Check that the server has write permissions in the directory to create `data.json`.

## Security Notes

For production use:
- Add authentication to admin endpoints
- Use HTTPS
- Add rate limiting to prevent abuse
- Validate and sanitize all inputs
- Consider using a proper database instead of JSON file

## License

MIT License - Feel free to use and modify for your hackathon!

## Support

For issues or questions, check the code comments or create an issue in the repository.

---

**Made for Hackathons** 🚀 Good luck to all participants!

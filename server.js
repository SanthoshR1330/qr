const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Problem statements database
const problemStatements = [
  { 
    id: 1, 
    title: "Problem Statement 1", 
    description: "Build an AI-powered chatbot for customer service automation. Focus on natural language processing and multi-language support.",
    assigned: false 
  },
  { 
    id: 2, 
    title: "Problem Statement 2", 
    description: "Create a real-time collaboration tool for remote teams. Include video chat, screen sharing, and document collaboration features.",
    assigned: false 
  },
  { 
    id: 3, 
    title: "Problem Statement 3", 
    description: "Develop a blockchain-based supply chain tracking system. Ensure transparency and traceability of products from manufacturer to consumer.",
    assigned: false 
  },
  { 
    id: 4, 
    title: "Problem Statement 4", 
    description: "Design a smart city traffic management system using IoT sensors. Optimize traffic flow and reduce congestion in urban areas.",
    assigned: false 
  },
  { 
    id: 5, 
    title: "Problem Statement 5", 
    description: "Build a personalized learning platform with adaptive content. Use machine learning to customize curriculum based on student performance.",
    assigned: false 
  },
  { 
    id: 6, 
    title: "Problem Statement 6", 
    description: "Create a sustainable energy monitoring dashboard for homes. Track consumption, provide insights, and suggest energy-saving measures.",
    assigned: false 
  }
];

// Shorter route - just /p/1, /p/2, etc.
app.get('/p/:id', (req, res) => {
  const problemId = parseInt(req.params.id);
  const problem = problemStatements.find(p => p.id === problemId);
  
  if (!problem) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Problem Not Found</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            text-align: center;
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 600px;
          }
          h1 { color: #e74c3c; margin-bottom: 10px; }
          p { color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>❌ Invalid Problem Statement</h1>
          <p>This problem statement does not exist.</p>
        </div>
      </body>
      </html>
    `);
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta name="mobile-web-app-capable" content="yes">
      <meta name="apple-mobile-web-app-capable" content="yes">
      <title>${problem.title}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          padding: 20px;
        }
        .container {
          background: white;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 700px;
          margin: 20px auto;
          animation: fadeIn 0.5s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .header {
          text-align: center;
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 3px solid #667eea;
        }
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 12px;
        }
        h1 {
          color: #2c3e50;
          font-size: 24px;
          margin-bottom: 8px;
          line-height: 1.3;
        }
        .problem-id {
          color: #7f8c8d;
          font-size: 14px;
        }
        .description {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 15px;
          border-left: 5px solid #667eea;
          margin-top: 20px;
        }
        .description h2 {
          color: #667eea;
          font-size: 18px;
          margin-bottom: 12px;
        }
        .description p {
          color: #34495e;
          line-height: 1.7;
          font-size: 15px;
        }
        .footer {
          margin-top: 25px;
          text-align: center;
          color: #7f8c8d;
          font-size: 13px;
          line-height: 1.6;
        }
        .checkmark {
          font-size: 45px;
          margin-bottom: 8px;
        }
        @media (max-width: 600px) {
          .container { padding: 20px; }
          h1 { font-size: 20px; }
          .description h2 { font-size: 16px; }
          .description p { font-size: 14px; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="checkmark">✅</div>
          <div class="badge">PROBLEM STATEMENT ASSIGNED</div>
          <h1>${problem.title}</h1>
          <p class="problem-id">Problem ID: ${problem.id}</p>
        </div>
        
        <div class="description">
          <h2>📋 Challenge Description</h2>
          <p>${problem.description}</p>
        </div>

        <div class="footer">
          <p>🎯 Good luck with your hackathon project!</p>
          <p>💡 Start brainstorming and building your solution</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Also keep the longer route for compatibility
app.get('/problem/:id', (req, res) => {
  res.redirect(`/p/${req.params.id}`);
});

// API to get all problems
app.get('/api/problems', (req, res) => {
  res.json(problemStatements);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`\n🔗 Short URLs for QR codes:`);
  problemStatements.forEach(p => {
    console.log(`   Problem ${p.id}: http://localhost:${PORT}/p/${p.id}`);
  });
});

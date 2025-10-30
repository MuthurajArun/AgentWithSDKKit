const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.send('Agent is running locally!');
});

// Placeholder for bot messages
app.post('/api/messages', (req, res) => {
  const userName = req.body.from?.name || 'there';

  const reply = {
    type: 'message',
    text: `Hi ${userName}, your agent is working perfectly! 🎉`,
    timestamp: new Date().toISOString(),
    channelId: req.body.channelId || 'emulator',
    conversation: {
      id: req.body.conversation?.id || 'conv-id-0'
    },
    from: {
      id: 'bot-id-0',
      name: 'Test Bot'
    },
    recipient: {
      id: req.body.from?.id || 'user-id-0',
      name: userName
    },
    serviceUrl: req.body.serviceUrl || 'http://localhost:3000',
    id: 'msg-' + Date.now()
  };

  res.status(200).json(reply);
});



app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

const jsonServer = require('json-server');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(cors());
server.use(middlewares);
server.use(jsonServer.bodyParser);



// Endpoint proxy para Tienda Nube
server.post('/tiendanube/orders', async (req, res) => {
  try {
    const response = await fetch('https://api.tiendanube.com/v1/6821242/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authentication': 'bearer 957d93aa58547986135009841e1e81d62bf87f4e',
        'User-Agent': 'final (martincavanaghx@gmail.com)'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    
    if (response.ok) {
      res.status(200).json(data);
    } else {
      res.status(response.status).json(data);
    }
  } catch (error) {
    console.error('Error calling Tienda Nube API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

server.post('/tokens', (req, res) => {
  const { cardNumber, expiryDate, cvv, name, dni } = req.body;
  

    const token = {
      id: Date.now().toString(),
      token: `tok_${Math.random().toString(36).substr(2, 9)}`,
      last4: cardNumber.slice(-4),
      brand: detectCardBrand(cardNumber),
      createdAt: new Date().toISOString()
    };
    
    // Guardar token
    const db = router.db;
    db.get('tokens').push(token).write();
    
    // Log de actividad
    const payment = {
      id: Date.now().toString(),
      tokenId: token.id,
      amount: req.body.amount || 0,
      status: 'success',
      metadata: {
        userAgent: req.headers['user-agent'],
        ip: req.ip,
        timestamp: new Date().toISOString()
      }
    };
    
    db.get('payments').push(payment).write();
    
    res.status(201).json({ success: true, token });

});

function detectCardBrand(cardNumber) {
  const number = cardNumber.replace(/\s/g, '');
  if (/^4/.test(number)) return 'visa';
  if (/^5[1-5]/.test(number)) return 'mastercard';
  if (/^3[47]/.test(number)) return 'amex';
  return 'unknown';
}

server.use(router);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});

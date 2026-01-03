const http = require('http');

const payload = JSON.stringify({
  username: 'testuser_' + Date.now(),
  email: 'test+' + Date.now() + '@example.com',
  password: 'TestPass123!'
});

const options = {
  hostname: 'localhost',
  port: process.env.PORT || 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  },
  timeout: 5000
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    try {
      console.log('BODY', JSON.parse(data));
    } catch (e) {
      console.log('BODY', data);
    }
  });
});

req.on('error', (err) => {
  console.error('REQUEST_ERROR', err.message);
});
req.on('timeout', () => {
  req.destroy();
  console.error('REQUEST_TIMEOUT');
});

req.write(payload);
req.end();

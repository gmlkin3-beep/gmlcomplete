(async () => {
  try {
    if (typeof fetch === 'undefined') {
      console.error('fetch is not available in this Node environment.');
      process.exit(2);
    }

    const username = `cli_fetch_${Date.now()}`;
    const email = `${username}@example.com`;
    const password = 'TestPass123!';

    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
      timeout: 10000
    });

    const text = await res.text();
    console.log('STATUS', res.status);
    try {
      console.log('BODY', JSON.parse(text));
    } catch (e) {
      console.log('BODY', text);
    }
  } catch (err) {
    console.error('ERROR', err && err.message ? err.message : err);
    process.exit(1);
  }
})();

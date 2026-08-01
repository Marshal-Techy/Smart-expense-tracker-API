const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('======================================');
  console.log('🚀 Smart Expense Tracker API Started');
  console.log(`🌐 Server URL : http://localhost:${PORT}`);
  console.log(`📂 Expenses   : http://localhost:${PORT}/expenses`);
  console.log(`💰 Total      : http://localhost:${PORT}/expenses/total`);
  console.log('======================================');
});
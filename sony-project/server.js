const express = require('express');
const fs = require('fs');
const app = express();

const PORT = process.env.PORT || 3000;


app.use((req, res, next) => {
  const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  fs.appendFileSync('access.log', log);
  next();
});


app.use(express.static('public'));

const { data } = require('./data/lens.json').length
  ? { data: require('./data/lens.json') }
  : { data: [] };

// 修正：直接用 require
const lensData = require('./data/lens.json');


app.get('/product/:model.html', (req, res) => {
  const model = req.params.model;

  const product = lensData.find(p => p.model === model);

  console.log(product);

  if (!product) {
    return res.status(404).send('<h1>404 找不到型號</h1>');
  }

  res.send(`
    <h1>${product.name}</h1>
    <p>型號：${product.model}</p>
    <img src="${product.imageUrl}" width="300">
  `);
});


app.get('/admin', (req, res) => {
  if (req.query.code === '521') {
    return res.status(200).send('<h1>Welcome to Admin</h1>');
  }

  res.status(403).send('<h1>Access Denied（暗號錯誤）</h1>');
});


app.all(/.*/, (req, res) => {
  res.status(404).send(`
    <h1>404 Not Found</h1>
    <p>抱歉，路徑不存在</p>
  `);
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
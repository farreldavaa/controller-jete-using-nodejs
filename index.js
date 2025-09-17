const express = require('express');
const app = express();
const port = 3000;
const produkController = require('./produkController');

app.use(express.json());

app.get('/produk', produkController.index);
app.post('/produk', produkController.store);
app.get('/produk/:id', produkController.show);
app.put('/produk/:id', produkController.update);
app.delete('/produk/:id', produkController.destroy);

app.use((req, res, err, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
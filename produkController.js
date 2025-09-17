let produk = [
  { id: 1, name: "JETE Case", price: 179900, keterangan: "Case JETE untuk iPhone 16 Pro Max" },
  { id: 2, name: "JETE Holder", price: 219000, keterangan: "Holder JETE untuk iPhone 16 Pro" },
];

module.exports = {
  index: (req, res, next) => {
    try {
      res.json(produk);
    } catch (err) {
      res.status(404).json({ message: "Produk tidak ditemukan" });
    }
  },

  store: (req, res, next) => {
    try {
      const tambahProduk = req.body;
      if (!tambahProduk.id || !tambahProduk.name || !tambahProduk.price || !tambahProduk.keterangan) {
        return res.status(400).json({ message: "Produk Invalid" });
      }
      produk.push(tambahProduk);
      res.status(201).json({
        message: "Produk berhasil ditambahkan!",
        produk: tambahProduk,
      });
    } catch (err) {
      res.status(404).json({ message: "Produk invalid" });
    }
  },

  show: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const tampilProduk = produk.find((p) => p.id === id);
      if (!tampilProduk) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }
      res.json(produk);
    } catch (err) {
      res.status(404).json({ message: "Produk tidak ditemukan" });
    }
  },

  update: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const updatedProduk = req.body;
      const index = produk.findIndex(p => p.id === id);
      if (index === -1) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }
      produk[index] = { ...produk[index], ...updatedProduk };
      res.json({
        message: "Produk berhasil diperbarui!",
        produk: produk[index],
      });
    } catch (err) {
      res.status(404).json({ message: "Produk gagal diperbarui" });
    }
  },

  destroy: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const index = produk.findIndex(p => p.id === id);
      if (index === -1) {
        return res.status(404).json({ message: "Belum ada produk" });
      }
      produk.splice(index, 1);
      res.json({ message: "Produk telah dihapus" });
    } catch (err) {
      res.status(404).json({ message: "Produk gagal dihapus" });
    }
  },
};

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { randomUUID } = require("crypto");

/** Mahsulot to'g'ri bo'lsa { name, price }, aks holda { error } qaytaradi. */
const parseProduct = (body) => {
    const name = String(body?.name ?? "").trim();
    const price = String(body?.price ?? "").trim();
    if (!name) return { error: "name is required" };
    if (price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) {
        return { error: "price must be a non-negative number" };
    }
    return { name, price };
};

const createApp = ({ dataFile, origins }) => {
    const app = express();
    app.use(express.json());
    app.use(cors({ origin: origins, methods: ["GET", "POST", "PUT", "DELETE"] }));

    const readData = () => (fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile, "utf-8")) : []);
    const writeData = (data) => fs.writeFileSync(dataFile, JSON.stringify(data, null, 4), "utf-8");

    app.get("/", (req, res) => {
        res.json(readData());
    });

    app.post("/post", (req, res) => {
        const { error, ...fields } = parseProduct(req.body);
        if (error) return res.status(400).json({ message: error });

        const product = { id: randomUUID(), ...fields };
        writeData([...readData(), product]);
        res.status(201).json({ message: "Added new product", product });
    });

    app.put("/put/:id", (req, res) => {
        const data = readData();
        const product = data.find((item) => item.id === req.params.id);
        if (!product) return res.status(404).json({ message: "Data not found" });

        // Yuborilmagan maydon eski holicha qoladi
        const { error, ...fields } = parseProduct({ ...product, ...req.body });
        if (error) return res.status(400).json({ message: error });

        Object.assign(product, fields);
        writeData(data);
        res.json({ message: "Updated product", product });
    });

    app.delete("/delete/:id", (req, res) => {
        const data = readData();
        const rest = data.filter((item) => item.id !== req.params.id);
        if (rest.length === data.length) return res.status(404).json({ message: "Data not found" });

        writeData(rest);
        res.json({ message: "Deleted product" });
    });

    return app;
};

module.exports = { createApp };

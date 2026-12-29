const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { createApp } = require("./app");

const ORIGIN = "http://localhost:5173";
let base, server, dir;

test.before(async () => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "first-server-"));
    const app = createApp({ dataFile: path.join(dir, "data.json"), origins: [ORIGIN] });
    await new Promise((resolve) => { server = app.listen(0, "127.0.0.1", resolve); });
    base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => {
    server.closeAllConnections();
    server.close();
    fs.rmSync(dir, { recursive: true });
});

const send = (method, url, body) =>
    fetch(base + url, { method, headers: { "Content-Type": "application/json", Origin: ORIGIN }, body: body && JSON.stringify(body) });
const list = async () => (await fetch(base)).json();

test("qo'shish, tahrirlash, o'chirish", async () => {
    assert.deepEqual(await list(), []);

    const created = await send("POST", "/post", { id: "x", name: " Telefon ", price: "10" });
    assert.equal(created.status, 201);
    assert.equal(created.headers.get("access-control-allow-origin"), ORIGIN);
    const { product } = await created.json();
    assert.equal(product.name, "Telefon");
    assert.notEqual(product.id, "x");

    assert.equal((await send("PUT", `/put/${product.id}`, { price: 0 })).status, 200);
    assert.deepEqual(await list(), [{ id: product.id, name: "Telefon", price: "0" }]);

    assert.equal((await send("DELETE", `/delete/${product.id}`)).status, 200);
    assert.deepEqual(await list(), []);
});

test("noto'g'ri ma'lumot saqlanmaydi", async () => {
    for (const body of [{}, { name: "", price: 1 }, { name: "A", price: "abc" }, { name: "A", price: -1 }]) {
        assert.equal((await send("POST", "/post", body)).status, 400);
    }
    assert.equal((await send("PUT", "/put/yoq", { name: "A" })).status, 404);
    assert.equal((await send("DELETE", "/delete/yoq")).status, 404);
    assert.deepEqual(await list(), []);
});

const path = require("path");
require("dotenv").config({ quiet: true });
const { createApp } = require("./app");

const app = createApp({
    dataFile: path.join(__dirname, "module", "data.json"),
    // Bir nechta manzil vergul bilan yoziladi
    origins: (process.env.FRONTEND_URL || "http://localhost:5173").split(",").map((url) => url.trim()),
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`The server ran at http://localhost:${PORT}`);
});

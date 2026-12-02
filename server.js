const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const orderRoutes = require("./routes/orderRoutes");

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/", orderRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
  });
});

import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MEI-Flow API está funcionando");
});

app.listen(3000, () => {
  console.log("API rodando na porta 3000");
});

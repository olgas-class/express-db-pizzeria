import express from "express";
import pizzasRouter from "./routers/pizzas.js";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/routeNotFound.js";

const app = express();
const port = process.env.SERVER_PORT;

// imposto elenco di client che possono chiamare queste API
const corsOptions = {
  origin: "http://localhost:5173",
};

app.use(cors(corsOptions));

app.use(express.static("public"));

// attivo la decodifica (parser) del body delle richieste

app.use(express.json());

app.use("/pizzas", pizzasRouter);

app.get("/", (req, res) => {
  res.send("Benvenuti nella pizzeria Bootstrap. Copyright Miao Corporation 🐈");
});

app.use(errorHandler);

app.use(notFound);

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});

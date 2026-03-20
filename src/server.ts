import cors from "cors";
import "dotenv/config";
import express from "express";
import Errors from "./application/middlewares/Errors";
import routes from "./application/routes/routes";

const app = express();
const port = process.env.PORT || "4010";

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors());

app.use("/api/carteira", routes);
app.use(Errors);

app.listen(port, () => {
  console.info(`api-carteira-odonto listening on port ${port}`);
});

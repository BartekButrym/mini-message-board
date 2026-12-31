import express from "express";
import path from "node:path";
import { indexRouter } from "./routes/indexRouter.js";

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.urlencoded({ extended: true }));

const assetsPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.use("/", indexRouter);

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Listenning on port: ${PORT}`);
});

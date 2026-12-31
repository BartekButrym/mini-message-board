import { randomUUID } from "node:crypto";
import { Router } from "express";
import { links } from "../utils/links.js";
import { messages } from "../model/messages.js";
import { getMessageById } from "../controllers/messagesController.js";

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", links, messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "Add Message", links });
});

indexRouter.get("/message/:id", getMessageById);

indexRouter.post("/new", (req, res) => {
  const { author, text } = req.body;

  messages.push({
    id: randomUUID(),
    text: text,
    user: author,
    added: new Date(),
  });

  res.redirect("/");
});

export { indexRouter };

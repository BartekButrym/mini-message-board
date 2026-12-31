import { CustomNotFoundError } from "../errors/CustomNotFoundError.js";
import { messages } from "../model/messages.js";
import { links } from "../utils/links.js";

async function getMessageById(req, res) {
  const { id } = req.params;

  const message = messages.find((msg) => msg.id === id);

  if (!message) {
    throw new CustomNotFoundError("Message not found");
  }

  res.render("message", { title: "Message details", links, message });
}

export { getMessageById };

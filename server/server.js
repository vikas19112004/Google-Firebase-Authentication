import { createServer } from "http";
import app from "./app.js";

const server = createServer(app);

const port = process.env.PORT || 4000;

server.listen(port, () => {
  console.log(`Listening on port: ${port}`);
});

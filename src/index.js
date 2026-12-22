import express from "express";
import { addonRouter } from "./routes/addon.js";

const app = express();
const port = Number(process.env.PORT || 7000);
app.disable("x-powered-by");
app.use(express.json());
app.get("/", (_req, res) => res.json({ name: "Sport Hub", status: "ok", endpoints: ["/manifest.json", "/catalog/tv/channel.json", "/catalog/sport/event.json"] }));
app.use("/", addonRouter);
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: "Internal server error" }); });
app.listen(port, "0.0.0.0", () => console.log("Sport Hub listening on port " + port));

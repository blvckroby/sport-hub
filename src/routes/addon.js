import { Router } from "express";
import { listChannels, getChannel, getChannelStreams } from "../providers/tv.js";
import { listEvents, getEvent, getEventStreams } from "../providers/sports.js";

export const addonRouter = Router();
const manifest = {
  id: "it.blvckroby.sporthub", version: "0.1.0", name: "Sport Hub",
  description: "Live TV e Sport Live in un unico catalogo",
  resources: ["catalog", "meta", "stream"], types: ["tv", "sport"], idPrefixes: ["sh_"],
  catalogs: [{ type: "tv", id: "channel", name: "Live TV" }, { type: "sport", id: "event", name: "Sport Live" }],
  behaviorHints: { configurable: false, configurationRequired: false }
};

addonRouter.get("/manifest.json", (_req, res) => res.json(manifest));
addonRouter.get("/catalog/:type/:id.json", (req, res) => {
  const { type, id } = req.params;
  if (type === "tv" && id === "channel") return res.json({ metas: listChannels() });
  if (type === "sport" && id === "event") return res.json({ metas: listEvents() });
  return res.status(404).json({ metas: [] });
});
addonRouter.get("/meta/:type/:id.json", (req, res) => {
  const { type, id } = req.params;
  const item = type === "tv" ? getChannel(id) : type === "sport" ? getEvent(id) : null;
  if (!item) return res.status(404).json({ meta: null });
  return res.json({ meta: item });
});
addonRouter.get("/stream/:type/:id.json", (req, res) => {
  const { type, id } = req.params;
  const streams = type === "tv" ? getChannelStreams(id) : type === "sport" ? getEventStreams(id) : null;
  if (!streams) return res.status(404).json({ streams: [] });
  return res.json({ streams });
});

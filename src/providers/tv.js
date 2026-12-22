import channels from "../data/channels.json" with { type: "json" };
export function listChannels() { return channels.map(({ streams, ...channel }) => channel); }
export function getChannel(id) { const channel = channels.find((item) => item.id === id); if (!channel) return null; const { streams, ...meta } = channel; return meta; }
export function getChannelStreams(id) { const channel = channels.find((item) => item.id === id); return channel ? channel.streams : null; }

import events from "../data/events.json" with { type: "json" };
export function listEvents() { return events; }
export function getEvent(id) { return events.find((event) => event.id === id) ?? null; }
export function getEventStreams(id) { const event = events.find((item) => item.id === id); return event ? (event.streams ?? []) : null; }

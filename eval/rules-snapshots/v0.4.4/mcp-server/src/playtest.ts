// Summarize an Archidekt playtester log: an array of turns, each an array of card events.
// Turn 0 is the opening hand. Events moving a card out and straight back are flagged as possible misclicks.

interface Ev {
  name: string; id: string; tapped?: boolean; token?: boolean; tokenCopy?: boolean;
  counters?: Record<string, { count: number }>; fromZone: string | null; toZone: string | null; zone: string;
}

export function summarizePlaytest(raw: string): string {
  const turns = JSON.parse(raw) as Ev[][];
  const out: string[] = [];
  const lastCounters = new Map<string, Record<string, number>>();
  turns.forEach((events, i) => {
    const moves = (f: string | null, t: string | null) => events.filter(e => e.fromZone === f && e.toZone === t).map(e => e.name);
    const drawn = moves("library", "hand");
    const played = moves("hand", "battlefield");
    const fromCZ = moves("commandZone", "battlefield");
    const toGy = events.filter(e => e.toZone === "graveyard").map(e => `${e.name} (from ${e.fromZone})`);
    const bounced = moves("battlefield", "hand");
    const opp = events.filter(e => e.toZone === "opponentsCards").map(e => e.name);
    const libToBf = moves("library", "battlefield");
    const counterNotes: string[] = [];
    for (const e of events) {
      if (!e.counters) continue;
      const now: Record<string, number> = {};
      for (const [k, v] of Object.entries(e.counters)) now[k] = v.count;
      const prev = lastCounters.get(e.id) ?? {};
      for (const k of Object.keys(now)) if ((prev[k] ?? 0) !== now[k]) counterNotes.push(`${e.name}: ${k} ${prev[k] ?? 0}→${now[k]}`);
      lastCounters.set(e.id, now);
    }
    const lines: string[] = [];
    if (i === 0) lines.push(`Opening hand: ${drawn.join(", ")}`);
    else {
      if (drawn.length) lines.push(`Drew: ${drawn.join(", ")}`);
      if (played.length) lines.push(`Played: ${played.join(", ")}`);
      if (fromCZ.length) lines.push(`Commander cast: ${fromCZ.join(", ")}`);
      if (libToBf.length) lines.push(`Library → battlefield: ${libToBf.join(", ")}`);
      if (toGy.length) lines.push(`To graveyard: ${toGy.join(", ")}`);
      if (bounced.length) lines.push(`Battlefield → hand (bounce or misclick?): ${bounced.join(", ")}`);
      if (counterNotes.length) lines.push(`Counters: ${dedupeCounters(counterNotes).join("; ")}`);
      if (opp.length) lines.push(`Opponent cards: ${opp.join(", ")}`);
    }
    out.push(`Turn ${i}${i === 0 ? " (opening)" : ""}\n  ${lines.join("\n  ") || "(no changes)"}`);
  });
  out.push("Check each turn for missed triggers: replacement effects (+1 counters, doublers), each-upkeep triggers, and abilities that count permanents.");
  return out.join("\n\n");
}

function dedupeCounters(notes: string[]): string[] {
  // Collapse step-by-step clicks (3→4, 4→5) into the first→last change per card and counter.
  const first = new Map<string, string>(), last = new Map<string, string>();
  for (const n of notes) {
    const m = n.match(/^(.*): (.*) (\d+)→(\d+)$/);
    if (!m) continue;
    const k = `${m[1]}|${m[2]}`;
    if (!first.has(k)) first.set(k, m[3]);
    last.set(k, m[4]);
  }
  return [...first.keys()].map(k => { const [card, kind] = k.split("|"); return `${card} ${kind} ${first.get(k)}→${last.get(k)}`; });
}

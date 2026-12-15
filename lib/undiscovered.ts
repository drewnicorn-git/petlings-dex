import type { FarmId } from "@/lib/farms";
import { slugify } from "@/lib/merge";

export type UndiscoveredCreature = {
  id: string;
  name: string;
  tier: number;
  farm: FarmId;
};

// Wiki pets that are not in the saved boards yet. Their portrait files use the
// same id, so naming a new combo with this species attaches the sprite.
export const UNDISCOVERED: readonly UndiscoveredCreature[] = [
  { id: "world-turtle", name: "World Turtle", tier: 10, farm: "land" },
  { id: "flame-sovereign", name: "Flame Sovereign", tier: 10, farm: "land" },
  { id: "cosmic-dragon", name: "Cosmic Dragon", tier: 10, farm: "land" },
  { id: "rain-sovereign", name: "Rain Sovereign", tier: 10, farm: "land" },
  { id: "earth-sovereign", name: "Earth Sovereign", tier: 10, farm: "land" },
  { id: "storm-sovereign", name: "Storm Sovereign", tier: 10, farm: "land" },
  { id: "charybdis", name: "Charybdis", tier: 9, farm: "sea" },
  { id: "phantom-megalodon", name: "Phantom Megalodon", tier: 9, farm: "sea" },
  { id: "volcano-crab", name: "Volcano Crab", tier: 9, farm: "sea" },
  { id: "reef-sovereign", name: "Reef Sovereign", tier: 10, farm: "sea" },
  { id: "ryujin", name: "Ryujin", tier: 10, farm: "sea" },
  { id: "tide-sovereign", name: "Tide Sovereign", tier: 10, farm: "sea" },
  { id: "cetus", name: "Cetus", tier: 10, farm: "sea" },
  { id: "abyss-sovereign", name: "Abyss Sovereign", tier: 10, farm: "sea" },
  { id: "bakunawa", name: "Bakunawa", tier: 10, farm: "sea" },
  { id: "moon-sovereign", name: "Moon Sovereign", tier: 10, farm: "sea" },
  { id: "maelstrom-sovereign", name: "Maelstrom Sovereign", tier: 10, farm: "sea" },
  { id: "pearl-sovereign", name: "Pearl Sovereign", tier: 10, farm: "sea" },
];

export function undiscoveredFor(farm: FarmId): UndiscoveredCreature[] {
  return UNDISCOVERED.filter((creature) => creature.farm === farm);
}

export function findUndiscovered(name: string, farm: FarmId): UndiscoveredCreature | null {
  const id = slugify(name);
  return UNDISCOVERED.find((creature) => creature.farm === farm && creature.id === id) ?? null;
}

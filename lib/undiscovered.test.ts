import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PREPARED_PORTRAITS } from "@/lib/portraits";
import { seaCatalog, seedCatalog } from "@/lib/seed";
import { findUndiscovered, undiscoveredFor, UNDISCOVERED } from "@/lib/undiscovered";

const freshIds = [
  "snow-lion",
  "ocean-sovereign",
  "sky-sovereign",
  "time-phoenix",
  "forest-sovereign",
  "celestial-unicorn",
  "sun-griffin",
  "aurora-sovereign",
  "frost-sovereign",
  "dream-sovereign",
  "shadow-sovereign",
  "nebula-jelly",
  "astral-hippocampus",
];

describe("wiki sprites", () => {
  it("keeps a portrait file for every new and still-undiscovered pet", () => {
    const known = new Set([
      ...seedCatalog.creatures.map((creature) => creature.id),
      ...seaCatalog.creatures.map((creature) => creature.id),
    ]);
    for (const id of freshIds) {
      expect(known.has(id)).toBe(true);
      expect(existsSync(`public/creatures/${id}.png`)).toBe(true);
    }
    expect(UNDISCOVERED).toHaveLength(18);
    for (const creature of UNDISCOVERED) {
      expect(known.has(creature.id)).toBe(false);
      expect(PREPARED_PORTRAITS).toContain(creature.id);
      expect(existsSync(`public/creatures/${creature.id}.png`)).toBe(true);
    }
    expect(findUndiscovered("World Turtle", "land")?.id).toBe("world-turtle");
    expect(findUndiscovered("world turtle", "sea")).toBeNull();
    expect(findUndiscovered("Ryujin", "sea")?.tier).toBe(10);
    const landWaiting = undiscoveredFor("land", []);
    expect(landWaiting.map((creature) => creature.id)).toContain("world-turtle");
    const afterSave = undiscoveredFor("land", [{ id: "world-turtle", name: "World Turtle" }]);
    expect(afterSave.map((creature) => creature.id)).not.toContain("world-turtle");
    const renamedId = undiscoveredFor("land", [{ id: "world-turtle-2", name: "World Turtle" }]);
    expect(renamedId.map((creature) => creature.id)).not.toContain("world-turtle");
    expect(undiscoveredFor("sea", [{ id: "ryujin", name: "Ryujin" }]).map((creature) => creature.id)).not.toContain(
      "ryujin",
    );
  });
});

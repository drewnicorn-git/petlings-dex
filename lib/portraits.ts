import { UNDISCOVERED } from "@/lib/undiscovered";

const NAME_ALIASES = [
  "clownfish",
  "seahorse",
  "crab",
  "shrimp",
  "starfish",
  "jellyfish",
  "pufferfish",
  "dolphin",
  "shark",
  "octopus",
  "whale",
  "eel",
  "lobster",
  "orca",
  "manta-ray",
  "sea-turtle",
  "angelfish",
  "seal",
  "narwhal",
  "squid",
  "clown-fish",
  "puffer-fish",
  "angel-fish",
  "manta",
] as const;

export const PREPARED_PORTRAITS: readonly string[] = [
  ...UNDISCOVERED.map((creature) => creature.id),
  ...NAME_ALIASES,
];

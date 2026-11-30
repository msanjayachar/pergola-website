const files = (folder, count) =>
  Array.from({ length: count }, (_, index) =>
    `/images/services/${folder}/image-${String(index + 1).padStart(2, "0")}.webp`,
  );

export const serviceImages = {
  pergola: {
    "Toughened Glass Pergola": files("pergola-glass", 15),
    "Mangalore Tiles Pergola": files("pergola-mangalore", 21),
    "Shingles Pergola": files("pergola-shingles", 2),
    "PUF Sheet Pergola": files("pergola-puf", 7),
  },
  "privacy-structures": {
    "PVC Lattice": files("privacy-lattice", 6),
    "Metal CNC Works": files("privacy-cnc", 9),
    "Jali Bricks": files("privacy-jali", 9),
  },
  "automation-gates-rolling-shutters": {
    "CNC Gates": files("gates-automation", 5),
    "HPL Cladding Gates": files("gates-hpl", 5),
  },
};

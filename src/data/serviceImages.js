const files = (folder, count) =>
  Array.from({ length: count }, (_, index) =>
    `/images/services/${folder}/image-${String(index + 1).padStart(2, "0")}.webp`,
  );

export const serviceImages = {
  pergola: {
    "Toughened Glass Pergola": files("pergola-glass", 31),
    "Mangalore Tiles Pergola": files("pergola-mangalore", 14),
    "Polycarbonate Sheet Pergola": files("pergola-polycarbonate", 4),
    "CNC Pergola": files("pergola-cnc", 6),
    "Shingles Pergola": files("pergola-shingles", 5),
    "Gazebo Pergola": files("pergola-gazebo", 4),
    "Rafters Pergola": files("pergola-rafters", 1),
    "PUF Sheet Pergola": files("pergola-puf", 4),
  },
  extension: {
    "Window Projections": files("extension-windows", 4),
    Corridors: files("extension-corridors", 3),
    "Side-Yard Covers": files("extension-sideyard", 3),
  },
  "privacy-structures": {
    "PVC Lattice": files("privacy-lattice", 4),
    "Metal CNC Works": files("privacy-cnc", 3),
    "Jali Bricks": files("privacy-jali", 3),
  },
  "automation-gates-rolling-shutters": {
    "CNC Gates": files("gates-cnc", 4),
    "HPL Cladding Gates": files("gates-hpl", 5),
    "Rolling Shutters": files("gates-shutters", 2),
  },
  ceilings: {
    "VOX Ceilings": files("ceilings-vox", 4),
    "ACP Sheets": files("ceilings-acp", 4),
    "HPL Cladding": files("ceilings-hpl", 4),
  },
  "metal-railings-doors": {
    "Metal Railings": files("railings", 4),
    "Metal Doors": files("metal-doors", 3),
  },
  "safety-grills": {
    Applications: files("safety-grills", 5),
  },
};

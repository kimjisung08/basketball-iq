export const tacticsData = [
  {
    id: 1,
    name: "Lakers Pick & Roll",

    description:
      "LeBron James uses an Anthony Davis screen and attacks the basket.",

    ball: {
      start: { x: 15, y: 50 },
      pass: { x: 45, y: 50 },
    },

    offense: [
      {
        id: 1,
        label: "PG",
        start: { x: 15, y: 50 },
        end: { x: 45, y: 50 },
      },
      {
        id: 2,
        label: "C",
        start: { x: 35, y: 50 },
        end: { x: 70, y: 40 },
      },
      {
        id: 3,
        label: "SG",
        start: { x: 15, y: 20 },
        end: { x: 15, y: 20 },
      },
      {
        id: 4,
        label: "SF",
        start: { x: 15, y: 80 },
        end: { x: 15, y: 80 },
      },
      {
        id: 5,
        label: "PF",
        start: { x: 50, y: 75 },
        end: { x: 50, y: 75 },
      },
    ],

    defense: [
      {
        id: 101,
        start: { x: 25, y: 50 },
        end: { x: 40, y: 50 },
      },
      {
        id: 102,
        start: { x: 45, y: 50 },
        end: { x: 65, y: 45 },
      },
      {
        id: 103,
        start: { x: 25, y: 20 },
        end: { x: 25, y: 20 },
      },
      {
        id: 104,
        start: { x: 25, y: 80 },
        end: { x: 25, y: 80 },
      },
      {
        id: 105,
        start: { x: 60, y: 60 },
        end: { x: 60, y: 60 },
      },
    ],
  },

  {
    id: 2,
    name: "Warriors Motion",

    description:
      "Continuous movement and screening creates open shooters.",

    ball: {
      start: { x: 20, y: 50 },
      pass: { x: 75, y: 25 },
    },

    offense: [
      {
        id: 1,
        label: "PG",
        start: { x: 20, y: 50 },
        end: { x: 75, y: 25 },
      },
      {
        id: 2,
        label: "SG",
        start: { x: 35, y: 20 },
        end: { x: 70, y: 50 },
      },
      {
        id: 3,
        label: "SF",
        start: { x: 35, y: 80 },
        end: { x: 70, y: 80 },
      },
      {
        id: 4,
        label: "PF",
        start: { x: 55, y: 35 },
        end: { x: 55, y: 35 },
      },
      {
        id: 5,
        label: "C",
        start: { x: 55, y: 65 },
        end: { x: 55, y: 65 },
      },
    ],

    defense: [
      {
        id: 101,
        start: { x: 25, y: 50 },
        end: { x: 60, y: 25 },
      },
      {
        id: 102,
        start: { x: 45, y: 20 },
        end: { x: 60, y: 50 },
      },
      {
        id: 103,
        start: { x: 45, y: 80 },
        end: { x: 60, y: 80 },
      },
      {
        id: 104,
        start: { x: 65, y: 35 },
        end: { x: 65, y: 35 },
      },
      {
        id: 105,
        start: { x: 65, y: 65 },
        end: { x: 65, y: 65 },
      },
    ],
  },

  {
    id: 3,
    name: "Celtics 5-Out",

    description:
      "All five players spread the floor to maximize driving lanes.",

    ball: {
      start: { x: 20, y: 50 },
      pass: { x: 45, y: 50 },
    },

    offense: [
      {
        id: 1,
        label: "PG",
        start: { x: 20, y: 50 },
        end: { x: 45, y: 50 },
      },
      {
        id: 2,
        label: "SG",
        start: { x: 20, y: 15 },
        end: { x: 80, y: 15 },
      },
      {
        id: 3,
        label: "SF",
        start: { x: 20, y: 85 },
        end: { x: 80, y: 85 },
      },
      {
        id: 4,
        label: "PF",
        start: { x: 40, y: 30 },
        end: { x: 80, y: 30 },
      },
      {
        id: 5,
        label: "C",
        start: { x: 40, y: 70 },
        end: { x: 80, y: 70 },
      },
    ],

    defense: [
      {
        id: 101,
        start: { x: 30, y: 50 },
        end: { x: 55, y: 50 },
      },
      {
        id: 102,
        start: { x: 30, y: 20 },
        end: { x: 65, y: 20 },
      },
      {
        id: 103,
        start: { x: 30, y: 80 },
        end: { x: 65, y: 80 },
      },
      {
        id: 104,
        start: { x: 45, y: 35 },
        end: { x: 65, y: 35 },
      },
      {
        id: 105,
        start: { x: 45, y: 65 },
        end: { x: 65, y: 65 },
      },
    ],
  },
];
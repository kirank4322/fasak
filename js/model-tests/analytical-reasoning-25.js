// BankPrep Pro - Analytical Reasoning Practice Test 25
// 3 Questions: 1-3 (A)
window.QBANK = window.QBANK || {};

window.ANALYTICAL_DIRECTIONS = [
  {
    "label": "Direction (1-2)",
    "from": 1,
    "to": 2,
    "versions": [
      "A"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (1-2): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (3)",
    "from": 3,
    "to": 3,
    "versions": [
      "A"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (3): Read the given information and answer the question:"
  }
];

window.ANALYTICAL_PASSAGES = {
  "1-2|A": "Eight members - J, K, L, M, N, P, Q and R are sitting around the square table. The four persons sit at four corners are facing away from the center and four persons at four sides are facing the center. They all go different cities viz. Cuba, Turkey, Japan, Australia, Germany, Belgium, Russia, and Norway, but not necessarily in the same order. N is third to the left of Q. K goes to Germany and the one who goes to Australia are facing each other. P is immediate right of K. Only three persons are sitting between P and the one who goes to Cuba. M, who goes to Belgium is immediate to the one who goes Cuba. R goes to Turkey and is second to the left of P. The one who goes Japan is immediate to neither P nor M. L is immediate left of R. Both J and Q are sitting at the corners and Q goes to Russia.",
  "3|A": "Eight persons are sitting around the Octagonal table (a table with eight equal sides) with equal distance between adjacent persons such that four of them are facing the center and four are facing outside. Each person sits at the corners of the table. S is second to the right of W and both are facing opposite directions. Three corners are between S and V. P is second to the left of V, who is facing the center. U is immediate left of P, both are facing same direction. Q is second to the left of U both are facing opposite directions. T is immediate right of V. R is second to the right of T and both facing the same direction."
};

window.QBANK["analytical-reasoning-25"] = [
  {
    "id": "1A",
    "n": "1A",
    "number": 1,
    "version": "A",
    "directionLabel": "Direction (1-2)",
    "directionHeading": "Direction (1-2): Study the following information carefully and answer the questions given below.",
    "passageKey": "1-2|A",
    "ask": "R goes to which city?",
    "statements": null,
    "o": [
      "Japan",
      "Belgium",
      "Turkey",
      "Cuba",
      "Germany"
    ],
    "a": null,
    "ci": null
  },
  {
    "id": "2A",
    "n": "2A",
    "number": 2,
    "version": "A",
    "directionLabel": "Direction (1-2)",
    "directionHeading": "Direction (1-2): Study the following information carefully and answer the questions given below.",
    "passageKey": "1-2|A",
    "ask": "Who is fourth to the right of R?",
    "statements": null,
    "o": [
      "K",
      "The one who goes to Russia",
      "The one who goes Australia",
      "Q",
      "Both 2 and 4"
    ],
    "a": null,
    "ci": null
  },
  {
    "id": "3A",
    "n": "3A",
    "number": 3,
    "version": "A",
    "directionLabel": "Direction (3)",
    "directionHeading": "Direction (3): Read the given information and answer the question:",
    "passageKey": "3|A",
    "ask": "What is the position of W with respect to R?",
    "statements": null,
    "o": [
      "Third to the left",
      "Second to the right",
      "Second to the left",
      "Third to the right",
      "Fourth to the left"
    ],
    "a": null,
    "ci": null
  }
];

// UNCLEAR QUESTIONS (placeholder options - scan not legible):
// none

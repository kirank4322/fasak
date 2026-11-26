// BankPrep Pro - Coded Inequalities Practice Test 1
// 140 Questions: 1-35 x (A-D)
window.QBANK = window.QBANK || {};

window.CI_DIRECTIONS = [
  {
    "label": "Direction (1-5)",
    "from": 1,
    "to": 5,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "heading",
    "layout": "byVersion",
    "heading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer."
  },
  {
    "label": "Direction (6-9)",
    "from": 6,
    "to": 9,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "heading",
    "layout": "byVersion",
    "heading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :"
  },
  {
    "label": "Direction (10-14)",
    "from": 10,
    "to": 14,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "heading",
    "layout": "byVersion",
    "heading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer."
  },
  {
    "label": "Questions (15-18)",
    "from": 15,
    "to": 18,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "plain",
    "layout": "byNumber",
    "heading": null
  },
  {
    "label": "Questions (19-22)",
    "from": 19,
    "to": 22,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "plain",
    "layout": "byNumber",
    "heading": null
  },
  {
    "label": "Direction (23-27)",
    "from": 23,
    "to": 27,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below"
  },
  {
    "label": "Direction (28-30)",
    "from": 28,
    "to": 30,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :"
  },
  {
    "label": "Direction (31-35)",
    "from": 31,
    "to": 35,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "heading",
    "layout": "byVersion",
    "heading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options."
  }
];

window.CI_PASSAGES = {
  "23-27|A": "A&B means A is less than or equal to B\nA@B means A is greater than or equal to B\nA#B means A is greater than B\nA$B means A is smaller than B\nA%B means A is equal to B\nNote: In each of the following questions assuming the given statement to be true, find which of the three conclusions I, II and III is/are definitely true and give your answer accordingly.",
  "23-27|B": "A%B means A is less than or equal to B\nA$B means A is greater than or equal to B\nA#B means A is greater than B\nA@B means A is smaller than B\nA&B means A is equal to B\nNote: In each of the following questions assuming the given statement to be true, find which of the three conclusions I, II and III is/are definitely true and give your answer accordingly.",
  "23-27|C": "A@B means A is less than or equal to B\nA&B means A is greater than or equal to B\nA%B means A is greater than B\nA#B means A is smaller than B\nA$B means A is equal to B\nNote: In each of the following questions assuming the given statement to be true, find which of the three conclusions I, II and III is/are definitely true and give your answer accordingly.",
  "23-27|D": "A$B means A is less than or equal to B\nA%B means A is greater than or equal to B\nA@B means A is greater than B\nA#B means A is smaller than B\nA&B means A is equal to B\nNote: In each of the following questions assuming the given statement to be true, find which of the three conclusions I, II and III is/are definitely true and give your answer accordingly.",
  "28-30|A": "P # Q : P is neither greater than nor equal to Q\nP @ Q : P is neither smaller than nor equal to Q\nP $ Q : P is not greater than Q\nP & Q : P is not smaller than Q\nP % Q : P is neither greater than nor smaller than Q\nNow in the given question, assuming the given statements to be true, find out which of the given conclusions is/are definitely true and mark your answer :",
  "28-30|B": "P & Q : P is neither greater than nor equal to Q\nP % Q : P is neither smaller than nor equal to Q\nP $ Q : P is not greater than Q\nP # Q : P is not smaller than Q\nP @ Q : P is neither greater than nor smaller than Q\nNow in the given question, assuming the given statements to be true, find out which of the given conclusions is/are definitely true and mark your answer :",
  "28-30|C": "P @ Q : P is neither greater than nor equal to Q\nP $ Q : P is neither smaller than nor equal to Q\nP & Q : P is not greater than Q\nP % Q : P is not smaller than Q\nP # Q : P is neither greater than nor smaller than Q\nNow in the given question, assuming the given statements to be true, find out which of the given conclusions is/are definitely true and mark your answer :",
  "28-30|D": "P $ Q : P is neither greater than nor equal to Q\nP & Q : P is neither smaller than nor equal to Q\nP % Q : P is not greater than Q\nP # Q : P is not smaller than Q\nP @ Q : P is neither greater than nor smaller than Q\nNow in the given question, assuming the given statements to be true, find out which of the given conclusions is/are definitely true and mark your answer :"
};

window.CI_DIRECTION_OPTIONS = {
  "1-5|A": ["Only conclusion I is true", "Only conclusion II is true", "Either conclusion I or conclusion II is true", "Neither conclusion I nor conclusion II is true", "Both conclusions I and II are true"],
  "1-5|B": ["Only conclusion I is true", "Only conclusion II is true", "Either conclusion I or conclusion II is true", "Neither conclusion I nor conclusion II is true", "Both conclusions I and II are true"],
  "1-5|C": ["Only conclusion I is true", "Only conclusion II is true", "Either conclusion I or conclusion II is true", "Neither conclusion I nor conclusion II is true", "Both conclusions I and II are true"],
  "1-5|D": ["Only conclusion I is true", "Only conclusion II is true", "Either conclusion I or conclusion II is true", "Neither conclusion I nor conclusion II is true", "Both conclusions I and II are true"],
};

window.QBANK["coded-inequalities-1"] = 
[
  {
    "id": "1A",
    "n": "1A",
    "number": 1,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: H > O > C > K > E > Y"
    ],
    "body": "Conclusions: I. O > Y II. C > E",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "1B",
    "n": "1B",
    "number": 1,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: K < N > C > D = X > V > M"
    ],
    "body": "Conclusions: I. K > V II. M < X",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "1C",
    "n": "1C",
    "number": 1,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: N = K > G > S > T < X < W"
    ],
    "body": "Conclusions: I. X > S II. T < N",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "1D",
    "n": "1D",
    "number": 1,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: O < G = D < E < V > N = Q < K"
    ],
    "body": "Conclusions: I. O > Q II. K < N",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "2A",
    "n": "2A",
    "number": 2,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: A > U < R > S = J < W > N"
    ],
    "body": "Conclusions: I. S > N II. R > J",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "2B",
    "n": "2B",
    "number": 2,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: W < U = J < G < N < Z < P"
    ],
    "body": "Conclusions: I. N > W II. P > U",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "2C",
    "n": "2C",
    "number": 2,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: M = Y > L = W > H < R"
    ],
    "body": "Conclusions: I. H < Y II. L < R",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "2D",
    "n": "2D",
    "number": 2,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: F = J < G = L < U > S < A"
    ],
    "body": "Conclusions: I. A > G II. U > J",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "3A",
    "n": "3A",
    "number": 3,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: M > O < U < S = E"
    ],
    "body": "Conclusions: I. S > M II. E > O",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "3B",
    "n": "3B",
    "number": 3,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: N > P > F > K < G < T"
    ],
    "body": "Conclusions: I. F < G II. P > T",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "3C",
    "n": "3C",
    "number": 3,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: K < Q = A < U = O > T > S"
    ],
    "body": "Conclusions: I. K < T II. O > Q",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "3D",
    "n": "3D",
    "number": 3,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: T = W > B > F > N > L > K"
    ],
    "body": "Conclusions: I. T > K II. W > L",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "4A",
    "n": "4A",
    "number": 4,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: J > N > K ≤ M = Y ≤ S ≥ R"
    ],
    "body": "Conclusions: I. Y ≥ K II. N ≤ R",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "4B",
    "n": "4B",
    "number": 4,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: W ≤ G ≤ S = L > E ≥ C"
    ],
    "body": "Conclusions: I. W = L II. L > W",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "4C",
    "n": "4C",
    "number": 4,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: G = B ≤ L ≤ M = F ≥ N = Z ≤ R"
    ],
    "body": "Conclusions: I. B ≤ N II. G < F",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "4D",
    "n": "4D",
    "number": 4,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: J ≤ T = L ≤ Y = N ≤ V = D < P"
    ],
    "body": "Conclusions: I. J < P II. T ≤ V",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "5A",
    "n": "5A",
    "number": 5,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: D < E ≤ F ≤ G ≥ K > S"
    ],
    "body": "Conclusions: I. E = G II. G > E",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "5B",
    "n": "5B",
    "number": 5,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: M < H ≤ L < V = S < T"
    ],
    "body": "Conclusions: I. M ≤ S II. T > L",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "5C",
    "n": "5C",
    "number": 5,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: T < V = J ≤ A = F < G = B < W"
    ],
    "body": "Conclusions: I. V < F II. A = J",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "5D",
    "n": "5D",
    "number": 5,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): In these questions, relationships between different elements are shown in the statements. These statements are followed by two conclusions. Study the conclusions based on the given statement and select the appropriate answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: P ≥ M = Z ≥ T = U ≥ V ≥ H = X"
    ],
    "body": "Conclusions: I. M = X II. M > X",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Only conclusion II is true",
      "Either conclusion I or conclusion II is true",
      "Neither conclusion I nor conclusion II is true",
      "Both conclusions I and II are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "6A",
    "n": "6A",
    "number": 6,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: S ≥ U = R > V ≤ L; O ≥ F; T ≥ H; F ≤ S > T"
    ],
    "body": "Conclusion I: V < H Conclusion II: O ≥ R Conclusion III: H ≤ L",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "6B",
    "n": "6B",
    "number": 6,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: M > K ≥ L = O ≥ P; U ≤ B = G ≤ Y < T; O ≥ T ≥ H = S"
    ],
    "body": "Conclusion I: H ≤ K Conclusion II: O ≥ U Conclusion III: S ≤ P",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "6C",
    "n": "6C",
    "number": 6,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: M = R > O ≥ L; O ≥ F = P; T ≥ H = F ≤ S"
    ],
    "body": "Conclusion I: L < S Conclusion II: M ≥ H Conclusion III: P ≥ L",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "6D",
    "n": "6D",
    "number": 6,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: M ≥ G = U > V ≤ O; K ≥ F = G ≥ H; F ≤ S > D"
    ],
    "body": "Conclusion I: V < S Conclusion II: K ≥ U Conclusion III: H ≤ O",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "None is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "7A",
    "n": "7A",
    "number": 7,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: U = N ≤ V < T ≤ E ≤ O; G ≥ S > T; B ≥ R ≥ G"
    ],
    "body": "Conclusion I: U < B Conclusion II: D ≥ G Conclusion III: R ≥ S",
    "ask": null,
    "options": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "o": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "7B",
    "n": "7B",
    "number": 7,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: H = Q ≤ V < T ≤ J; L > T ≥ B > G; M ≥ G ≥ R"
    ],
    "body": "Conclusion I: H < L Conclusion II: K ≥ B Conclusion III: J > R",
    "ask": null,
    "options": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "o": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "7C",
    "n": "7C",
    "number": 7,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: H < A ≤ V = T ≤ E ≤ K; G ≥ K < N; S ≤ R = G"
    ],
    "body": "Conclusion I: V < N Conclusion II: R ≥ T Conclusion III: S ≥ A",
    "ask": null,
    "options": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "o": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "7D",
    "n": "7D",
    "number": 7,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: G = K ≤ Q = B ≤ N > O; G ≥ S > T = L ≥ R > E"
    ],
    "body": "Conclusion I: T < O Conclusion II: N ≥ S Conclusion III: Q ≥ R",
    "ask": null,
    "options": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "o": [
      "Only I is true",
      "Only I and III are true",
      "None of I, II or III is true",
      "Only I and II are true",
      "Only II is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "8A",
    "n": "8A",
    "number": 8,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: P < R ≤ A = S ≥ E; T = E ≥ H; O < R"
    ],
    "body": "Conclusion I: T ≤ A Conclusion II: O < S Conclusion III: P ≥ H",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "o": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "8B",
    "n": "8B",
    "number": 8,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: S = T ≤ R ≤ H = Y ≤ E; Z = D ≥ E = L < G; H > N"
    ],
    "body": "Conclusion I: S ≤ Z Conclusion II: T < N Conclusion III: D ≥ N",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "o": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "8C",
    "n": "8C",
    "number": 8,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: O ≤ N = W > T ≥ E; P = E ≥ H = J; W ≤ M < C = R"
    ],
    "body": "Conclusion I: P ≤ C Conclusion II: J < R Conclusion III: C ≥ O",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "o": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "8D",
    "n": "8D",
    "number": 8,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: K = Q < V ≤ X = S; B ≥ E = G; X ≥ T = R ≥ E"
    ],
    "body": "Conclusion I: R ≤ M Conclusion II: K < T Conclusion III: S ≥ G",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "o": [
      "Only I and II are true",
      "Only II is true",
      "Only I is true",
      "Only III is true",
      "Only II and III are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "9A",
    "n": "9A",
    "number": 9,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: M ≥ K > F = S ≤ N; F ≥ J = Q; T > M"
    ],
    "body": "Conclusion I: M ≥ Q Conclusion II: J ≤ N Conclusion III: T > S",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "9B",
    "n": "9B",
    "number": 9,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: U = F ≥ O > X = S ≤ N; K ≥ J = F > Q; P = T < X"
    ],
    "body": "Conclusion I: U ≥ Q Conclusion II: S ≤ K Conclusion III: K > T",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "9C",
    "n": "9C",
    "number": 9,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: N = J ≥ K > F = S; B < S ≤ H; F ≥ Y = Q > M"
    ],
    "body": "Conclusion I: N ≥ Q Conclusion II: F ≤ H Conclusion III: J > B",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "9D",
    "n": "9D",
    "number": 9,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (6-9)",
    "directionHeading": "Direction (6-9): In this question relationship between different elements is shown is the statements. The statements are followed by three conclusions. Study the conclusions based on the given statements and mark the appropriate answer :",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: Z ≥ T = N > K; G = S ≤ N = C; F ≥ J = T > M"
    ],
    "body": "Conclusion I: F ≥ G Conclusion II: J ≤ K Conclusion III: W > T",
    "ask": null,
    "options": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "o": [
      "Only I and II are true",
      "Only I is true",
      "Only II and III are true",
      "Only II is true",
      "Only III is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "10A",
    "n": "10A",
    "number": 10,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: B = D ≥ C ≤ G = H ≥ K"
    ],
    "body": "Conclusion I: B ≥ G Conclusion II: B < H",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "10B",
    "n": "10B",
    "number": 10,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: F = T ≥ N ≤ S = L ≥ R"
    ],
    "body": "Conclusion I: F ≥ S Conclusion II: F < L",
    "ask": null,
    "options": [
      "Either Conclusion I or II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "o": [
      "Either Conclusion I or II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "10C",
    "n": "10C",
    "number": 10,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: S > M = F ≥ L > T ≤ H = Q"
    ],
    "body": "Conclusion I: M > H Conclusion II: F ≤ Q",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "10D",
    "n": "10D",
    "number": 10,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: D ≤ F ≥ M = Q ≤ R"
    ],
    "body": "Conclusion I: D ≥ R Conclusion II: D < R",
    "ask": null,
    "options": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Neither Conclusion I nor II is true"
    ],
    "o": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Neither Conclusion I nor II is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "11A",
    "n": "11A",
    "number": 11,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: G = K ≤ H ≥ R = O ≤ L"
    ],
    "body": "Conclusion I: K ≥ O Conclusion II: G < R",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Only Conclusion II is true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Only Conclusion II is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "11B",
    "n": "11B",
    "number": 11,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: Y = W ≤ J ≥ B = P ≤ C"
    ],
    "body": "Conclusion I: W ≥ P Conclusion II: Y < B",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Neither Conclusion I nor II is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Only Conclusion I is true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Neither Conclusion I nor II is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Only Conclusion I is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "11C",
    "n": "11C",
    "number": 11,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: G ≤ M = H > P ≥ F"
    ],
    "body": "Conclusion I: G ≤ F Conclusion II: G > F",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "11D",
    "n": "11D",
    "number": 11,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: Y ≥ V < S ≤ H = P ≤ T"
    ],
    "body": "Conclusion I: S = T Conclusion II: S < T",
    "ask": null,
    "options": [
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "o": [
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "12A",
    "n": "12A",
    "number": 12,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: B ≥ K ≤ L ≥ N"
    ],
    "body": "Conclusion I: B ≥ N Conclusion II: B < N",
    "ask": null,
    "options": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "o": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "12B",
    "n": "12B",
    "number": 12,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: S ≥ E ≤ V ≥ D"
    ],
    "body": "Conclusion I: S ≥ D Conclusion II: S < D",
    "ask": null,
    "options": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "o": [
      "Both Conclusions I and II are true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "12C",
    "n": "12C",
    "number": 12,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: D < M = S ≤ Q ≤ V > R"
    ],
    "body": "Conclusion I: M < V Conclusion II: M = V",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Both Conclusions I and II are true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Both Conclusions I and II are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "12D",
    "n": "12D",
    "number": 12,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: M ≥ F = R; R ≤ S ≥ C = Z"
    ],
    "body": "Conclusion I: Z ≤ R Conclusion II: Z > R",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Only Conclusion I is true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Only Conclusion I is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "13A",
    "n": "13A",
    "number": 13,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: K = R ≥ S > O > N"
    ],
    "body": "Conclusion I: K = S Conclusion II: K > S",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "13B",
    "n": "13B",
    "number": 13,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: H = U ≥ V > P > C"
    ],
    "body": "Conclusion I: H = V Conclusion II: H > V",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "13C",
    "n": "13C",
    "number": 13,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: P = F ≥ N ≥ G = C ≤ M"
    ],
    "body": "Conclusion I: P = C Conclusion II: P > C",
    "ask": null,
    "options": [
      "Either Conclusion I or II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "o": [
      "Either Conclusion I or II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true",
      "Only Conclusion II is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "13D",
    "n": "13D",
    "number": 13,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: U ≤ K = P ≥ S; S ≤ V = M"
    ],
    "body": "Conclusion I: V ≥ K Conclusion II: M < P",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Only Conclusion I is true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Either Conclusion I or II is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Only Conclusion I is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "14A",
    "n": "14A",
    "number": 14,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: A ≮ P = N ≤ H > M ≯ L"
    ],
    "body": "Conclusion I: A > L Conclusion II: L ≥ A",
    "ask": null,
    "options": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "o": [
      "Neither Conclusion I nor II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Only Conclusion II is true",
      "Either Conclusion I or II is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "14B",
    "n": "14B",
    "number": 14,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: S ≮ B = U ≤ K > X ≯ R"
    ],
    "body": "Conclusion I: S > R Conclusion II: S ≤ R",
    "ask": null,
    "options": [
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true"
    ],
    "o": [
      "Either Conclusion I or II is true",
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Neither Conclusion I nor II is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "14C",
    "n": "14C",
    "number": 14,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: H ≯ G ≤ M = D ≯ P"
    ],
    "body": "Conclusion I: H < D Conclusion II: H = D",
    "ask": null,
    "options": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "o": [
      "Only Conclusion II is true",
      "Only Conclusion I is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "14D",
    "n": "14D",
    "number": 14,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (10-14)",
    "directionHeading": "Direction (10-14): In this question relationship between different elements is shown in the statement/s. The statement/s is/are followed by two conclusions. Study the given conclusions based on the given statement/s and select the appropriate option as your answer.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statement: F ≮ R = B ≮ C = D ≯ S"
    ],
    "body": "Conclusion I: R = C Conclusion II: B ≯ D",
    "ask": null,
    "options": [
      "Only Conclusion I is true",
      "Only Conclusion II is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "o": [
      "Only Conclusion I is true",
      "Only Conclusion II is true",
      "Both Conclusions I and II are true",
      "Either Conclusion I or II is true",
      "Neither Conclusion I nor II is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "15A",
    "n": "15A",
    "number": 15,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following expressions will be definitely false if the given expression 'J > N ≥ U = Y < R ≤ B ≤ Q < P' is definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Y ≤ N",
      "Q > U",
      "U ≥ B",
      "Y < J",
      "P ≥ R"
    ],
    "o": [
      "Y ≤ N",
      "Q > U",
      "U ≥ B",
      "Y < J",
      "P ≥ R"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "15B",
    "n": "15B",
    "number": 15,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following expressions will be definitely false if the given expression 'K ≤ M ≤ Q = T ≥ J > N ≥ U = G > B' is definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "M ≤ T",
      "J > G",
      "Q ≥ J",
      "B < T",
      "M < U"
    ],
    "o": [
      "M ≤ T",
      "J > G",
      "Q ≥ J",
      "B < T",
      "M < U"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "15C",
    "n": "15C",
    "number": 15,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following expressions will be definitely false if the given expression 'H = W < F ≤ B ≤ A = V ≥ T = S < Q' is definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "S ≤ B",
      "Q > T",
      "A ≥ F",
      "S ≤ A",
      "B > H"
    ],
    "o": [
      "S ≤ B",
      "Q > T",
      "A ≥ F",
      "S ≤ A",
      "B > H"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "15D",
    "n": "15D",
    "number": 15,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following expressions will be definitely false if the given expression 'N ≥ P = S < L = X ≤ U ≤ T < F = G' is definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "N ≥ S",
      "T > S",
      "T ≥ L",
      "N < X",
      "X < G"
    ],
    "o": [
      "N ≥ S",
      "T > S",
      "T ≥ L",
      "N < X",
      "X < G"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "16A",
    "n": "16A",
    "number": 16,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'W > R' as well as 'E ≥ S' definitely hold true ? W _ E _ A _ R _ S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,≥",
      "≤,≥,=,≥",
      ">,≥,=,>",
      "≤,=,>,≥",
      "≥,<,≥,="
    ],
    "o": [
      ">,=,≥,≥",
      "≤,≥,=,≥",
      ">,≥,=,>",
      "≤,=,>,≥",
      "≥,<,≥,="
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "16B",
    "n": "16B",
    "number": 16,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'T > L' as well as 'A ≥ K' definitely hold true ? K _ T _ A _ J _ L",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,≥",
      "≤,≥,=,≥",
      ">,≥,=,>",
      "≤,=,>,≥",
      "≥,<,≥,="
    ],
    "o": [
      ">,=,≥,≥",
      "≤,≥,=,≥",
      ">,≥,=,>",
      "≤,=,>,≥",
      "≥,<,≥,="
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "16C",
    "n": "16C",
    "number": 16,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'W > N' as well as 'P ≥ C' definitely hold true ? P _ W _ C _ N _ O",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,≥",
      "=,≥,>,=",
      "=,≥,=,>",
      "≤,=,<,≥",
      "≥,>,≥,="
    ],
    "o": [
      ">,=,≥,≥",
      "=,≥,>,=",
      "=,≥,=,>",
      "≤,=,<,≥",
      "≥,>,≥,="
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "16D",
    "n": "16D",
    "number": 16,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'V < J' as well as 'D ≤ N' definitely hold true ? V _ D _ J _ Z _ N",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,≤",
      "<,≥,=,>",
      ">,≥,=,>",
      "≤,=,>,≥",
      "<,=,≤,="
    ],
    "o": [
      ">,=,≥,≤",
      "<,≥,=,>",
      ">,≥,=,>",
      "≤,=,>,≥",
      "<,=,≤,="
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "17A",
    "n": "17A",
    "number": 17,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If the expressions 'Q > J ≥ S < M'; 'N ≤ S = L' are true, which of the following conclusions is definitely false ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "S < Q",
      "N > Q",
      "M > N",
      "L ≤ J",
      "Q > L"
    ],
    "o": [
      "S < Q",
      "N > Q",
      "M > N",
      "L ≤ J",
      "Q > L"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "17B",
    "n": "17B",
    "number": 17,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If the expressions 'T ≤ M = G > V'; 'G ≤ W = P' are true, which of the following conclusions is definitely false ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "V < P",
      "M > V",
      "T ≤ P",
      "M ≤ W",
      "T < V"
    ],
    "o": [
      "V < P",
      "M > V",
      "T ≤ P",
      "M ≤ W",
      "T < V"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "17C",
    "n": "17C",
    "number": 17,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If the expressions 'T ≥ D = J ≥ Q > K'; 'N > H ≥ S = J' are true, which of the following conclusions is definitely false ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "S < Q",
      "N > K",
      "T > K",
      "D ≤ H",
      "T ≥ S"
    ],
    "o": [
      "S < Q",
      "N > K",
      "T > K",
      "D ≤ H",
      "T ≥ S"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "17D",
    "n": "17D",
    "number": 17,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If the expressions 'P ≤ N < R ≥ E > T'; 'R ≤ H = L' are true, which of the following conclusions is definitely false ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "P < L",
      "H > T",
      "L ≥ E",
      "P ≤ T",
      "N < H"
    ],
    "o": [
      "P < L",
      "H > T",
      "L ≥ E",
      "P ≤ T",
      "N < H"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "18A",
    "n": "18A",
    "number": 18,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In which of these expressions will the expression 'D < P' be definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "D ≤ H = R ≤ S < K ≤ P",
      "D = B ≤ A > Y; A = E ≥ P",
      "P > X < T; X > Z < D",
      "P > F = W > V; W < D",
      "D ≤ H < L > U < P"
    ],
    "o": [
      "D ≤ H = R ≤ S < K ≤ P",
      "D = B ≤ A > Y; A = E ≥ P",
      "P > X < T; X > Z < D",
      "P > F = W > V; W < D",
      "D ≤ H < L > U < P"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "18B",
    "n": "18B",
    "number": 18,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In which of these expressions will the expression 'K ≤ H' be definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "F = L ≥ M ≤ H = J ≤ S < K",
      "K = E ≤ U > D; V < E ≥ H",
      "N > B = K ≤ T; H > N ≤ R",
      "K = T ≤ R = F > V; F ≤ C ≤ H",
      "Q ≥ H < L = J ≤ F > K ≤ P"
    ],
    "o": [
      "F = L ≥ M ≤ H = J ≤ S < K",
      "K = E ≤ U > D; V < E ≥ H",
      "N > B = K ≤ T; H > N ≤ R",
      "K = T ≤ R = F > V; F ≤ C ≤ H",
      "Q ≥ H < L = J ≤ F > K ≤ P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "18C",
    "n": "18C",
    "number": 18,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In which of these expressions will the expression 'F < Q' be definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "X ≤ F > R ≤ S = K ≤ Q",
      "T ≤ L ≤ G > F; Q > H ≥ G",
      "M > Q = N ≤ T; F > N ≤ R",
      "K > F ≥ W = V; V ≤ R < Q",
      "T < Q < G > Y < S > L = F"
    ],
    "o": [
      "X ≤ F > R ≤ S = K ≤ Q",
      "T ≤ L ≤ G > F; Q > H ≥ G",
      "M > Q = N ≤ T; F > N ≤ R",
      "K > F ≥ W = V; V ≤ R < Q",
      "T < Q < G > Y < S > L = F"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "18D",
    "n": "18D",
    "number": 18,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (15-18)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In which of these expressions will the expression 'G > N' be definitely true ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "N ≤ T = U ≤ S > E ≤ G",
      "B < G ≥ T > Z; Z < U ≥ N",
      "S > A ≥ P < G; A > T > N",
      "Y > N = O > J; G = J < V",
      "U < N < A ≤ Q = J < G > P"
    ],
    "o": [
      "N ≤ T = U ≤ S > E ≤ G",
      "B < G ≥ T > Z; Z < U ≥ N",
      "S > A ≥ P < G; A > T > N",
      "Y > N = O > J; G = J < V",
      "U < N < A ≤ Q = J < G > P"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "19A",
    "n": "19A",
    "number": 19,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'O ≤ E' as well as 'N > P' definitely hold false ? E _ N _ O _ H _ P",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "=,>,<,≥",
      "≥,≥,>,>",
      "≥,≥,≥,>",
      "=,≥,>,≥",
      "≥,=,>,>"
    ],
    "o": [
      "=,>,<,≥",
      "≥,≥,>,>",
      "≥,≥,≥,>",
      "=,≥,>,≥",
      "≥,=,>,>"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "19B",
    "n": "19B",
    "number": 19,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'R ≥ G' as well as 'T < E' definitely hold false ? T _ G _ N _ R _ E",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,=,≤,<",
      "<,≤,=,≤",
      "≤,=,≤,<",
      "=,≤,≤,<",
      "≥,<,=,≤"
    ],
    "o": [
      "<,=,≤,<",
      "<,≤,=,≤",
      "≤,=,≤,<",
      "=,≤,≤,<",
      "≥,<,=,≤"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "19C",
    "n": "19C",
    "number": 19,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'M ≤ U' as well as 'T > P' definitely hold false ? P _ M _ O _ T _ U",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,≤,=,≤",
      "≥,≥,=,>",
      "<,=,≤,≤",
      "<,≤,≤,≤",
      "<,=,≤,="
    ],
    "o": [
      "<,≤,=,≤",
      "≥,≥,=,>",
      "<,=,≤,≤",
      "<,≤,≤,≤",
      "<,=,≤,="
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "19D",
    "n": "19D",
    "number": 19,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'W ≤ N' as well as 'K > S' definitely hold false ? K _ N _ O _ W _ S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,≥",
      "≥,≥,=,>",
      "≥,=,≥,>",
      "=,≤,>,≥",
      "≥,=,≥,>"
    ],
    "o": [
      ">,=,≥,≥",
      "≥,≥,=,>",
      "≥,=,≥,>",
      "=,≤,>,≥",
      "≥,=,≥,>"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "20A",
    "n": "20A",
    "number": 20,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'N > P' as well as 'A < N' definitely hold true ? P _ A _ I _ N _ T",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,≤,≥,=",
      "=,≥,≥,≤",
      "<,<,>,>",
      "≤,<,≥,>",
      "=,≤,<,≤"
    ],
    "o": [
      "<,≤,≥,=",
      "=,≥,≥,≤",
      "<,<,>,>",
      "≤,<,≥,>",
      "=,≤,<,≤"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "20B",
    "n": "20B",
    "number": 20,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'T ≥ M' as well as 'R < S' definitely hold true ? M _ A _ S _ T _ R",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,≤,≥,=",
      "≤,≥,≥,≤",
      "≤,≤,=,>",
      "≤,<,≥,≤",
      "≤,=,<,≤"
    ],
    "o": [
      "<,≤,≥,=",
      "≤,≥,≥,≤",
      "≤,≤,=,>",
      "≤,<,≥,≤",
      "≤,=,<,≤"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "20C",
    "n": "20C",
    "number": 20,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'M ≤ R' as well as 'S < D' definitely hold true ? D _ R _ U _ M _ S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,=,≥,=",
      "=,≥,<,≤",
      ">,≤,>,>",
      "≤,<,=,>",
      "=,≤,=,>"
    ],
    "o": [
      ">,=,≥,=",
      "=,≥,<,≤",
      ">,≤,>,>",
      "≤,<,=,>",
      "=,≤,=,>"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "20D",
    "n": "20D",
    "number": 20,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'K ≤ S' as well as 'C < K' definitely hold true ? C _ A _ K _ E _ S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,≤,≥,=",
      "=,≥,≥,≤",
      "<,=,>,>",
      "≤,<,≤,=",
      "=,≤,<,≤"
    ],
    "o": [
      "<,≤,≥,=",
      "=,≥,≥,≤",
      "<,=,>,>",
      "≤,<,≤,=",
      "=,≤,<,≤"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "21A",
    "n": "21A",
    "number": 21,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'T > E' as well as 'D ≤ R' definitely hold true ? T _ R _ I _ E _ D",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,≥,≥,≥",
      "≤,=,>,≥",
      "<,=,≥,≥",
      "=,≥,=,<",
      ">,≥,>,≥"
    ],
    "o": [
      ">,≥,≥,≥",
      "≤,=,>,≥",
      "<,=,≥,≥",
      "=,≥,=,<",
      ">,≥,>,≥"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "21B",
    "n": "21B",
    "number": 21,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'R > C' as well as 'K ≤ L' definitely hold true ? C _ L _ R _ E _ K",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,≥,≥,<",
      "≤,=,>,≥",
      "<,=,≥,≥",
      "<,≥,=,≤",
      ">,≥,<,≥"
    ],
    "o": [
      "<,≥,≥,<",
      "≤,=,>,≥",
      "<,=,≥,≥",
      "<,≥,=,≤",
      ">,≥,<,≥"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "21C",
    "n": "21C",
    "number": 21,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'R > B' as well as 'T ≤ L' definitely hold true ? R _ T _ A _ B _ L",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      ">,≥,=,>",
      "≤,=,=,≥",
      ">,=,≥,≥",
      "≤,<,=,≤",
      ">,=,=,≤"
    ],
    "o": [
      ">,≥,=,>",
      "≤,=,=,≥",
      ">,=,≥,≥",
      "≤,<,=,≤",
      ">,=,=,≤"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "21D",
    "n": "21D",
    "number": 21,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should be placed in the blank spaces respectively (in the same order from left to right) in order to complete the given expression in such a manner that both 'U < E' as well as 'B ≥ C' definitely hold true ? C _ U _ B _ E _ S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "<,=,≥,≥",
      "≤,=,<,≥",
      "<,=,≤,≥",
      "≤,≥,=,≤",
      "≤,≥,<,≤"
    ],
    "o": [
      "<,=,≥,≥",
      "≤,=,<,≥",
      "<,=,≤,≥",
      "≤,≥,=,≤",
      "≤,≥,<,≤"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "22A",
    "n": "22A",
    "number": 22,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should replace the question mark in the given expression in order to make the expression 'M ≤ E' as well as 'R > S' definitely true? M <= A <= R = K ? E > T >= S",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '>'",
      "<",
      "="
    ],
    "o": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '>'",
      "<",
      "="
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "22B",
    "n": "22B",
    "number": 22,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should replace the question mark in the given expression in order to make the expression 'Q ≤ P' as well as 'F > W' definitely true? R = T >= F > L = P ? E >= W >= X = Q",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '='",
      "<",
      "Either '>' or '<'"
    ],
    "o": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '='",
      "<",
      "Either '>' or '<'"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "22C",
    "n": "22C",
    "number": 22,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should replace the question mark in the given expression in order to make the expression 'K < T' as well as 'U ≥ P' definitely true? F >= T > U = W >= R ? P >= E > K = Q",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Either '<' or '≤'",
      "≥",
      "Either '<' or '>'",
      "<",
      ">"
    ],
    "o": [
      "Either '<' or '≤'",
      "≥",
      "Either '<' or '>'",
      "<",
      ">"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "22D",
    "n": "22D",
    "number": 22,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (19-22)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "Which of the following symbols should replace the question mark in the given expression in order to make the expression 'T ≥ E' as well as 'C > D' definitely true? T >= J >= D = V ? E < U = W <= K < C",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '>'",
      "=",
      "≥"
    ],
    "o": [
      "Either '<' or '≤'",
      ">",
      "Either '≥' or '>'",
      "=",
      "≥"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "23A",
    "n": "23A",
    "number": 23,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|A",
    "intro": null,
    "lines": [
      "Statements: R & N % K $ C @ Y # B; D @ C & M % T @ V; L # T $ G"
    ],
    "body": "Conclusions: I. N $ T II. K % D III. G # B",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "23B",
    "n": "23B",
    "number": 23,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|B",
    "intro": null,
    "lines": [
      "Statements: H % F % N & O % J; Z & R # J @ S; A @ L % B & N # G"
    ],
    "body": "Conclusions: I. G @ Z II. H % L III. S # A",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "23C",
    "n": "23C",
    "number": 23,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|C",
    "intro": null,
    "lines": [
      "Statements: A @ U & M % Q $ R; H & J % U $ C @ Y; V # H # L $ G"
    ],
    "body": "Conclusions: I. A @ Y II. R # V III. C # G",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "23D",
    "n": "23D",
    "number": 23,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|D",
    "intro": null,
    "lines": [
      "Statements: J & Y # B $ K & I; F & N % K $ A # L; X @ V % L # Z $ W"
    ],
    "body": "Conclusions: I. Y # X II. I $ A III. W @ J",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Either conclusion I or II and III is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "24A",
    "n": "24A",
    "number": 24,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|A",
    "intro": null,
    "lines": [
      "Statements: D # V @ M % R # K $ P; S @ V & L % N # C; N % B & Z # F"
    ],
    "body": "Conclusions: I. Z @ R II. K $ S III. B # D",
    "ask": null,
    "options": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "24B",
    "n": "24B",
    "number": 24,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|B",
    "intro": null,
    "lines": [
      "Statements: M % A & L # I % X; D & H @ I $ K; N % B & Z % K"
    ],
    "body": "Conclusions: I. N % X II. B @ H III. M # D",
    "ask": null,
    "options": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "24C",
    "n": "24C",
    "number": 24,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|C",
    "intro": null,
    "lines": [
      "Statements: W # I @ L % N # M; T & V # S @ X & U; K $ C % L @ V & P"
    ],
    "body": "Conclusions: I. N # X II. I @ T III. X % W",
    "ask": null,
    "options": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "24D",
    "n": "24D",
    "number": 24,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|D",
    "intro": null,
    "lines": [
      "Statements: T # I $ A & L % J; M % B & A # N $ Q; K # W % M # O $ F"
    ],
    "body": "Conclusions: I. F % I II. T # K III. J $ W",
    "ask": null,
    "options": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion III is true",
      "Only conclusions I and II are true",
      "Only conclusions I and III are true",
      "Only conclusion I is true",
      "All conclusions are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "25A",
    "n": "25A",
    "number": 25,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|A",
    "intro": null,
    "lines": [
      "Statements: T $ J % V & R # D; S $ K # B @ R $ C; F $ K & U % G"
    ],
    "body": "Conclusions: I. T $ G II. R @ K III. B # J",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "25B",
    "n": "25B",
    "number": 25,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|B",
    "intro": null,
    "lines": [
      "Statements: K & L @ N $ M; N @ O % P # Q; F $ G & U % K"
    ],
    "body": "Conclusions: I. M @ P II. O # U III. G % M",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "25C",
    "n": "25C",
    "number": 25,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|C",
    "intro": null,
    "lines": [
      "Statements: T $ E # D @ S $ A; E & O $ U # B @ I; U $ C & F $ R % G"
    ],
    "body": "Conclusions: I. R @ T II. G # A III. D % O",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "25D",
    "n": "25D",
    "number": 25,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|D",
    "intro": null,
    "lines": [
      "Statements: K @ U & R $ W % T; I $ J % N & R # C; B # F $ N & O % G"
    ],
    "body": "Conclusions: I. B # K II. G $ W III. T @ F",
    "ask": null,
    "options": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusion I is true",
      "Both conclusions I and III are true",
      "Only conclusions II and III are true",
      "Only conclusions I and II are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "26A",
    "n": "26A",
    "number": 26,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|A",
    "intro": null,
    "lines": [
      "Statements: M % K & S $ G # N @ D; L # V % G @ P $ R; Y $ V & F % C"
    ],
    "body": "Conclusions: I. M $ R II. D & L III. C @ G",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "26B",
    "n": "26B",
    "number": 26,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|B",
    "intro": null,
    "lines": [
      "Statements: G # N $ V % M @ R; F $ D # V & K % O; K & S $ P # C"
    ],
    "body": "Conclusions: I. C @ G II. V % O III. F # S",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "26C",
    "n": "26C",
    "number": 26,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|C",
    "intro": null,
    "lines": [
      "Statements: G # N @ X & I % K; I & A # T @ P $ Z; V % Y $ A & F % W"
    ],
    "body": "Conclusions: I. Y @ N II. W # Z III. K & F",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "26D",
    "n": "26D",
    "number": 26,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|D",
    "intro": null,
    "lines": [
      "Statements: W % K & L # A % I; M $ G # N @ D & P; M & F % W $ Y # Q"
    ],
    "body": "Conclusions: I. K # P II. M % L III. D @ F",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusion II is true",
      "Only conclusion III is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "27A",
    "n": "27A",
    "number": 27,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|A",
    "intro": null,
    "lines": [
      "Statements: H & M $ D % Q # Y; V @ D # B % L; T $ B & J"
    ],
    "body": "Conclusions: I. H $ V II. L # Y III. J @ L",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "27B",
    "n": "27B",
    "number": 27,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|B",
    "intro": null,
    "lines": [
      "Statements: U % L & H # T $ V; H & M $ F % Q @ N; Y % F # B & J"
    ],
    "body": "Conclusions: I. F $ U II. J @ N III. Y % V",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "27C",
    "n": "27C",
    "number": 27,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|C",
    "intro": null,
    "lines": [
      "Statements: J & Q @ Z # B % A; T $ D % P $ B & C; I % Q $ Y & L $ G"
    ],
    "body": "Conclusions: I. Q # T II. A & J III. G @ Z",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "27D",
    "n": "27D",
    "number": 27,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (23-27)",
    "directionHeading": "Direction (23-27): In the following questions, the symbols %, @, #, $, and & are used with the following meaning as illustrated below",
    "passageKey": "23-27|D",
    "intro": null,
    "lines": [
      "Statements: J # Y $ V @ A # N; W & L @ T % O; H # V & F % U & T"
    ],
    "body": "Conclusions: I. J # H II. O $ V III. W @ A",
    "ask": null,
    "options": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "o": [
      "Only conclusions I and II are true",
      "Only conclusions II and III are true",
      "Only conclusion II is true",
      "Only conclusions I and III are true",
      "All conclusions are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "28A",
    "n": "28A",
    "number": 28,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|A",
    "intro": null,
    "lines": [
      "Statements: A $ B % D $ H; J & E & Z % D; C @ B"
    ],
    "body": "Conclusion I: H # C II: B $ J III: E & A",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "28B",
    "n": "28B",
    "number": 28,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|B",
    "intro": null,
    "lines": [
      "Statements: P $ K % D # H; G % J % L % Z; J @ T $ S @ P"
    ],
    "body": "Conclusion I: J $ K II: P % H III: Z & S",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "28C",
    "n": "28C",
    "number": 28,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|C",
    "intro": null,
    "lines": [
      "Statements: P $ V % W % X; Q @ S # T & U; W % R $ Q % Z"
    ],
    "body": "Conclusion I: Z @ P II: Q & X III: R $ T",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "28D",
    "n": "28D",
    "number": 28,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|D",
    "intro": null,
    "lines": [
      "Statements: H $ T % J & M; J $ R % N & Z; D # K @ Q $ H"
    ],
    "body": "Conclusion I: K $ Z II: T % N III: M & Q",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "None of I, II & III is true",
      "Only II is true",
      "Only I is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "29A",
    "n": "29A",
    "number": 29,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|A",
    "intro": "Statements: B % F & P @ J; V # F % N $ Q; W # P",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "Conclusion I: Q & B II: J $ V III: N % W",
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "o": [
      "Conclusion I: Q & B II: J $ V III: N % W",
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "29B",
    "n": "29B",
    "number": 29,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|B",
    "intro": null,
    "lines": [
      "Statements: B % E & J $ W; C # M $ O @ P; Q @ N # P $ J"
    ],
    "body": "Conclusion I: M $ E II: Q # C III: E & N",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "29C",
    "n": "29C",
    "number": 29,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|C",
    "intro": null,
    "lines": [
      "Statements: L % E & P & Q; Y $ Q & W @ J; W # F % R $ M"
    ],
    "body": "Conclusion I: E & Y II: M @ J III: Q $ M",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Only II is true",
      "Both II & III are true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & III are true",
      "Only II is true",
      "Both II & III are true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "29D",
    "n": "29D",
    "number": 29,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|D",
    "intro": null,
    "lines": [
      "Statements: K % F # Y @ N; R $ Q & W # P; J $ V # P @ F"
    ],
    "body": "Conclusion I: K % V II: Y & R III: W # N",
    "ask": null,
    "options": [
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & III are true",
      "Both II & III are true",
      "Only I is true",
      "Both I & II are true",
      "None of I, II & III is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "30A",
    "n": "30A",
    "number": 30,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|A",
    "intro": null,
    "lines": [
      "Statements: K $ Y & T % H; P & Y $ G # W; M $ T"
    ],
    "body": "Conclusion I: G & M II: W @ K III: P # H",
    "ask": null,
    "options": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "30B",
    "n": "30B",
    "number": 30,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|B",
    "intro": null,
    "lines": [
      "Statements: J $ X & O # T; X % W @ U & N; G $ K & Y $ U"
    ],
    "body": "Conclusion I: J % U II: T $ W III: G & O",
    "ask": null,
    "options": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "30C",
    "n": "30C",
    "number": 30,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|C",
    "intro": null,
    "lines": [
      "Statements: N @ K $ Y % W; M % R @ P & Y; R % G # J $ T"
    ],
    "body": "Conclusion I: T @ K II: N $ R III: J & W",
    "ask": null,
    "options": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "30D",
    "n": "30D",
    "number": 30,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (28-30)",
    "directionHeading": "Direction (28-30): In the given question, the Symbols #, @, $, & and % are used with the following meaning as illustrated below :",
    "passageKey": "28-30|D",
    "intro": null,
    "lines": [
      "Statements: O % M $ Q @ P; C & P $ V % T; R # W & T & U"
    ],
    "body": "Conclusion I: V % R II: O $ U III: W # Q",
    "ask": null,
    "options": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "o": [
      "Both I & II are true",
      "All I, II & III are true",
      "Only III is true",
      "Only I is true",
      "None of I, II & III is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "31A",
    "n": "31A",
    "number": 31,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: G = M ≤ S < V = B; D = T > L ≤ V ≤ N = Y; H = F ≥ N ≤ R = U",
      "Column I Column II 1. L ≤ V A. ≤ F = H 2. G = M ≤ S B. < T = D 3. U = R ≥ N C. < Y"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-B and 1-C",
      "Only 1-B",
      "Only 2-C and 1-A",
      "Only 2-C",
      "Only 2-B and 3-C"
    ],
    "o": [
      "Only 2-B and 1-C",
      "Only 1-B",
      "Only 2-C and 1-A",
      "Only 2-C",
      "Only 2-B and 3-C"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "31B",
    "n": "31B",
    "number": 31,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: J < K ≤ M = R > T ≤ Q; V = M ≤ H = D; B = H ≥ Y > S",
      "Column I Column II 1. J < K ≤ M A. = B 2. T < R = M ≤ H B. > D 3. Q ≥ T C. ≤ Y"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 3-B and 1-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 2-A",
      "Only 2-A and 3-C"
    ],
    "o": [
      "Only 3-B and 1-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 2-A",
      "Only 2-A and 3-C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "31C",
    "n": "31C",
    "number": 31,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: B ≥ I < V = Z > J = A; W ≤ H > C ≥ Z = O ≤ S",
      "Column I Column II 1. B ≥ I A. ≥ J = A 2. W ≤ H B. < C 3. S ≥ O C. = V > I"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-B and 3-A",
      "Only 3-C and 1-A",
      "Only 3-C and 2-B",
      "Only 1-B and 3-C",
      "Only 2-C and 3-A"
    ],
    "o": [
      "Only 2-B and 3-A",
      "Only 3-C and 1-A",
      "Only 3-C and 2-B",
      "Only 1-B and 3-C",
      "Only 2-C and 3-A"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "31D",
    "n": "31D",
    "number": 31,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: Y ≥ H = R > V < E = Z; U < T ≥ G ≥ R = B > M ≥ F; Q ≥ L < B ≤ C",
      "Column I Column II 1. Q ≥ L A. > F 2. G ≥ R B. < E = Z 3. Y ≥ H C. < T > U"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-C and 2-B",
      "Only 3-A and 1-B",
      "Only 1-B",
      "Only 3-A and 1-C",
      "Only 3-A"
    ],
    "o": [
      "Only 1-C and 2-B",
      "Only 3-A and 1-B",
      "Only 1-B",
      "Only 3-A and 1-C",
      "Only 3-A"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "32A",
    "n": "32A",
    "number": 32,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: J ≤ M < Q = Y > B; L ≤ Y ≤ R = T > F; W ≥ Z = G > T = P ≥ C",
      "Column I Column II 1. T = R ≥ Y A. > M 2. Z = G B. ≥ L 3. C ≤ P = T C. > F"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 3-B and 1-C",
      "Only 2-B",
      "Only 1-C",
      "Only 2-C and 1-A",
      "Only 1-C and 2-C"
    ],
    "o": [
      "Only 3-B and 1-C",
      "Only 2-B",
      "Only 1-C",
      "Only 2-C and 1-A",
      "Only 1-C and 2-C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "32B",
    "n": "32B",
    "number": 32,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: H < M ≤ P = N ≤ Y; T ≥ N ≥ Q = F > G > M; S < R ≤ L ≤ F = B",
      "Column I Column II 1. N ≥ Q A. < T 2. H < M ≤ P B. ≥ S 3. R ≤ L C. ≤ B"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-C",
      "Only 3-B",
      "Only 2-C and 1-A",
      "Only 3-C",
      "Only 2-A and 1-C"
    ],
    "o": [
      "Only 1-B and 2-C",
      "Only 3-B",
      "Only 2-C and 1-A",
      "Only 3-C",
      "Only 2-A and 1-C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "32C",
    "n": "32C",
    "number": 32,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: R < G ≤ Q > S > C; K ≤ S = P < V; M > P ≤ A",
      "Column I Column II 1. R < G A. ≤ A 2. K ≤ S B. ≥ C 3. V > P C. ≤ K > F"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-A",
      "Only 2-B and 1-C",
      "Only 2-A",
      "Only 2-A and 3-B",
      "Only 1-B and 3-C"
    ],
    "o": [
      "Only 1-B and 2-A",
      "Only 2-B and 1-C",
      "Only 2-A",
      "Only 2-A and 3-B",
      "Only 1-B and 3-C"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "32D",
    "n": "32D",
    "number": 32,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: S ≤ T = H ≥ D > F; L ≤ V = B ≤ D < Q; G < A > U = V ≥ P",
      "Column I Column II 1. F < D A. ≤ Q 2. G < A B. ≥ V ≥ P 3. S ≤ T C. > L"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-C",
      "Only 3-C and 1-B",
      "Only 1-B and 2-A",
      "Only 3-A and 1-C",
      "Only 3-C"
    ],
    "o": [
      "Only 1-B and 2-C",
      "Only 3-C and 1-B",
      "Only 1-B and 2-A",
      "Only 3-A and 1-C",
      "Only 3-C"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "33A",
    "n": "33A",
    "number": 33,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: W > M = V ≥ F = T; B < R ≤ F ≤ D = P; R ≥ J = N > A < Q",
      "Column I Column II 1. A < N = J A. ≥ B 2. W > M = V B. ≤ D = P 3. T = F C. ≥ R"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 1-A and 3-C",
      "Only 1-C and 3-A",
      "Only 3-A"
    ],
    "o": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 1-A and 3-C",
      "Only 1-C and 3-A",
      "Only 3-A"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "33B",
    "n": "33B",
    "number": 33,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: B = H ≥ K < R = P; Q > U < K = C; L ≥ N > B < M ≤ Y",
      "Column I Column II 1. Y ≥ M A. ≥ H 2. Q > U < K B. < C 3. N > B C. < R = P"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-B and 1-C",
      "Only 3-B",
      "Only 3-C and 1-A",
      "Only 2-C",
      "Only 2-A and 3-C"
    ],
    "o": [
      "Only 2-B and 1-C",
      "Only 3-B",
      "Only 3-C and 1-A",
      "Only 2-C",
      "Only 2-A and 3-C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "33C",
    "n": "33C",
    "number": 33,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: Q ≥ J > N = V ≤ C > K; L ≥ H = N ≥ B < R; M < B ≤ U > T > Y",
      "Column I Column II 1. K < C ≥ V A. < R 2. T < U B. = H ≤ L 3. Q ≥ J C. < B"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-A",
      "Only 2-B and 1-C",
      "Only 1-B",
      "Only 2-A and 3-B",
      "Only 1-B and 3-C"
    ],
    "o": [
      "Only 1-B and 2-A",
      "Only 2-B and 1-C",
      "Only 1-B",
      "Only 2-A and 3-B",
      "Only 1-B and 3-C"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "33D",
    "n": "33D",
    "number": 33,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: V < D ≤ R > K ≤ M; B < H ≥ R ≤ F = T; P ≥ L = G ≤ F ≥ C = Q",
      "Column I Column II 1. V < D A. > K ≤ M 2. P ≥ L B. ≤ F = T 3. B < H C. = Q"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-A and 2-C",
      "Only 2-C and 1-B",
      "Only 1-B",
      "Only 3-A and 2-C",
      "Only 1-B and 3-A"
    ],
    "o": [
      "Only 1-A and 2-C",
      "Only 2-C and 1-B",
      "Only 1-B",
      "Only 3-A and 2-C",
      "Only 1-B and 3-A"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "34A",
    "n": "34A",
    "number": 34,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: K < G = T ≤ H = R; Y > M ≥ H = N; M < V = B ≤ P",
      "Column I Column II 1. P ≥ B = V A. ≥ K 2. Y > M B. > H 3. K < G C. ≥ N"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 2-C",
      "Only 2-B and 3-C"
    ],
    "o": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 2-C",
      "Only 2-B and 3-C"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "34B",
    "n": "34B",
    "number": 34,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: M > Y < P ≥ F ≤ E; T < H > S = P > R; G ≥ C > H ≤ W < O ≥ D > J",
      "Column I Column II 1. G ≥ C A. > F ≤ E 2. M > Y B. ≤ H ≤ W 3. J > D C. < W > M"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-A and 1-B",
      "Only 3-B",
      "Only 3-B and 1-C",
      "Only 2-C and 1-A",
      "Only 2-A and 3-C"
    ],
    "o": [
      "Only 2-A and 1-B",
      "Only 3-B",
      "Only 3-B and 1-C",
      "Only 2-C and 1-A",
      "Only 2-A and 3-C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "34C",
    "n": "34C",
    "number": 34,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: J ≤ R ≤ Q > C; T = M ≤ R < V > B; H ≥ D < V = P ≤ G < U > F",
      "Column I Column II 1. J ≤ R A. > B 2. D < V B. ≤ U > F 3. C < Q C. < G"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-C and 2-A",
      "Only 2-C and 1-A",
      "Only 2-C and 3-B",
      "Only 1-C",
      "Only 1-B and 3-A"
    ],
    "o": [
      "Only 1-C and 2-A",
      "Only 2-C and 1-A",
      "Only 2-C and 3-B",
      "Only 1-C",
      "Only 1-B and 3-A"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "34D",
    "n": "34D",
    "number": 34,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: H ≥ D = C ≤ F > K; J ≤ G < C ≥ R = P ≤ Y; V ≥ S < P ≤ M > Q",
      "Column I Column II 1. H ≥ D A. ≤ Y 2. V ≥ S B. ≥ R = P 3. J < G C. > M > Q"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 1-C",
      "Only 3-A and 2-C",
      "Only 1-C and 2-A"
    ],
    "o": [
      "Only 1-B and 2-C",
      "Only 1-B",
      "Only 1-C",
      "Only 3-A and 2-C",
      "Only 1-C and 2-A"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "35A",
    "n": "35A",
    "number": 35,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: Z ≥ H ≥ T > M = V ≤ R; Y ≤ T < Q ≤ J; D ≤ E = B ≤ Q < L = F",
      "Column I Column II 1. D ≤ E = B A. > F 2. R ≥ V = M B. ≥ Y 3. Z ≥ H C. ≤ J"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 3-B and 1-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 1-C",
      "Only 2-A and 3-C"
    ],
    "o": [
      "Only 3-B and 1-C",
      "Only 1-B",
      "Only 3-C and 1-A",
      "Only 1-C",
      "Only 2-A and 3-C"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "35B",
    "n": "35B",
    "number": 35,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: X ≥ C > G = N ≤ L < K; U ≤ D = P ≤ G > F ≥ T; V < D ≤ Q > R ≤ B",
      "Column I Column II 1. B ≥ R A. > F ≥ T 2. X ≥ C B. ≤ L < K 3. U ≤ D = P C. < V"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-B and 1-A",
      "Only 3-C and 2-A",
      "Only 1-B and 2-C",
      "Only 3-B and 2-C",
      "Only 2-A and 3-B"
    ],
    "o": [
      "Only 2-B and 1-A",
      "Only 3-C and 2-A",
      "Only 1-B and 2-C",
      "Only 3-B and 2-C",
      "Only 2-A and 3-B"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "35C",
    "n": "35C",
    "number": 35,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: G ≥ F = M ≤ U > L; A ≥ J < U ≤ T > H = D; Y ≤ K < R ≥ T < C = V",
      "Column I Column II 1. G ≥ F = M A. ≤ R 2. A ≥ J B. < L 3. D = H C. < K"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 1-B and 2-A",
      "Only 2-A and 1-C",
      "Only 2-A and 3-B",
      "Only 1-B",
      "Only 1-A"
    ],
    "o": [
      "Only 1-B and 2-A",
      "Only 2-A and 1-C",
      "Only 2-A and 3-B",
      "Only 1-B",
      "Only 1-A"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "35D",
    "n": "35D",
    "number": 35,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Match the relationship between the elements given in column I and column II in such a way that the derived relationship/s follow the relationship among the elements in the statements given below. Choose the correct option from the given below options.",
    "passageKey": null,
    "intro": null,
    "lines": [
      "Statements: R ≤ F < T ≤ G = P; H < U ≥ T < N ≤ V = J; S > L < D = N ≥ K",
      "Column I Column II 1. R ≤ F A. > N ≤ V 2. P = G B. < U > H 3. S > L C. ≥ K"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Only 2-A",
      "Only 1-C",
      "Only 1-C and 2-B",
      "Only 1-B",
      "Only 1-C and 2-A"
    ],
    "o": [
      "Only 2-A",
      "Only 1-C",
      "Only 1-C and 2-B",
      "Only 1-B",
      "Only 1-C and 2-A"
    ],
    "a": 3,
    "ci": 3
  }
];
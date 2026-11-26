// BankPrep Pro - Analytical Reasoning Practice Test 1
// 488 Questions: 1-98 (A-D), 99-130 (A-C)
window.QBANK = window.QBANK || {};

window.ANALYTICAL_DIRECTIONS = [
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
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (1-5): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (6-10)",
    "from": 6,
    "to": 10,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (6-10): Study the given information carefully and answer the given questions:"
  },
  {
    "label": "Direction (11-15)",
    "from": 11,
    "to": 15,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (11-15): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (16-20)",
    "from": 16,
    "to": 20,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (16-20): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (21-25)",
    "from": 21,
    "to": 25,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (21-25): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (26-30)",
    "from": 26,
    "to": 30,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (26-30): Study the following information carefully and answer the given questions."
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
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (31-35): Study the given information carefully to answer the question:"
  },
  {
    "label": "Direction (36-40)",
    "from": 36,
    "to": 40,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (36-40): Study the given information carefully to answer the question:"
  },
  {
    "label": "Direction (41-45)",
    "from": 41,
    "to": 45,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (41-45): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (46-50)",
    "from": 46,
    "to": 50,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (46-50): Study the following information carefully and answer the given questions."
  },
  {
    "label": "Direction (51-55)",
    "from": 51,
    "to": 55,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (51-55): Study the following information and answer the given questions."
  },
  {
    "label": "Direction (56-60)",
    "from": 56,
    "to": 60,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (56-60): Read the given information to answer the given questions:"
  },
  {
    "label": "Direction (61-65)",
    "from": 61,
    "to": 65,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (61-65): Study the following information and answer the given questions."
  },
  {
    "label": "Direction (66-70)",
    "from": 66,
    "to": 70,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (66-70): Study the given information carefully to answer the given questions:"
  },
  {
    "label": "Direction (71-75)",
    "from": 71,
    "to": 75,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (71-75): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (76-80)",
    "from": 76,
    "to": 80,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (76-80): Study the following information and answer the questions given below."
  },
  {
    "label": "Direction (81-85)",
    "from": 81,
    "to": 85,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (81-85): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (86-90)",
    "from": 86,
    "to": 90,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (86-90): Read the given information to answer the given questions:"
  },
  {
    "label": "Direction (91-95)",
    "from": 91,
    "to": 95,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (91-95): Study the given information carefully to answer the given questions:"
  },
  {
    "label": "Direction (96-98)",
    "from": 96,
    "to": 98,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (96-98): Study the given information carefully to answer the given question:"
  },
  {
    "label": "Direction (99-102)",
    "from": 99,
    "to": 102,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (99-102): Study the given information carefully to answer the given questions:"
  },
  {
    "label": "Direction (103-106)",
    "from": 103,
    "to": 106,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (103-106): Study the given information carefully to answer the given questions:"
  },
  {
    "label": "Direction (107-110)",
    "from": 107,
    "to": 110,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (107-110): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (111-115)",
    "from": 111,
    "to": 115,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (111-115): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (116-120)",
    "from": 116,
    "to": 120,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (116-120): Study the following information carefully and answer the questions given below."
  },
  {
    "label": "Direction (121-125)",
    "from": 121,
    "to": 125,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (121-125): Study the given information carefully and answer the given questions."
  },
  {
    "label": "Direction (126-130)",
    "from": 126,
    "to": 130,
    "versions": [
      "A",
      "B",
      "C"
    ],
    "type": "puzzle",
    "layout": "byVersion",
    "heading": "Direction (126-130): Read the given information to answer the given questions:"
  }
];

window.ANALYTICAL_PASSAGES = {
  "1-5|A": "Seven people - A, B, C, D, E, F and G are going to vacation on different days from Monday to Sunday. E is going to vacation after Friday. As many people going before E as after G. Only one person is going between D and B, D goes before B. Only two people are going between C and F, F goes before D. Neither F nor C goes on Monday.",
  "1-5|B": "Seven people - M, N, O, P, Q, R and S were born on different days from Monday to Sunday. N was born before Wednesday. Only three people were born between N and S. As many people were born after R as before P. R was born immediately after N. Only one person was born between P and O. At least two people were born between P and Q. S does not born before M.",
  "1-5|C": "Seven people - T, U, V, W, X, Y and Z have exam on different days from Wednesday to Tuesday. T has the exam on Friday. Only one person has an exam between T and V. Only three people have an exam between V and W. As many people have an exam after W as before U. More than two people have an exam between Y and Z. Y has an exam after T.",
  "1-5|D": "Seven people - D, E, F, G, H, I and J are taking science classes on different days from Sunday to Saturday. E takes class on one of the days after Thursday. Only two people are taking classes between E and J. As many people taking classes after I as before D. H is taking class immediately after D. I is taking class after J. Only three people are taking classes between D and G.",
  "6-10|A": "Seven people - A, B, E, H, L, N and S are qualified the exams in seven different months JANUARY, MARCH, APRIL, JULY, AUGUST, SEPTEMBER, OCTOBER. Only one person qualified the exam in each month. No person other than the given people is qualified the exam in given months. Assume all the people qualified the exam in a same year. S qualified the exam in the month having only 30 days. L qualified the exam immediately after N. N qualified the exam in the month having less than 31 days. Only two people qualified the exam between E and B. B qualified the exam after E. E is not qualified the exam immediate month to S. H is not qualified the exam at last. A is not qualified the exam before N.",
  "6-10|B": "Seven people - N, O, P, Q, R, S and T were born in seven different months MARCH, APRIL, JULY, AUGUST, SEPTEMBER, OCTOBER, DECEMBER. Only one person was born in each month. No person other than the given people was born in given months. Assume all the people was born in a same year. T was born in a month having only 30 days. Only three people were born between T and O. R was born immediately after O. Only two people were born between N and S. As many people were born between R and N as between P and T. S was born after T. P was not born in August.",
  "6-10|C": "Seven people - X, Y, Z, A, B, C and D graduated in seven different months JUNE, JULY, AUGUST, SEPTEMBER, OCTOBER, NOVEMBER, DECEMBER. Only one person graduated in each month. No person other than the given people graduated in given months. Assume all the people graduated in a same year. D graduated in a month having only 30 days. X graduated immediately before D. Only two people graduated between C and X. B graduated immediately after Z. Only one person graduated between Z and A.",
  "6-10|D": "Seven people - K, L, M, N, O, P and Q were born in seven different months viz. APRIL, MAY, JUNE, JULY, AUGUST, SEPTEMBER and OCTOBER. Only one person was born in each month. No person other than the given people was born in given months. Assume all the people were born in a same year. Q was born in August. Only one person was born between Q and N. P was born before Q. As many people were born after P as before M. L was born immediately before P. More than two people were born between O and N. O was born after M.",
  "11-15|A": "Eight people viz. A, B, C, D, E, F, G and H were graduated in either of the four months viz. March, April, May and June of the same year. In each month the given people were graduated on either 9th or 26th of that month. Thus only one person was graduated on each date and only two people graduated in each month. It is assumed that no other person graduated in the given year. A was graduated on an odd numbered date in a month having only 30 days. Only two people were graduated between A and C. More than two people were graduated between C and H. H was not graduated first. As many people were graduated before H as after D. Only one person was graduated between B and G. E was graduated immediately before G.",
  "11-15|B": "Eight people viz. H, I, J, K, L, M, N and O were born in either of the four months viz. April, May, June, July of the same year. In each month the given people were born on either 8th or 15th of that month. Thus only one person was born on each date and only two people born in each month. It is assumed that no other person born in the given year. J was born on an odd numbered date in a month having only 30 days. Only two people were born between J and L. N was born immediately before L. As many people were born after N as before M. O was born immediately after H. More than two people were born between H and K.",
  "11-15|C": "Eight people viz. S, T, U, V, W, X, Y and Z were graduated in either of the four months viz. September, October, November and December of the same year. In each month the given people were graduated on either 12th or 25th of that month. Thus only one person was graduated on each date and only two people graduated in each month. It is assumed that no other person graduated in the given year. W was graduated on an even numbered date in a month having 31 days. Only three people were graduated between W and X. U was graduated immediately before X. More three people were graduated between X and Z. Only two people were graduated between Z and Y. S was graduated immediately before Y. Only one person graduated between S and V.",
  "11-15|D": "Eight people viz. P, Q, R, S, T, U, V and W are going to vacation in either of the four months viz. March, April, May and June of the same year. In each month the given people are going to vacation on either 4th or 21st of that month. Thus only one person is going to vacation on each date and only two people going to vacation in each month. It is assumed that no other person going to vacation in the given year. R is going to vacation on an odd numbered date in a month having 31 days. Only two people are going to vacation between R and T. V is going to vacation immediately before T. As many people are going to vacation between V and P as between R and S. U is going to vacation immediately before S. Only one person is going to vacation between W and U.",
  "16-20|A": "Seven people  N, O, P, Q, R, S and T were born in different years viz.,1985, 1987, 1992, 1995, 1999, 2003 and 2008 but not necessarily in the same order. R was born in a leap year. Only two people were born between R and Q. The age difference between T and S is 12 years. Neither T nor S was born immediate to O. More than two people were born between S and N.",
  "16-20|B": "Seven people  A, B, C, D, E, F and G graduated in different years 1983, 1985, 1991, 1996, 1999, 2004 and 2009 but not necessarily in the same order. C graduated in a leap year. Only three people graduated between C and G. The age difference between F and B is 16 years. Only one person graduated between F and E. More than three people graduated between E and B. D graduated odd numbered year.",
  "16-20|C": "Seven people  T, U, V, W, X, Y and Z were born in different years viz.,1981, 1985, 1989, 1994, 1997, 2005 and 2012 but not necessarily in the same order. T was born on an even numbered year. Only two people were born between T and U. As many people were born after U as before X. The age difference between Y and Z is 12 years. More than three people were born between X and Y. W was born before Z.",
  "16-20|D": "Seven people  G, H, I, J, K, L and M had joined a company in different years viz., 1984, 1988, 1991, 1994, 1998, 2004 and 2009 but not necessarily in the same order. J had joined the company on an odd numbered year. Only two people had joined the company between J and I. The age difference between H and L is 14 years. Only one person had joined the company between L and K. More than two people had joined the company between K and M.",
  "21-25|A": "Eight people  P, Q, R, S, T, U, V and W work in the same office but at a different posts Sub-staff(SS), Clerk (CL), Probationary Officer (PO), Assistant Manager (AM), Manager (MG), Senior Manager (SM), Executive Director (ED) and Chief Executive Officer (CEO). It is assumed that only the given posts exist in the said office and only one person works on each post. (Note: The posts have been given in increasing order of seniority with Sub-staff (SS) being the junior most post while the Chief Executive Officer (CEO) being the senior most post). S is senior to MG but junior to V. As many people are senior to S as junior to R. U is junior to R. Neither U nor W is the junior most persons. T is senior to W but junior to P. P is not the senior most person.",
  "21-25|B": "Eight people  A, B, C, D, E, F, G and H work in the same office but at a different post Commissioner, Deputy Commissioner (DC), Inspector, Deputy Inspector (DI), Superintendent, Deputy Superintendent (DS), Assistant Chief (AC) and Agent. It is assumed that only the given posts exist in the said office and only one person works on each post. (Note: The posts have been given in decreasing order of seniority with Commissioner being the senior most post while the Agent being the junior most post). H is junior to the Deputy Superintendent. Only three people are in hierarchy between H and F. As many people are junior to F as senior to C. E is just senior to C. A is senior to D but junior to B. Neither A nor D is Deputy Inspector.",
  "21-25|C": "Eight people  K, L, M, N, O, P, Q and R work in the same office but at a different post Clerk, AM (Assistant Manager), MG (Manager), DGM (Deputy General Manager), GM (General Manager), CGM (Chief General Manager), ED (Executive Director) and CEO (Chief Executive Officer). It is assumed that only the given posts exist in the said office and only one person works on each post. (Note: The posts have been given in increasing order of seniority with Clerk being the junior most post while the Chief Executive Officer (CEO) being the senior most post). K is the General Manager. Only two people are hierarchy between K and M. As many people are senior to M as junior to R. Q is senior to P and junior to O. O is senior to K. L is senior to O. Only two people are hierarchy between P and N.",
  "21-25|D": "Eight people  S, T, U, V, W, X, Y and Z work in the same school but at different post Director, Principal, Vice Principal (VP), Senior Teacher (ST), Teacher, Assistant Teacher (AT), Librarian and Assistant Librarian (AL). It is assumed that only the given posts exist in the said office and only one person works on each post. (Note: The posts have been given in decreasing order of seniority with Director being the senior most post while the Assistant Librarian (AL) being the junior most post). U is junior to the Assistant Teacher. Only two people are hierarchy between U and X. S is just senior to X. As many people are senior to T as junior to Y. Z is just junior to T. W is senior to S. At most one person is hierarchy between W and Z.",
  "26-30|A": "Eight people live in either of the three cities viz. Chennai, Delhi and Mumbai with at least two and not more than three people living in a city. A lives with H but not in Delhi. B lives with G. Number of people who live with G is one more than the number of people who live with D. C neither lives with D nor in Chennai. E lives in Mumbai. Even number of people live with F.",
  "26-30|B": "Eight people work in either of the three departments viz. HR, Finance and Technical with at least two and not more than three people work in a department. U does not work in HR department. Q works with V. T and S work in different departments. R works with W. P and V work in different departments. U and R work in different departments. Q work in Technical department. Neither S nor W works with P. T works with W.",
  "26-30|C": "Eight people studying in either of the three universities viz. KLU, ANU and SRK with at least two and not more than three people study in a university. Only two people study with U. T does not study with Y. W study in KLU. X and Z study in same universities. W and X study in different universities. Both S and Y study in same universities. Neither Z nor W study with U. V study in ANU. S does not study in KLU.",
  "26-30|D": "Eight people work in either of the three departments viz. HR, Finance and Marketing with at least two and not more than three people work in a department. Only one person works with D. G work with A. E is working in the Marketing department. H and C work in different departments. E and D work in different departments. Both B and H work in the same department. H does not work with G. F does not work with A and B. C does not work in Finance.",
  "31-35|A": "Seven people viz. P, Q, R, S, T, U and V are bought seven different things consecutively one after the other on different occasions. No person other than the given people bought a thing on the given occasions or on any other occasions. Only three people bought a thing between S and Q. V bought a thing immediately after Q. P bought a thing on one of the occasions after U. Only one person bought a thing between U and R. R bought a thing immediately before S. Only one person bought a thing between P and V.",
  "31-35|B": "Seven people viz. A, B, C, D, E, F and G bought seven different things consecutively one after the other on different occasions. No person other than the given people bought a thing on the given occasions or on any other occasion. Only two people bought a thing between F and G. C bought a thing immediately after G. D bought a thing on one of the occasions after B. Only one person bought a thing between A and B. E bought a thing immediately after C. Only one person bought a thing between D and C. At least two people bought a thing between B and G.",
  "31-35|C": "Seven people viz. T, U, V, W, X, Y and Z bought seven different things consecutively one after the other on different occasions. No person other than the given people bought a thing on the given occasions or on any other occasion. Only three people bought a thing between Y and V. Z bought a thing immediately before V. X bought a thing on one of the occasions after T. Only two people bought a thing between X and T. W bought a thing immediately after Y. Only one person bought a thing between W and U.",
  "31-35|D": "Seven people viz. K, L, M, N, O, P and Q bought seven different things consecutively one after the other on different occasions. No person other than the given people bought a thing on the given occasions or on any other occasion. Only two people bought a thing between O and P. N bought a thing immediately after P. As many people bought a thing after P as before Q. L bought a thing immediately before Q. Only one person bought a thing between N and M.",
  "36-40|A": "Seven people viz. A, B, C, D, E, F and G live on seven different floors of a seven storeyed building where the ground floor is numbered as one, the one above that is numbered as two and so on till the topmost floor of the building is numbered as seven. Only one person lives on each floor. A lives on an even numbered floor. B lives three floors below A. E lives immediately above B. Only three people live between F and C. F lives above C. G lives above F.",
  "36-40|B": "Seven people viz. J, K, L, M, N, O and P live on seven different floors of a seven storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered seven. Only one person lives on each floor. Only two people live above N. Only one floor between the N and J's floors. O lives immediately below J. As many floors above O as below P. Only one person lives between P and L. K lives above P. More than two people live between K and M.",
  "36-40|C": "Seven people viz. P, Q, R, S, T, U and V live on seven different floors of a seven storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the top-most floor of the building is numbered seven. Only one person lives on each floor. V lives on an even numbered floor. Only three people live between V and U. S lives immediately below U. As many people live below S as above Q. Only one person lives between Q and T. R lives immediately above P.",
  "36-40|D": "Seven people viz. F, G, H, I, J, K and L live on seven different floors of a seven storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the top-most floor of the building and is numbered seven. Only one person lives on each floor. L lives on an odd numbered floor but not on top floor and ground floor. Only two people live between L and K. I lives immediately above K. Only one person lives between I and H. As many floors above H as below J. G lives above F.",
  "41-45|A": "Six people viz. E, R, T, U, W and Y live on three different floors of a three storeyed building where the lowermost floor is numbered one, the one above that is numbered two and the topmost floor is numbered three. i. On each floor there are two flats viz. Flat P and flat Q such that flat P is exactly to the west of flat Q. ii. Flat P of floor numbered two is immediately above flat P of floor numbered one. Similarly, flat Q of floor numbered three is immediately above flat Q of floor numbered two and so on. iii. Area of each flat on each floor is same. iv. Only two people live on each floor and only one lives in each flat. E lives on an odd numbered floor in flat Q. One floor between E and T. R lives to the east of T. U lives immediately above Y in the same flat. Y and W don't live in the same floor.",
  "41-45|B": "Six people viz. A, B, C, D, E and F live on three different floors of a three storeyed building where the lowermost floor is numbered one, the one above that is numbered two and the topmost floor is numbered three. i. On each floor there are two flats viz. Flat P and Flat Q such that Flat P is exactly to the west of Flat Q. ii. Flat P of floor numbered two is immediately above flat P of floor numbered one. Similarly, flat Q of floor numbered three is immediately above flat Q of floor numbered two and so on. iii. Area of each flat on each floor is same. iv. Only two people live on each floor and only one lives in each flat. B lives on an odd numbered floor in flat P. One floor between B and F. C lives west of F. A lives immediately below D in the same flat. E and D don't live in the same floor.",
  "41-45|C": "Six people viz. J, N, P, S, V and Y live on three different floors of a three storeyed building where the lowermost floor is numbered one, the one above that is numbered two and the topmost floor is numbered three. i. On each floor there are two flats viz. Flat 1 and flat 2 such that flat 1 is exactly to the west of flat 2. ii. Flat 1 of floor numbered two is immediately above flat 1 of floor numbered one. Similarly, flat 2 of floor numbered three is immediately above flat 2 of floor numbered two and so on. iii. Area of each flat on each floor is same. iv. Only two people live on each floor and only one lives in each flat. V lives on odd numbered floor but not on odd numbered flat. Only one floor between V and P. Y lives to the west of P. S lives immediately below N in the same flat. J lives below N.",
  "41-45|D": "Six people viz. U, V, W, X, Y and Z live on three different floors of a three storeyed building where the lowermost floor is numbered one, the one above that is numbered two and the topmost floor is numbered three. i. On each floor there are two flats viz. Flat P and flat Q such that flat P is exactly to the west of flat Q. ii. Flat P of floor numbered two is immediately above flat P of floor numbered one. Similarly, flat Q of floor numbered three is immediately above flat Q of floor numbered two and so on. iii. Area of each flat on each floor is same. iv. Only two people live on each floor and only one lives in each flat. W lives on an even numbered floor. U lives immediately below W in the same flat. One floor between U and V. Y lives to the west of V. X lives above Z. Z lives in flat Q.",
  "46-50|A": "Six boxes are kept one above the other in a stack. Only three boxes are kept between box B and box E. Box E is kept below box B. Box A is kept immediately above the box F. Box B is kept at one of the positions above box A. Box D is kept below the box C and above the box F.",
  "46-50|B": "Six boxes are kept one above the other in a stack. Only three boxes are kept between box U and Q. Box U is kept above box Q. Box T is kept immediately above the box Q. Only two boxes are kept between box S and box R. Box S is above box R. Box P is below box S.",
  "46-50|C": "Six boxes are kept one above the other in a stack. Only two boxes are above the box J. Only one box is kept between box J and box K. As many boxes above box K as below box O. Only three boxes are kept between box O and box N. Box L is above box M and at least one box is between them.",
  "46-50|D": "Six boxes are kept one above the other in a stack. More than three boxes are kept above the box U. Only two boxes are kept between box U and box Z. Box X is kept immediately above box U. As many boxes above box X as below box V. Box W is above box Y. box Y is below box X.",
  "51-55|A": "Eight people viz. A, B, C, D, E, F, G and H live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered four. Note: (i) On each floor, there are two flats viz. flat P and flat Q such that flat P is exactly to the west of flat Q. (ii) Flat P of floor numbered two is immediately above flat P of floor numbered one. Similarly, flat Q of floor numbered three is immediately above flat Q of floor numbered two and so on. (iii) Area of each flat on each floor is same. (iv) Thus only two people live on each floor and only one person lives in each flat C lives in flat P of an odd numbered floor. There is only one floor between the floors on which A and C live. No one lives to the east of A. The number of people who live above A is equal to the number of people who live below B. D lives in the flat immediately below B's flat. E lives exactly to the east of F. G lives on one of the floors above F.",
  "51-55|B": "Eight people viz. J, K, L, M, N, O, P, and Q live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered four. Note: (i) On each floor, there are two flats viz. flat X and flat Y such that flat X is exactly to the west of flat Y. (ii) Flat X of floor numbered two is immediately above flat X of floor numbered one. Similarly, flat Y of floor numbered three is immediately above flat Y of floor numbered two and so on. (iii) Area of each flat on each floor is same. (iv) Thus only two people live on each floor and only one person lives in each flat N lives in flat X of an odd numbered floor. There is only one floor between the floors on which M and N live. No one lives to the east of M. The number of people who live above M is equal to the number of people who live below O. J lives in the flat immediately below O's flat. P lives exactly to the east of K. L lives on one of the floors above K.",
  "51-55|C": "Eight people viz. P, Q, R, S, T, U, V, and W live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered four. Note: (i) On each floor, there are two flats viz. flat 1 and flat 2 such that flat 1 is exactly to the west of flat 2. (ii) Flat 1 of floor numbered two is immediately above flat 1 of floor numbered one. Similarly, flat 2 of floor numbered three is immediately above flat 2 of floor numbered two and so on. (iii) Area of each flat on each floor is same. (iv) Thus only two people live on each floor and only one person lives in each flat. Q lives in an even numbered floor and even numbered flat. There is only one floor between the floors on which P and Q live. No one lives to the west of P. The number of people live above P equal to the number of people live below T. R lives in the flat immediately above T's flat. S lives on odd numbered floor. U lives immediately above S's flat. V lives below T.",
  "51-55|D": "Eight people viz. F, H, K, M, P, S, V and Y live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered four. Note: (i) On each floor, there are two flats viz. flat 1 and flat 2 such that flat 1 is exactly to the west of flat 2. (ii) Flat 1 of floor numbered two is immediately above flat 1 of floor numbered one. Similarly, flat 2 of floor numbered three is immediately above flat 2 of floor numbered two and so on. (iii) Area of each flat on each floor is same. (iv) Thus only two people live on each floor and only one person lives in each flat V lives in odd numbered flat, but not on the topmost floor. Y's floor is immediately below V's floor and both lives in different flats. There is only one floor between the floors on which Y and P live. No one lives to the west of P. F lives in the flat immediately above M's flat. F doesn't live east of P. V lives below H. K lives above S, but not immediate floors.",
  "56-60|A": "Six seminars viz. K, L, M, N, O and P were held on six different days of the same week starting from Monday and ending on Saturday. Each seminar was held in a different states viz. Odisha, Goa, Rajasthan, Punjab, Bihar and Maharashtra. Only one seminar was held on each day and only one seminar was held in each state. No other seminar was held in the given week. Less than two seminars were held before K. Only three seminars were held between K and the seminar held in Goa. Only two seminars were held between O and the seminar held in Punjab. O was held on one of the days before the seminar held in Punjab. As many seminars were held between the seminars held in Punjab and Goa as between K and P. The seminar held in Odisha was held immediately before P. L was held immediately after the seminar held in Bihar. Neither L nor N was held in Goa. The seminar held in Maharashtra was held on one of the days after L.",
  "56-60|B": "Six seminars viz. U, V, W, X, Y and Z were held on six different days of the same week starting from Monday and ending on Saturday. Each seminar was held in a different cities viz. Bangalore, Chennai, Delhi, Hyderabad, Kolkata and Mumbai. Only one seminar was held on each day and only one seminar was held in each city. No other seminar was held in the given week. Less than two seminars were held before U. Only three seminars were held between U and the seminar held in Chennai. Only two seminars were held between Y and the seminar held in Kolkata. Y was held on one of the days before the seminar held in Kolkata. As many seminars were held between the seminars held in Kolkata and Chennai as between U and Z. The seminar held in Mumbai was held immediately after Z. V was held immediately after the seminar held in Bangalore. Neither V nor X was held in Chennai. The seminar held in Hyderabad was held on one of the days before V.",
  "56-60|C": "Six seminars viz. A, B, C, D, E and F were held on six different days of the same week starting from Monday and ending on Saturday. Each seminar was held in a different cities viz. Ranchi, Bhopal, Pune, Vijayawada, Jaipur and Gulbarga. Only one seminar was held on each day and only one seminar was held in each city. No other seminar was held in the given week. More than two seminars were held before C. Only three seminars were held between F and the seminar held in Bhopal. Only two seminars were held between E and the seminar held in Ranchi. C was held on one of the days before the seminar held in Bhopal. As many seminars were held between the seminars held in Gulbarga and C as between B and the seminar held in Jaipur. B does not held in Vijayawada. The seminar held in Ranchi was held after D. A was held immediately after the seminar held in Jaipur. C does not held in Jaipur. The seminar held in Gulbarga was held on one of the days before F.",
  "56-60|D": "Six seminars viz. A, B, C, P, Q and R were held on six different days of the same week starting from Monday and ending on Saturday. Each seminar was held in a different countries viz. Russia, Brazil, Japan, Oman, Nepal and India. Only one seminar was held on each day and only one seminar was held in each country. No other seminar was held in the given week. More than three seminars were held before P. Only three seminars were held between B and the seminar held in Oman. Only two seminars were held between Q and the seminar held in Brazil. Q was held on one of the days before the seminar held in Brazil. As many seminars were held between the seminars held in India and R as between B and the seminars held in Brazil. The seminar held in Oman was held before P. A was held immediately before the seminar held in Brazil. Neither R nor B was held in Brazil. The seminar held in Japan was held on one of the days after B. The seminar held in Nepal was held after R.",
  "61-65|A": "Seven people viz. P, Q, R, S, T, U and V were born in seven different months viz. March, April, May, June, July, August and September of the same year. It is assumed that no other person was born in the given months or any other month of the given year. Also, each one of them likes a different author viz. Tagore, Milton, Orwell, Neruda, Kafka, Rumi and Shakespeare. P was born in a month having only 30 days. The one who likes Neruda was born immediately after P. As many people were born after the one who likes Neruda as before V. R was born in a month having only 30 days immediately after the one who likes Rumi. The one who likes Milton was born in a month having 31 days after May. Q was born in a month having only 30 days. The number of people who were born after S is three less than the number of people who were born between U and the one who likes Kafka. The one who likes Tagore was born in a month having 31 days after the one who likes Orwell.",
  "61-65|B": "Seven people viz. A, B, C, D, E, F and G were born in seven different months viz. March, April, May, June, July, August and September of the same year. It is assumed that no other person was born in the given months or any other month of the given year. Also, each one of them likes a different fruits viz. Mango, Apple, Banana, Guava, Grapes, Avocado and Kiwi. A was born in a month having only 30 days. The one who likes Guava was born immediately after A. As many people were born after the one who likes Guava as before G. C was born in a month having only 30 days immediately after the one who likes Avocado. The one who likes Banana was born in a month having 31 days after May. B was born in a month having only 30 days. The number of people who were born after D is three less than the number of people who were born between F and the one who likes Apple. The one who likes Mango was born in a month having 31 days after the one who likes Grapes.",
  "61-65|C": "Seven people viz. I, J, K, L, M, N and O were born in seven different months viz. January, March, April, May, June, July and November of the same year. It is assumed that no other person was born in the given months or any other month of the given year. Also, each one of them likes a different colours viz. Red, Yellow, Black, White, Green, Pink and Maroon. M was born in a month having only 30 days. Only two people were born between M and one who likes Green. The one who likes Green does not born in May. As many people were born after the one who likes Green as before J. K was born in a month having only 31 days immediately after the one who likes Yellow. K does not like Green. The one who likes Maroon was born in a month having 31 days after April. More than two people were born between the one who likes Maroon the one who likes Pink. N was born immediately before the one who likes Black. The number of people who were born after I is one less than the number of people who were born between N and O. The one who likes White was born in one of the months after the one who likes Red.",
  "61-65|D": "Seven people viz. T, U, V, W, X, Y and Z were born in seven different months viz. March, April, May, June, July, August and September of the same year. It is assumed that no other person was born in the given months or any other month of the given year. Also, each one of them likes a different countries viz. Australia, England, New Zealand, Sri Lanka, Bangladesh, South Africa and America. W was born in a month having only 30 days. Only one person was born between W and one who likes Bangladesh. T does not like England. The one who likes Bangladesh was born one of the months after W. As many people were born after the one who likes Bangladesh as before U. Only two people were born between V and X. V was born in a month having only 31 days and immediately after the one who likes America. V was not born immediate to U. The number of people were born after one who likes America is one less than the number of people born before Sri Lanka. T was born immediately before the one who likes New Zealand. Z does not like America. X likes South Africa.",
  "66-70|A": "Six events - A, B, C, P, Q, and S were held either on 11th or 22nd of October, November and December of the same year. Only one event was held on each date and only two events were held in each month. No other event was held in the given year. Each event was held in a different city - Delhi, Indore, Kolkata, Lucknow, Mumbai and Surat. The event in Surat was held in a month having only 30 days. Only one event was held between B and the event held in Surat. B was held on one of the occasions after the event held in Surat. As many events were held before B as after Q. No event was held between Q and the event in Lucknow. Neither Q nor A was held in Lucknow. Only three events were held between A and the event held in Indore. P was held immediately after the event held in Delhi. Only one event was held between S and the event held in Mumbai.",
  "66-70|B": "Six events - M, N, O, X, Y and Z were held either on 13th or 24th of March, April and May of the same year. Only one event was held on each date and only two events were held in each month. No other event was held in the given year. Each event was held in a different city - Kochi, Bangalore, Chennai, Hyderabad, Patna and Simla. The event in Simla was held in the month having only 30 days. Only one event was held between N and the event held in Simla. N was held on one of the occasions after the event held in Simla. As many events were held before N as after Y. No event was held between Y and the event in Hyderabad. Neither Y nor M was held in Hyderabad. Only three events were held between M and the event held in Bangalore. X was held immediately after the event held in Kochi. Only one event was held between Z and the event held in Patna.",
  "66-70|C": "Six events - J, K, L, P, Q and R were held either on 15th or 26nd of May, June and July of the same year. Only one event was held on each date and only two events were held in each month. No other event was held in the given year. Each event was held in a different country - China, Canada, Angola, Brazil, Mexico and Russia. The event in Canada was held in the month having only 30 days. Only two events were held between P and the event held in Canada. As many events were held before P as after J. The event in Russia was held on one of the occasions after R but not immediately. K was held immediately after the event held in Brazil. K does not held in Russia. R was held in event on even numbered date. Neither J nor P was held in Russia. Only two events were held between L and the event held in Brazil. Q was held in Angola. The event held in China was one of the occasions after Mexico.",
  "66-70|D": "Six events - A, B, C, D, Q and S were held either on 11th or 22nd of October, November and December of the same year. Only one event was held on each date and only two events were held in each month. No other event was held in the given year. Each event was held in a different country - Nepal, Kenya, Canada, Japan, Uganda and Scotland. The event in Kenya was held in the month having only 30 days. Only two events were held between D and the event held in Kenya. As many events were held before D as after S. No event was held between S and the event in Japan. Neither Q nor A was held in Kenya. Only two events were held between B and the event held in Japan. Q was held immediately after the event held in Scotland. Only one event was held between C and the event held in Nepal. The event held in Germany not an immediate to the event held in Kenya and is not on odd numbered date.",
  "71-75|A": "Eight people - A, B, C, D, E, F, G and H were born in different years viz. 1967, 1972, 1978, 1981, 1988, 1995, 2001 and 2013. They all like different fruits viz. Kiwi, Apple, Mango, Banana, Papaya, Grapes, Orange and Pineapple. All the above information is not necessarily in the same order. The person's ages to be calculated on the base year 2021. The age of E is divisible by 10. Only two people were born between E and the one who likes Orange, who is not the eldest. The total age of E and D is 6years more than to the age of C. C likes either Papaya or Apple. The one who likes Pineapple was just elder to E. The number of people born between the one who likes Orange and the one who likes Pineapple is same as between the one who likes Mango and C. The one who likes Apple was born in the leap year and is elder to D. The number of persons born between the one who likes Papaya and the one who likes Pineapple is same as between B and one who likes Pineapple. The age of G is a perfect square number. H likes Banana and is younger than D. A is elder to F.",
  "71-75|B": "Eight people - P, Q, R, S, T, U, V and W were born in different years viz. 1968, 1973, 1979, 1982, 1989, 1996, 2002 and 2014. They all like different flowers viz. Rose, Daisy, Lilly, Orchid, Jasmine, Iris, Tulip and Marigold. All the above information is not necessarily in the same order. The person's age is calculated based on the present year 2022. The age of T is divisible by 10. Only two people were born between T and the one who likes Tulip, who is not the eldest. The total age of T and S is 6years more than to the age of R. R likes either Jasmine or Daisy. The one who likes Marigold was just elder to T. The number of people born between the one who likes Tulip and the one who likes Marigold is the same as between the one who likes Lilly and R. The one who likes Daisy was born in the leap year and is elder to S. The number of people born between the one who likes Jasmine and the one who likes Marigold is the same as between Q and one who likes Jasmine. The age of V is a perfect square number. Q does not like Marigold. W likes Orchid and is elder than S. P is elder to U.",
  "71-75|C": "Eight people - J, K, L, M, N, O, X and Y were born in different years viz. 1965, 1972, 1976, 1984, 1989, 1993, 1998 and 2011. They all like different animals viz. Tiger, Lion, Elephant, Monkey, Dog, Goat, Cat and Camel. All the above information is not necessarily in the same order. The person's age is calculated based on the present year 2023. The age of X is divisible by 5. Only three people were born between X and the one who likes Dog. The total age of X and K is 13years more than to the age of N. N likes either Lion or Cat. More than one person was born between the one who likes Tiger and K. K does not like Elephant. The one who likes Goat is just younger than K. As many people were born before the one who likes Dog as after the one who likes Monkey. M is elder to N. The one who likes Lion was born in the leap year. The number of people born before one who likes Lion is one more than the number of people born after J. Only two persons were born between J and O. Y was born immediately before the one who likes Elephant. J does not like Tiger.",
  "71-75|D": "Eight people - A, B, C, D, E, F, G and H were born in different years viz. 1962, 1967, 1973, 1978, 1984, 1992, 2002 and 2012. They all like different colours viz. White, Black, Green, Yellow, Brown, Blue, Pink and Maroon. All the above information is not necessarily in the same order. The person's age is calculated based on the present year 2020. D age is perfect square number. Only two people were born between D and the one who likes Brown. As many people born before the one who likes Brown as after the one who likes Green. E was just younger than the one who likes Green. More than three people were born between E and the one who likes Pink. The one who likes Pink was not eldest person. F likes Yellow and born before D but not immediately. Only two people were born between F and H. As many people were born between H and E as between C and A. A likes neither Brown nor Green. G likes Pink. Only two people were born between G and the one who likes Maroon. The one who likes Blue is younger than H but not immediately.",
  "76-80|A": "Eight people - P, Q, R, S, T, U, V and W belong to three different cities viz. Florence, Cannes, Belarus. Atleast two and not more than three people belong to each city. They are doing different activities viz. Running, Swimming, Modelling, Cycling, Diving, Hiking, Camping and Painting. Each person doing only one activity. (Note: A lives with B means both A and B belong to same city) Only S and the one doing hiking belong to same city but not Florence. P and the one doing Painting belong to same city but not lives with W. Q and the one doing Modelling belong to same city. Q neither lives with P nor W. R is doing Diving but not lives with Q. W neither belongs to Florence nor with S. V is doing Running but not lives with U. Q is doing neither Swimming nor Hiking. W and the one doing cycling belong to same city but not Cannes.",
  "76-80|B": "Eight people - A, B, C, D, E, F, G and H belong to three different cities viz. Amsterdam, Madrid and Birmingham. Atleast two and not more than three people are in each city. They are doing different activities viz. Dancing, Gardening, Yoga, Fishing, Photography, Gymnastic, Surfing and Paragliding. Each person doing only one activity. (Note: A lives with B means both A and B belong to same city) Only D and the one doing Photography belong to same city but not Amsterdam. A and the one doing Fishing belong to same city but not lives with H. B and the one doing Gardening belong to same city. B neither lives with A nor H. C is doing Paragliding but not lives with B. H neither belongs to Amsterdam nor with D. G is doing Yoga but not lives with F. B is doing neither Gymnastic nor Photography. H and the one doing Surfing belong to same city but not Madrid.",
  "76-80|C": "Eight people - A, B, C, D, E, F, G and H belong to three different countries viz. Spain, Italy and Germany. Atleast two and not more than three people are in each city. They are doing different activities viz. Reading, Cooking, Dancing, Gardening, Photography, Singing, Drawing and Writing. Each person doing only one activity. (Note: A lives with B means both A and B belong to same country) A is doing Reading and the one doing Gardening live in the same country but not live in Spain. F is doing Drawing and C live in the same country but not Germany. D and the one doing Writing live in the same country. E is doing Cooking but does not live in Germany. Only H and the one doing Singing live in the same country but not Italy. B and the one doing Dancing live in the same country but not live with H. D is doing neither Gardening nor Singing.",
  "76-80|D": "Eight people - P, Q, R, S, T, U, V and W travel in three different cars viz. Honda, Volvo and TATA. Atleast two and not more than three people are travel in each car. They are like different colours viz. Yellow, Red, Black, Green, Blue, White, Orange and Pink. Each person like only one colour. (Note: A travels with B means both A and B travel in same car) Q travel in Tata only with the one who likes Red. Q likes neither Black nor White. R likes Green and travel with the one who likes Yellow. W and V travel in same car but none of them likes White. S does not travel in TATA or with R. P does not like Orange. T does not like Red. V does not travel with the one who likes Blue. The one who likes White does not travel in Volvo. T and one who likes Orange travel in same car but not Honda. W does not like Black.",
  "81-85|A": "Six persons - A, B, C, E, F and G having different posts - CEO, CMD, ED, GM, DGM and AGM. CEO is the senior most and AGM is the junior most person. They are going to different cities. All the information is not necessarily in the same order. A is GM and goes to Delhi. There is only one post between A and the one who goes to Pune. Number of people are senior to the one who goes to Pune is same as junior to G. The one who goes to Jaipur is junior to G. There are two posts between the one who goes to Jaipur and B. B is neither CMD nor AGM. F is senior to the one who goes to Mumbai. F is just junior to the one who goes to Bhopal. C goes to Surat.",
  "81-85|B": "Six persons - P, Q, R, S, T and U having different posts - CEO, GM, AGM, PO, CL and SS. CEO is the senior most and SS is the junior most person. They are going to different cities. All the information is not necessarily in the same order. P is PO and goes to Madrid. There is only one post between P and the one who goes to Tokyo. Number of people are senior to the one who goes to Tokyo is same as junior to U. The one who goes to Berlin is junior to U. There are two posts between the one who goes to Berlin and Q. Q is neither GM nor SS. T is senior to the one who goes to London. T is just junior to the one who goes to Paris. R goes to Rome.",
  "81-85|C": "Six persons - J, K, L, M, N and O having different posts - Software Trainee (ST), Software Engineer (SE), System Administrator (SA), Software Project Manager (SPM), Project Head (PH) and Chief Technical Officer (CTO), in an organisation. The posts have been given in increasing order of hierarchy with ST being the junior most position and CTO being the senior most position in the said organisation. They are going to different countries. All the information is not necessarily in the same order. N goes to Egypt. There are only three posts between N and the one who goes to Japan. Number of people are senior to the one who goes to Japan is same as junior to J. The one who goes to Brazil is just senior to L. There are two posts between the one who goes to Brazil and M. M is senior to the one who goes to Russia. One of the people goes to France. O goes to Norway. M is junior to the one who is Software Project Manager (SPM). O is neither SA nor ST.",
  "81-85|D": "Six persons - A, B, C, D, E and F having different posts - CHM, MD, COO, GM, SE and JE. CHM is the senior most and JE is the junior most person. Each one of them likes different colours. All the information is not necessarily in the same order. A is COO and likes Turquoise. There is only one post between A and the one who likes Magenta. Number of people are senior to the one who likes Lavender is same as junior to C. The one who likes Emerald is senior to F. There are two posts between the one who likes Charcoal and B. E is either MD or GM. F is senior to the one who likes Ivory. B does not like Lavender. F is just junior to the one who likes Charcoal. C does not like Magenta.",
  "86-90|A": "Six people live on six different floors of a six storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered six. Each one of them likes a different city. The one who likes Paris lives on an odd numbered floor. Only three people live between P and the one who likes Paris. The one who likes Milan lives immediately above P. Only one person lives between S and the one who likes Milan. The one who likes Venice lives on an even numbered floor immediately above the one who likes Luxembourg. Only one person lives between U and the one who likes Luxembourg. More than two people live between U and R. T lives on one of the floors below Q. The one who likes Rome lives on one of the floors above the one who likes Kyoto.",
  "86-90|B": "Six people live on six different floors of a six storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered six. Each one of them likes a different cars. The one who likes Ford lives on an odd numbered floor. Only three people live between E and the one who likes Ford. The one who likes Honda lives immediately above E. Only one person lives between A and the one who likes Honda. The one who likes Ferrari lives on an even numbered floor immediately above the one who likes Fiat. Only one person lives between D and the one who likes Fiat. More than two people live between D and B. F lives on one of the floors below C. The one who likes Audi lives on one of the floors above the one who likes BMW.",
  "86-90|C": "Six people live on six different floors of a six storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered six. Each one of them likes a different colours. The one who likes Blue lives on an even numbered floor. Only three people live between N and one who likes Blue. L lives immediately below N. Only one person lives between L and one who likes Purple. As many floors above the one who likes Purple as below M. Only one person lives between M and one who likes Yellow. O lives immediately above the one who likes Pink. K lives above O, who likes green. The one who likes Violet lives below J.",
  "86-90|D": "Six people live on six different floors of a six storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor of the building is numbered six. Each one of them likes a different flowers. The one who likes Rose lives on an odd numbered floor. Only two people live between T and one who likes Rose. V lives immediately above T and doesn't like Tulip. Only one person lives between V and one who likes Iris. Y lives immediately above the one who likes Tulip. As many floors above the one who likes Tulip as below the one who likes Lotus. Only one person lives between X and one who likes Jasmine. X lives above the one who likes Jasmine. U lives on one of the floors above W.",
  "91-95|A": "Eight people viz. A, B, C, D, E, F, G and H live on nine different floors of a nine storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered nine. Only one person lives on each floor and one of the floors is vacant. Each one of them works in different cities viz. Delhi, Jaipur, Shimla, Bangalore, Chennai, Mumbai, Nagpur and Kolkata. The one works in Jaipur live a floor number is thrice of a floor number of G. There are three floors are there between G and F. No one live between F and C, who lives below F. C lives three floor below the one works in Delhi. D works in neither Delhi nor Mumbai. The one work in Delhi and E live in adjacent floor. As many people lives above E as below B. H works in Nagpur lives two floors below the one works in Shimla. As many floors above A is as below the one works in Bangalore. The one works in Mumbai lives two floors above the one works in Kolkata. B lives in an odd numbered floor. There is no odd numbered floor is vacant. E works in Shimla.",
  "91-95|B": "Eight people viz. P, Q, R, S, T, U, V, and W live on nine different floors of a nine storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered nine. Only one person lives on each floor and one of the floors is vacant. Each one of them likes in different colours viz. Pink, Violet, Blue, Green, White, Yellow, Purple and Orange. The one likes Orange live a floor number is thrice of a floor number of T. There are three floors are there between T and P. No one live between P and U, who lives below P. U lives three people above the one who likes Violet. R likes neither Purple nor White. The one likes White and Q lives in adjacent floors. As many people lives above Q as below S. W likes blue lives two floors below the one likes Pink. As many floors above V is as below the one likes Green. The one likes Purple lives two floors above the one likes Yellow. S lives in an odd numbered floor. There is no odd numbered floor is vacant. Q likes Pink.",
  "91-95|C": "Eight people viz. J, K, L, M, N, O, P, and Q live on nine different floors of a nine storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered nine. Only one person lives on each floor and one of the floors is vacant. Each one of them belongs to different cities viz. Chennai, Hyderabad, Ranchi, Mysore, Kashmir, Vizag, Kochi, and Ongole. The one belongs to Hyderabad live a floor number is twice of a floor number of M. The one belongs to Vizag lives below M. No one lives between M and K, who lives above M. K lives three floors below one belongs to Mysore. K doesn't belong to Hyderabad. J lives immediately below the one belongs to Mysore. J lives on even numbered floor. As many floors above J as below one belongs to Ranchi. Only two people live between the one belongs to Ranchi and one belongs to Kashmir. N belongs to Chennai. Three people live between N and O. There is no even numbered floor is vacant. O lives below K. Q lives immediately below the one belongs to Ongole. L belongs to neither Kochi nor Mysore.",
  "91-95|D": "Eight people viz. S, T, U, V, W, X, Y, and Z live on nine different floors of a nine storeyed building where the ground floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered nine. Only one person lives on each floor and one of the floors is vacant. Each one of them works in different companies viz. Samsung, TCS, Infosys, Sony, HP, Nestle, Amazon, and Wipro. The floor number of the one works in Amazon is half of the floor number of Z. Z lives below the one works in Wipro. U lives below the one works in Amazon. Only two floors between the U's floor and V's floor. As many floors above V as below the one works in HP. Y lives immediately below the one works in HP. Only four people live between Y and T. X lives below the one works in Sony. As many people live above T as below X. No one lives between one works in HP and one works in Infosys. Only three floors between S and one works in Samsung. W works in neither Sony nor TCS.",
  "96-98|A": "Six people - A, B, C, R, T and U are standing in a straight line facing north. Each of them is holding a bottle. Ram pours a different quantity of water into the bottles of the six people in a particular sequence. In each bottle, Ram pours water only once. The total quantity of water poured by Ram in all the bottles together is 3 litres. Ram first pours water in the bottle of the person standing at an extreme end of the line with 200ml. He then pours water in C's bottle. He then pours water in T's bottle followed by the bottle in which he pours 550 ml of water. He then pours water in A's bottle. A does not stand at an extreme end of the line. Only one person is standing between C and the one in whose bottle Ram pours 200ml water. The person whose bottle in which Ram pours 550 ml of water is standing third to the right of T. The person in whose bottle water was poured at last was poured with 900 ml. The one in whose bottle Ram pours 450ml of water stands third to the left of the one in whose bottle he pours 900ml. Ram poured water in B's bottle immediately after the one in whose bottle he poured 600ml of water. A's bottle was poured with less water than C's bottle. R's bottle was poured with more water than U's bottle.",
  "96-98|B": "Six people - J, K, L, M, N and O are standing in a straight line facing north. Each of them is holding a bottle. John pours a different quantity of water into the bottles of the six people in a particular sequence. In each bottle, John pours water only once. The total quantity of water poured by John in all the bottles together is 3 litres. John first pours water in the bottle of the person standing at an extreme end of the line with 200ml. He then pours water in L's bottle. He then pours water in N's bottle followed by the bottle in which he pours 550 ml of water. He then pours water in J's bottle. J does not stand at an extreme end of the line. Only one person is standing between L and the one in whose bottle John pours 200ml water. The person whose bottle in which John pours 550 ml of water is standing third to the right of N. The person in whose bottle water was poured at last was poured with 900 ml. The one in whose bottle John pours 450ml of water stands third to the left of the one in whose bottle he pours 900ml. John poured water in K's bottle immediately after the one in whose bottle he poured 600ml of water. J's bottle was poured with less water than L's bottle. M's bottle was poured with more water than O's bottle.",
  "96-98|C": "Six people - A, B, C, D, E and F are standing in a straight line facing north. Each of them is holding a basket. Nag kept different fruits into the basket of the six people in a specific sequence. In each basket, Nag kept fruits only once. The total weight of the fruits placed in all the baskets together is 5 kilograms. Nag first kept 500g of fruits into the basket of the person standing at an extreme end. The second basket to receive fruits is C's basket. The basket of D is filled third, followed by the basket that holds 1.4kg of fruits. A's basket is filled next, but A stand at an extreme end. Only one person stands between C and the person holding 500g of fruits. The last basket is filled with 450g of fruits. The person whose basket in which Nag kept 750g of fruits is third to the right of the person whose basket in which Nag kept 900g of fruits. B's basket has less weight than E's basket. F's basket holds more weight than D's basket. B stands second to the left of the person whose basket in which Nag kept 1kg of fruits. D stands adjacent to E.",
  "96-98|D": "Six people - P, Q, R, S, T and U are standing in a straight line facing north. Each of them is holding a bottle. Tom pours a different quantity of milk into the bottles of the six people in a particular sequence. In each bottle, Tom pours milk only once. The total quantity of milk poured by Tom in all the bottles together is 4 litres. Tom first pours milk in the bottle of the person standing at third from the left end of the line with 250ml. He then pours milk in U's bottle. He then pours milk in T's bottle followed by the bottle in which he pours 750 ml of milk. He then pours milk in P's bottle. Only one person is standing between S and the one in whose bottle Tom pours 400ml milk. The person whose bottle in which Tom pours 600 ml of milk is standing third to the right of T. The person in whose bottle milk was poured at last was poured with 1.2liter. The one in whose bottle Tom pours 400ml of milk stands third to the left of the one in whose bottle he pours 750ml. Tom poured milk in Q's bottle immediately after the one in whose bottle he poured 800ml of milk. P's bottle was poured with less milk than U's bottle.",
  "99-102|A": "There are three rows - I, II and III in such a way that Row I is exactly to the north of row II and row II is exactly to the north of row III. The number of people sitting in row I, II and III are 4, 8 and 4 respectively. All the people in row I are facing South and all the people in row III are facing North. In row II, Eight people are seated out of which first four people from the West of the row are facing North and last four people from the west of the row are facing South. Thus in the given arrangement each person seated in a row faces another person of other row. People seated in row I and the first four people from the West of row II are facing each other. Last four people from the West of row II and people seated in row III are facing each other. E faces North and sits first from the left end of a row. R sits to the immediate left of the one facing E. Only one person sits between T and the one facing R. Only two people sit between D and the one facing T. P faces North and no one sits to the left of P. O sits second to the left of the one facing P. A sits to the immediate right of the one who faces O. Only two people sit between A and J. G faces S but is not an immediate neighbour of P. B sits to the immediate left of C. Only one person sits between H and the one facing S. F and L are not sitting in the same row. L is Facing South and is not an immediate neighbour of G.", 
  "99-102|B": "There are three rows - I, II and III in such a way that Row I is exactly to the north of row II and row II is exactly to the north of row III. The number of people sitting in row I, II and III are 4, 8 and 4 respectively. All the people in row I are facing South and all the people in row III are facing North. In row II, Eight people are seated out of which first four people from the West of the row are facing North and last four people from the west of the row are facing South. Thus in the given arrangement each person seated in a row faces another person of other row. People seated in row I and the first four people from the West of row II are facing each other. Last four people from the West of row II and people seated in row III are facing each other. V faces North and sits first from the left end of a row. I sits to the immediate left of the one facing V. Only one person sits between G and the one facing I. Only two people sit between W and the one facing G. K faces North and no one sits to the left of K. L sits second to the left of the one facing K. Z sits to the immediate right of the one who faces L. Only two people sit between Z and Q. T faces H but not an immediate neighbour of K. Y sits to the immediate left of X. Only one person sits between N and the one facing H. A is sitting in row-II. U and O are not sitting in the same row. O is facing South and is not an immediate neighbour of T.",
  "99-102|C": "There are three rows - I, II and III in such a way that Row I is exactly to the north of row II and row II is exactly to the north of row III. The number of people sitting in row I, II and III are 4, 8 and 4 respectively. All the people in row I are facing South and all the people in row III are facing North. In row II, Eight people are seated out of which first four people from the West of the row are facing North and last four people from the west of the row are facing South. Thus in the given arrangement each person seated in a row faces another person of other row. People seated in row I and the first four people from the West of row II are facing each other. Last four people from the West of row II and people seated in row III are facing each other. K faces north and sits extreme right end of the line. As many people sit left of K as right of E. Both E and K do not sit in same row. N sits immediate right of one facing E. Only two people sit between N and M. M doesn't face K. J sits in row-II neither sits immediate to M nor N. Only two people sit between J and P. Only one person sits between F and one facing J. B sits second to the right of L. Neither B nor L sits immediate to J and M. A faces O but not an immediate neighbour of F. Only one person sits between I and D both sit right of G. Only one person sits right of H. C doesn't face south.",
  "103-106|A": "Twenty-one people work in the same bank (Regional Branch) but at six different positions viz. Clerk (CL), Assistant Manager (AM), Manager (MG), Deputy General Manager (DGM), General Manager (GM) and Managing Director (MD). The positions have been given in increasing order of seniority with Clerk (CL) being the junior most position while the Managing Director (MD) being the senior most position. The number of people working on each position is divided in such a way that the senior most position has only one person working on that position, the position below that has two people working on it and so on till the junior most position has the six people working on it. Thus, the number of people working on each position is one less than the number of people working on the position immediately junior to it Note: when it is said that 'X' works with 'Y' then it means that both 'X' and 'Y' work on the same position. L is senior to F, who works with P. M works with C and Q. Q is junior to P. There are as many positions in the hierarchy which are senior than L as junior to P. D is senior to H. G works with E and K. S is just senior to C. H does not work with L. U is just senior to L. J works with N. J is junior to U and senior to M. D is senior to U. H is not junior to N. B and S don't work as AM. A is senior to T, who is senior to R. I is senior to O. Everyone who works at positions are transferred to different departments based on particular conditions. The conditions are followed in the order given. I. The people whose alphanumeric value is even and are senior to MG are transferred to Accounts department. II. The people who work as both AM and Clerk, and whose name appears after M according to the alphabetical order are transferred to Marketing department. III. Amongst the remaining people whose names appears before M according to the alphabetical order are transferred to Computer department.",
  "103-106|B": "Twenty-one people work in the same company but at six different positions viz. Data Scientist (DS), System Analyst (SA), Web developer (WD), System Administrator (S Adm.), Software Engineer (SE), and IT Manager (ITM). The positions have been given in increasing order of seniority with Data Scientist (DS) being the junior most position while the IT Manager (ITM) being the senior most position. The number of people working on each position is divided in such a way that the senior most position has only one person working on that position, the position below that has two people working on it and so on till the junior most position has the six people working on it. Thus, the number of people working on each position is one less than the number of people working on the position immediately junior to it Note: when it is said that 'X' works with 'Y' then it means that both 'X' and 'Y' work on the same position. G is senior to I, who works with N. J works with F and P. P is junior to N. There are as many positions in the hierarchy which are senior than G as junior to N. L is senior to E. H works with A and K. Q is just senior to F. E does not work with G. R is just senior to G. B works with D. B is junior to R and senior to J. L is senior to R. E is not junior to D. U and Q don't work as SA. C is senior to T, who is senior to S. O is senior to M. Everyone who works at positions are transferred to different departments based on particular conditions. The conditions are followed in the order given. I. The people whose alphanumeric value is odd and are senior to WD are transferred to Finance department. II. The people who work as both SA and DS, and whose name appears after M according to the alphabetical order are transferred to Designing department. III. Amongst the remaining people whose names appears before M according to the alphabetical order are transferred to HR department.",
  "103-106|C": "Twenty-one people work in the same bank (Regional Branch) but at six different positions viz. Sub Staff (SS), Probationary Officer (PO), Assistant Manager (AM), Manager (MG), General Manager (GM), and Managing Director (MD). The positions have been given in increasing order of seniority with Sub Staff (SS) being the junior most position while the Managing Director (MD) being the senior most position. The number of people working on each position is divided in such a way that the senior most position has only one person working on that position, the position below that has two people working on it and so on till the junior most position has the six people working on it. Thus, the number of people working on each position is one less than the number of people working on the position immediately junior to it Note: when it is said that 'X' works with 'Y' then it means that both 'X' and 'Y' work on the same position. M is junior to K and works with G. C works with N and Q. L works with R and is junior to N. There are as many positions in the hierarchy which are senior than N as junior to B. A is just senior to I and is junior to Manager. I doesn't work with R. D works with B. E works with J but not with R. F works with H and O. J is junior to D. G is senior to I. K is not working as MD. S is senior to K. I is not working with F. P is senior to U. U doesn't work as SS. T is junior to Q. Everyone who works at positions are transferred to different departments based on particular conditions. The conditions are followed in the order given. I. The people whose alphanumeric value is even and are senior to PO are transferred to Computer department. II. The people who work as both PO and SS, and whose name appears after M according to the alphabetical order are transferred to Accounts department. III. Amongst the remaining people whose names appears before M according to the alphabetical order are transferred to Marketing department.",
  "107-110|A": "Eight people viz. A, B, C, D, P, Q, R, and S were born on eight different months viz. January, February, March, April, June, September, November, and December. Each one like different sports viz. Cricket, Foot ball, Volley ball, Basket ball, Rugby, Tennis, Snooker, and Golf. All the above information is not necessarily in the same order. The eight people were born on two different years 1980 and 1983. Equal number of people was not born in the respective years. Note: X was born with the one who likes 'y' (sports) then it means both were born in same year but X doesn't like 'y' (sports). People having an even alphanumeric value were born in the month having odd number of days (e.g.: X (even alphanumeric value) was born in the month having odd number of days). People having an odd alphanumeric value were born in the month having even number of days (e.g.: Y (odd alphanumeric value) was born in the month having even number of days). D is the eldest person in the respective year he was born and he is not born in odd numbered year. Only one person was born between D and one who likes Snooker and both were born in the same year. The person who likes snooker is the youngest person in the respective year he was born. B was born with the one who was born in the month of January. B and S don't like snooker. S is the youngest person in the respective year he was born. Person who likes Rugby and Golf were not born in same year. Only four people were born between one who was born on February and one who likes Tennis. Person born in the month of April likes Volley ball. The person likes Basket ball was born immediately after the one who likes Foot ball. R is elder than P. A was not born with the people who likes Foot ball and basket ball. C is younger than Q. People like Rugby and Cricket are the eldest persons in their respective years were born.",
  "107-110|B": "Eight people viz. J, K, L, M, V, W, X, and Y were born on eight different months viz. January, February, March, April, June, September, November, and December. Each one like different cities viz. Paris, Cannes, New York, Mexico, Rome, Chicago, London, and Berlin. All the above information is not necessarily in the same order. The eight people were born on two different years 1984 and 1987. Equal number of people was not born in the respective years. Note: A was born with the one who likes 'b' (city) then it means both were born in same year but A doesn't like 'b' (city). People having an even alphanumeric value were born in the month having odd number of days (e.g.: B (even alphanumeric value) was born in the month having odd number of days). People having an odd alphanumeric value were born in the month having even number of days (e.g.: A (odd alphanumeric value) was born in the month having even number of days). L is the eldest person in the respective year he was born and he is not born in odd numbered year. Only one person was born between L and one who likes Mexico and both were born in the same year. The person who likes Mexico is the youngest person in the respective year he was born. J was born with the one who was born in the month of January. J and Y don't like Mexico. Y is the youngest person in the respective year he was born. Person who likes Chicago and Cannes were not born in same year. Only four people were born between one who was born on February and one who likes New York. Person born in the month of April likes London. The person likes Paris was born immediately after the one who likes Rome. X is elder than V. K was not born with the people who likes Rome and Paris. M is younger than W. People like Chicago and Berlin are the eldest persons in their respective years were born.",
  "107-110|C": "Eight people viz. E, F, G, H, L, M, N, O and S were born on eight different months viz. January, February, April, May, June, July, September, and November. Each one like different colours viz. Pink, Purple, Yellow, Blue, Green, Brown, Maroon, and Violet. All the above information is not necessarily in the same order. The eight people were born on two different years 1992 and 1995. Equal number of people was not born in the respective years. Note: X was born with the one who likes 'y' (colour) then it means both were born in same year but X doesn't like 'y' (colour). People having an even alphanumeric value were born in the month having odd number of days (e.g.: X (even alphanumeric value) was born in the month having odd number of days). People having an odd alphanumeric value were born in the month having even number of days (e.g.: Y (odd alphanumeric value) was born in the month having even number of days). N is the eldest person in the respective year he was born and he is not born in odd numbered year. Only one person was born between N and one who likes Purple and both were born in the same year. The person who likes Purple is the youngest person in the respective year he was born. G was just younger than one who was born in January. Only four people were born between one who likes Maroon and one who was born in February. M is the youngest person in the respective year he was born. Only one person was born between M and one who was born in April. As many people are younger than M as elder than H. Only three people were born between H and one who likes Violet. The person likes Green was born immediately after the person likes Blue. L and the one who likes Green were not born in the same year. E is elder than O and he doesn't like Blue. The one who born in September likes Pink. Only one person was born between one who born in June and one who likes Brown.",
  "111-115|A": "A Certain number of persons are sitting in a row facing North direction. All are playing Dice. Each person has rolled the dice twice. Only some of the person's information is given out. Three seats placed between two persons said to be may or may not three persons sitting between them (e.g. If three seats between A and B said to be may or may not three persons sitting between them). If a person rolled the Dice and got one even and one odd number then add the numbers and take right if it not possible then take left from his position according to the number, if a person already exists in that place then interchange their places (e.g. if X got (4, 1) then he takes 5th to the right from his position if it is not possible then take 5th to the left from his position, if already Y exists on 5th to the right/left then interchange the position of Y with X). If the person got both even/odd numbers then interchange his position with the person, who is sitting same position from another end, Even no one is on the other end change his position. (e.g. if X is sitting at extreme right end and got either (2,4) or (1,5) then he interchange his place with the person who is sitting at extreme left end, if no person on the extreme left-end although X change his position to extreme left-end). G is sitting fourth to the left of C, who is an immediate neighbor of H. At least two seats are placed between persons according to the alphabetical order. The number of persons sitting between B and C is one less than the persons sitting to right of B. F is sitting exactly between C and B. The number of seats between H and G as between H and F. D is sitting either immediate right of A or second to the right of A and is sitting one of the second positions from the ends. The number of persons sitting to the right of B is half of the seats are placed right of him, and they are neither sitting immediate to each other nor immediate to B. I is sitting right of E and both are sitting right of F. The number of seats placed between B and E is one less than between D and G. Not more than twenty-five seats are arranged in the line. They rolled the Dice according to the alphabetical order. They rolled the dice and get (4, 6), (3, 2), (1, 5), (3, 5), (6, 1), (4, 2), (2, 5), (6, 2), (5, 4). (Note: in final arrangement may or may not two seats are placed between persons according to alphabetical order).",
  "111-115|B": "A Certain number of persons are sitting in a row facing North direction. All are playing Dice. Each person has rolled the dice twice. Only some of the person's information is given out. Three seats placed between two persons said to be may or may not three persons sitting between them (e.g. If three seats between A and B said to be may or may not three persons sitting between them). If a person rolled the Dice and got one even and one odd number then add the numbers and take right if it not possible then take left from his position according to the number, if a person already exists in that place then interchange their places (e.g. if X got (2, 3) then he takes 5th to the right from his position if it is not possible then take 5th to the left from his position, if already Y exists on 5th to the right/left then interchange the position of Y with X). If the person got both even/odd numbers then interchange his position with the person, who is sitting same position from another end, Even no one is on the other end change his position. (e.g. if X is sitting at extreme right end and got either (4,6) or (3,1) then he interchange his place with the person who is sitting at extreme left end, if no person on the extreme left-end although X change his position to extreme left-end). Q is sitting fourth to the left of M, who is an immediate neighbor of R. At least two seats are placed between persons according to the alphabetical order. The number of persons sitting between L and M is one less than the persons sitting to the right of L. P is sitting exactly between M and L. The number of seats between R and Q as between R and P. N is sitting either immediate right of K or second to the right of K and is sitting one of the second positions from the ends. The number of persons sitting to the right of L is half of the seats are placed right of him, and they are neither sitting immediate to each other nor immediate to L. S is sitting right of O and both are sitting right of P. The number of seats placed between L and O is one less than between N and Q. Not more than twenty-five seats are arranged in the line. They rolled the Dice according to the alphabetical order. They rolled the dice and get (2,4), (4,1), (3,5), (1,1), (4,3), (6,4), (1,6), (4,2), (3,6). (Note: in final arrangement may or may not two seats are placed between persons according to alphabetical order).",
  "111-115|C": "A Certain number of persons are sitting in a row facing North direction. All are playing Dice. Each person has rolled the dice twice. Only some of the person's information is given out. Three seats placed between two persons said to be may or may not three persons sitting between them (e.g. If three seats between A and B said to be may or may not three persons sitting between them). If a person rolled the Dice and got both even/odd then add the numbers and take right if it not possible then take left from his position according to the number, if a person already exists in that place then interchange their places (e.g. if X got (2, 4) or (1,5) then he takes 6th to the right from his position if it is not possible then take 6th to the left from his position, if already Y exists on 6th to the right/left then interchange the position of Y with X). If the person got one even and one odd number then interchange his position with the person, who is sitting same position from another end, Even no one is on the other end change his position. (e.g. if X is sitting at extreme right end and got either (4,1) then he interchange his place with the person who is sitting at extreme left end, if no person on the extreme left-end although X change his position to extreme left-end). O sits fifth to the right of J. O and P and Q are immediate neighbors. At least two seats are placed between persons according to the alphabetical order. As many seats between J and Q as between P and Q. The number of persons sitting between O and P is one more than the number of persons sitting to the right of L. L sits exactly between Q and J. N sits between J and L but not immediate to both of them. M sits second from the one of the ends. K sits immediate right of N. The number of seats between L and P is one more than the number of seats between R and M. R sits exactly between M and J. The position of R from one end is same as the position of L from another end. They rolled the Dice according to the alphabetical order. They rolled the dice and get (2, 2), (5, 3), (2, 1), (5, 6), (1, 5), (6, 2), (2, 6), (4, 1), (3, 1). (Note: in final arrangement may or may not two seats are placed between persons according to alphabetical order).",
  "116-120|A": "Nine boxes - J, K, L, M, N, O, P, Q and R are kept one above another in a stack and each box contains a different number of coins viz., 21, 25, 27, 33, 37, 42, 49, 55 and 64, but not necessarily in the same order. Only three boxes are kept below the box which has a perfect cube number of coins. The top box contains twice number of coins as the number of coins in Box M. The number of coins difference between Box M and Box J is 6 coins. Four boxes are kept between Box J and Box O. At least three boxes are kept below Box J. The box which has multiple of 5 coins is kept just below the box O. Two boxes are kept between Box J and Box M, which is not at either top or bottom. The number of boxes kept below M is one less than the number of boxes kept above the box R. The number of coins difference between Box O and Box R is 9. Box L is kept immediately above the box which contains prime number of coins. Box L and Box J are not immediate boxes. Box P contains multiple of 7 coins but not kept above the box J. Two boxes are kept between Box P and Box N. Box K contains more coins than Box Q.",
  "116-120|B": "Nine boxes - P, Q, R, S, T, U, V, W, and X are kept one above another in a stack and each box contains a different number of coins viz. 18, 29, 33, 35, 46, 53, 55, 66, and 68, but not necessarily in the same order. Only three boxes are kept above the box which contains prime number of coins. Box U is kept immediately above the box which contains the highest number of coins. Only four boxes are kept between box P and box U. Box P is kept above box U. Box X contains twice number of coins than the number of coins in box S and both boxes are immediate boxes. Box R kept below the box which contains 11 coins more than V. Box X and box U are not immediate boxes. The number of coins difference between box P and box S is 4. The topmost box contains multiple of 5 coins. Box Q kept immediately above the box which contains multiple of 7 coins. Only one box kept between box X and box W. More than four boxes between box W and box V.",
  "116-120|C": "Nine boxes - A, B, C, D, E, F, G, H and I are kept one above another in a stack and each box contains a different number of toffees viz. 22, 24, 28, 32, 48, 49, 55, 63 and 65, but not necessarily in the same order. Only five boxes are kept between box H and box which contains multiple of 7 toffees. Only one box kept between box H and box G. Box H is kept neither at top nor at bottommost places. Box G is kept below box H. The number of boxes above box G is one more than the number of boxes below the box which contains perfect square number of toffees. Neither box A nor box D is kept immediate to box G. Only two boxes kept between box A and box D. The number of toffees in box D is twice the number of toffees in box C, and both are not immediate boxes. More than three boxes are kept above the box C. The number of toffees difference between the box D and box E is 20 toffees. Only three boxes kept between box E and box F. At least three boxes are between box B and box I. Box B is immediately above the box which contains multiple of 5 toffees. The number of toffees difference between box H and box I is 8 toffees. Box B contains more toffees than box H. The sum of the number of toffees in box A and box F is 81.",
  "121-125|A": "Sixteen people namely - A, B, D, E, F, G, K, L, M, N, O, P, T, U, V and W live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered four. Note : I. On each floor there are two flats. II. The persons with vowels as their names are the only females and they live in the same flat as their spouses. No two females live on the same floor. III. Only two people live in each flat and four people live on each floor. IV. People whose names are letters which are immediately next to each other as per the English alphabetical order are married to each other, (for e.g. If I is the female then she will be either married to H or J) V. People whose names are consonants which are immediately next to each other as per the English alphabetical order do not live on the same floor, (for e.g. R will not live on same floor as either Q or S) VI. People who are not married to anyone live with their younger sibling in a flat. The age of only the older sibling will be mentioned. The younger sibling will have a letter as their name which comes before the name of their older sibling in the English alphabetical order. (For e.g.: If J is the older sibling then the younger sibling will have a letter for name which appears before J in the English alphabetical order such as H or C.) A lives on one of the floors above floor numbered two. There is only one floor between the floors on which A and O live. O lives on the same floor as the 31 year old. There is no floor between the floors on which the 31 year old and K live. The 31 year old and K do not live on the same floor. There is only one floor between the floors on which K and F live. There are only two floors between the floors on which F and V live. Both P and M live in the same flat on an even numbered floor. The 56 year old lives on the same floor as U. G is 23 years old. The 49 year old lives on one of the floors above L.",
  "121-125|B": "Sixteen people namely - A, B, D, E, F, G, H, I, J, L, M, N, T, U, V and W live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered four. Note : I. On each floor there are two flats. II. The persons with vowels as their names are the only females and they live in the same flat as their spouses. No two females live on the same floor. III. Only two people live in each flat and four people live on each floor. IV. People whose names are letters which are immediately next to each other as per the English alphabetical order are married to each other, (for e.g. If O is the female then she will be either married to P or N) V. People whose names are consonants which are immediately next to each other as per the English alphabetical order do not live on the same floor, (for e.g. R will not live on same floor as either Q or S) VI. People who are not married to anyone live with their younger sibling in a flat. The age of only the older sibling will be mentioned. The younger sibling will have a letter as their name which comes before the name of their older sibling in the English alphabetical order. (For e.g.: If K is the older sibling then the younger sibling will have a letter for name which appears before K in the English alphabetical order such as H or C.) A lives on one of the floors above floor numbered two. There is only one floor between the floors on which A and I live. I lives on the same floor as the 36 year old. There is no floor between the floors on which the 36 year old and G live. The 36 year old and G do not live on the same floor. There is only one floor between the floors on which G and F live. There are only two floors between the floors on which F and M live. Both J and W live in the same flat on an even numbered floor. The 28 year old lives on the same floor as U. V is 43 years old. The 52 year old lives on one of the floors above L. Only one floor is there between V and W.",
  "121-125|C": "Sixteen people namely - A, B, C, H, I, J, K, M, N, O, P, S, T, U, V and X live on four different floors of a four storeyed building where the lowermost floor is numbered one, the one above that is numbered two and so on till the topmost floor is numbered four. Note : I. On each floor there are two flats. II. The persons with vowels as their names are the only males and they live in the same flat as their spouses. No two males live on the same floor. III. Only two people live in each flat and four people live on each floor. IV. People whose names are letters which are immediately next to each other as per the English alphabetical order are married to each other, (for e.g. If E is the male then he will be either married to D or F) V. People whose names are consonants which are immediately next to each other as per the English alphabetical order do not live on the same floor, (for e.g. R will not live on same floor as either Q or S) VI. People who are not married to anyone live with their younger sibling in a flat. The age of only the older sibling will be mentioned. The younger sibling will have a letter as their name which comes before the name of their older sibling in the English alphabetical order. (For e.g.: If L is the older sibling then the younger sibling will have a letter for name which appears before L in the English alphabetical order such as D or G.) I lives on one of the floors below floor numbered three. There are only two floors between the floors on which I and H live. There is no floor between the floors on which the 27 year old and H live. The 27 year old and H do not live on the same floor. Only one floor is between the 27 year old and the 53 year old. Only one floor is between the 53 year old and A live. Both P and M live in the same flat on an even numbered floor. T is 41 year old. The 38 year old lives on one of the floors above S.",
  "126-130|A": "Ten people are sitting in two parallel rows containing five people each with equal distance between adjacent persons. In row I - A, B, C, D and E are seated and all of them are facing north. In row II - P, Q, R, S and T are seated and all of them are facing south. Thus in the given arrangement each member seated in a row faces another member of the other row. Also each of them is related to one another in some way or the other. A sits second from an extreme end of the row. The one who faces A sits to the immediate right of A's only son-in-law. Only one person sits between A and A's sister-in-law. Only two people sit between A's sister in law and A's father. The one who faces A's father is an immediate neighbour of A's father-in-law. Only two people sit between R and A's father-in-law. R is an immediate neighbour of A's son. The one who faces A's son sits to the immediate left of A's only daughter. Only one person sits between A's daughter and E. E does not sit at an extreme end of the row. B is married to E. E has only one son. The one who faces E sits at one of the positions to the left of P. P is the brother of A. Only one person sits between P and S. R sits at one of the positions to the left of his father, T. T is not the son of A. C sits to the immediate left of D. B has only two children. P is unmarried. Only one of T's children is married. T has only two children.",
  "126-130|B": "Ten people are sitting in two parallel rows containing five people each with equal distance between adjacent persons. In row I - K, L, M, N and O are seated and all of them are facing north. In row II - V, W, X, Y and Z are seated and all of them are facing south. Thus in the given arrangement each member seated in a row faces another member of the other row. Also each of them is related to one another in some way or the other. K sits second from an extreme end of the row. The one who faces K sits to the immediate right of K's only daughter-in-law. Only one person sits between K and K's brother-in-law. Only two people sit between K's brother-in-law and K's mother. The one who faces K's mother is an immediate neighbour of K's mother-in-law. Only two people sit between X and K's mother-in-law. X is an immediate neighbour of K's daughter. The one who faces K's daughter sits to the immediate left of K's only son. Only one person sits between K's son and O. O does not sit at an extreme end of the row. L is married to O. O has only one daughter. The one who faces O sits at one of the positions to the left of V. V is the sister of K. Only one person sits between V and Y. X sits at one of the positions to the left of her mother, Z. Z is not the daughter of K. M sits to the immediate left of N. L has only two children. V is unmarried. Only one of Z's children is married. Z has only two children.",
  "126-130|C": "Ten people are sitting in two parallel rows containing five people each with equal distance between adjacent persons. In row I - E, F, G, H and I are seated and all of them are facing north. In row II - R, S, T, U and V are seated and all of them are facing south. Thus in the given arrangement each member seated in a row faces another member of the other row. Also each of them is related to one another in some way or the other. E sits third from an extreme end of the row. Only one person sits between E and E's father-in-law. Only two people sit between the one who faces E's father-in-law and R. R is an immediate neighbour of E's daughter. E's father sits third to the right of the one who faces E's daughter. Only one person sits between I and the one who faces his mother. I sits to the left of E. E's mother-in-law sits second to the right of S. V sits immediate left of T. F sits immediate left of E's son. S is unmarried. Only two people sit between H and E's mother. S is the aunt of U. G has only two children. F is the brother-in-law of E."
};

window.QBANK["analytical-reasoning-1"] = [
  {
    "id": "1A",
    "n": "1A",
    "number": 1,
    "version": "A",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|A",
    "ask": "How many people are going to vacation after C?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "Six",
      "Five",
      "Four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "1B",
    "n": "1B",
    "number": 1,
    "version": "B",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|B",
    "ask": "How many people were born before P?",
    "statements": null,
    "o": [
      "Two",
      "Six",
      "Three",
      "Five",
      "Four"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "1C",
    "n": "1C",
    "number": 1,
    "version": "C",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|C",
    "ask": "How many people have an exam after Y?",
    "statements": null,
    "o": [
      "Two",
      "One",
      "Three",
      "Five",
      "Four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "1D",
    "n": "1D",
    "number": 1,
    "version": "D",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|D",
    "ask": "How many people are taking classes before G?",
    "statements": null,
    "o": [
      "Two",
      "Four",
      "Three",
      "Five",
      "Six"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "2A",
    "n": "2A",
    "number": 2,
    "version": "A",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|A",
    "ask": "Who amongst the following people is going to vacation on Saturday?",
    "statements": null,
    "o": [
      "F",
      "G",
      "E",
      "B",
      "D"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "2B",
    "n": "2B",
    "number": 2,
    "version": "B",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|B",
    "ask": "Who amongst the following people was born on Thursday?",
    "statements": null,
    "o": [
      "S",
      "O",
      "Q",
      "M",
      "P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "2C",
    "n": "2C",
    "number": 2,
    "version": "C",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|C",
    "ask": "Who amongst the following people has an exam on Saturday?",
    "statements": null,
    "o": [
      "Z",
      "U",
      "W",
      "X",
      "V"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "2D",
    "n": "2D",
    "number": 2,
    "version": "D",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|D",
    "ask": "Who is going to vacation on Saturday? (D) [Note: Q2(D) not in PDF - using direction context]",
    "statements": null,
    "o": [
      "F",
      "G",
      "E",
      "B",
      "D"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "3A",
    "n": "3A",
    "number": 3,
    "version": "A",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|A",
    "ask": "A is going to vacation on __.",
    "statements": null,
    "o": [
      "Thursday",
      "Friday",
      "Sunday",
      "Tuesday",
      "Wednesday"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "3B",
    "n": "3B",
    "number": 3,
    "version": "B",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|B",
    "ask": "O was born on __.",
    "statements": null,
    "o": [
      "Sunday",
      "Friday",
      "Thursday",
      "Tuesday",
      "Wednesday"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "3C",
    "n": "3C",
    "number": 3,
    "version": "C",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|C",
    "ask": "Z has an exam on __.",
    "statements": null,
    "o": [
      "Sunday",
      "Friday",
      "Thursday",
      "Tuesday",
      "Wednesday"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "3D",
    "n": "3D",
    "number": 3,
    "version": "D",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|D",
    "ask": "H is taking class on __.",
    "statements": null,
    "o": [
      "Sunday",
      "Friday",
      "Thursday",
      "Monday",
      "Wednesday"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "4A",
    "n": "4A",
    "number": 4,
    "version": "A",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|A",
    "ask": "How many people are going to vacation between F and B?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "Four",
      "None",
      "One"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "4B",
    "n": "4B",
    "number": 4,
    "version": "B",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|B",
    "ask": "How many people were born between Q and R?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "One",
      "None",
      "Four"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "4C",
    "n": "4C",
    "number": 4,
    "version": "C",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|C",
    "ask": "How many people have an exam between Z and V?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "One",
      "None",
      "Four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "4D",
    "n": "4D",
    "number": 4,
    "version": "D",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|D",
    "ask": "How many people are taking classes between I and F?",
    "statements": null,
    "o": [
      "Three",
      "Two",
      "One",
      "None",
      "Four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "5A",
    "n": "5A",
    "number": 5,
    "version": "A",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|A",
    "ask": "Four of the following five pairs are alike in a certain way and hence form a group. Which of the following one does not belong to that group?",
    "statements": null,
    "o": [
      "C-E",
      "D-B",
      "G-A",
      "F-D",
      "B-F"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "5B",
    "n": "5B",
    "number": 5,
    "version": "B",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|B",
    "ask": "Four of the following five pairs are alike in a certain way and hence form a group. Which of the following one does not belong to that group?",
    "statements": null,
    "o": [
      "R-P",
      "O-M",
      "N-M",
      "O-R",
      "P-O"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "5C",
    "n": "5C",
    "number": 5,
    "version": "C",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|C",
    "ask": "Four of the following five pairs are alike in a certain way and hence form a group. Which of the following one does not belong to that group?",
    "statements": null,
    "o": [
      "U-X",
      "Z-V",
      "Y-T",
      "W-X",
      "T-V"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "5D",
    "n": "5D",
    "number": 5,
    "version": "D",
    "directionLabel": "Direction (1-5)",
    "directionHeading": "Direction (1-5): Study the following information carefully and answer the given questions.",
    "passageKey": "1-5|D",
    "ask": "Four of the following five pairs are alike in a certain way and hence form a group. Which of the following one does not belong to that group?",
    "statements": null,
    "o": [
      "G-E",
      "H-J",
      "F-G",
      "E-I",
      "D-J"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "6A",
    "n": "6A",
    "number": 6,
    "version": "A",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|A",
    "ask": "Who amongst the following person qualified the exam in August month?",
    "statements": null,
    "o": [
      "B",
      "L",
      "E",
      "S",
      "A"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "6B",
    "n": "6B",
    "number": 6,
    "version": "B",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|B",
    "ask": "Who amongst the following person was born in October month?",
    "statements": null,
    "o": [
      "N",
      "O",
      "S",
      "Q",
      "P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "6C",
    "n": "6C",
    "number": 6,
    "version": "C",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|C",
    "ask": "Who amongst the following person graduated in December month?",
    "statements": null,
    "o": [
      "Z",
      "X",
      "B",
      "A",
      "Y"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "6D",
    "n": "6D",
    "number": 6,
    "version": "D",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|D",
    "ask": "Who amongst the following person was born in July month?",
    "statements": null,
    "o": [
      "O",
      "P",
      "M",
      "K",
      "L"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "7A",
    "n": "7A",
    "number": 7,
    "version": "A",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|A",
    "ask": "How many people qualified the exam between N and A as per the given arrangement?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "7B",
    "n": "7B",
    "number": 7,
    "version": "B",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|B",
    "ask": "How many people were born between S and P as per the given arrangement?",
    "statements": null,
    "o": [
      "Three",
      "Two",
      "One",
      "Four",
      "Five"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "7C",
    "n": "7C",
    "number": 7,
    "version": "C",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|C",
    "ask": "How many people graduated between C and D as per the given arrangement?",
    "statements": null,
    "o": [
      "Three",
      "Five",
      "One",
      "Four",
      "Two"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "7D",
    "n": "7D",
    "number": 7,
    "version": "D",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|D",
    "ask": "How many people were born between N and M as per the given arrangement?",
    "statements": null,
    "o": [
      "Three",
      "Two",
      "One",
      "Four",
      "Five"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "8A",
    "n": "8A",
    "number": 8,
    "version": "A",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|A",
    "ask": "As many people qualified the exam before E as after __.",
    "statements": null,
    "o": [
      "S",
      "L",
      "H",
      "B",
      "A"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "8B",
    "n": "8B",
    "number": 8,
    "version": "B",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|B",
    "ask": "As many people were born before T as after __.",
    "statements": null,
    "o": [
      "Q",
      "R",
      "S",
      "P",
      "N"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "8C",
    "n": "8C",
    "number": 8,
    "version": "C",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|C",
    "ask": "As many people were born after D as before __.",
    "statements": null,
    "o": [
      "A",
      "B",
      "Z",
      "C",
      "X"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "8D",
    "n": "8D",
    "number": 8,
    "version": "D",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|D",
    "ask": "As many people were born before O as after __.",
    "statements": null,
    "o": [
      "P",
      "Q",
      "M",
      "N",
      "L"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "9A",
    "n": "9A",
    "number": 9,
    "version": "A",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|A",
    "ask": "Four of the following five are alike in a certain way based on their arrangement and hence form a group, which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "H-N",
      "B-A",
      "N-B",
      "L-B",
      "E-L"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "9B",
    "n": "9B",
    "number": 9,
    "version": "B",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|B",
    "ask": "[9(B)] Which of the following statement is correct?",
    "statements": null,
    "o": [
      "R was born in a month having only 30 days",
      "Only two people were born between P and O",
      "T was born after P",
      "N was born in July",
      "Both statements 1 and 3 are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "9C",
    "n": "9C",
    "number": 9,
    "version": "C",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|C",
    "ask": "Four of the following five are alike in a certain way based on their arrangement and hence form a group, which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "D-B",
      "Z-A",
      "X-B",
      "Y-X",
      "Z-X"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "9D",
    "n": "9D",
    "number": 9,
    "version": "D",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|D",
    "ask": "Four of the following five are alike in a certain way based on their arrangement and hence form a group, which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "K-Q",
      "N-P",
      "O-M",
      "L-N",
      "K-N"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "10A",
    "n": "10A",
    "number": 10,
    "version": "A",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|A",
    "ask": "Which of the following statement is correct as per the given arrangement?",
    "statements": null,
    "o": [
      "L and S qualified in a month having 30 days",
      "Only two people qualified between H and B",
      "H is qualified after N",
      "As many people qualified before N as after B",
      "None of these"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "10B",
    "n": "10B",
    "number": 10,
    "version": "B",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|B",
    "ask": "Which of the following statement is correct as per the given arrangement?",
    "statements": null,
    "o": [
      "R was born in the month having only 30 days",
      "Only two people were born between P and O",
      "T was born after P",
      "N was born in July",
      "Both statements 1 and 3 are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "10C",
    "n": "10C",
    "number": 10,
    "version": "C",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|C",
    "ask": "Which of the following statement is correct as per the given arrangement?",
    "statements": null,
    "o": [
      "C was born in a month having only 30 days",
      "Only two people were born between Y and Z",
      "Z was born after D",
      "X graduated in September",
      "None of these"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "10D",
    "n": "10D",
    "number": 10,
    "version": "D",
    "directionLabel": "Direction (6-10)",
    "directionHeading": "Direction (6-10): Study the given information carefully and answer the given questions:",
    "passageKey": "6-10|D",
    "ask": "Which of the following statement is correct as per the given arrangement?",
    "statements": null,
    "o": [
      "M was born in a month having 31 days",
      "Only three people were born between P and O",
      "P was born after K",
      "Q was born in September",
      "None of these"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "11A",
    "n": "11A",
    "number": 11,
    "version": "A",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|A",
    "ask": "How many people were graduated between C and E?",
    "statements": null,
    "o": [
      "None",
      "More than three",
      "One",
      "Two",
      "Three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "11B",
    "n": "11B",
    "number": 11,
    "version": "B",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|B",
    "ask": "How many people were born between M and H?",
    "statements": null,
    "o": [
      "None",
      "More than three",
      "One",
      "Two",
      "Three"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "11C",
    "n": "11C",
    "number": 11,
    "version": "C",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|C",
    "ask": "How many people were graduated between Y and U?",
    "statements": null,
    "o": [
      "Two",
      "More than three",
      "One",
      "None",
      "Three"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "11D",
    "n": "11D",
    "number": 11,
    "version": "D",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|D",
    "ask": "How many people are going to vacation between U and P?",
    "statements": null,
    "o": [
      "None",
      "More than three",
      "One",
      "Three",
      "Two"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "12A",
    "n": "12A",
    "number": 12,
    "version": "A",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|A",
    "ask": "B was graduated on __.",
    "statements": null,
    "o": [
      "26th May",
      "26th April",
      "26th March",
      "9th April",
      "9th May"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "12B",
    "n": "12B",
    "number": 12,
    "version": "B",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|B",
    "ask": "O was born on __.",
    "statements": null,
    "o": [
      "15th June",
      "8th May",
      "15th July",
      "8th April",
      "8th June"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "12C",
    "n": "12C",
    "number": 12,
    "version": "C",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|C",
    "ask": "V was graduated on __.",
    "statements": null,
    "o": [
      "25th October",
      "12th December",
      "25th November",
      "12th September",
      "25th December"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "12D",
    "n": "12D",
    "number": 12,
    "version": "D",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|D",
    "ask": "W is going to vacation on __.",
    "statements": null,
    "o": [
      "4th May",
      "21st June",
      "4th March",
      "4th April",
      "21st April"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "13A",
    "n": "13A",
    "number": 13,
    "version": "A",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|A",
    "ask": "Who was graduated immediately after F?",
    "statements": null,
    "o": [
      "D",
      "C",
      "E",
      "A",
      "B"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "13B",
    "n": "13B",
    "number": 13,
    "version": "B",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|B",
    "ask": "Who was born immediately before N?",
    "statements": null,
    "o": [
      "L",
      "H",
      "K",
      "I",
      "J"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "13C",
    "n": "13C",
    "number": 13,
    "version": "C",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|C",
    "ask": "Who was graduated immediately before U?",
    "statements": null,
    "o": [
      "W",
      "Z",
      "T",
      "S",
      "V"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "13D",
    "n": "13D",
    "number": 13,
    "version": "D",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|D",
    "ask": "Who is going to vacation immediately after Q?",
    "statements": null,
    "o": [
      "P",
      "W",
      "S",
      "V",
      "T"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "14A",
    "n": "14A",
    "number": 14,
    "version": "A",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|A",
    "ask": "Four of the following five are alike in a certain way based on the dates on which they graduated and thus form a group. Identify the one which does not belong to the group.",
    "statements": null,
    "o": [
      "A",
      "C",
      "D",
      "F",
      "H"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "14B",
    "n": "14B",
    "number": 14,
    "version": "B",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|B",
    "ask": "Four of the following five are alike in a certain way based on the dates on which they were born and thus form a group. Identify the one which does not belong to the group.",
    "statements": null,
    "o": [
      "N",
      "K",
      "L",
      "J",
      "H"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "14C",
    "n": "14C",
    "number": 14,
    "version": "C",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|C",
    "ask": "Four of the following five are alike in a certain way based on the dates on which they graduated and thus form a group. Identify the one which does not belong to the group.",
    "statements": null,
    "o": [
      "U",
      "Z",
      "X",
      "S",
      "V"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "14D",
    "n": "14D",
    "number": 14,
    "version": "D",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|D",
    "ask": "Four of the following five are alike in a certain way based on the dates and thus form a group. Identify the one which does not belong to the group.",
    "statements": null,
    "o": [
      "V",
      "S",
      "U",
      "P",
      "R"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "15A",
    "n": "15A",
    "number": 15,
    "version": "A",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|A",
    "ask": "As many people were graduated before E as after ___.",
    "statements": null,
    "o": [
      "D",
      "H",
      "A",
      "G",
      "B"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "15B",
    "n": "15B",
    "number": 15,
    "version": "B",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|B",
    "ask": "As many people were born before L as after ___.",
    "statements": null,
    "o": [
      "M",
      "J",
      "N",
      "K",
      "H"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "15C",
    "n": "15C",
    "number": 15,
    "version": "C",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|C",
    "ask": "As many people were graduated before U as after ___.",
    "statements": null,
    "o": [
      "V",
      "Y",
      "T",
      "S",
      "W"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "15D",
    "n": "15D",
    "number": 15,
    "version": "D",
    "directionLabel": "Direction (11-15)",
    "directionHeading": "Direction (11-15): Study the following information carefully and answer the given questions.",
    "passageKey": "11-15|D",
    "ask": "As many people are going to vacation before T as after __.",
    "statements": null,
    "o": [
      "P",
      "U",
      "R",
      "S",
      "Q"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "16A",
    "n": "16A",
    "number": 16,
    "version": "A",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|A",
    "ask": "S was born in which of the following years?",
    "statements": null,
    "o": [
      "1999",
      "1992",
      "2003",
      "1987",
      "2008"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "16B",
    "n": "16B",
    "number": 16,
    "version": "B",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|B",
    "ask": "F graduated in which of the following year?",
    "statements": null,
    "o": [
      "1983",
      "1999",
      "2004",
      "1985",
      "2009"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "16C",
    "n": "16C",
    "number": 16,
    "version": "C",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|C",
    "ask": "W was born in which of the following year?",
    "statements": null,
    "o": [
      "1989",
      "1997",
      "2012",
      "1985",
      "2005"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "16D",
    "n": "16D",
    "number": 16,
    "version": "D",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|D",
    "ask": "M had joined the company in which of the following year?",
    "statements": null,
    "o": [
      "1998",
      "1988",
      "2009",
      "1984",
      "2004"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "17A",
    "n": "17A",
    "number": 17,
    "version": "A",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|A",
    "ask": "How many people were born between T and Q?",
    "statements": null,
    "o": [
      "One",
      "None",
      "Three",
      "Two",
      "More than three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "17B",
    "n": "17B",
    "number": 17,
    "version": "B",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|B",
    "ask": "How many people graduated between D and C?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "None",
      "More than three"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "17C",
    "n": "17C",
    "number": 17,
    "version": "C",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|C",
    "ask": "How many people were born between X and Z?",
    "statements": null,
    "o": [
      "Three",
      "None",
      "One",
      "Two",
      "More than three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "17D",
    "n": "17D",
    "number": 17,
    "version": "D",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|D",
    "ask": "How many people had joined the company between I and H? [Note: Q17(D) refers to Q21(B) in PDF]",
    "statements": null,
    "o": [
      "Three",
      "None",
      "One",
      "Two",
      "More than three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "18A",
    "n": "18A",
    "number": 18,
    "version": "A",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|A",
    "ask": "Who amongst the following people was born in 1995?",
    "statements": null,
    "o": [
      "N",
      "R",
      "P",
      "S",
      "Q"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "18B",
    "n": "18B",
    "number": 18,
    "version": "B",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|B",
    "ask": "Who amongst the following people graduated in 1996?",
    "statements": null,
    "o": [
      "A",
      "B",
      "C",
      "D",
      "G"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "18C",
    "n": "18C",
    "number": 18,
    "version": "C",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|C",
    "ask": "Who amongst the following people was born in 2005?",
    "statements": null,
    "o": [
      "Y",
      "U",
      "Z",
      "V",
      "X"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "18D",
    "n": "18D",
    "number": 18,
    "version": "D",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|D",
    "ask": "Who amongst the following people had joined the company in 1994?",
    "statements": null,
    "o": [
      "K",
      "H",
      "G",
      "L",
      "I"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "19A",
    "n": "19A",
    "number": 19,
    "version": "A",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|A",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The age difference between N and R is 7 years",
      "Only one person was born between O and P",
      "T is older than O",
      "Both 1 and 2 are true",
      "None is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "19B",
    "n": "19B",
    "number": 19,
    "version": "B",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|B",
    "ask": "Which of the following statement is TRUE?",
    "statements": null,
    "o": [
      "The age difference between A and C is 9 years",
      "Only one person graduated between D and F",
      "C is older than A",
      "Both 1 and 2 are true",
      "None is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "19C",
    "n": "19C",
    "number": 19,
    "version": "C",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|C",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The age difference between T and V is 11 years",
      "Only one person was born between W and U",
      "T is older than Y",
      "Both 1 and 2 are true",
      "All the statements are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "19D",
    "n": "19D",
    "number": 19,
    "version": "D",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|D",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The age difference between M and G is more than 9 years",
      "Only three people had joined between J and K",
      "L is younger than J",
      "Both 2 and 3 are true",
      "None is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "20A",
    "n": "20A",
    "number": 20,
    "version": "A",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|A",
    "ask": "Four of the following five are alike in a certain way and hence form a group. Which one doesn't belong to that group?",
    "statements": null,
    "o": [
      "1985-T",
      "2003-O",
      "1992-P",
      "1995-S",
      "1987-N"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "20B",
    "n": "20B",
    "number": 20,
    "version": "B",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|B",
    "ask": "Four of the following five are alike in a certain way and hence form a group. Which one doesn't belong to that group?",
    "statements": null,
    "o": [
      "1983-A",
      "1999-B",
      "2004-C",
      "1985-D",
      "2009-G"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "20C",
    "n": "20C",
    "number": 20,
    "version": "C",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|C",
    "ask": "Four of the following five are alike in a certain way and hence form a group. Which one doesn't belong to that group?",
    "statements": null,
    "o": [
      "2005-X",
      "1989-T",
      "1997-V",
      "1981-Y",
      "1994-W"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "20D",
    "n": "20D",
    "number": 20,
    "version": "D",
    "directionLabel": "Direction (16-20)",
    "directionHeading": "Direction (16-20): Study the following information carefully and answer the given questions.",
    "passageKey": "16-20|D",
    "ask": "Four of the following five are alike in a certain way and hence form a group. Which one doesn't belong to that group?",
    "statements": null,
    "o": [
      "1984-H",
      "2004-I",
      "1998-L",
      "1991-J",
      "1994-K"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "21A",
    "n": "21A",
    "number": 21,
    "version": "A",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|A",
    "ask": "Who amongst the following persons is just junior to P?",
    "statements": null,
    "o": [
      "V",
      "T",
      "R",
      "S",
      "Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "21B",
    "n": "21B",
    "number": 21,
    "version": "B",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|B",
    "ask": "Who amongst the following is just senior to E?",
    "statements": null,
    "o": [
      "B",
      "A",
      "C",
      "D",
      "G"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "21C",
    "n": "21C",
    "number": 21,
    "version": "C",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|C",
    "ask": "Who amongst the following is just junior to N?",
    "statements": null,
    "o": [
      "M",
      "L",
      "Q",
      "R",
      "P"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "21D",
    "n": "21D",
    "number": 21,
    "version": "D",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|D",
    "ask": "Who amongst the following is just junior to X?",
    "statements": null,
    "o": [
      "Y",
      "T",
      "W",
      "V",
      "U"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "22A",
    "n": "22A",
    "number": 22,
    "version": "A",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|A",
    "ask": "Which of the following statement/s is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Only II and III",
      "Only I and II",
      "Only I",
      "Only I and III",
      "All are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "22B",
    "n": "22B",
    "number": 22,
    "version": "B",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|B",
    "ask": "Which of the following statements is/are TRUE?",
    "statements": null,
    "o": [
      "Only I and II",
      "Only I and III",
      "Only II",
      "Only II and III",
      "All are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "22C",
    "n": "22C",
    "number": 22,
    "version": "C",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|C",
    "ask": "Which of the following statements is/are TRUE?",
    "statements": null,
    "o": [
      "Only I and II",
      "Only I and III",
      "Only II",
      "Only II and III",
      "All are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "22D",
    "n": "22D",
    "number": 22,
    "version": "D",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|D",
    "ask": "Which of the following statements is/are TRUE?",
    "statements": null,
    "o": [
      "Only I and II",
      "Only III",
      "Only I",
      "Only II and III",
      "All are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "23A",
    "n": "23A",
    "number": 23,
    "version": "A",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|A",
    "ask": "The number of posts between the posts on which W and S work is one less than the number of posts junior than the post on which ___ works.",
    "statements": null,
    "o": [
      "V",
      "T",
      "R",
      "S",
      "Q"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "23B",
    "n": "23B",
    "number": 23,
    "version": "B",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|B",
    "ask": "The number of posts between the posts on which A and G work is one less than the number of posts senior to the post on which ___ works.",
    "statements": null,
    "o": [
      "E",
      "F",
      "A",
      "H",
      "B"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "23C",
    "n": "23C",
    "number": 23,
    "version": "C",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|C",
    "ask": "The number of posts between the posts on which O and Q work is one more than the number of posts junior to the post on which ___ works.",
    "statements": null,
    "o": [
      "R",
      "N",
      "L",
      "M",
      "Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "23D",
    "n": "23D",
    "number": 23,
    "version": "D",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|D",
    "ask": "The number of posts between the posts on which V and Z work is one more than the number of posts senior to the post on which ___ works.",
    "statements": null,
    "o": [
      "Y",
      "T",
      "Z",
      "S",
      "X"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "24A",
    "n": "24A",
    "number": 24,
    "version": "A",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|A",
    "ask": "Q works as the __.",
    "statements": null,
    "o": [
      "MG",
      "AM",
      "PO",
      "SS",
      "CL"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "24B",
    "n": "24B",
    "number": 24,
    "version": "B",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|B",
    "ask": "E works as the __.",
    "statements": null,
    "o": [
      "Assistant Chief",
      "Inspector",
      "Agent",
      "Deputy Superintendent",
      "Commissioner"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "24C",
    "n": "24C",
    "number": 24,
    "version": "C",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|C",
    "ask": "N works as the __.",
    "statements": null,
    "o": [
      "Manager",
      "Chief General Manager",
      "Clerk",
      "DGM",
      "AM"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "24D",
    "n": "24D",
    "number": 24,
    "version": "D",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|D",
    "ask": "X works as the __.",
    "statements": null,
    "o": [
      "Librarian",
      "Teacher",
      "Assistant Teacher",
      "Senior Teacher",
      "Director"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "25A",
    "n": "25A",
    "number": 25,
    "version": "A",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|A",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "W-SS",
      "V-MG",
      "S-PO",
      "T-CL",
      "U-AM"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "25B",
    "n": "25B",
    "number": 25,
    "version": "B",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|B",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one does not belong to the group?",
    "statements": null,
    "o": [
      "B-F",
      "H-E",
      "A-G",
      "D-C",
      "E-A"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "25C",
    "n": "25C",
    "number": 25,
    "version": "C",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|C",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one does not belong to the group?",
    "statements": null,
    "o": [
      "Q-MG",
      "R-ED",
      "P-Clerk",
      "N-DGM",
      "O-CEO"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "25D",
    "n": "25D",
    "number": 25,
    "version": "D",
    "directionLabel": "Direction (21-25)",
    "directionHeading": "Direction (21-25): Study the following information carefully and answer the given questions.",
    "passageKey": "21-25|D",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one does not belong to the group?",
    "statements": null,
    "o": [
      "W-Z",
      "Y-X",
      "S-W",
      "U-V",
      "X-Z"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "26A",
    "n": "26A",
    "number": 26,
    "version": "A",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|A",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "CB",
      "HD",
      "AC",
      "FG",
      "BE"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "26B",
    "n": "26B",
    "number": 26,
    "version": "B",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|B",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "TQ",
      "SR",
      "UV",
      "WS",
      "VS"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "26C",
    "n": "26C",
    "number": 26,
    "version": "C",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|C",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "VT",
      "US",
      "WZ",
      "SX",
      "TS"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "26D",
    "n": "26D",
    "number": 26,
    "version": "D",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|D",
    "ask": "Four of the following five are alike in a certain way based on the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "HB",
      "DF",
      "CG",
      "HE",
      "AB"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "27A",
    "n": "27A",
    "number": 27,
    "version": "A",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|A",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "B doesn't live in Chennai",
      "None of the given statements is true",
      "Only two people live in Delhi",
      "As many people live with E as with A",
      "G lives with E"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "27B",
    "n": "27B",
    "number": 27,
    "version": "B",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|B",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Q works with P",
      "None of the given statements is true",
      "Only two people work in Finance",
      "Both V and R work in same department",
      "T works in HR"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "27C",
    "n": "27C",
    "number": 27,
    "version": "C",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|C",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Z studies with V",
      "None of the given statements is true",
      "Only two people study in SRK",
      "Both X and T study in same university",
      "Y studies in KLU"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "27D",
    "n": "27D",
    "number": 27,
    "version": "D",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|D",
    "ask": "Which of the following statements is TRUE as per the given arrangements?",
    "statements": null,
    "o": [
      "G does not work with C",
      "None of the given statements is true",
      "Only three people work in Marketing",
      "Both D and B work in same department",
      "C works in Finance"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "28A",
    "n": "28A",
    "number": 28,
    "version": "A",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|A",
    "ask": "Who amongst the following persons live in Mumbai?",
    "statements": null,
    "o": [
      "C",
      "D",
      "G",
      "H",
      "A"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "28B",
    "n": "28B",
    "number": 28,
    "version": "B",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|B",
    "ask": "Who amongst the following people work in HR?",
    "statements": null,
    "o": [
      "Q",
      "T",
      "S",
      "P",
      "V"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "28C",
    "n": "28C",
    "number": 28,
    "version": "C",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|C",
    "ask": "Who amongst the following people study in KLU?",
    "statements": null,
    "o": [
      "Z",
      "T",
      "S",
      "X",
      "Y"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "28D",
    "n": "28D",
    "number": 28,
    "version": "D",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|D",
    "ask": "Who amongst the following people work in Finance?",
    "statements": null,
    "o": [
      "A",
      "B",
      "D",
      "H",
      "G"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "29A",
    "n": "29A",
    "number": 29,
    "version": "A",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|A",
    "ask": "F lives in __ with __.",
    "statements": null,
    "o": [
      "Mumbai; A",
      "Chennai; G",
      "Delhi; C",
      "Delhi; B",
      "Chennai; E"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "29B",
    "n": "29B",
    "number": 29,
    "version": "B",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|B",
    "ask": "P works in __ with __.",
    "statements": null,
    "o": [
      "Finance; U",
      "HR; Q",
      "Technical; Q",
      "HR; V",
      "Finance; R"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "29C",
    "n": "29C",
    "number": 29,
    "version": "C",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|C",
    "ask": "Z studies in __ with ___.",
    "statements": null,
    "o": [
      "KLU; U",
      "ANU; V",
      "SRK; T",
      "ANU; S",
      "KLU; Y"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "29D",
    "n": "29D",
    "number": 29,
    "version": "D",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|D",
    "ask": "B works in __ with __.",
    "statements": null,
    "o": [
      "Finance; C",
      "HR; G",
      "Marketing; E",
      "HR; F",
      "Marketing; A"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "30A",
    "n": "30A",
    "number": 30,
    "version": "A",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|A",
    "ask": "Who lives with G?",
    "statements": null,
    "o": [
      "H",
      "D",
      "C",
      "A",
      "E"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "30B",
    "n": "30B",
    "number": 30,
    "version": "B",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|B",
    "ask": "Who works with Q?",
    "statements": null,
    "o": [
      "U",
      "T",
      "S",
      "R",
      "W"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "30C",
    "n": "30C",
    "number": 30,
    "version": "C",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|C",
    "ask": "Who is studying with X?",
    "statements": null,
    "o": [
      "W",
      "U",
      "S",
      "T",
      "Z"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "30D",
    "n": "30D",
    "number": 30,
    "version": "D",
    "directionLabel": "Direction (26-30)",
    "directionHeading": "Direction (26-30): Study the following information carefully and answer the given questions.",
    "passageKey": "26-30|D",
    "ask": "Who works with D?",
    "statements": null,
    "o": [
      "A",
      "B",
      "C",
      "F",
      "E"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "31A",
    "n": "31A",
    "number": 31,
    "version": "A",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|A",
    "ask": "Who amongst the following persons bought a thing immediately after U?",
    "statements": null,
    "o": [
      "P",
      "T",
      "Q",
      "V",
      "S"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "31B",
    "n": "31B",
    "number": 31,
    "version": "B",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|B",
    "ask": "Who amongst the following person bought a thing immediately after F?",
    "statements": null,
    "o": [
      "B",
      "A",
      "E",
      "C",
      "D"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "31C",
    "n": "31C",
    "number": 31,
    "version": "C",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|C",
    "ask": "Who amongst the following person bought a thing immediately before Z?",
    "statements": null,
    "o": [
      "W",
      "X",
      "T",
      "Y",
      "U"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "31D",
    "n": "31D",
    "number": 31,
    "version": "D",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|D",
    "ask": "Who amongst the following person bought a thing immediately before M?",
    "statements": null,
    "o": [
      "P",
      "K",
      "L",
      "Q",
      "N"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "32A",
    "n": "32A",
    "number": 32,
    "version": "A",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|A",
    "ask": "How many people bought a thing between S and P?",
    "statements": null,
    "o": [
      "One",
      "Three",
      "Four",
      "Two",
      "More than four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "32B",
    "n": "32B",
    "number": 32,
    "version": "B",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|B",
    "ask": "How many people bought a thing between D and B?",
    "statements": null,
    "o": [
      "One",
      "Three",
      "Four",
      "Two",
      "More than four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "32C",
    "n": "32C",
    "number": 32,
    "version": "C",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|C",
    "ask": "How many people bought a thing between V and W?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "Four",
      "One",
      "More than four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "32D",
    "n": "32D",
    "number": 32,
    "version": "D",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|D",
    "ask": "How many people bought a thing between Q and P?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "Four",
      "One",
      "More than four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "33A",
    "n": "33A",
    "number": 33,
    "version": "A",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|A",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "V-T",
      "U-Q",
      "P-S",
      "T-R",
      "U-V"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "33B",
    "n": "33B",
    "number": 33,
    "version": "B",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "G-A",
      "F-B",
      "C-E",
      "D-C",
      "A-E"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "33C",
    "n": "33C",
    "number": 33,
    "version": "C",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "Y-T",
      "Z-X",
      "U-Y",
      "V-T",
      "W-Z"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "33D",
    "n": "33D",
    "number": 33,
    "version": "D",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|D",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "L-Q",
      "N-P",
      "K-M",
      "Q-O",
      "M-Q"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "34A",
    "n": "34A",
    "number": 34,
    "version": "A",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|A",
    "ask": "Which of the following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I",
      "Both I and III",
      "Only III",
      "Both I and II",
      "All are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "34B",
    "n": "34B",
    "number": 34,
    "version": "B",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|B",
    "ask": "Which of the following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I",
      "Both I and III",
      "Only II",
      "Both I and II",
      "All are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "34C",
    "n": "34C",
    "number": 34,
    "version": "C",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|C",
    "ask": "Which of the following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I",
      "Both I and III",
      "Only II",
      "Both I and II",
      "All are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "34D",
    "n": "34D",
    "number": 34,
    "version": "D",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|D",
    "ask": "Which of the following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I",
      "Both I and III",
      "Only III",
      "Both II and III",
      "All are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "35A",
    "n": "35A",
    "number": 35,
    "version": "A",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|A",
    "ask": "As many people bought a thing before V as after __.",
    "statements": null,
    "o": [
      "S",
      "T",
      "Q",
      "R",
      "U"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "35B",
    "n": "35B",
    "number": 35,
    "version": "B",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|B",
    "ask": "As many people bought a thing before A as after __.",
    "statements": null,
    "o": [
      "E",
      "C",
      "B",
      "D",
      "G"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "35C",
    "n": "35C",
    "number": 35,
    "version": "C",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|C",
    "ask": "As many people bought a thing before Y as after __.",
    "statements": null,
    "o": [
      "T",
      "X",
      "V",
      "U",
      "Z"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "35D",
    "n": "35D",
    "number": 35,
    "version": "D",
    "directionLabel": "Direction (31-35)",
    "directionHeading": "Direction (31-35): Study the given information carefully to answer the question:",
    "passageKey": "31-35|D",
    "ask": "As many people bought a thing before L as after __.",
    "statements": null,
    "o": [
      "P",
      "O",
      "N",
      "K",
      "Q"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "36A",
    "n": "36A",
    "number": 36,
    "version": "A",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|A",
    "ask": "Who amongst the following person lives on second floor?",
    "statements": null,
    "o": [
      "B",
      "E",
      "D",
      "C",
      "G"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "36B",
    "n": "36B",
    "number": 36,
    "version": "B",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|B",
    "ask": "Who amongst the following person lives on top-most floor?",
    "statements": null,
    "o": [
      "L",
      "O",
      "P",
      "K",
      "J"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "36C",
    "n": "36C",
    "number": 36,
    "version": "C",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|C",
    "ask": "Who amongst the following person lives on third floor?",
    "statements": null,
    "o": [
      "Q",
      "V",
      "P",
      "R",
      "U"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "36D",
    "n": "36D",
    "number": 36,
    "version": "D",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|D",
    "ask": "Who amongst the following person lives on fourth floor?",
    "statements": null,
    "o": [
      "L",
      "F",
      "I",
      "G",
      "K"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "37A",
    "n": "37A",
    "number": 37,
    "version": "A",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|A",
    "ask": "How many people live between A and C?",
    "statements": null,
    "o": [
      "Three",
      "Four",
      "Two",
      "One",
      "More than four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "37B",
    "n": "37B",
    "number": 37,
    "version": "B",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|B",
    "ask": "How many people live between P and M?",
    "statements": null,
    "o": [
      "Three",
      "No one",
      "One",
      "Two",
      "Four"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "37C",
    "n": "37C",
    "number": 37,
    "version": "C",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|C",
    "ask": "How many people live between S and T?",
    "statements": null,
    "o": [
      "One",
      "Four",
      "Two",
      "Three",
      "More than four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "37D",
    "n": "37D",
    "number": 37,
    "version": "D",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|D",
    "ask": "As many people live between G and F as between ___ and ___.",
    "statements": null,
    "o": [
      "G, K",
      "F, H",
      "J, L",
      "H, J",
      "K, L"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "38A",
    "n": "38A",
    "number": 38,
    "version": "A",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|A",
    "ask": "Which of the following statements is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "B lives on an odd numbered floor",
      "Only one floor is between C and B",
      "A lives above D",
      "E lives immediately below F",
      "All the statements are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "38B",
    "n": "38B",
    "number": 38,
    "version": "B",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "KP",
      "JO",
      "OM",
      "PL",
      "NL"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "38C",
    "n": "38C",
    "number": 38,
    "version": "C",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "U",
      "Q",
      "S",
      "T",
      "P"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "38D",
    "n": "38D",
    "number": 38,
    "version": "D",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|D",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "JL",
      "KH",
      "FK",
      "LI",
      "IH"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "39A",
    "n": "39A",
    "number": 39,
    "version": "A",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|A",
    "ask": "Which of the following statements is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "B lives on an odd numbered floor",
      "Only one floor is between C and B",
      "A lives above D",
      "E lives immediately below F",
      "All the statements are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "39B",
    "n": "39B",
    "number": 39,
    "version": "B",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|B",
    "ask": "Which of the following statement(s) is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "O lives on an even numbered floor",
      "Only two floors are between J and M",
      "J lives below M",
      "Both 1 and 2 are true",
      "None is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "39C",
    "n": "39C",
    "number": 39,
    "version": "C",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|C",
    "ask": "Which of the following statement(s) is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only one person lives between R and S",
      "T and P live on immediate floors",
      "V lives above U",
      "Q lives immediately below V",
      "All the statements are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "39D",
    "n": "39D",
    "number": 39,
    "version": "D",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|D",
    "ask": "Which of the following statement(s) is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "F lives on an odd numbered floor",
      "K lives on second floor",
      "L lives below H",
      "Only one person lives between H and F",
      "All the statements are true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "40A",
    "n": "40A",
    "number": 40,
    "version": "A",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|A",
    "ask": "G lives on which of the following floor?",
    "statements": null,
    "o": [
      "Fifth floor",
      "Third floor",
      "Seventh floor",
      "Second floor",
      "Sixth floor"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "40B",
    "n": "40B",
    "number": 40,
    "version": "B",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|B",
    "ask": "M lives on which of the following floor?",
    "statements": null,
    "o": [
      "Seventh floor",
      "Ground floor",
      "Fifth floor",
      "Third floor",
      "Second floor"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "40C",
    "n": "40C",
    "number": 40,
    "version": "C",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|C",
    "ask": "V lives on which of the following floor?",
    "statements": null,
    "o": [
      "Second floor",
      "Fourth floor",
      "Sixth floor",
      "Third floor",
      "Fifth floor"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "40D",
    "n": "40D",
    "number": 40,
    "version": "D",
    "directionLabel": "Direction (36-40)",
    "directionHeading": "Direction (36-40): Study the given information carefully to answer the question:",
    "passageKey": "36-40|D",
    "ask": "G lives on which of the following floor?",
    "statements": null,
    "o": [
      "Second floor",
      "Fourth floor",
      "Seventh floor",
      "Third floor",
      "Fifth floor"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "41A",
    "n": "41A",
    "number": 41,
    "version": "A",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|A",
    "ask": "Who amongst the following person lives in second floor of flat Q?",
    "statements": null,
    "o": [
      "Y",
      "R",
      "W",
      "T",
      "U"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "41B",
    "n": "41B",
    "number": 41,
    "version": "B",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|B",
    "ask": "Who amongst the following person lives in second floor of flat P?",
    "statements": null,
    "o": [
      "D",
      "A",
      "F",
      "B",
      "E"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "41C",
    "n": "41C",
    "number": 41,
    "version": "C",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|C",
    "ask": "Who amongst the following person lives in first floor of flat 1?",
    "statements": null,
    "o": [
      "Y",
      "P",
      "S",
      "J",
      "N"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "41D",
    "n": "41D",
    "number": 41,
    "version": "D",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|D",
    "ask": "Who amongst the following person lives in third floor of flat P?",
    "statements": null,
    "o": [
      "V",
      "Y",
      "W",
      "X",
      "U"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "42A",
    "n": "42A",
    "number": 42,
    "version": "A",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|A",
    "ask": "Who amongst the following person lives to the west of E?",
    "statements": null,
    "o": [
      "Y",
      "T",
      "W",
      "U",
      "R"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "42B",
    "n": "42B",
    "number": 42,
    "version": "B",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|B",
    "ask": "Who amongst the following person lives to the east of B?",
    "statements": null,
    "o": [
      "E",
      "A",
      "C",
      "D",
      "F"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "42C",
    "n": "42C",
    "number": 42,
    "version": "C",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|C",
    "ask": "Who amongst the following person lives to the east of N?",
    "statements": null,
    "o": [
      "Y",
      "S",
      "V",
      "P",
      "J"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "42D",
    "n": "42D",
    "number": 42,
    "version": "D",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|D",
    "ask": "Who amongst the following person lives to the west of W?",
    "statements": null,
    "o": [
      "X",
      "U",
      "Z",
      "V",
      "No one"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "43A",
    "n": "43A",
    "number": 43,
    "version": "A",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|A",
    "ask": "U lives in which amongst the following floor and flat?",
    "statements": null,
    "o": [
      "Third floor, Flat P",
      "Second floor, Flat P",
      "First floor, Flat Q",
      "Second floor, Flat Q",
      "Third floor, Flat Q"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "43B",
    "n": "43B",
    "number": 43,
    "version": "B",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|B",
    "ask": "A lives in which amongst the following floor and flat?",
    "statements": null,
    "o": [
      "Second floor, Flat Q",
      "Second floor, Flat P",
      "First floor, Flat P",
      "First floor, Flat Q",
      "Third floor, Flat P"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "43C",
    "n": "43C",
    "number": 43,
    "version": "C",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|C",
    "ask": "S lives in which amongst the following floor and flat?",
    "statements": null,
    "o": [
      "Second floor, Flat 2",
      "Second floor, Flat 1",
      "First floor, Flat 1",
      "Third floor, Flat 2",
      "First floor, Flat 2"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "43D",
    "n": "43D",
    "number": 43,
    "version": "D",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|D",
    "ask": "Z lives in which amongst the following floor and flat?",
    "statements": null,
    "o": [
      "Second floor, Flat P",
      "Second floor, Flat Q",
      "First floor, Flat P",
      "First floor, Flat Q",
      "Third floor, Flat Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "44A",
    "n": "44A",
    "number": 44,
    "version": "A",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|A",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "T",
      "R",
      "E",
      "Y",
      "W"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "44B",
    "n": "44B",
    "number": 44,
    "version": "B",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "C",
      "A",
      "B",
      "D",
      "F"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "44C",
    "n": "44C",
    "number": 44,
    "version": "C",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "V",
      "N",
      "J",
      "P",
      "Y"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "44D",
    "n": "44D",
    "number": 44,
    "version": "D",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|D",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "Y",
      "V",
      "X",
      "U",
      "Z"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "45A",
    "n": "45A",
    "number": 45,
    "version": "A",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|A",
    "ask": "Who among the following person lives to the north-east of U?",
    "statements": null,
    "o": [
      "T",
      "U",
      "R",
      "E",
      "W"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "45B",
    "n": "45B",
    "number": 45,
    "version": "B",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|B",
    "ask": "Who among the following person lives to the south-west of A?",
    "statements": null,
    "o": [
      "B",
      "D",
      "E",
      "C",
      "F"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "45C",
    "n": "45C",
    "number": 45,
    "version": "C",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|C",
    "ask": "Who among the following person lives to the north-west of J?",
    "statements": null,
    "o": [
      "N",
      "V",
      "Y",
      "P",
      "S"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "45D",
    "n": "45D",
    "number": 45,
    "version": "D",
    "directionLabel": "Direction (41-45)",
    "directionHeading": "Direction (41-45): Study the following information carefully and answer the given questions.",
    "passageKey": "41-45|D",
    "ask": "Who among the following person lives to the south-east of W?",
    "statements": null,
    "o": [
      "Y",
      "U",
      "V",
      "Z",
      "X"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "46A",
    "n": "46A",
    "number": 46,
    "version": "A",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|A",
    "ask": "Which of the following box is kept immediately above box E?",
    "statements": null,
    "o": [
      "F",
      "A",
      "D",
      "B",
      "C"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "46B",
    "n": "46B",
    "number": 46,
    "version": "B",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|B",
    "ask": "Which of the following box is kept immediately below box P?",
    "statements": null,
    "o": [
      "T",
      "R",
      "S",
      "Q",
      "U"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "46C",
    "n": "46C",
    "number": 46,
    "version": "C",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|C",
    "ask": "Which of the following boxes is kept immediately above box M?",
    "statements": null,
    "o": [
      "L",
      "O",
      "J",
      "N",
      "K"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "46D",
    "n": "46D",
    "number": 46,
    "version": "D",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|D",
    "ask": "Which of the following boxes are kept immediately above box X?",
    "statements": null,
    "o": [
      "Y",
      "W",
      "V",
      "Z",
      "U"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "47A",
    "n": "47A",
    "number": 47,
    "version": "A",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|A",
    "ask": "How many boxes are kept above box D as per the given arrangement?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "47B",
    "n": "47B",
    "number": 47,
    "version": "B",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|B",
    "ask": "How many boxes are kept between box S and box T as per the given arrangement?",
    "statements": null,
    "o": [
      "Four",
      "Two",
      "One",
      "Three",
      "None"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "47C",
    "n": "47C",
    "number": 47,
    "version": "C",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|C",
    "ask": "How many boxes are kept below box L as per the given arrangement?",
    "statements": null,
    "o": [
      "Four",
      "Three",
      "Two",
      "One",
      "Five"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "47D",
    "n": "47D",
    "number": 47,
    "version": "D",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|D",
    "ask": "How many boxes are kept above box V as per the given arrangement?",
    "statements": null,
    "o": [
      "One",
      "Five",
      "Four",
      "Three",
      "Two"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "48A",
    "n": "48A",
    "number": 48,
    "version": "A",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|A",
    "ask": "What is the position of box B from the top of the stack?",
    "statements": null,
    "o": [
      "First",
      "Second",
      "Third",
      "Fourth",
      "Fifth"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "48B",
    "n": "48B",
    "number": 48,
    "version": "B",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|B",
    "ask": "What is the position of box R from the bottom of the stack?",
    "statements": null,
    "o": [
      "Fourth",
      "First",
      "Third",
      "Second",
      "Fifth"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "48C",
    "n": "48C",
    "number": 48,
    "version": "C",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|C",
    "ask": "What is the position of box O from the top of the stack?",
    "statements": null,
    "o": [
      "First",
      "Second",
      "Third",
      "Fourth",
      "Fifth"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "48D",
    "n": "48D",
    "number": 48,
    "version": "D",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|D",
    "ask": "What is the position of box U from the top of the stack?",
    "statements": null,
    "o": [
      "Second",
      "First",
      "Third",
      "Fifth",
      "Fourth"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "49A",
    "n": "49A",
    "number": 49,
    "version": "A",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|A",
    "ask": "Four of the following five are alike in a certain way based on their group, as per the given arrangement and hence form a group, which one of the following does not belong to that group (with respect to F)?",
    "statements": null,
    "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "49B",
    "n": "49B",
    "number": 49,
    "version": "B",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|B",
    "ask": "Four of the following five are alike in a certain way based on their group, as per the given arrangement and hence form a group, which one of the following does not belong to that group (with respect to U)?",
    "statements": null,
    "o": [
      "R",
      "S",
      "P",
      "Q",
      "T"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "49C",
    "n": "49C",
    "number": 49,
    "version": "C",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|C",
    "ask": "Four of the following five are alike in a certain way based on their group, as per the given arrangement and hence form a group, which one of the following does not belong to that group (with respect to K)?",
    "statements": null,
    "o": [
      "J",
      "L",
      "M",
      "N",
      "O"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "49D",
    "n": "49D",
    "number": 49,
    "version": "D",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|D",
    "ask": "Four of the following five are alike in a certain way based on their group, as per the given arrangement and hence form a group, which one of the following does not belong to that group (with respect to Z)?",
    "statements": null,
    "o": [
      "X",
      "V",
      "W",
      "Y",
      "U"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "50A",
    "n": "50A",
    "number": 50,
    "version": "A",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|A",
    "ask": "Which of the following statement/s is/are correct as per the given arrangement?",
    "statements": null,
    "o": [
      "Only two boxes are kept between box B and box F",
      "Only two boxes are kept below box D",
      "Box E is at the bottom",
      "Box C is at the top",
      "None is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "50B",
    "n": "50B",
    "number": 50,
    "version": "B",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|B",
    "ask": "Which of the following statement/s is/are correct as per the given arrangement?",
    "statements": null,
    "o": [
      "Only one box is kept between box R and box S",
      "Only two boxes are kept below box T",
      "Box U is kept just above box P",
      "Box R is kept at the bottom of the stack",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "50C",
    "n": "50C",
    "number": 50,
    "version": "C",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|C",
    "ask": "Which of the following statement/s is/are correct as per the given arrangement?",
    "statements": null,
    "o": [
      "Box K and box J are immediate boxes",
      "Box J is at second from top",
      "Box M is kept just below box K",
      "Box N is kept at the bottom of the stack",
      "None is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "50D",
    "n": "50D",
    "number": 50,
    "version": "D",
    "directionLabel": "Direction (46-50)",
    "directionHeading": "Direction (46-50): Study the following information carefully and answer the given questions.",
    "passageKey": "46-50|D",
    "ask": "Which of the following statement/s is/are correct as per the given arrangement?",
    "statements": null,
    "o": [
      "Only two boxes are kept between box V and box U",
      "Only two boxes are kept below box X",
      "Box Z is at the top",
      "Box U is at the bottom",
      "None is true"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "51A",
    "n": "51A",
    "number": 51,
    "version": "A",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|A",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "N was held after Punjab",
      "None of the given statements is true",
      "Only one seminar was held before P",
      "M was held in Odisha",
      "The seminar in Goa was held on Friday"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "51B",
    "n": "51B",
    "number": 51,
    "version": "B",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|B",
    "ask": "Which of the following pairs represent(s) the people who live on the same floor?",
    "statements": null,
    "o": [
      "N-P",
      "J-M",
      "L-O",
      "Only I",
      "Only II & III"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "51C",
    "n": "51C",
    "number": 51,
    "version": "C",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|C",
    "ask": "Which of the following pairs represent(s) the people who live on the same floor?",
    "statements": null,
    "o": [
      "V-U",
      "T-W",
      "R-Q",
      "Only I",
      "Only II & III"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "51D",
    "n": "51D",
    "number": 51,
    "version": "D",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|D",
    "ask": "Which of the following pairs represent(s) the people who live on the same floor?",
    "statements": null,
    "o": [
      "P-M",
      "S-Y",
      "V-K",
      "Only III",
      "Only I & II"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "52A",
    "n": "52A",
    "number": 52,
    "version": "A",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|A",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "C lives on one of the floors above F",
      "E lives on floor numbered four",
      "None of the given statements is true",
      "A lives on even numbered floor",
      "Both 1 and 2 are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "52B",
    "n": "52B",
    "number": 52,
    "version": "B",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|B",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "N lives on one of the floors above O",
      "J lives on floor numbered four",
      "M lives on an odd numbered floor",
      "Less than two people live above O",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "52C",
    "n": "52C",
    "number": 52,
    "version": "C",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|C",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "W lives on one of the floors above R",
      "T lives on floor numbered one",
      "None of the given statements is true",
      "Q lives below P",
      "Both 1 and 2 are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "52D",
    "n": "52D",
    "number": 52,
    "version": "D",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|D",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "V lives on one of the floors below F",
      "K lives on floor numbered four",
      "None of the given statements is true",
      "M lives on floor one",
      "Both 1 and 2 are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "53A",
    "n": "53A",
    "number": 53,
    "version": "A",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|A",
    "ask": "On which of the following days was M held?",
    "statements": null,
    "o": [
      "Friday",
      "Thursday",
      "Wednesday",
      "Saturday",
      "Monday"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "53B",
    "n": "53B",
    "number": 53,
    "version": "B",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|B",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "K-M",
      "Q-P",
      "N-O",
      "L-J",
      "N-Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "53C",
    "n": "53C",
    "number": 53,
    "version": "C",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|C",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "P",
      "T",
      "W",
      "R",
      "S"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "53D",
    "n": "53D",
    "number": 53,
    "version": "D",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|D",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and hence form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "V-Y",
      "F-K",
      "M-S",
      "P-K",
      "M-Y"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "54A",
    "n": "54A",
    "number": 54,
    "version": "A",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|A",
    "ask": "As many people were born between ___ and the one who likes Tagore as between T and the one who likes Orwell.",
    "statements": null,
    "o": [
      "the one who was born in June",
      "the one who likes Neruda",
      "S",
      "the one who was born in July",
      "Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "54B",
    "n": "54B",
    "number": 54,
    "version": "B",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|B",
    "ask": "Who amongst the following lives in the flat immediately above N's flat?",
    "statements": null,
    "o": [
      "M",
      "O",
      "L",
      "No one as A lives on floor one",
      "J"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "54C",
    "n": "54C",
    "number": 54,
    "version": "C",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|C",
    "ask": "Who amongst the following lives in the flat immediately below P's flat?",
    "statements": null,
    "o": [
      "S",
      "V",
      "U",
      "T",
      "W"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "54D",
    "n": "54D",
    "number": 54,
    "version": "D",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|D",
    "ask": "Who amongst the following lives in the flat immediately below Y's flat?",
    "statements": null,
    "o": [
      "F",
      "S",
      "M",
      "No one as Y lives on floor one",
      "P"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "55A",
    "n": "55A",
    "number": 55,
    "version": "A",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|A",
    "ask": "In which of the following months was the one who likes Shakespeare born?",
    "statements": null,
    "o": [
      "April",
      "June",
      "July",
      "May",
      "August"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "55B",
    "n": "55B",
    "number": 55,
    "version": "B",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|B",
    "ask": "M lives in flat ___ of floor numbered ___.",
    "statements": null,
    "o": [
      "X; four",
      "Y; three",
      "X; one",
      "Y; four",
      "X; two"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "55C",
    "n": "55C",
    "number": 55,
    "version": "C",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|C",
    "ask": "W lives in flat ___ of floor numbered ___.",
    "statements": null,
    "o": [
      "1; one",
      "2; two",
      "1; three",
      "2; three",
      "1; four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "55D",
    "n": "55D",
    "number": 55,
    "version": "D",
    "directionLabel": "Direction (51-55)",
    "directionHeading": "Direction (51-55): Study the following information and answer the given questions.",
    "passageKey": "51-55|D",
    "ask": "K lives in flat ___ of floor numbered ___.",
    "statements": null,
    "o": [
      "1; two",
      "2; two",
      "1; four",
      "2; four",
      "2; three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "56A",
    "n": "56A",
    "number": 56,
    "version": "A",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|A",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The one who likes Neruda was born in May",
      "T was born in August",
      "Q was born before S",
      "V likes Milton",
      "U was born in a month having only 30 days"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "56B",
    "n": "56B",
    "number": 56,
    "version": "B",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|B",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "U was held after Chennai",
      "None of the given statements is true",
      "Only one seminar was held before Z",
      "Z was held in Mumbai",
      "W was held in Bangalore"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "56C",
    "n": "56C",
    "number": 56,
    "version": "C",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|C",
    "ask": "Which of the following statements is NOT TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "A was held after Gulbarga",
      "Only two seminars was held after C",
      "Only one seminar was held before F",
      "E was held in Bhopal",
      "None of these"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "56D",
    "n": "56D",
    "number": 56,
    "version": "D",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|D",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The seminar in Nepal was held on Tuesday",
      "B was held before Brazil",
      "Only one seminar was held before R",
      "A was held in Russia",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "57A",
    "n": "57A",
    "number": 57,
    "version": "A",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|A",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "U-the one born in May",
      "S-the one who likes Kafka",
      "R-the one born in June",
      "V-the one who likes Orwell",
      "P-the one who likes Milton"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "57B",
    "n": "57B",
    "number": 57,
    "version": "B",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|B",
    "ask": "Which of the following was held in Bangalore?",
    "statements": null,
    "o": [
      "W",
      "The seminar held on Tuesday",
      "Z",
      "Y",
      "The seminar held on Saturday"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "57C",
    "n": "57C",
    "number": 57,
    "version": "C",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|C",
    "ask": "Which of the following was held in Vijayawada?",
    "statements": null,
    "o": [
      "A",
      "F",
      "The seminar held on Friday",
      "C",
      "The seminar held on Saturday"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "57D",
    "n": "57D",
    "number": 57,
    "version": "D",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|D",
    "ask": "Which of the following was held in Nepal?",
    "statements": null,
    "o": [
      "Q",
      "The seminar held on Monday",
      "C",
      "A",
      "The seminar held on Friday"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "58A",
    "n": "58A",
    "number": 58,
    "version": "A",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|A",
    "ask": "Who amongst the following persons likes Rumi?",
    "statements": null,
    "o": [
      "Q",
      "the one born in August",
      "the one born in March",
      "T",
      "the one born in May"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "58B",
    "n": "58B",
    "number": 58,
    "version": "B",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|B",
    "ask": "How many seminars were held between U and the seminar held in Hyderabad?",
    "statements": null,
    "o": [
      "Four",
      "One",
      "Three",
      "None",
      "Two"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "58C",
    "n": "58C",
    "number": 58,
    "version": "C",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|C",
    "ask": "How many seminars were held between A and the seminar held in Bhopal?",
    "statements": null,
    "o": [
      "Four",
      "One",
      "Three",
      "None",
      "Two"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "58D",
    "n": "58D",
    "number": 58,
    "version": "D",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|D",
    "ask": "P is related to Brazil and C is related to Russia following a certain pattern. Following the same pattern, to which of the following is A related?",
    "statements": null,
    "o": [
      "Japan",
      "Oman",
      "The seminar held on Thursday",
      "The seminar held immediately before P",
      "Brazil"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "59A",
    "n": "59A",
    "number": 59,
    "version": "A",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|A",
    "ask": "As many events were held before C as after __.",
    "statements": null,
    "o": [
      "the event held in Lucknow",
      "the event held in Surat",
      "B",
      "P",
      "Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "59B",
    "n": "59B",
    "number": 59,
    "version": "B",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|B",
    "ask": "X is related to Delhi and V is related to Hyderabad following a certain pattern. Following the same pattern, to which of the following is Z related?",
    "statements": null,
    "o": [
      "Chennai",
      "Bangalore",
      "The seminar held on Friday",
      "The seminar held immediately before X",
      "Mumbai"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "59C",
    "n": "59C",
    "number": 59,
    "version": "C",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|C",
    "ask": "F is related to Vijayawada and C is related to Bhopal following a certain pattern. Following the same pattern, to which of the following is A related?",
    "statements": null,
    "o": [
      "Pune",
      "Gulbarga",
      "The seminar held on Saturday",
      "The seminar held immediately before F",
      "Ranchi"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "59D",
    "n": "59D",
    "number": 59,
    "version": "D",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|D",
    "ask": "[Question 59(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "60A",
    "n": "60A",
    "number": 60,
    "version": "A",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|A",
    "ask": "Based on the given information, which of the following statement is true?",
    "statements": null,
    "o": [
      "None of the given statement is true",
      "Only one event was held after Kolkata",
      "Only one event held between Q and Mumbai",
      "P was held immediately before Surat",
      "Both 2 and 3 are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "60B",
    "n": "60B",
    "number": 60,
    "version": "B",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|B",
    "ask": "On which of the following days was V held?",
    "statements": null,
    "o": [
      "Friday",
      "Thursday",
      "Wednesday",
      "Saturday",
      "Monday"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "60C",
    "n": "60C",
    "number": 60,
    "version": "C",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "C-Friday",
      "F-Ranchi",
      "E-Pune",
      "D-Saturday",
      "A-Tuesday"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "60D",
    "n": "60D",
    "number": 60,
    "version": "D",
    "directionLabel": "Direction (56-60)",
    "directionHeading": "Direction (56-60): Read the given information to answer the given questions:",
    "passageKey": "56-60|D",
    "ask": "On which of the following days was A held?",
    "statements": null,
    "o": [
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Monday"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "61A",
    "n": "61A",
    "number": 61,
    "version": "A",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|A",
    "ask": "How many events were held after the event held in Delhi?",
    "statements": null,
    "o": [
      "five",
      "two",
      "one",
      "four",
      "three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "61B",
    "n": "61B",
    "number": 61,
    "version": "B",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|B",
    "ask": "As many people were born between ___ and the one who likes Mango as between E and the one who likes Grape.",
    "statements": null,
    "o": [
      "the one who was born in June",
      "the one who likes Banana",
      "the one born in July",
      "B",
      "G"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "61C",
    "n": "61C",
    "number": 61,
    "version": "C",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|C",
    "ask": "How many people were born between N and one who likes Maroon?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "More than three",
      "Two",
      "None"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "61D",
    "n": "61D",
    "number": 61,
    "version": "D",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|D",
    "ask": "As many people were born between ___ and the one who likes South Africa as between Y and the one who likes Australia.",
    "statements": null,
    "o": [
      "the one born in July",
      "the one who likes England",
      "the one born in May",
      "W",
      "V"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "62A",
    "n": "62A",
    "number": 62,
    "version": "A",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|A",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "Q-Lucknow",
      "A-Kolkata",
      "S-Surat",
      "C-Indore",
      "B-Mumbai"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "62B",
    "n": "62B",
    "number": 62,
    "version": "B",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|B",
    "ask": "In which month was the one who likes Kiwi born?",
    "statements": null,
    "o": [
      "April",
      "May",
      "July",
      "June",
      "August"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "62C",
    "n": "62C",
    "number": 62,
    "version": "C",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|C",
    "ask": "In which month was the one who likes Green born?",
    "statements": null,
    "o": [
      "April",
      "March",
      "July",
      "May",
      "November"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "62D",
    "n": "62D",
    "number": 62,
    "version": "D",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|D",
    "ask": "In which month was the one who likes Bangladesh born?",
    "statements": null,
    "o": [
      "September",
      "April",
      "August",
      "June",
      "March"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "63A",
    "n": "63A",
    "number": 63,
    "version": "A",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|A",
    "ask": "Who was born in 1995?",
    "statements": null,
    "o": [
      "A",
      "F",
      "E",
      "B",
      "G"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "63B",
    "n": "63B",
    "number": 63,
    "version": "B",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|B",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "B was born before D",
      "G was born in April",
      "The one who likes Guava was born in July",
      "F likes Grape",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "63C",
    "n": "63C",
    "number": 63,
    "version": "C",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|C",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Only two people were born between L and one who likes Maroon",
      "K was born in November",
      "N was born before O",
      "M was born in March",
      "None is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "63D",
    "n": "63D",
    "number": 63,
    "version": "D",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|D",
    "ask": "Which of the following statements is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "The one who likes New Zealand was born immediately before T",
      "X was born in June",
      "Y was born before U",
      "W was born in March",
      "None is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "64A",
    "n": "64A",
    "number": 64,
    "version": "A",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|A",
    "ask": "What is the age of E?",
    "statements": null,
    "o": [
      "43 years",
      "49 years",
      "40 years",
      "26 years",
      "33 years"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "64B",
    "n": "64B",
    "number": 64,
    "version": "B",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|B",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "C-the one born in May",
      "D-the one who likes Banana",
      "E-the one born in September",
      "F-the one who likes Grapes",
      "A-the one born in June"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "64C",
    "n": "64C",
    "number": 64,
    "version": "C",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|C",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "I-the one born in July",
      "L-the one who likes Pink",
      "J-the one born in June",
      "K-the one who likes Black",
      "M-the one born in May"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "64D",
    "n": "64D",
    "number": 64,
    "version": "D",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|D",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "W-the one born in August",
      "T-the one who likes South Africa",
      "V-the one born in June",
      "X-the one who likes Sri Lanka",
      "U-the one born in April"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "65A",
    "n": "65A",
    "number": 65,
    "version": "A",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|A",
    "ask": "If E likes Grapes then who likes Kiwi?",
    "statements": null,
    "o": [
      "F",
      "D",
      "B",
      "A",
      "G"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "65B",
    "n": "65B",
    "number": 65,
    "version": "B",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|B",
    "ask": "Who amongst the following likes Avocado?",
    "statements": null,
    "o": [
      "G",
      "the one born in March",
      "the one born in July",
      "B",
      "A"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "65C",
    "n": "65C",
    "number": 65,
    "version": "C",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|C",
    "ask": "Who amongst the following likes Yellow?",
    "statements": null,
    "o": [
      "L",
      "the one born in April",
      "the one born in June",
      "M",
      "the one born in March"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "65D",
    "n": "65D",
    "number": 65,
    "version": "D",
    "directionLabel": "Direction (61-65)",
    "directionHeading": "Direction (61-65): Study the following information and answer the given questions.",
    "passageKey": "61-65|D",
    "ask": "Who amongst the following likes America?",
    "statements": null,
    "o": [
      "X",
      "the one born in July",
      "the one born in June",
      "W",
      "V"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "66A",
    "n": "66A",
    "number": 66,
    "version": "A",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|A",
    "ask": "How many people born between F and the one who likes Apple?",
    "statements": null,
    "o": [
      "Three",
      "Two",
      "Four",
      "Five",
      "One"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "66B",
    "n": "66B",
    "number": 66,
    "version": "B",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|B",
    "ask": "Based on the given information, which of the given combinations is correct?",
    "statements": null,
    "o": [
      "Z-Hyderabad",
      "M-April",
      "Y-Bangalore",
      "M-March",
      "M-Patna"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "66C",
    "n": "66C",
    "number": 66,
    "version": "C",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|C",
    "ask": "Based on the given information, which of the given combinations is Incorrect?",
    "statements": null,
    "o": [
      "K-Canada",
      "L-Russia",
      "R-July",
      "J-Angola",
      "Q-Angola"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "66D",
    "n": "66D",
    "number": 66,
    "version": "D",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|D",
    "ask": "Based on the given information, which of the given combinations is Incorrect?",
    "statements": null,
    "o": [
      "A-Uganda",
      "Q-October",
      "B-December",
      "C-Germany",
      "S-Scotland"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "67A",
    "n": "67A",
    "number": 67,
    "version": "A",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|A",
    "ask": "The one who likes Papaya was born in which of the following years?",
    "statements": null,
    "o": [
      "1967",
      "2001",
      "1978",
      "1972",
      "1981"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "67B",
    "n": "67B",
    "number": 67,
    "version": "B",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|B",
    "ask": "As many events were held before O as after ___.",
    "statements": null,
    "o": [
      "the event held in Simla",
      "the event held in Patna",
      "X",
      "Y",
      "the event held in Chennai"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "67C",
    "n": "67C",
    "number": 67,
    "version": "C",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|C",
    "ask": "As many events were held before K as after __.",
    "statements": null,
    "o": [
      "the event held in Russia",
      "the event held in China",
      "L",
      "P",
      "J"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "67D",
    "n": "67D",
    "number": 67,
    "version": "D",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|D",
    "ask": "As many events were held after B as before __.",
    "statements": null,
    "o": [
      "the event held in Kenya",
      "the event held in Japan",
      "S",
      "C",
      "the event held in Uganda"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "68A",
    "n": "68A",
    "number": 68,
    "version": "A",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|A",
    "ask": "U belongs to which of the following cities?",
    "statements": null,
    "o": [
      "Florence",
      "Cannes",
      "Belarus",
      "Either Florence or Cannes",
      "Cannot be determined"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "68B",
    "n": "68B",
    "number": 68,
    "version": "B",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|B",
    "ask": "Based on the given information, which of the following statements is true?",
    "statements": null,
    "o": [
      "None of the given statements is true",
      "Only two events held after the event in Russia",
      "Only three events held between R and China",
      "Q was held immediately before Canada",
      "Y was held on even numbered date"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "68C",
    "n": "68C",
    "number": 68,
    "version": "C",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|C",
    "ask": "Based on the given information, which of the following statements is true?",
    "statements": null,
    "o": [
      "None of the given statements is true",
      "Only two events held after Russia",
      "Only three events held between R and China",
      "Q was held immediately before Canada",
      "K was held in Brazil"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "68D",
    "n": "68D",
    "number": 68,
    "version": "D",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|D",
    "ask": "Based on the given information, which of the following statements is true?",
    "statements": null,
    "o": [
      "None of the given statements is true",
      "Only two events held after Nepal",
      "No event held between C and Uganda",
      "Q was held immediately before Scotland",
      "A was held in Japan"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "69A",
    "n": "69A",
    "number": 69,
    "version": "A",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|A",
    "ask": "Who amongst the following person is doing Modelling?",
    "statements": null,
    "o": [
      "V",
      "T",
      "U",
      "R",
      "W"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "69B",
    "n": "69B",
    "number": 69,
    "version": "B",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|B",
    "ask": "Which month and date was the event in Bangalore held?",
    "statements": null,
    "o": [
      "13th-March",
      "24th-May",
      "24th-April",
      "13th-May",
      "13th-April"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "69C",
    "n": "69C",
    "number": 69,
    "version": "C",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|C",
    "ask": "Which of the following month and date was K held in event?",
    "statements": null,
    "o": [
      "26th-May",
      "15th-July",
      "15th-June",
      "26th-July",
      "15th-May"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "69D",
    "n": "69D",
    "number": 69,
    "version": "D",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|D",
    "ask": "How many events were held between S and the event held in Nepal?",
    "statements": null,
    "o": [
      "five",
      "two",
      "one",
      "four",
      "three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "70A",
    "n": "70A",
    "number": 70,
    "version": "A",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|A",
    "ask": "Least number of people belongs to which city and who are they?",
    "statements": null,
    "o": [
      "Florence, S,Q",
      "Belarus, W,Q",
      "Cannes, S,Q",
      "Florence, U,R",
      "Cannot be determined"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "70B",
    "n": "70B",
    "number": 70,
    "version": "B",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|B",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "N-Kochi",
      "M-Simla",
      "Y-Bangalore",
      "X-Hyderabad",
      "Z-Chennai"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "70C",
    "n": "70C",
    "number": 70,
    "version": "C",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|C",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "P-Russia",
      "K-Brazil",
      "R-Mexico",
      "Q-Canada",
      "J-Angola"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "70D",
    "n": "70D",
    "number": 70,
    "version": "D",
    "directionLabel": "Direction (66-70)",
    "directionHeading": "Direction (66-70): Study the given information carefully to answer the given questions:",
    "passageKey": "66-70|D",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "A-Kenya",
      "C-Nepal",
      "Q-Uganda",
      "D-Scotland",
      "B-Japan"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "71A",
    "n": "71A",
    "number": 71,
    "version": "A",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|A",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "Q-Running",
      "R-Painting",
      "U-Swimming",
      "V-Modelling",
      "T-Camping"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "71B",
    "n": "71B",
    "number": 71,
    "version": "B",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|B",
    "ask": "Who was born in 1996?",
    "statements": null,
    "o": [
      "P",
      "T",
      "W",
      "U",
      "V"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "71C",
    "n": "71C",
    "number": 71,
    "version": "C",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|C",
    "ask": "Who was born in 1976?",
    "statements": null,
    "o": [
      "N",
      "K",
      "L",
      "O",
      "X"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "71D",
    "n": "71D",
    "number": 71,
    "version": "D",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|D",
    "ask": "How many people were born between D and the one who likes Green?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "No one",
      "One",
      "More than three"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "72A",
    "n": "72A",
    "number": 72,
    "version": "A",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|A",
    "ask": "Which of following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "U is doing Cycling",
      "T is not doing Modelling",
      "V and Q belong to same city",
      "W doesn't belong to Belarus",
      "Both 1 and 2 are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "72B",
    "n": "72B",
    "number": 72,
    "version": "B",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|B",
    "ask": "What is the age of T?",
    "statements": null,
    "o": [
      "43 years",
      "49 years",
      "33 years",
      "26 years",
      "40 years"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "72C",
    "n": "72C",
    "number": 72,
    "version": "C",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|C",
    "ask": "What is the age of Y?",
    "statements": null,
    "o": [
      "47 years",
      "34 years",
      "25 years",
      "30 years",
      "53 years"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "72D",
    "n": "72D",
    "number": 72,
    "version": "D",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|D",
    "ask": "What is the age of D?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "No one",
      "One",
      "More than three"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "73A",
    "n": "73A",
    "number": 73,
    "version": "A",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|A",
    "ask": "Who among the following persons is DGM?",
    "statements": null,
    "o": [
      "The one who goes to Mumbai",
      "The one who goes to Jaipur",
      "The one who goes to Pune",
      "The one who goes to Bhopal",
      "The one who goes to Surat"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "73B",
    "n": "73B",
    "number": 73,
    "version": "B",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|B",
    "ask": "If V likes Iris then who likes Rose?",
    "statements": null,
    "o": [
      "P",
      "U",
      "W",
      "R",
      "Q"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "73C",
    "n": "73C",
    "number": 73,
    "version": "C",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|C",
    "ask": "If J likes Camel, then who likes Cat?",
    "statements": null,
    "o": [
      "X",
      "N",
      "L",
      "O",
      "K"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "73D",
    "n": "73D",
    "number": 73,
    "version": "D",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|D",
    "ask": "If H likes White, then who likes Black?",
    "statements": null,
    "o": [
      "A",
      "E",
      "D",
      "F",
      "C"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "74A",
    "n": "74A",
    "number": 74,
    "version": "A",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|A",
    "ask": "How many posts are there between the one who goes to Surat and the one who goes to Pune?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "None",
      "Two",
      "Four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "74B",
    "n": "74B",
    "number": 74,
    "version": "B",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|B",
    "ask": "How many people born between U and the one who likes Lilly?",
    "statements": null,
    "o": [
      "Five",
      "Three",
      "Four",
      "Two",
      "One"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "74C",
    "n": "74C",
    "number": 74,
    "version": "C",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|C",
    "ask": "How many people were born between N and the one who likes Dog?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "Four",
      "No one",
      "One"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "74D",
    "n": "74D",
    "number": 74,
    "version": "D",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|D",
    "ask": "The one who likes Pink was born in which year?",
    "statements": null,
    "o": [
      "1967",
      "1988",
      "1973",
      "1984",
      "1992"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "75A",
    "n": "75A",
    "number": 75,
    "version": "A",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|A",
    "ask": "Who amongst the following likes Rome?",
    "statements": null,
    "o": [
      "T",
      "P",
      "U",
      "R",
      "O"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "75B",
    "n": "75B",
    "number": 75,
    "version": "B",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|B",
    "ask": "The one who likes Jasmine was born in which year?",
    "statements": null,
    "o": [
      "1968",
      "2002",
      "1979",
      "1973",
      "1982"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "75C",
    "n": "75C",
    "number": 75,
    "version": "C",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|C",
    "ask": "The one who likes Lion was born in which year?",
    "statements": null,
    "o": [
      "1965",
      "2011",
      "1972",
      "1993",
      "1976"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "75D",
    "n": "75D",
    "number": 75,
    "version": "D",
    "directionLabel": "Direction (71-75)",
    "directionHeading": "Direction (71-75): Study the following information carefully and answer the questions given below.",
    "passageKey": "71-75|D",
    "ask": "How many people were born between D and G?",
    "statements": null,
    "o": [
      "Two",
      "Three",
      "No one",
      "One",
      "More than three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "76A",
    "n": "76A",
    "number": 76,
    "version": "A",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|A",
    "ask": "How many people live between R and the one who likes Luxembourg?",
    "statements": null,
    "o": [
      "Three",
      "None",
      "One",
      "Two",
      "Four"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "76B",
    "n": "76B",
    "number": 76,
    "version": "B",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|B",
    "ask": "F belongs to which of the following cities?",
    "statements": null,
    "o": [
      "Amsterdam",
      "Madrid",
      "Birmingham",
      "Either Amsterdam or Madrid",
      "Cannot be determined"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "76C",
    "n": "76C",
    "number": 76,
    "version": "C",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|C",
    "ask": "G belongs to which of the following country?",
    "statements": null,
    "o": [
      "Germany",
      "Spain",
      "Italy",
      "Either Spain or Italy",
      "Either Spain or Germany"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "76D",
    "n": "76D",
    "number": 76,
    "version": "D",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|D",
    "ask": "U travels in which of the following car?",
    "statements": null,
    "o": [
      "Honda",
      "Volvo",
      "TATA",
      "Either Honda or Volvo",
      "Cannot be determined"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "77A",
    "n": "77A",
    "number": 77,
    "version": "A",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|A",
    "ask": "Which of the following statements is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I and III",
      "All I, II and III",
      "Only I and II",
      "Only II and III",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "77B",
    "n": "77B",
    "number": 77,
    "version": "B",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|B",
    "ask": "Who amongst the following person is doing Dancing?",
    "statements": null,
    "o": [
      "B",
      "E",
      "D",
      "G",
      "A"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "77C",
    "n": "77C",
    "number": 77,
    "version": "C",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|C",
    "ask": "Who amongst the following people is doing Dancing?",
    "statements": null,
    "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "77D",
    "n": "77D",
    "number": 77,
    "version": "D",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|D",
    "ask": "Who amongst the following person likes Black?",
    "statements": null,
    "o": [
      "W",
      "Q",
      "R",
      "T",
      "V"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "78A",
    "n": "78A",
    "number": 78,
    "version": "A",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|A",
    "ask": "The number of people who live above P is equal to the number of people who live below the one who likes __.",
    "statements": null,
    "o": [
      "Luxembourg",
      "Paris",
      "Kyoto",
      "Milan",
      "Rome"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "78B",
    "n": "78B",
    "number": 78,
    "version": "B",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|B",
    "ask": "Least number of people belongs to which city and who are they?",
    "statements": null,
    "o": [
      "Amsterdam, FH",
      "Birmingham, DH",
      "Madrid, CE",
      "Amsterdam, CE",
      "Cannot be determined"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "78C",
    "n": "78C",
    "number": 78,
    "version": "C",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|C",
    "ask": "Least number of people belongs to which country and who are they?",
    "statements": null,
    "o": [
      "Italy, AF",
      "Germany, DH",
      "Spain, DE",
      "Italy, BG",
      "Cannot be determined"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "78D",
    "n": "78D",
    "number": 78,
    "version": "D",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|D",
    "ask": "Least number of people travels in which car and who are they?",
    "statements": null,
    "o": [
      "Honda, WV",
      "TATA, SU",
      "Volvo, PQ",
      "Honda, SU",
      "Cannot be determined"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "79A",
    "n": "79A",
    "number": 79,
    "version": "A",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|A",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and thus form a group. Which one of the following does NOT belong to that group?",
    "statements": null,
    "o": [
      "R-the one who likes Venice",
      "O-the one who likes Rome",
      "P-the one who likes Milan",
      "S-the one who likes Kyoto",
      "U-the one who likes Luxembourg"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "79B",
    "n": "79B",
    "number": 79,
    "version": "B",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "B-G",
      "C-H",
      "D-F",
      "A-E",
      "G-H"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "79C",
    "n": "79C",
    "number": 79,
    "version": "C",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|C",
    "ask": "Four of the following five are alike in a certain way based on the arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "C-Reading",
      "F-Dancing",
      "D-Cooking",
      "E-Writing",
      "G-Photography"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "79D",
    "n": "79D",
    "number": 79,
    "version": "D",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|D",
    "ask": "Which of the floor number is vacant?",
    "statements": null,
    "o": [
      "8th",
      "1st",
      "7th",
      "3rd",
      "5th"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "80A",
    "n": "80A",
    "number": 80,
    "version": "A",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|A",
    "ask": "Which amongst the following city does B works?",
    "statements": null,
    "o": [
      "Bangalore",
      "Chennai",
      "Kolkata",
      "Mumbai",
      "Jaipur"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "80B",
    "n": "80B",
    "number": 80,
    "version": "B",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|B",
    "ask": "Which of following statement is true as per the given arrangement?",
    "statements": null,
    "o": [
      "F is doing Surfing",
      "B does not live in Amsterdam",
      "H and C belong to same city",
      "F doesn't belong to Birmingham",
      "Both statements 1 and 3 are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "80C",
    "n": "80C",
    "number": 80,
    "version": "C",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|C",
    "ask": "Who amongst the following likes Green?",
    "statements": null,
    "o": [
      "K",
      "M",
      "J",
      "O",
      "L"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "80D",
    "n": "80D",
    "number": 80,
    "version": "D",
    "directionLabel": "Direction (76-80)",
    "directionHeading": "Direction (76-80): Study the following information and answer the questions given below.",
    "passageKey": "76-80|D",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Y lives immediate above U",
      "Only two people live below the one works in U",
      "As many people live above Z as below the one works in TCS",
      "Only two floors are there between Y's floor and one works in TCS",
      "None is true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "81A",
    "n": "81A",
    "number": 81,
    "version": "A",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|A",
    "ask": "How many floors are there between D and the one lives in 7th floor?",
    "statements": null,
    "o": [
      "None",
      "One",
      "Two",
      "Three",
      "Four"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "81B",
    "n": "81B",
    "number": 81,
    "version": "B",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|B",
    "ask": "Who amongst the following goes to London?",
    "statements": null,
    "o": [
      "P",
      "U",
      "Q",
      "S",
      "T"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "81C",
    "n": "81C",
    "number": 81,
    "version": "C",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|C",
    "ask": "Which amongst the following city does P belongs?",
    "statements": null,
    "o": [
      "Hyderabad",
      "Kashmir",
      "Vizag",
      "Mysore",
      "Kochi"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "81D",
    "n": "81D",
    "number": 81,
    "version": "D",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|D",
    "ask": "Which of the following combination is CORRECT as per the given arrangement?",
    "statements": null,
    "o": [
      "Z-HP-6th floor",
      "U-Samsung-3rd floor",
      "X-TCS-1st floor",
      "V-Sony-4th floor",
      "W-Amazon-2nd floor"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "82A",
    "n": "82A",
    "number": 82,
    "version": "A",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|A",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "G lives just below vacant floor",
      "Only three persons live below the one works in Jaipur",
      "As many people live above D as below the one who works in Nagpur",
      "Only two floors are there between H's floor and D's floor",
      "None is true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "82B",
    "n": "82B",
    "number": 82,
    "version": "B",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|B",
    "ask": "How many people are senior to the one who goes to Rome?",
    "statements": null,
    "o": [
      "One",
      "Three",
      "Four",
      "Two",
      "None"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "82C",
    "n": "82C",
    "number": 82,
    "version": "C",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|C",
    "ask": "How many floors are there between the one lives in 8th floor and L?",
    "statements": null,
    "o": [
      "Five",
      "Six",
      "Two",
      "Three",
      "Four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "82D",
    "n": "82D",
    "number": 82,
    "version": "D",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|D",
    "ask": "Who stands immediate left of the one whose bottle Tom pours 1.2L of milk?",
    "statements": null,
    "o": [
      "Q",
      "The one whose bottle Tom filled with 250ml",
      "S",
      "R",
      "P"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "83A",
    "n": "83A",
    "number": 83,
    "version": "A",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|A",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belongs to that group?",
    "statements": null,
    "o": [
      "D-Jaipur",
      "C-Delhi",
      "G-Mumbai",
      "F-Shimla",
      "A-Nagpur"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "83B",
    "n": "83B",
    "number": 83,
    "version": "B",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|B",
    "ask": "Which amongst the following statements is/are CORRECT?",
    "statements": null,
    "o": [
      "Only III",
      "Only I",
      "Both I and II",
      "Both II and III",
      "All are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "83C",
    "n": "83C",
    "number": 83,
    "version": "C",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|C",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "J lives just below N",
      "Only one person lives below the one belongs to Vizag",
      "As many people live above P as below L",
      "Only three floors are there between N's floor and M's floor",
      "None is true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "83D",
    "n": "83D",
    "number": 83,
    "version": "D",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|D",
    "ask": "Whose bottle did Tom fill immediately after Q's bottle?",
    "statements": null,
    "o": [
      "S",
      "The one whose bottle he filled with 400ml",
      "R",
      "U",
      "T"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "84A",
    "n": "84A",
    "number": 84,
    "version": "A",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|A",
    "ask": "Which of the following combination is CORRECT as per the given arrangement?",
    "statements": null,
    "o": [
      "G-Bangalore-3rd floor",
      "H-Jaipur-7th floor",
      "C-Mumbai-6th floor",
      "B-Chennai-5th floor",
      "E-Shimla-4th floor"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "84B",
    "n": "84B",
    "number": 84,
    "version": "B",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|B",
    "ask": "Who among the following is CL?",
    "statements": null,
    "o": [
      "The one who goes to London",
      "The one who goes to Paris",
      "The one who goes to Berlin",
      "The one who goes to Tokyo",
      "None of the above"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "84C",
    "n": "84C",
    "number": 84,
    "version": "C",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belongs to that group?",
    "statements": null,
    "o": [
      "P-Chennai",
      "J-Kashmir",
      "K-Kochi",
      "O-Ongole",
      "L-Ranchi"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "84D",
    "n": "84D",
    "number": 84,
    "version": "D",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|D",
    "ask": "In whose bottle did Tom pour the second highest amount of milk?",
    "statements": null,
    "o": [
      "Q",
      "S",
      "R",
      "U",
      "T"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "85A",
    "n": "85A",
    "number": 85,
    "version": "A",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|A",
    "ask": "Who stands fourth from the left end of the line?",
    "statements": null,
    "o": [
      "A",
      "The one whose bottle Ram filled with 550ml",
      "R",
      "The one whose bottle Ram filled with 450ml",
      "T"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "85B",
    "n": "85B",
    "number": 85,
    "version": "B",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|B",
    "ask": "How many posts are there between the one who goes to London and the one who goes to Rome?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "None",
      "Two",
      "Four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "85C",
    "n": "85C",
    "number": 85,
    "version": "C",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|C",
    "ask": "Which of the following combination is CORRECT as per the given arrangement?",
    "statements": null,
    "o": [
      "P-Hyderabad-8th floor",
      "N-Chennai-8th floor",
      "L-Vizag-1st floor",
      "Q-Ongole-3rd floor",
      "M-Ranchi-2nd floor"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "85D",
    "n": "85D",
    "number": 85,
    "version": "D",
    "directionLabel": "Direction (81-85)",
    "directionHeading": "Direction (81-85): Study the following information carefully and answer the questions given below.",
    "passageKey": "81-85|D",
    "ask": "How many posts are there between the one who likes Ivory and the one who is CHM?",
    "statements": null,
    "o": [
      "None",
      "One",
      "Three",
      "Two",
      "Four"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "86A",
    "n": "86A",
    "number": 86,
    "version": "A",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|A",
    "ask": "Who amongst the following faces the person who sits to the immediate right of the one facing F?",
    "statements": null,
    "o": [
      "C",
      "G",
      "E",
      "A",
      "S"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "86B",
    "n": "86B",
    "number": 86,
    "version": "B",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|B",
    "ask": "Who amongst the following likes Honda?",
    "statements": null,
    "o": [
      "F",
      "D",
      "C",
      "B",
      "A"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "86C",
    "n": "86C",
    "number": 86,
    "version": "C",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|C",
    "ask": "Who stands third from the left end of the line?",
    "statements": null,
    "o": [
      "The one whose basket Nag kept 1kg of fruits",
      "The one whose basket Nag kept 1.4kg of fruits",
      "The one whose basket Nag kept 500g of fruits",
      "The one whose basket Nag kept 450g of fruits",
      "C"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "86D",
    "n": "86D",
    "number": 86,
    "version": "D",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|D",
    "ask": "Who amongst the following likes Iris?",
    "statements": null,
    "o": [
      "W",
      "Y",
      "U",
      "T",
      "V"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "87A",
    "n": "87A",
    "number": 87,
    "version": "A",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|A",
    "ask": "Who amongst the following persons faces A?",
    "statements": null,
    "o": [
      "D",
      "T",
      "B",
      "O",
      "P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "87B",
    "n": "87B",
    "number": 87,
    "version": "B",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|B",
    "ask": "How many people live between D and the one who likes Ferrari?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "None",
      "Four",
      "Two"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "87C",
    "n": "87C",
    "number": 87,
    "version": "C",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|C",
    "ask": "Whose basket did Nag fill immediately after F's basket?",
    "statements": null,
    "o": [
      "The one whose basket Nag kept 900g of fruits",
      "The one whose basket Nag kept 750g of fruits",
      "B",
      "E",
      "D"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "87D",
    "n": "87D",
    "number": 87,
    "version": "D",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|D",
    "ask": "How many people live between U and the one who likes Jasmine?",
    "statements": null,
    "o": [
      "Four",
      "None",
      "Two",
      "One",
      "Three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "88A",
    "n": "88A",
    "number": 88,
    "version": "A",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|A",
    "ask": "Only one person sits between __.",
    "statements": null,
    "o": [
      "S and A and D and J",
      "D and J and F and T",
      "F and T",
      "E and B",
      "All (A), (B), (C) and (D)"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "88B",
    "n": "88B",
    "number": 88,
    "version": "B",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|B",
    "ask": "Which of the following statements is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Only I and III",
      "Only I",
      "Only I and II",
      "Only II and III",
      "All are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "88C",
    "n": "88C",
    "number": 88,
    "version": "C",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|C",
    "ask": "Who is at the position of D in row II?",
    "statements": null,
    "o": [
      "D",
      "I",
      "P",
      "M",
      "Either D or I"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "88D",
    "n": "88D",
    "number": 88,
    "version": "D",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|D",
    "ask": "Which of the following statements is/are TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "Only II and III",
      "Only III",
      "Only I and III",
      "Only I",
      "All I, II and III"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "89A",
    "n": "89A",
    "number": 89,
    "version": "A",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|A",
    "ask": "Which amongst the following pairs sit at the extreme ends of the same row?",
    "statements": null,
    "o": [
      "A,J",
      "G,L",
      "E,F",
      "H,S",
      "C,B"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "89B",
    "n": "89B",
    "number": 89,
    "version": "B",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|B",
    "ask": "Which amongst the following colour does T likes?",
    "statements": null,
    "o": [
      "Yellow",
      "Violet",
      "Green",
      "White",
      "Purple"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "89C",
    "n": "89C",
    "number": 89,
    "version": "C",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|C",
    "ask": "What is the position of H with respect to E?",
    "statements": null,
    "o": [
      "Immediate right",
      "Second to the right",
      "Immediate left",
      "Second to the left",
      "Third to the right"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "89D",
    "n": "89D",
    "number": 89,
    "version": "D",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|D",
    "ask": "The number of people who live above X is one person more than the number of people who live below the one who likes ___.",
    "statements": null,
    "o": [
      "Tulip",
      "Jasmine",
      "Daffodil",
      "Iris",
      "Lotus"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "90A",
    "n": "90A",
    "number": 90,
    "version": "A",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|A",
    "ask": "Who works with T?",
    "statements": null,
    "o": [
      "F",
      "R",
      "L",
      "Q",
      "Both 2 and 4"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "90B",
    "n": "90B",
    "number": 90,
    "version": "B",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|B",
    "ask": "How many floors are there between T and the one lives in 8th floor?",
    "statements": null,
    "o": [
      "None",
      "Five",
      "Two",
      "Three",
      "Four"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "90C",
    "n": "90C",
    "number": 90,
    "version": "C",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|C",
    "ask": "How many people sit between one facing C and one facing B?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "More than four"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "90D",
    "n": "90D",
    "number": 90,
    "version": "D",
    "directionLabel": "Direction (86-90)",
    "directionHeading": "Direction (86-90): Read the given information to answer the given questions:",
    "passageKey": "86-90|D",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and thus form a group. Which one of the following does NOT belong to that group?",
    "statements": null,
    "o": [
      "U-Lotus",
      "Y-Jasmine",
      "T-Daffodil",
      "W-Tulip",
      "X-Iris"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "91A",
    "n": "91A",
    "number": 91,
    "version": "A",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|A",
    "ask": "B works as ___.",
    "statements": null,
    "o": [
      "MG",
      "MD",
      "GM",
      "DGM",
      "CL"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "91B",
    "n": "91B",
    "number": 91,
    "version": "B",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|B",
    "ask": "[Question 91(B) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "91C",
    "n": "91C",
    "number": 91,
    "version": "C",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|C",
    "ask": "Which of the following statement/s is/are not true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only two people sit between N and M",
      "K sits at extreme right end",
      "B sits second to the right of L",
      "A faces O",
      "Both 1 and 3"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "91D",
    "n": "91D",
    "number": 91,
    "version": "D",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|D",
    "ask": "[Question 91(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "92A",
    "n": "92A",
    "number": 92,
    "version": "A",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|A",
    "ask": "___ is not transferred to any department.",
    "statements": null,
    "o": [
      "Q",
      "P",
      "R",
      "B",
      "N"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "92B",
    "n": "92B",
    "number": 92,
    "version": "B",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|B",
    "ask": "[Question 92(B) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "92C",
    "n": "92C",
    "number": 92,
    "version": "C",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|C",
    "ask": "___ works with U.",
    "statements": null,
    "o": [
      "E",
      "M",
      "I",
      "Q",
      "Both 3 and 4"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "92D",
    "n": "92D",
    "number": 92,
    "version": "D",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|D",
    "ask": "[Question 92(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "93A",
    "n": "93A",
    "number": 93,
    "version": "A",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|A",
    "ask": "Who amongst the following group of people transferred to same department?",
    "statements": null,
    "o": [
      "J, L, G",
      "U, R, O",
      "F, C, G",
      "D, H, B",
      "S, R, N"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "93B",
    "n": "93B",
    "number": 93,
    "version": "B",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|B",
    "ask": "Which of the following statement is TRUE as per the given arrangement?",
    "statements": null,
    "o": [
      "R lives just below vacant floor",
      "Only two people live below the one likes Purple",
      "As many people live above U as below the one likes Green",
      "Only two people live between T and one likes Orange",
      "None is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "93C",
    "n": "93C",
    "number": 93,
    "version": "C",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|C",
    "ask": "S works as ___.",
    "statements": null,
    "o": [
      "GM",
      "MG",
      "MD",
      "PO",
      "AM"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "93D",
    "n": "93D",
    "number": 93,
    "version": "D",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|D",
    "ask": "[Question 93(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "94A",
    "n": "94A",
    "number": 94,
    "version": "A",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|A",
    "ask": "Who amongst the following people like Golf?",
    "statements": null,
    "o": [
      "P",
      "Who was born in February",
      "Q",
      "B",
      "R"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "94B",
    "n": "94B",
    "number": 94,
    "version": "B",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belongs to that group?",
    "statements": null,
    "o": [
      "R-Purple",
      "P-Blue",
      "S-Yellow",
      "Q-White",
      "W-Orange"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "94C",
    "n": "94C",
    "number": 94,
    "version": "C",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|C",
    "ask": "___ is not transferred to any department.",
    "statements": null,
    "o": [
      "A",
      "C",
      "H",
      "S",
      "K"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "94D",
    "n": "94D",
    "number": 94,
    "version": "D",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|D",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belongs to that group?",
    "statements": null,
    "o": [
      "Y-HP",
      "S-Nestle",
      "T-Wipro",
      "X-Samsung",
      "Z-Wipro"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "95A",
    "n": "95A",
    "number": 95,
    "version": "A",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|A",
    "ask": "How many people were born between R and one who likes Tennis?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "95B",
    "n": "95B",
    "number": 95,
    "version": "B",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|B",
    "ask": "Which of the following combination is CORRECT as per the given arrangement?",
    "statements": null,
    "o": [
      "T-Yellow-3rd floor",
      "V-White-8th floor",
      "W-Blue-9th floor",
      "S-Purple-7th floor",
      "Q-Orange-6th floor"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "95C",
    "n": "95C",
    "number": 95,
    "version": "C",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|C",
    "ask": "Who amongst the following group of people transferred to same department?",
    "statements": null,
    "o": [
      "C, I, U",
      "E, J, S",
      "F, R, N",
      "P, G, E",
      "F, H, K"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "95D",
    "n": "95D",
    "number": 95,
    "version": "D",
    "directionLabel": "Direction (91-95)",
    "directionHeading": "Direction (91-95): Study the given information carefully to answer the given questions:",
    "passageKey": "91-95|D",
    "ask": "[Question 95(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "96A",
    "n": "96A",
    "number": 96,
    "version": "A",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|A",
    "ask": "Which of the following statement/s is/are not true with respect to the given arrangement?",
    "statements": null,
    "o": [
      "Only three people were born between D and one who likes Golf",
      "The number of people born in 1980 is less than those born in 1983",
      "B and S don't like Snooker",
      "Person born in April likes Volleyball",
      "None is not true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "96B",
    "n": "96B",
    "number": 96,
    "version": "B",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|B",
    "ask": "Who stands fourth from the right end of the line?",
    "statements": null,
    "o": [
      "O",
      "The one whose bottle John filled with 450ml",
      "N",
      "L",
      "M"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "96C",
    "n": "96C",
    "number": 96,
    "version": "C",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|C",
    "ask": "Who amongst the following people like Yellow?",
    "statements": null,
    "o": [
      "E",
      "Who was born in November",
      "Who was born in February",
      "H",
      "L"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "96D",
    "n": "96D",
    "number": 96,
    "version": "D",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|D",
    "ask": "[Question 96(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "97A",
    "n": "97A",
    "number": 97,
    "version": "A",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|A",
    "ask": "How many seats are more than between G and H in final arrangement?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "More than four"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "97B",
    "n": "97B",
    "number": 97,
    "version": "B",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|B",
    "ask": "Whose bottle did John fill immediately after O's bottle?",
    "statements": null,
    "o": [
      "M",
      "The one whose bottle he filled with 900ml",
      "The one whose bottle he filled with 600ml",
      "K",
      "J"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "97C",
    "n": "97C",
    "number": 97,
    "version": "C",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|C",
    "ask": "How many people were born between E and one who likes Brown?",
    "statements": null,
    "o": [
      "Three",
      "Two",
      "Five",
      "Four",
      "One"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "97D",
    "n": "97D",
    "number": 97,
    "version": "D",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|D",
    "ask": "[Question 97(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "98A",
    "n": "98A",
    "number": 98,
    "version": "A",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|A",
    "ask": "What is the position of person, who is sitting immediate right of A in initial arrangement with respect to the persons who is sitting second to the left of E in initial arrangement, in final arrangement?",
    "statements": null,
    "o": [
      "Immediate right",
      "Immediate left",
      "Second to the right",
      "Second to the left",
      "Third to the right"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "98B",
    "n": "98B",
    "number": 98,
    "version": "B",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|B",
    "ask": "In whose bottle did John pour the second least amount of water?",
    "statements": null,
    "o": [
      "J",
      "K",
      "O",
      "M",
      "L"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "98C",
    "n": "98C",
    "number": 98,
    "version": "C",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|C",
    "ask": "Which of the following statement/s is/are true with respect to the given arrangement?",
    "statements": null,
    "o": [
      "Only three people were born between L and one who likes Green",
      "The number of people born in 1995 is less than those born in 1992",
      "M is the youngest in her year",
      "N was born in a month having only 30 days",
      "None is true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "98D",
    "n": "98D",
    "number": 98,
    "version": "D",
    "directionLabel": "Direction (96-98)",
    "directionHeading": "Direction (96-98): Study the given information carefully to answer the given question:",
    "passageKey": "96-98|D",
    "ask": "[Question 98(D) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "99A",
    "n": "99A",
    "number": 99,
    "version": "A",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|A",
    "ask": "After completion of final arrangement how many persons not change their places?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "No one"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "99B",
    "n": "99B",
    "number": 99,
    "version": "B",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|B",
    "ask": "Who amongst the following faces the person who sits to the immediate right of one facing L?",
    "statements": null,
    "o": [
      "X",
      "T",
      "V",
      "H",
      "N"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "99C",
    "n": "99C",
    "number": 99,
    "version": "C",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|C",
    "ask": "Who amongst the following people are the youngest in the respective years?",
    "statements": null,
    "o": [
      "E, M",
      "L, O",
      "F, E",
      "H, G",
      "M, O"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "100A",
    "n": "100A",
    "number": 100,
    "version": "A",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|A",
    "ask": "Four of the following five are alike in a certain way hence form a group which one doesn't follow that group according to the final arrangement?",
    "statements": null,
    "o": [
      "G, A",
      "H, C",
      "E, G",
      "I, F",
      "B, I"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "100B",
    "n": "100B",
    "number": 100,
    "version": "B",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|B",
    "ask": "Who amongst the following faces A?",
    "statements": null,
    "o": [
      "G",
      "U",
      "L",
      "K",
      "Q"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "100C",
    "n": "100C",
    "number": 100,
    "version": "C",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|C",
    "ask": "How many seats are more than between R and M in final arrangement?",
    "statements": null,
    "o": [
      "Four",
      "Three",
      "One",
      "Two",
      "More than four"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "101A",
    "n": "101A",
    "number": 101,
    "version": "A",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|A",
    "ask": "How many seats are in the lane and how many of them sitting to the left of G (in final arrangement)?",
    "statements": null,
    "o": [
      "17, 5",
      "15, 6",
      "16, 7",
      "17, 6",
      "15, 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "101B",
    "n": "101B",
    "number": 101,
    "version": "B",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|B",
    "ask": "Only two persons sit between __.",
    "statements": null,
    "o": [
      "All (A), (B), (C) and (D)",
      "Only (B) and (C)",
      "Only (C)",
      "Only (A) and (B)",
      "Only (A) and (D)"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "101C",
    "n": "101C",
    "number": 101,
    "version": "C",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|C",
    "ask": "What is the position of person, who is sitting second to the right of K in initial arrangement with respect to the persons who is sitting second to the left of J in initial arrangement, in final arrangement?",
    "statements": null,
    "o": [
      "Sixth to the right",
      "Immediate left",
      "Seventh to the right",
      "Fourth to the left",
      "Third to the right"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "102A",
    "n": "102A",
    "number": 102,
    "version": "A",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|A",
    "ask": "How many boxes are kept above box K?",
    "statements": null,
    "o": [
      "Two",
      "One",
      "No one",
      "Three",
      "More than three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "102B",
    "n": "102B",
    "number": 102,
    "version": "B",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|B",
    "ask": "Which amongst the following pairs doesn't sit at extreme ends of the row?",
    "statements": null,
    "o": [
      "U, O",
      "K, G",
      "T, I",
      "N, V",
      "G, O"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "102C",
    "n": "102C",
    "number": 102,
    "version": "C",
    "directionLabel": "Direction (99-102)",
    "directionHeading": "Direction (99-102): Study the given information carefully to answer the given questions:",
    "passageKey": "99-102|C",
    "ask": "After completion of final arrangement how many persons not change their places?",
    "statements": null,
    "o": [
      "One",
      "Two",
      "Three",
      "Four",
      "No one"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "103A",
    "n": "103A",
    "number": 103,
    "version": "A",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|A",
    "ask": "Which box contains maximum number of coins?",
    "statements": null,
    "o": [
      "Box L",
      "Box O",
      "Box R",
      "Box N",
      "Box K"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "103B",
    "n": "103B",
    "number": 103,
    "version": "B",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|B",
    "ask": "Who works with O?",
    "statements": null,
    "o": [
      "H",
      "P",
      "K",
      "N",
      "Both 2 and 3"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "103C",
    "n": "103C",
    "number": 103,
    "version": "C",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|C",
    "ask": "Four of the following five are alike in a certain way hence form a group which one doesn't follow that group according to the final arrangement?",
    "statements": null,
    "o": [
      "L, P",
      "P, N",
      "O, Q",
      "K, O",
      "N, J"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "104A",
    "n": "104A",
    "number": 104,
    "version": "A",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|A",
    "ask": "Box O contains how many coins?",
    "statements": null,
    "o": [
      "25",
      "42",
      "37",
      "33",
      "27"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "104B",
    "n": "104B",
    "number": 104,
    "version": "B",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|B",
    "ask": "U works as ___.",
    "statements": null,
    "o": [
      "DS",
      "SA",
      "ITM",
      "SE",
      "S.Adm"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "104C",
    "n": "104C",
    "number": 104,
    "version": "C",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|C",
    "ask": "How many seats are in the lane and how many of them sitting to the left of R (in final arrangement)?",
    "statements": null,
    "o": [
      "19, 5",
      "15, 7",
      "18, 5",
      "16, 6",
      "15, 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "105A",
    "n": "105A",
    "number": 105,
    "version": "A",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|A",
    "ask": "There are as many floors below the floor on which M lives as above the floor on which ___ lives.",
    "statements": null,
    "o": [
      "The 49 year old",
      "D",
      "U",
      "V",
      "G"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "105B",
    "n": "105B",
    "number": 105,
    "version": "B",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|B",
    "ask": "___ is not transferred to any department.",
    "statements": null,
    "o": [
      "U",
      "Q",
      "A",
      "B",
      "K"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "105C",
    "n": "105C",
    "number": 105,
    "version": "C",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|C",
    "ask": "[Question 105(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "106A",
    "n": "106A",
    "number": 106,
    "version": "A",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|A",
    "ask": "W lives on ___.",
    "statements": null,
    "o": [
      "The floor immediately above the floor on which D lives",
      "The same floor as E",
      "Floor numbered one",
      "Floor numbered four",
      "Floor numbered two"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "106B",
    "n": "106B",
    "number": 106,
    "version": "B",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|B",
    "ask": "Who amongst the following group of people transferred to same department?",
    "statements": null,
    "o": [
      "P, S, A",
      "U, T, G",
      "C, D, P",
      "L, B, H",
      "S, P, B"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "106C",
    "n": "106C",
    "number": 106,
    "version": "C",
    "directionLabel": "Direction (103-106)",
    "directionHeading": "Direction (103-106): Study the given information carefully to answer the given questions:",
    "passageKey": "103-106|C",
    "ask": "There are as many floors below the floor on which K lives as above the floor on which ___ lives.",
    "statements": null,
    "o": [
      "The 41 year old",
      "M",
      "N",
      "C",
      "The 53 year old"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "107A",
    "n": "107A",
    "number": 107,
    "version": "A",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|A",
    "ask": "Based on the given arrangement, which of the following statements is/are not true?",
    "statements": null,
    "o": [
      "Only III",
      "Only II and III",
      "Only I",
      "Both I and II",
      "All are true"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "107B",
    "n": "107B",
    "number": 107,
    "version": "B",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|B",
    "ask": "Who amongst the following people like London?",
    "statements": null,
    "o": [
      "X",
      "Who was born in March",
      "J",
      "W",
      "Y"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "107C",
    "n": "107C",
    "number": 107,
    "version": "C",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|C",
    "ask": "K lives on ___.",
    "statements": null,
    "o": [
      "The floor immediately above the floor on which T lives",
      "The same floor as U",
      "Floor numbered four",
      "Floor numbered three",
      "Floor numbered two"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "108A",
    "n": "108A",
    "number": 108,
    "version": "A",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|A",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "D-T",
      "U-M",
      "E-G",
      "K-N",
      "A-W"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "108B",
    "n": "108B",
    "number": 108,
    "version": "B",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|B",
    "ask": "How many people were born between K and one who likes Rome?",
    "statements": null,
    "o": [
      "Four",
      "Two",
      "One",
      "Three",
      "Five"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "108C",
    "n": "108C",
    "number": 108,
    "version": "C",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|C",
    "ask": "Based on the given arrangement, which of the following statements is/are not true?",
    "statements": null,
    "o": [
      "Only I",
      "Only II",
      "Only III",
      "Both I and II",
      "All are true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "109A",
    "n": "109A",
    "number": 109,
    "version": "A",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|A",
    "ask": "Who among the following persons do not live on even numbered floor?",
    "statements": null,
    "o": [
      "U, K",
      "T, P",
      "M, W",
      "D, V",
      "K, E"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "109B",
    "n": "109B",
    "number": 109,
    "version": "B",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|B",
    "ask": "Which of the following statement/s is/are not true with respect to the given arrangement?",
    "statements": null,
    "o": [
      "Only two people were born between Y and one who likes Cannes",
      "The number of people born in 1984 is less than those born in 1987",
      "The youngest person likes Berlin",
      "As many people born before X as born after one who likes New York",
      "None is not true"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "109C",
    "n": "109C",
    "number": 109,
    "version": "C",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|C",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "B-M",
      "H-X",
      "U-J",
      "V-O",
      "S-P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "110A",
    "n": "110A",
    "number": 110,
    "version": "A",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|A",
    "ask": "How many people sit to the right of S?",
    "statements": null,
    "o": [
      "One",
      "None",
      "Two",
      "More than three",
      "Three"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "110B",
    "n": "110B",
    "number": 110,
    "version": "B",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|B",
    "ask": "Who amongst the following people are the second youngest in the respective years?",
    "statements": null,
    "o": [
      "X, Y",
      "L, B",
      "V, M",
      "M, K",
      "K, Y"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "110C",
    "n": "110C",
    "number": 110,
    "version": "C",
    "directionLabel": "Direction (107-110)",
    "directionHeading": "Direction (107-110): Study the following information carefully and answer the questions given below.",
    "passageKey": "107-110|C",
    "ask": "Who among the following person has 53 years old?",
    "statements": null,
    "o": [
      "C",
      "P",
      "S",
      "X",
      "T"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "111A",
    "n": "111A",
    "number": 111,
    "version": "A",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|A",
    "ask": "Who amongst the following person sits to the immediate right of T?",
    "statements": null,
    "o": [
      "S",
      "T's daughter",
      "The one who faces A",
      "The one who faces D",
      "P"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "111B",
    "n": "111B",
    "number": 111,
    "version": "B",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|B",
    "ask": "How many seats are more than between R and N in final arrangement?",
    "statements": null,
    "o": [
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "111C",
    "n": "111C",
    "number": 111,
    "version": "C",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|C",
    "ask": "How many people sit to the left of T?",
    "statements": null,
    "o": [
      "Two",
      "None",
      "Three",
      "More than three",
      "One"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "112A",
    "n": "112A",
    "number": 112,
    "version": "A",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|A",
    "ask": "Which of the following statements is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only A, B and D",
      "Only B, C and D",
      "Only A and C",
      "Only B and D",
      "All are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "112B",
    "n": "112B",
    "number": 112,
    "version": "B",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|B",
    "ask": "What is the position of person, who is sitting third to the right of N in initial arrangement with respect to the persons who is sitting second to the left of L in initial arrangement, in final arrangement?",
    "statements": null,
    "o": [
      "Sixth to the right",
      "Immediate left",
      "Fifth to the right",
      "Fourth to the left",
      "Ninth to the right"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "112C",
    "n": "112C",
    "number": 112,
    "version": "C",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|C",
    "ask": "Who amongst the following sits to the immediate left of V?",
    "statements": null,
    "o": [
      "D",
      "E's sister",
      "The one who faces F",
      "T",
      "R"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "113A",
    "n": "113A",
    "number": 113,
    "version": "A",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|A",
    "ask": "Who amongst the following person faces D?",
    "statements": null,
    "o": [
      "S's mother in law",
      "C's sister in law",
      "E's son",
      "A's father",
      "B's daughter"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "113B",
    "n": "113B",
    "number": 113,
    "version": "B",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|B",
    "ask": "After completion of final arrangement how many persons not change their places?",
    "statements": null,
    "o": [
      "Two",
      "Four",
      "Three",
      "One",
      "No one"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "113C",
    "n": "113C",
    "number": 113,
    "version": "C",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|C",
    "ask": "Which of the following statements is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only A, B and C",
      "Only B, C and D",
      "Only A and C",
      "Only B and D",
      "All are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "114A",
    "n": "114A",
    "number": 114,
    "version": "A",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|A",
    "ask": "Four of the following five are alike in a certain way as per their sitting arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "D",
      "D's father",
      "R's father-in-law",
      "Q's uncle",
      "T"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "114B",
    "n": "114B",
    "number": 114,
    "version": "B",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|B",
    "ask": "Four of the following five are alike in a certain way hence form a group which one doesn't follow that group according to the final arrangement?",
    "statements": null,
    "o": [
      "R, O",
      "L, S",
      "M, Q",
      "P, S",
      "N, Q"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "114C",
    "n": "114C",
    "number": 114,
    "version": "C",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|C",
    "ask": "Who amongst the following person faces I?",
    "statements": null,
    "o": [
      "H's brother-in-law",
      "U's grandmother",
      "V's mother",
      "S's aunt",
      "F's sister-in-law"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "115A",
    "n": "115A",
    "number": 115,
    "version": "A",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|A",
    "ask": "[Question 115(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "115B",
    "n": "115B",
    "number": 115,
    "version": "B",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|B",
    "ask": "How many seats are in the lane and how many of them sitting to the left of N (in final arrangement)?",
    "statements": null,
    "o": [
      "17, 5",
      "17, 7",
      "19, 5",
      "17, 6",
      "15, 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "115C",
    "n": "115C",
    "number": 115,
    "version": "C",
    "directionLabel": "Direction (111-115)",
    "directionHeading": "Direction (111-115): Study the following information carefully and answer the questions given below.",
    "passageKey": "111-115|C",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "R",
      "T",
      "V",
      "S",
      "U"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "116A",
    "n": "116A",
    "number": 116,
    "version": "A",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|A",
    "ask": "[Question 116(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "116B",
    "n": "116B",
    "number": 116,
    "version": "B",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|B",
    "ask": "How many boxes are above box R?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "Four",
      "Two",
      "More than Four"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "116C",
    "n": "116C",
    "number": 116,
    "version": "C",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|C",
    "ask": "What is the position of box I from bottom?",
    "statements": null,
    "o": [
      "Third",
      "Fourth",
      "Second",
      "Sixth",
      "Fifth"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "117A",
    "n": "117A",
    "number": 117,
    "version": "A",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|A",
    "ask": "[Question 117(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "117B",
    "n": "117B",
    "number": 117,
    "version": "B",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|B",
    "ask": "Which box contains lowest number of coins?",
    "statements": null,
    "o": [
      "Box S",
      "Box T",
      "Box U",
      "Box R",
      "Box V"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "117C",
    "n": "117C",
    "number": 117,
    "version": "C",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|C",
    "ask": "Which of the following box contains maximum number of toffees?",
    "statements": null,
    "o": [
      "Box D",
      "Box B",
      "Box I",
      "Box F",
      "Box A"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "118A",
    "n": "118A",
    "number": 118,
    "version": "A",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|A",
    "ask": "[Question 118(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "118B",
    "n": "118B",
    "number": 118,
    "version": "B",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|B",
    "ask": "Box T contains how many coins?",
    "statements": null,
    "o": [
      "29",
      "55",
      "20",
      "35",
      "53"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "118C",
    "n": "118C",
    "number": 118,
    "version": "C",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|C",
    "ask": "What is the total number of toffees of Box A and Box G?",
    "statements": null,
    "o": [
      "68",
      "52",
      "58",
      "54",
      "64"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "119A",
    "n": "119A",
    "number": 119,
    "version": "A",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|A",
    "ask": "[Question 119(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "119B",
    "n": "119B",
    "number": 119,
    "version": "B",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|B",
    "ask": "What is the total number of coins of Box V and Box R?",
    "statements": null,
    "o": [
      "89",
      "78",
      "98",
      "88",
      "84"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "119C",
    "n": "119C",
    "number": 119,
    "version": "C",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|C",
    "ask": "How many boxes are below box B?",
    "statements": null,
    "o": [
      "Three",
      "One",
      "Two",
      "None",
      "More than three"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "120A",
    "n": "120A",
    "number": 120,
    "version": "A",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|A",
    "ask": "[Question 120(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "120B",
    "n": "120B",
    "number": 120,
    "version": "B",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|B",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "Box U - 35",
      "Box S - 53",
      "Box T - 29",
      "Box R - 33",
      "Box W - 55"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "120C",
    "n": "120C",
    "number": 120,
    "version": "C",
    "directionLabel": "Direction (116-120)",
    "directionHeading": "Direction (116-120): Study the following information carefully and answer the questions given below.",
    "passageKey": "116-120|C",
    "ask": "Four of the following five are alike in a certain way based on their positions as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "Box D - 32",
      "Box C - 63",
      "Box H - 65",
      "Box E - 32",
      "Box F - 29"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "121A",
    "n": "121A",
    "number": 121,
    "version": "A",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|A",
    "ask": "[Question 121(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "121B",
    "n": "121B",
    "number": 121,
    "version": "B",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|B",
    "ask": "There are as many floors below the floor on which N lives as above the floor on which ___ lives.",
    "statements": null,
    "o": [
      "The 52 year old",
      "T",
      "V",
      "B",
      "H"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "121C",
    "n": "121C",
    "number": 121,
    "version": "C",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|C",
    "ask": "[Question 121(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "122A",
    "n": "122A",
    "number": 122,
    "version": "A",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|A",
    "ask": "[Question 122(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "122B",
    "n": "122B",
    "number": 122,
    "version": "B",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|B",
    "ask": "V lives on ___.",
    "statements": null,
    "o": [
      "The floor immediately above the floor on which H lives",
      "The same floor as B",
      "Floor numbered one",
      "Floor numbered four",
      "Floor numbered two"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "122C",
    "n": "122C",
    "number": 122,
    "version": "C",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|C",
    "ask": "[Question 122(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "123A",
    "n": "123A",
    "number": 123,
    "version": "A",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|A",
    "ask": "[Question 123(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "123B",
    "n": "123B",
    "number": 123,
    "version": "B",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|B",
    "ask": "Based on the given arrangement, which of the following statement/s is/are not true?",
    "statements": null,
    "o": [
      "Only III",
      "Only I",
      "Only II",
      "Both I and II",
      "All are true"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "123C",
    "n": "123C",
    "number": 123,
    "version": "C",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|C",
    "ask": "[Question 123(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "124A",
    "n": "124A",
    "number": 124,
    "version": "A",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|A",
    "ask": "[Question 124(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "124B",
    "n": "124B",
    "number": 124,
    "version": "B",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|B",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and so form a group. Which one of the following does not belong to the group?",
    "statements": null,
    "o": [
      "A-N",
      "U-W",
      "D-H",
      "G-L",
      "V-E"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "124C",
    "n": "124C",
    "number": 124,
    "version": "C",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|C",
    "ask": "[Question 124(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "125A",
    "n": "125A",
    "number": 125,
    "version": "A",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|A",
    "ask": "[Question 125(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "125B",
    "n": "125B",
    "number": 125,
    "version": "B",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|B",
    "ask": "How many people sit to the left of Y?",
    "statements": null,
    "o": [
      "One",
      "None",
      "Three",
      "More than three",
      "Two"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "125C",
    "n": "125C",
    "number": 125,
    "version": "C",
    "directionLabel": "Direction (121-125)",
    "directionHeading": "Direction (121-125): Study the given information carefully and answer the given questions.",
    "passageKey": "121-125|C",
    "ask": "[Question 125(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "126A",
    "n": "126A",
    "number": 126,
    "version": "A",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|A",
    "ask": "[Question 126(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "126B",
    "n": "126B",
    "number": 126,
    "version": "B",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|B",
    "ask": "[Question 126(B) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "126C",
    "n": "126C",
    "number": 126,
    "version": "C",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|C",
    "ask": "[Question 126(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "127A",
    "n": "127A",
    "number": 127,
    "version": "A",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|A",
    "ask": "[Question 127(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "127B",
    "n": "127B",
    "number": 127,
    "version": "B",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|B",
    "ask": "Who amongst the following sits to the immediate right of Z?",
    "statements": null,
    "o": [
      "Y",
      "Z's son",
      "The one who faces K",
      "L's only daughter",
      "The one who faces N"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "127C",
    "n": "127C",
    "number": 127,
    "version": "C",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|C",
    "ask": "[Question 127(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "128A",
    "n": "128A",
    "number": 128,
    "version": "A",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|A",
    "ask": "[Question 128(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "128B",
    "n": "128B",
    "number": 128,
    "version": "B",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|B",
    "ask": "Which of the following statements is/are true as per the given arrangement?",
    "statements": null,
    "o": [
      "Only A, B and D",
      "Only B, C and D",
      "Only A and C",
      "Only B and D",
      "All are true"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "128C",
    "n": "128C",
    "number": 128,
    "version": "C",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|C",
    "ask": "[Question 128(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "129A",
    "n": "129A",
    "number": 129,
    "version": "A",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|A",
    "ask": "[Question 129(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "129B",
    "n": "129B",
    "number": 129,
    "version": "B",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|B",
    "ask": "Who amongst the following person faces N?",
    "statements": null,
    "o": [
      "M's brother-in-law",
      "V's father-in-law",
      "K's wife",
      "O's father",
      "W's uncle"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "129C",
    "n": "129C",
    "number": 129,
    "version": "C",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|C",
    "ask": "[Question 129(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "130A",
    "n": "130A",
    "number": 130,
    "version": "A",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|A",
    "ask": "[Question 130(A) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "130B",
    "n": "130B",
    "number": 130,
    "version": "B",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|B",
    "ask": "Four of the following five are alike in a certain way as per the given arrangement and thus form a group. Which one of the following does not belong to that group?",
    "statements": null,
    "o": [
      "N",
      "N's mother",
      "X's mother-in-law",
      "W's aunt",
      "Z"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "130C",
    "n": "130C",
    "number": 130,
    "version": "C",
    "directionLabel": "Direction (126-130)",
    "directionHeading": "Direction (126-130): Read the given information to answer the given questions:",
    "passageKey": "126-130|C",
    "ask": "[Question 130(C) - Refer to question book]",
    "statements": null,
    "o": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4",
      "Option 5"
    ],
    "a": 2,
    "ci": 2
  }
];

// UNCLEAR QUESTIONS (placeholder options - scan not legible):
// 59D, 91B, 91D, 92B, 92D, 93D, 95D, 96D, 97D, 98D, 105C,
// 115A, 116A, 117A, 118A, 119A, 120A, 121A, 121C, 122A, 122C,
// 123A, 123C, 124A, 124C, 125A, 125C, 126A, 126B, 126C, 127A,
// 127C, 128A, 128C, 129A, 129C, 130A, 130C

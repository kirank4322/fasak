// BankPrep Pro - Coding and Decoding Practice Test 1
// 200 Questions: 1-50 x (A-D)
window.QBANK = window.QBANK || {};

window.CODING_DIRECTIONS = [
  {
    "label": "Questions (1-6)",
    "from": 1,
    "to": 6,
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
    "label": "Direction (7-8)",
    "from": 7,
    "to": 8,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "heading",
    "layout": "byVersion",
    "heading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?"
  },
  {
    "label": "Question (9)",
    "from": 9,
    "to": 9,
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
    "label": "Direction (10-14)",
    "from": 10,
    "to": 14,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (10-14): Study the given information carefully to answer the given question:"
  },
  {
    "label": "Direction (15-19)",
    "from": 15,
    "to": 19,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives."
  },
  {
    "label": "Direction (20-24)",
    "from": 20,
    "to": 24,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow."
  },
  {
    "label": "Direction (25-28)",
    "from": 25,
    "to": 28,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (25-28): Study the following information carefully to answer the given questions."
  },
  {
    "label": "Direction (29-33)",
    "from": 29,
    "to": 33,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (29-33): Study the following information to answer the given question:"
  },
  {
    "label": "Direction (34-36)",
    "from": 34,
    "to": 36,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (34-36): Read the given information to answer the given questions:"
  },
  {
    "label": "Direction (37-40)",
    "from": 37,
    "to": 40,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (37-40): In this question a group of letters/ numbers/ symbols followed by five combinations of symbols/ letters have been given. You have to find out which of the combinations correctly represents the group of letters/ numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:"
  },
  {
    "label": "Direction (41-43)",
    "from": 41,
    "to": 43,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (41-43): Study the following coding scheme to answer the given question."
  },
  {
    "label": "Direction (44-47)",
    "from": 44,
    "to": 47,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (44-47): Study the given information carefully to answer the questions below:"
  },
  {
    "label": "Direction (48-50)",
    "from": 48,
    "to": 50,
    "versions": [
      "A",
      "B",
      "C",
      "D"
    ],
    "type": "passage",
    "layout": "byVersion",
    "heading": "Direction (48-50):"
  }
];

window.CODING_HEADING_OVERRIDES = {
  "37-40|B": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
  "37-40|C": "Direction (37-40): In this question a group of letters followed by five combinations of numbers / symbols have been given. You have to find out which of the combinations correctly represents the group of letters based on the following coding system and the conditions and mark that combination as your answer :",
  "37-40|D": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:"
};

window.CODING_PASSAGES = {
  "10-14|A": "In a certain code language,\n**'telephone lines are busy'** is written as 'vk jd ba ef'\n**'draw two parallel lines'** is written as 'qn vk hi om'\n**'busy people never draw'** is written as 'tx ba su hi'\n**'two lines are intersecting'** is written as 'ml om jd vk'\n(Note: All codes are two letter codes only)",
  "10-14|B": "In a certain code language,\n**'students are learning fast'** is written as 'bi se la du'\n**'learning in time increases'** is written as 'du te vo ke'\n**'study fast with time'** is written as 'te zi la ja'\n**'time for study increases'** is written as 'qi te zi ke'\n(Note: All codes are two letter codes only)",
  "10-14|C": "In a certain code language,\n**'today people change more'** is written as 'ln pc dk sr'\n**'more live good change'** is written as 'ba sr pc gd'\n**'people today health money'** is written as 'kx vb dk ln'\n**'money change today live'** is written as 'dk ba kx sr'\n(Note: All codes are two letter codes only)",
  "10-14|D": "In a certain code language,\n**'school life very interest'** is written as 'tc wa mk rt'\n**'student likes games very'** is written as 'tc op sv xe'\n**'interest college life teachers'** is written as 'rt mk hl kn'\n**'games life more college'** is written as 'hl rt op gd'\n(Note: All codes are two letter codes only)",
  "15-19|A": "Column-I | Column-II\n1. CHOOSE | a. q n i j\n2. DRANK | b. g e q\n3. LIGHTING | c. j a w c j g a q\n4. ANT | d. e g x n p\n5. TIED | e. c h y e x\n6. CRAWL | f. m t w i t h",
  "15-19|B": "Column-I | Column-II\n1. FORTUNE | a. j c a u y\n2. CENTER | b. d n c j f n y u\n3. EXACT | c. r j x g\n4. WITHDRAW | d. c h g a x k j\n5. ROSE | e. v x j h x c\n6. DRAFT | f. x c v y t",
  "15-19|C": "Column-I | Column-II\n1. AGENT | a. t b z h\n2. CAPTURE | b. x z l h e l\n3. LAMP | c. e t h\n4. PARROT | d. k m h s e\n5. MAT | e. h w k r\n6. BANK | f. q v z l e s h",
  "15-19|D": "Column-I | Column-II\n1. DESK | a. e j x h j p\n2. HANGER | b. c v p d r v p\n3. TIGER | c. w x z p\n4. GENUINE | d. q c v g p x j c\n5. INDIRECT | e. r j v m p s\n6. BORDER | f. r g j c p",
  "20-24|A": "Word | Coded form\nDEAR | (7) (21) (21) (7)\nYOB | (7) (14) (7)\nOWE | (1) (7) (1)\nVEER | (7) (28) (28) (7)\nFOUR | (7) (21) (21) (7)\nBIG | (7) (14) (7)\nRUDE | (7) (35) (7) (35)\nPOOR | (7) (28) (28) (7)\nEXIT | (45) (7) (45) (7)\nARE | (1) (7) (1)\nLIVE | (7) (35) (7) (35)\nARID | (45) (7) (45) (7)",
  "20-24|B": "Word | Coded form\nLOVE | (6) (18) (6) (18)\nNAP | (6) (12) (6)\nONE | (45) (6) (45)\nCOOL | (6) (30) (30) (6)\nHEAR | (6) (32) (32) (6)\nSUN | (6) (12) (6)\nTIME | (6) (18) (6) (18)\nFEET | (6) (30) (30) (6)\nSAND | (6) (24) (6) (6)\nICE | (45) (6) (45)\nEVIL | (1) (6) (1) (6)",
  "20-24|C": "Word | Coded form\nMEET | (8) (32) (32) (8)\nOUR | (16) (16) (8)\nRAG | (8) (38) (8)\nHAIR | (8) (56) (56) (8)\nMOVE | (8) (47) (8) (47)\nPOT | (8) (38) (8)\nLIFE | (8) (47) (8) (47)\nCOOK | (8) (32) (32) (8)\nBEAM | (8) (56) (56) (8)\nAIR | (16) (16) (8)",
  "20-24|D": "Word | Coded form\nCOAT | (4) (8) (8) (4)\nICE | (16) (4) (16)\nNEW | (4) (36) (4)\nGOLD | (4) (24) (4) (4)\nKEEP | (4) (20) (20) (4)\nFAIR | (4) (8) (8) (4)\nTOP | (4) (36) (4)\nNOSE | (4) (26) (4) (26)\nPUSH | (4) (24) (4) (4)\nEYE | (16) (4) (16)\nGAME | (4) (26) (4) (26)",
  "25-28|A": "In a certain code language-\n**\"work for earning money\"** is coded as \"Go3 None5 Xor4 Farnin7\"\n**\"like six years passed\"** is coded as \"Ti3 Qasse6 Zear5 Mik4\"\n**\"hence good amount received\"** is coded as \"Seceive8 Ienc5 Hoo4 Bmoun6\"",
  "25-28|B": "In a certain code language-\n**\"bank knows customer them\"** is coded as \"Lnow5 Uhe4 Can4 Dustome8\"\n**\"writing each mistake big\"** is coded as \"Ci3 Xritin7 Fac4 Nistak7\"\n**\"travel change area from\"** is coded as \"Bre4 Urave6 Gro4 Dhang6\"",
  "25-28|C": "In a certain code language-\n**\"more income get work\"** is coded as \"6ncomF 4orL 3eU 4orF\"\n**\"growth slow range level\"** is coded as \"5eveM 6rowtI 4loX 5angF\"\n**\"economy down index rate\"** is coded as \"4owO 4atF 7conomZ 5ndeY\"",
  "25-28|D": "In a certain code language-\n**\"public speeches country study\"** is coded as \"Bountr7 Rtud5 Oubli6 Rpeeche8\"\n**\"power choice mobile new\"** is coded as \"Lobil6 Oowe5 Me3 Bhoic6\"\n**\"designs clothes are good\"** is coded as \"Zr3 Cesign7 Foo4 Blothe7\"",
  "29-33|A": "In a certain code,\n**'give solution for problem'** is coded as '*N8 #R3 %M7 @E4'\n**'pure fruits sell great'** is coded as '@T5 %E4 *L4 #S6'\n**'pet sensed ghostly farm'** is coded as '#M4 *D6 @Y7 %T3'\n**'spa guards picked flake'** is coded as '%D6 @S6 #E5 *A3'\n(Note: All the given codes comprise of a digit, symbol and an English alphabet)",
  "29-33|B": "In a certain code,\n**'squid baby video monkey'** is coded as '%Y4 &Y6 $D5 @O5'\n**'moon violin sauce bread'** is coded as '@N6 %D5 &N4 $E5'\n**'van mouth button soap'** is coded as '&H5 $P4 @N3 %N6'\n**'bucket sharpner violet milk'** is coded as '&K4 %T6 @T6 $R8'\n(Note: All the given codes comprise of a digit, symbol and an English alphabet)",
  "29-33|C": "In a certain code,\n**'proud moment take charge'** is coded as '$C5 @P4 %T5 $M20'\n**'house loan basic knife'** is coded as '@K5 @B3 %L14 @H5'\n**'some gold willing and'** is coded as '%G4 ^A4 %S5 #W7'\n**'energy rate more travel'** is coded as '%M5 $E25 $T12 %R5'\n(Note: All the given codes comprise of a digit, symbol and an English alphabet)",
  "29-33|D": "In a certain code,\n**'bright future each interest'** is coded as 'T^9 E%6 T%2 H@5'\n**'radio climate hope package'** is coded as 'E#3 O$18 E#16 E@8'\n**'narrow slowly drive floral'** is coded as 'L%6 W%14 Y%19 E$4'\n**'killing advance medium rate'** is coded as 'E@18 M%13 E#1 G#11'\n(Note: All the given codes comprise of a digit, symbol and an English alphabet)",
  "34-36|A": "In a certain code language :\n**\"went for picnic yesterday\"** is coded as \"&* #\u03c0 \u0394! \u0398\u00a5\"\n**\"fresh pool had come\"** is coded as \"@\u03b2 \u0394\u03c6 &\u03b4 $\u00ae\"\n**\"you may close doors\"** is coded as \"+\u03a9 \u03a3\u00a9 @\u03c8 #\u20ac\"\n(Note: All the given codes contain two symbols only)",
  "34-36|B": "In a certain code language :\n**\"mother sacrifice for children\"** is coded as \"*\u03b2 @\u00a9 #\u03c6 !\u03c0\"\n**\"change failures strong people\"** is coded as \"#\u20ac ^\u03c8 *\u00ae !\u03b4\"\n**\"soldier priority nation hands\"** is coded as \"^\u03a9 #\u00a5 &\u03a3 $\u0398\"\n(Note: All the given codes contain two symbols only)",
  "34-36|C": "In a certain code language :\n**\"king ship ready going\"** is coded as \"@! &\u00a5 *\u03bc %\u03c0\"\n**\"severe royalty never do\"** is coded as \"@\u03c6 +\u03b4 %\u03b2 $\u00ae\"\n**\"guilty may duty turn\"** is coded as \"\u0394\u20ac \u03a3\u00a9 &\u03a9 $\u03c8\"\n(Note: All the given codes contain two symbols only)",
  "34-36|D": "In a certain code language :\n**\"believe traditional values good\"** is coded as \"\u221e* &\u03c0 \u0394! \u0398\u00a5\"\n**\"vast knowledge more benefits\"** is coded as \"^\u03b2 \u0394\u03c6 #\u03b4 &\u00ae\"\n**\"given permit music heaven\"** is coded as \"#\u03a9 \u03a3\u00a9 \u221e\u03c8 $\u20ac\"\n(Note: All the given codes contain two symbols only)",
  "37-40|A": "Letters/Numbers/Symbols | \u00a9 | 8 | \u00a3 | 4 | A | & | O | 5 | \u221e | U | 7 | \u03bc | 6 | S | V | # | 9 | X\nSymbols/Letters Code | B | ! | T | C | \u20ac | N | M | * | Z | R | Q | K | D | $ | \u03a9 | G | Y | %\n\n**Conditions:**\n\n(i) If the first element is a symbol and the last element is an odd number, the codes for both these elements are to be coded as the code for the symbol.\n\n(ii) If first element is an even number and last element is a consonant, then the codes for both are to be interchanged.\n\n(iii) If an even number is immediately followed by a vowel, then even number is to be coded as \u03a3.\n\n(iv) If a vowel is immediately preceded by a symbol, then both are to be coded as \u03b1.\n\n(Note: Counting is done from left to right. If more than one conditions are applicable then all of them are to be followed.)",
  "37-40|B": "Number/Symbol | 4 | @ | 5 | ^ | + | 2 | 7 | 8 | & | # | % | 6 | 3 | $ | 9\nLetters code | H | D | A | T | U | E | M | L | P | Z | B | K | X | G | Y\n\n**Conditions:**\n\n(i) If the first element and last elements are symbols then their codes are to be interchanged.\n\n(ii) If a symbol is immediately followed as well as immediately preceded by a number then that symbol is to be coded as 1.\n\n(iii) If the last element is an odd number, then the second element from left end is to be coded as the code of that odd number.\n\n(iv) If the third element is an even number then the code of that even number is to be interchanged with the code of the first element.\n\n(Note: Counting is done from left to right. If more than one conditions are applicable then all of them are to be followed.)",
  "37-40|C": "Letter | D | N | W | A | S | E | K | T | O | L | P | U | Z | Q\nNumber/Symbol Codes | 4 | % | $ | 3 | @ | 8 | & | 5 | 1 | + | 2 | # | 6 | 7\n\n**Conditions:**\n\n(i) If the first element is a vowel and last element is a consonant, then all the vowels are to be coded as *.\n\n(ii) If both the first and last elements are vowels, then the first vowel is to be coded as the code for the third element.\n\n(iii) If the group of elements does not contain any vowel, the codes for second and last elements are to be interchanged.\n\n(Note: Counting is done from left to right. If more than one conditions are applicable then all of them are to be followed.)",
  "37-40|D": "Number/Symbol | @ | 9 | 7 | ^ | % | 8 | + | 3 | 2 | # | 6 | $ | * | 5 | 4\nLetter Code | M | B | W | L | U | H | F | A | R | P | T | K | C | Q | E\n\n**Conditions:**\n\n(i) If the first element is a perfect square and the last element a symbol, the codes for both of them are to be interchanged.\n\n(ii) If first element is an odd digit and last an even digit, the codes for both of them are be coded as the code for the even number.\n\n(iii) If both first and last elements are symbols, all the numbers are to be coded as &.\n\n(Note: Counting is done from left to right. If more than one conditions are applicable then all of them are to be followed.)",
  "41-43|A": "In a certain code language, the following coding scheme is used. All the alphabets of English alphabetical series (except vowels) are coded by numbering them in\n\nascending order from 1 to 8 i.e. B is coded as 1, C is coded as 2 and so on up to K which is coded as 8. After K- L is again coded as 1, M is coded as 2 and so on.\n\nThus, only numbers from 1 to 8 are used for coding.\n\nFor e.g.: the word 'PAINTER' is coded as : '4%@38$6'.\n\nThus, for some alphabets symbol codes are used while for others number codes are used as per some logic in the coding scheme.\n\nThe following conditions are also to be applied for coding:\n\n\u2022 If a word begins and also ends with a vowel, then the second letter of the word is to be coded as *.\n\n\u2022 If the word begins with a vowel but ends with a consonant, then the codes of all the consonants are to be changed to the next digit of higher value.\n\n\u2022 If the word has more than 3 vowels then, the first two vowels are to be coded as &.\n\n\u2022 If two same vowels or consonants follow one another in a word then both are to be coded as '0'.\n\nPlease Note:\n\n1. The coding of words is done from left to right.\n\n2. When codes are placed in a sentence, they are placed from right to left i.e. the code for the last word is placed at the first position, the code for the second last\n\nword is placed at the second position and so on.\n\n3. If two coding conditions are applicable then both the conditions must be applied.\n\nAs per the above coding scheme:\n\n'AND MAIN' is coded as '2%@3 %44'\n\n'ORANGE PLATE' is coded as '41%8$ #*%35$'\n\n'FRONT SEAT' is coded as '7$%8 46#38'",
  "44-47|A": "In a certain coding scheme, words are coded as per the following conditions:\n\n(i) Firstly, all the consonants in the English alphabetical order are coded in an alphabetical order by numbering them from only 1 to 6 in an ascending order i.e. B is\n\ncoded as 1, C is coded as 2, D is coded as 3 and so on till H is coded as 6. Then J is again coded as 1, K is coded as 2, L is coded as 3 and so on. Then all the vowels\n\nare coded in an ascending order by numbering them from only 1 to 7 in ascending order starting from the number as which Z is coded. For example, if Z is coded as\n\n2 as per the given coding scheme, then A is coded as 2, E as 3 and so on till U is coded as 6.\n\n(ii) After coding the letters as per condition number (i), if two different letters that appear consecutively one after the other in a word are coded by two same digits,\n\nthen the letter which appears after the other letter in the English alphabetical order is coded as \u03c8. For example WHAT will be coded as \u03c8634 and SLOPE will be\n\ncoded as \u03c836\u03c84.\n\n(iii) After coding the letters as per the condition number (i), if a digit is immediately preceded by a digit which is greater than it by '1', then the greater digit is\n\ncoded as \u0394. Therefore, after applying all the conditions (i), (ii) and (iii) PHANTOM will be coded as \u03c863\u0394464.",
  "48-50|A": "In a certain code symbol for 0 (zero) is \u0394 and for 1 is \u03a9. There are no other symbols for any other digit and all numbers are greater than 1 are\n\nwritten using these symbols only based on the following condition: The value of symbol for 1 i.e. \u03a9 remains 1 in the unit's place of a number. Its value doubles every\n\ntime it moves from units place to tens place, from tens place to hundreds place and so on. For example:\n\n1) \u03a9\u0394 The value of this is 2 because \u03a9 is in tens place.\n\n2) \u03a9\u0394\u03a9 The figure \u03a9 in the units place values 1. \u03a9 in the hundreds place values 4. Therefore, the value of the number become 5.",
  "41-43|B": "In a certain code language, the following coding scheme is used. All the alphabets of English alphabetical series (except vowels) are coded by numbering them in\n\nascending order from 1 to 8 i.e. B is coded as 1, C is coded as 2 and so on up to K which is coded as 8. After K- L is again coded as 1, M is coded as 2 and so on.\n\nThus, only numbers from 1 to 8 are used for coding.\n\nFor e.g.: the word 'PAINTER' is coded as : '4%@38$6'.\n\nThus, for some alphabets symbol codes are used while for others number codes are used as per some logic in the coding scheme.\n\nThe following conditions are also to be applied for coding:\n\n\u2022 If a word begins and also ends with a vowel, then the second letter of the word is to be coded as *.\n\n\u2022 If the word begins with a vowel but ends with a consonant, then the codes of all the consonants are to be changed to the next digit of higher value.\n\n\u2022 If the word has more than 3 vowels then, the first two vowels are to be coded as &.\n\n\u2022 If two same vowels or consonants follow one another in a word then both are to be coded as '0'.\n\nPlease Note:\n\n1. The coding of words is done from left to right.\n\n2. When codes are placed in a sentence, they are placed from right to left i.e. the code for the last word is placed at the first position, the code for the second last\n\nword is placed at the second position and so on.\n\n3. If two coding conditions are applicable then both the conditions must be applied.\n\nAs per the above coding scheme:\n\n'AND MAIN' is coded as '2%@3 %44'\n\n'ORANGE PLATE' is coded as '41%8$ #*%35$'\n\n'FRONT SEAT' is coded as '7$%8 46#38'",
  "44-47|B": "In a certain coding scheme, words are coded as per the following conditions:\n\n(i) Firstly, all the consonants in the English alphabetical order are coded in an alphabetical order by numbering them from only 1 to 6 in an ascending order i.e. B is\n\ncoded as 1, C is coded as 2, D is coded as 3 and so on till H is coded as 6. Then J is again coded as 1, K is coded as 2, L is coded as 3 and so on. Then all the vowels\n\nare coded in an ascending order by numbering them from only 1 to 7 in ascending order starting from the number as which Z is coded. For example, if Z is coded as\n\n2 as per the given coding scheme, then A is coded as 2, E as 3 and so on till U is coded as 6.\n\n(ii) After coding the letters as per condition number (i), if two different letters that appear consecutively one after the other in a word are coded by two same digits,\n\nthen the letter which appears after the other letter in the English alphabetical order is coded as \u03c8. For example WHAT will be coded as \u03c8634 and SLOPE will be\n\ncoded as \u03c836\u03c84.\n\n(iii) After coding the letters as per the condition number (i), if a digit is immediately preceded by a digit which is greater than it by '1', then the greater digit is\n\ncoded as \u0394. Therefore, after applying all the conditions (i), (ii) and (iii) PHANTOM will be coded as \u03c863\u0394464.",
  "48-50|B": "In a certain code symbol for 0 (zero) is \u0394 and for 1 is \u03a9. There are no other symbols for any other digit and all numbers are greater than 1 are\n\nwritten using these symbols only based on the following condition: The value of symbol for 1 i.e. \u03a9 remains 1 in the unit's place of a number. Its value doubles every\n\ntime it moves from units place to tens place, from tens place to hundreds place and so on. For example:\n\n1) \u03a9\u0394 The value of this is 2 because \u03a9 is in tens place.\n\n2) \u03a9\u0394\u03a9 The figure \u03a9 in the units place values 1. \u03a9 in the hundreds place values 4. Therefore, the value of the number become 5.",
  "41-43|C": "In a certain code language, the following coding scheme is used. All the alphabets of English alphabetical series (except vowels) are coded by numbering them in\n\nascending order from 1 to 8 i.e. B is coded as 1, C is coded as 2 and so on up to K which is coded as 8. After K- L is again coded as 1, M is coded as 2 and so on.\n\nThus, only numbers from 1 to 8 are used for coding.\n\nFor e.g.: the word 'PAINTER' is coded as : '4%@38$6'.\n\nThus, for some alphabets symbol codes are used while for others number codes are used as per some logic in the coding scheme.\n\nThe following conditions are also to be applied for coding:\n\n\u2022 If a word begins and also ends with a vowel, then the second letter of the word is to be coded as *.\n\n\u2022 If the word begins with a vowel but ends with a consonant, then the codes of all the consonants are to be changed to the next digit of higher value.\n\n\u2022 If the word has more than 3 vowels then, the first two vowels are to be coded as &.\n\n\u2022 If two same vowels or consonants follow one another in a word then both are to be coded as '0'.\n\nPlease Note:\n\n1. The coding of words is done from left to right.\n\n2. When codes are placed in a sentence, they are placed from right to left i.e. the code for the last word is placed at the first position, the code for the second last\n\nword is placed at the second position and so on.\n\n3. If two coding conditions are applicable then both the conditions must be applied.\n\nAs per the above coding scheme:\n\n'AND MAIN' is coded as '2%@3 %44'\n\n'ORANGE PLATE' is coded as '41%8$ #*%35$'\n\n'FRONT SEAT' is coded as '7$%8 46#38'",
  "44-47|C": "In a certain coding scheme, words are coded as per the following conditions:\n\n(i) Firstly, all the consonants in the English alphabetical order are coded in an alphabetical order by numbering them from only 1 to 6 in an ascending order i.e. B is\n\ncoded as 1, C is coded as 2, D is coded as 3 and so on till H is coded as 6. Then J is again coded as 1, K is coded as 2, L is coded as 3 and so on. Then all the vowels\n\nare coded in an ascending order by numbering them from only 1 to 7 in ascending order starting from the number as which Z is coded. For example, if Z is coded as\n\n2 as per the given coding scheme, then A is coded as 2, E as 3 and so on till U is coded as 6.\n\n(ii) After coding the letters as per condition number (i), if two different letters that appear consecutively one after the other in a word are coded by two same digits,\n\nthen the letter which appears after the other letter in the English alphabetical order is coded as \u03c8. For example WHAT will be coded as \u03c8634 and SLOPE will be\n\ncoded as \u03c836\u03c84.\n\n(iii) After coding the letters as per the condition number (i), if a digit is immediately preceded by a digit which is greater than it by '1', then the greater digit is\n\ncoded as \u0394. Therefore, after applying all the conditions (i), (ii) and (iii) PHANTOM will be coded as \u03c863\u0394464.",
  "48-50|C": "In a certain code symbol for 0 (zero) is \u0394 and for 1 is \u03a9. There are no other symbols for any other digit and all numbers are greater than 1 are\n\nwritten using these symbols only based on the following condition: The value of symbol for 1 i.e. \u03a9 remains 1 in the unit's place of a number. Its value doubles every\n\ntime it moves from units place to tens place, from tens place to hundreds place and so on. For example:\n\n1) \u03a9\u0394 The value of this is 2 because \u03a9 is in tens place.\n\n2) \u03a9\u0394\u03a9 The figure \u03a9 in the units place values 1. \u03a9 in the hundreds place values 4. Therefore, the value of the number become 5.",
  "41-43|D": "In a certain code language, the following coding scheme is used. All the alphabets of English alphabetical series (except vowels) are coded by numbering them in\n\nascending order from 1 to 8 i.e. B is coded as 1, C is coded as 2 and so on up to K which is coded as 8. After K- L is again coded as 1, M is coded as 2 and so on.\n\nThus, only numbers from 1 to 8 are used for coding.\n\nFor e.g.: the word 'PAINTER' is coded as : '4%@38$6'.\n\nThus, for some alphabets symbol codes are used while for others number codes are used as per some logic in the coding scheme.\n\nThe following conditions are also to be applied for coding:\n\n\u2022 If a word begins and also ends with a vowel, then the second letter of the word is to be coded as *.\n\n\u2022 If the word begins with a vowel but ends with a consonant, then the codes of all the consonants are to be changed to the next digit of higher value.\n\n\u2022 If the word has more than 3 vowels then, the first two vowels are to be coded as &.\n\n\u2022 If two same vowels or consonants follow one another in a word then both are to be coded as '0'.\n\nPlease Note:\n\n1. The coding of words is done from left to right.\n\n2. When codes are placed in a sentence, they are placed from right to left i.e. the code for the last word is placed at the first position, the code for the second last\n\nword is placed at the second position and so on.\n\n3. If two coding conditions are applicable then both the conditions must be applied.\n\nAs per the above coding scheme:\n\n'AND MAIN' is coded as '2%@3 %44'\n\n'ORANGE PLATE' is coded as '41%8$ #*%35$'\n\n'FRONT SEAT' is coded as '7$%8 46#38'",
  "44-47|D": "In a certain coding scheme, words are coded as per the following conditions:\n\n(i) Firstly, all the consonants in the English alphabetical order are coded in an alphabetical order by numbering them from only 1 to 6 in an ascending order i.e. B is\n\ncoded as 1, C is coded as 2, D is coded as 3 and so on till H is coded as 6. Then J is again coded as 1, K is coded as 2, L is coded as 3 and so on. Then all the vowels\n\nare coded in an ascending order by numbering them from only 1 to 7 in ascending order starting from the number as which Z is coded. For example, if Z is coded as\n\n2 as per the given coding scheme, then A is coded as 2, E as 3 and so on till U is coded as 6.\n\n(ii) After coding the letters as per condition number (i), if two different letters that appear consecutively one after the other in a word are coded by two same digits,\n\nthen the letter which appears after the other letter in the English alphabetical order is coded as \u03c8. For example WHAT will be coded as \u03c8634 and SLOPE will be\n\ncoded as \u03c836\u03c84.\n\n(iii) After coding the letters as per the condition number (i), if a digit is immediately preceded by a digit which is greater than it by '1', then the greater digit is\n\ncoded as \u0394. Therefore, after applying all the conditions (i), (ii) and (iii) PHANTOM will be coded as \u03c863\u0394464.",
  "48-50|D": "In a certain code symbol for 0 (zero) is \u0394 and for 1 is \u03a9. There are no other symbols for any other digit and all numbers are greater than 1 are\n\nwritten using these symbols only based on the following condition: The value of symbol for 1 i.e. \u03a9 remains 1 in the unit's place of a number. Its value doubles every\n\ntime it moves from units place to tens place, from tens place to hundreds place and so on. For example:\n\n1) \u03a9\u0394 The value of this is 2 because \u03a9 is in tens place.\n\n2) \u03a9\u0394\u03a9 The figure \u03a9 in the units place values 1. \u03a9 in the hundreds place values 4. Therefore, the value of the number become 5."
};

window.QBANK["coding-decoding-1"] = [
  {
    "id": "1A",
    "n": "1A",
    "number": 1,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **PRINT** is coded as **SULLR** and **TEARS** is coded as **WHDPQ**, how will **KNOWN** be coded in the same code ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "MPQVM",
      "NQRRM",
      "NQRUL",
      "MPRXO",
      "NQQXL"
    ],
    "o": [
      "MPQVM",
      "NQRRM",
      "NQRUL",
      "MPRXO",
      "NQQXL"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **READY** is coded as **UHDBW** and **STONE** is coded as **VWRLC**, how will **CROWN** be coded in the same code ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "GTRYL",
      "FUQUL",
      "FUSTL",
      "GUSUK",
      "FURUL"
    ],
    "o": [
      "GTRYL",
      "FUQUL",
      "FUSTL",
      "GUSUK",
      "FURUL"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **FIXED** is coded as **ILACB** and **DREAM** is coded as **GUHYK**, how will **BUYER** be coded in the same code ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "EXCPB",
      "EXBCP",
      "FYACQ",
      "EXCBP",
      "FYBCP"
    ],
    "o": [
      "EXCPB",
      "EXBCP",
      "FYACQ",
      "EXCBP",
      "FYBCP"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **ADULT** is coded as **DGXJR** and **GRADE** is coded as **JUDBC**, how will **MOUSE** be coded in the same code ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "PRXQC",
      "OSYOD",
      "PXQCR",
      "OSXQC",
      "PCQRX"
    ],
    "o": [
      "PRXQC",
      "OSYOD",
      "PXQCR",
      "OSXQC",
      "PCQRX"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, if the word '**SHOUTED**' is coded as '**PFNUUGG**', the word '**INSTEAD**' is coded as '**FLRTFCG**', then how will '**DISTURB**' be coded as in",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "AGQTVTE",
      "BGRTVTE",
      "AGRTVTE",
      "BGRTVTE",
      "BGQTVET"
    ],
    "o": [
      "AGQTVTE",
      "BGRTVTE",
      "AGRTVTE",
      "BGRTVTE",
      "BGQTVET"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, if the word '**DESKTOP**' is coded as '**CCPKUQS**', the word '**CHICKEN**' is coded as '**BFFCLGQ**', then how will '**BANKING**' be coded as in",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "AYKKJPJ",
      "BYKJKPJ",
      "AKKYJPJ",
      "AYKKJJP",
      "BZKKJPJ"
    ],
    "o": [
      "AYKKJPJ",
      "BYKJKPJ",
      "AKKYJPJ",
      "AYKKJJP",
      "BZKKJPJ"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, if the word '**DRAWING**' is coded as '**ETDWHLD**', the word '**FORMULA**' is coded as '**GQUMTJX**', then how will '**ACCOUNT**' be coded",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "CEFPTLQ",
      "BEFPTKQ",
      "BEFOTLQ",
      "CFFOTQL",
      "BEGOTKQ"
    ],
    "o": [
      "CEFPTLQ",
      "BEFPTKQ",
      "BEFOTLQ",
      "CFFOTQL",
      "BEGOTKQ"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, if the word '**CAPITAL**' is coded as '**ZYOIUCO**', the word '**STOMACH**' is coded as '**PRNMBEK**', then how will '**GARBAGE**' be coded as",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "DYBQBIH",
      "EYRBBIH",
      "DYQABHI",
      "DYQBBIH",
      "EYQBBJH"
    ],
    "o": [
      "DYBQBIH",
      "EYRBBIH",
      "DYQABHI",
      "DYQBBIH",
      "EYQBBJH"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **PERKS** is coded as &%47@ and similarly **SLIDE** is coded as @6+9%. How will **PRIDE** be coded in the same code language ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "4%9+G",
      "&4+9%",
      "@4+9%",
      "&4+@7",
      "4%9@7"
    ],
    "o": [
      "4%9+G",
      "&4+9%",
      "@4+9%",
      "&4+@7",
      "4%9@7"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **REACT** is coded as @%97$ and similarly **AGAIN** is coded as 989#&. How will **TIGER** be coded in the same code language ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "@#8%@",
      "$#9%7",
      "$&8%@",
      "$#8%@",
      "$#9%%"
    ],
    "o": [
      "@#8%@",
      "$#9%7",
      "$&8%@",
      "$#8%@",
      "$#9%%"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **ARISE** is coded as 7@*53 and similarly **KNOWN** is coded as #4^+4. How will **NOISE** be coded in the same code language ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "4^*53",
      "4#*54",
      "7^*53",
      "4@*57",
      "4@*43"
    ],
    "o": [
      "4^*53",
      "4#*54",
      "7^*53",
      "4@*57",
      "4@*43"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, **DREAM** is coded as @9^%5 and similarly **KILLS** is coded as 3$!!6. How will **MEALS** be coded in the same code language ?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "5%%!6",
      "3^%@6",
      "@^%!6",
      "5^%6!",
      "5^%!6"
    ],
    "o": [
      "5%%!6",
      "3^%@6",
      "@^%!6",
      "5^%6!",
      "5^%!6"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, '**FIRMS**' is written as '**TNSHE**' and '**MEANT**' is coded as '**UOBDL**'. In the same code '_' will be coded as '**ZRDLC**'?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "DMCQY",
      "LCBZQ",
      "DMBCY",
      "BKDSY",
      "BKDLC"
    ],
    "o": [
      "DMCQY",
      "LCBZQ",
      "DMBCY",
      "BKDSY",
      "BKDLC"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, '**MATCH**' is written as '**IDUZL**' and '**OTHER**' is coded as '**SFISN**'. In the same code '_' will be coded as '**SHCPE**'?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "FBQRG",
      "FQBGR",
      "EQBGR",
      "FQBRG",
      "GQBFR"
    ],
    "o": [
      "FBQRG",
      "FQBGR",
      "EQBGR",
      "FQBRG",
      "GQBFR"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, '**TEACH**' is written as '**JECCR**' and '**YOUNG**' is coded as '**IPWMW**'. In the same code '_' will be coded as '**NWSRB**'?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "DQTUL",
      "FVSSJ",
      "DTSQL",
      "DTQUL",
      "FUSRJ"
    ],
    "o": [
      "DQTUL",
      "FVSSJ",
      "DTSQL",
      "DTQUL",
      "FUSRJ"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "In a certain code language, '**GLOBE**' is written as '**HERID**' and '**IMAGE**' is coded as '**HJDJF**'. In the same code '_' will be coded as '**LEBEL**'?",
    "lines": null,
    "body": null,
    "ask": null,
    "options": [
      "OHBIY",
      "OYBIH",
      "OHEBI",
      "OHBIE",
      "OHYBI"
    ],
    "o": [
      "OHBIY",
      "OYBIH",
      "OHEBI",
      "OHBIE",
      "OHYBI"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "What will come next in the series in place of the question mark ?",
    "lines": [
      "AB-3   CE-6   FI-10   JN - 15   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "OU - 20",
      "NS - 20",
      "OT - 21",
      "NU - 21",
      "PS - 22"
    ],
    "o": [
      "OU - 20",
      "NS - 20",
      "OT - 21",
      "NU - 21",
      "PS - 22"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "What will come next in the series in place of the question mark ?",
    "lines": [
      "ZY-21   XV-15   UR-10   QM - 6   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "JE - 5",
      "PK - 6",
      "LG - 3",
      "MG - 3",
      "LG - 2"
    ],
    "o": [
      "JE - 5",
      "PK - 6",
      "LG - 3",
      "MG - 3",
      "LG - 2"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "What will come next in the series in place of the question mark ?",
    "lines": [
      "BC-5   DF-6   GJ-8   KO - 11   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "PU - 14",
      "QU - 16",
      "PV - 15",
      "PU - 15",
      "PR - 16"
    ],
    "o": [
      "PU - 14",
      "QU - 16",
      "PV - 15",
      "PU - 15",
      "PR - 16"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "What will come next in the series in place of the question mark ?",
    "lines": [
      "YX-10   WU-15   TQ-21   PL - 28   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "KE - 36",
      "KG - 36",
      "KL - 26",
      "KF - 38",
      "KF - 36"
    ],
    "o": [
      "KE - 36",
      "KG - 36",
      "KL - 26",
      "KF - 38",
      "KF - 36"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "The following series is based on a particular combination of English alphabets and numbers. Which of the following will come in the place of the question mark (?) in the given series ?",
    "lines": [
      "9Z-20   11A-18   13Y-16   15B-14   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "16B-12",
      "17D-10",
      "16X-10",
      "14D-10",
      "17X-12"
    ],
    "o": [
      "16B-12",
      "17D-10",
      "16X-10",
      "14D-10",
      "17X-12"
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "The following series is based on a particular combination of English alphabets and numbers. Which of the following will come in the place of the question mark (?) in the given series ?",
    "lines": [
      "6F-4   9U-8   12G-12   15T-16   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "16W-12",
      "17X-10",
      "16X-10",
      "18H-20",
      "17x-12"
    ],
    "o": [
      "16W-12",
      "17X-10",
      "16X-10",
      "18H-20",
      "17x-12"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "The following series is based on a particular combination of English alphabets and numbers. Which of the following will come in the place of the question mark (?) in the given series ?",
    "lines": [
      "8W-19   10D-17   12V-15   14E-13   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "16B-12",
      "17D-10",
      "16U-11",
      "14D-10",
      "17X-12"
    ],
    "o": [
      "16B-12",
      "17D-10",
      "16U-11",
      "14D-10",
      "17X-12"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Questions (1-6)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "The following series is based on a particular combination of English alphabets and numbers. Which of the following will come in the place of the question mark (?) in the given series ?",
    "lines": [
      "4J-40   8Q-35   12K-30   16P-25   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "20L-20",
      "32L-20",
      "24L-20",
      "28L-20",
      "20L-15"
    ],
    "o": [
      "20L-20",
      "32L-20",
      "24L-20",
      "28L-20",
      "20L-15"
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "CED   FHG   JLK   OQP   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "TWU",
      "UWV",
      "SUT",
      "TVU",
      "VXW"
    ],
    "o": [
      "TWU",
      "UWV",
      "SUT",
      "TVU",
      "VXW"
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "ACB   DFE   HJI   MON   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "STU",
      "TVU",
      "SUT",
      "TUV",
      "UST"
    ],
    "o": [
      "STU",
      "TVU",
      "SUT",
      "TUV",
      "UST"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "ZXY   VTU   QOP   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "MKL",
      "MLK",
      "KJI",
      "KIJ",
      "KML"
    ],
    "o": [
      "MKL",
      "MLK",
      "KJI",
      "KIJ",
      "KML"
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "WUV   SQR   NLM   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "TWU",
      "HFG",
      "SUT",
      "TVU",
      "VXW"
    ],
    "o": [
      "TWU",
      "HFG",
      "SUT",
      "TVU",
      "VXW"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "BCX   EFV   IJS   ?   TUJ"
    ],
    "body": null,
    "ask": null,
    "options": [
      "MNP",
      "NOT",
      "NOO",
      "NOP",
      "MNO"
    ],
    "o": [
      "MNP",
      "NOT",
      "NOO",
      "NOP",
      "MNO"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "ABZ   DEX   HIU   ?   STL"
    ],
    "body": null,
    "ask": null,
    "options": [
      "MNP",
      "NOQ",
      "NOT",
      "MNQ",
      "MNO"
    ],
    "o": [
      "MNP",
      "NOQ",
      "NOT",
      "MNQ",
      "MNO"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "DEY   GHW   KLT   ?   VWK"
    ],
    "body": null,
    "ask": null,
    "options": [
      "OPP",
      "PQP",
      "PQR",
      "PQO",
      "OPQ"
    ],
    "o": [
      "OPP",
      "PQP",
      "PQR",
      "PQO",
      "OPQ"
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
    "directionLabel": "Direction (7-8)",
    "directionHeading": "Direction (7-8): Based on the English alphabetical order, what will come in place of question mark in the given question ?",
    "passageKey": null,
    "intro": null,
    "lines": [
      "FGA   JKD   OPH   ?"
    ],
    "body": null,
    "ask": null,
    "options": [
      "MNP",
      "NOT",
      "NOO",
      "NOP",
      "UVM"
    ],
    "o": [
      "MNP",
      "NOT",
      "NOO",
      "NOP",
      "UVM"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Question (9)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If in a certain code language, 'for now work hard' is written as 'yu sj mt pi', 'plan more for now' is written as 'pi xl sj rd' and 'hard work for decision' is written as 'pi mt yu ce', then which of the following statements is required in order to find the code for 'work' ? (Note: All the codes are two letter codes only)",
    "lines": null,
    "body": "A. 'sad times are hard' is written as 'ta az mt un'\nB. 'happy to work now' is written as 'yu gh bk sj'\nC. 'more hard work now' is written as 'yu rd sj mt'\nD. 'hard to do work' is written as 'if mt yu bk'\nE. 'plan for decision also' is written as 'ce xl oq pi'.",
    "ask": null,
    "options": [
      "Either D or E",
      "Both A and E",
      "Only D",
      "Only C",
      "Either A or B"
    ],
    "o": [
      "Either D or E",
      "Both A and E",
      "Only D",
      "Only C",
      "Either A or B"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Question (9)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If in a certain code language, 'play with fun' is written as 'hg fe rd', 'fun time for play' is written as 'rd xl hg sj' and 'play with friends' is written as 'hg fe yt', then which of the following statements is required in order to find the code for 'time'? (Note: All the codes are two letter codes only)",
    "lines": null,
    "body": "A. 'happy to play now' is written as 'hg gh bk st'\nB. 'play with toys' is written as 'hg fe mt'\nC. 'fun time with friends' is written as 'rd xl yt fe'\nD. 'play to win game' is written as 'hg yu bk dv'\nE. 'play for limited time' is written as 'hg xl zw sj'.",
    "ask": null,
    "options": [
      "Either C or E",
      "Both A and E",
      "Only A",
      "Only C",
      "Either A or B"
    ],
    "o": [
      "Either C or E",
      "Both A and E",
      "Only A",
      "Only C",
      "Either A or B"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Question (9)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If in a certain code language, 'go to school' is written as 'jk yt mn', 'school is very big' is written as 'tg mn zr sx' and 'go to office' is written as 'ht yt jk', then which of the following statements is required in order to find the code for 'go'? (Note: All the codes are two letter codes only)",
    "lines": null,
    "body": "A. 'go to park' is written as 'xl yt jk'\nB. 'school is very old' is written as 'tg mn sx da'\nC. 'office is very busy' is written as 'tg ht sx yz'\nD. 'go to learn' is written as 'ul yt jk'\nE. 'school for go' is written as 'we mn yt'.",
    "ask": null,
    "options": [
      "Either A or D",
      "Only E",
      "Only A",
      "Only C",
      "Either A or B"
    ],
    "o": [
      "Either A or D",
      "Only E",
      "Only A",
      "Only C",
      "Either A or B"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Question (9)",
    "directionHeading": null,
    "passageKey": null,
    "intro": "If in a certain code language, 'read a book' is written as 'kj op sr', 'book is very old' is written as 'mn op bk yt' and 'read a news paper' is written as 'rt sr kj gh', then which of the following statements is required in order to find the code for 'read'? (Note: All the codes are two letter codes only)",
    "lines": null,
    "body": "A. 'read a magazine' is written as 'kj pi sr'\nB. 'book is very interesting' is written as 'mn le op yt'\nC. 'news paper is very old' is written as 'yt bk gh mn rt'\nD. 'read to learn' is written as 'za wc sr'\nE. 'book for read' is written as 'kr op sr'.",
    "ask": null,
    "options": [
      "Either D or E",
      "Only A",
      "Only C",
      "Only B",
      "Either A or D"
    ],
    "o": [
      "Either D or E",
      "Only A",
      "Only C",
      "Only B",
      "Either A or D"
    ],
    "a": 0,
    "ci": 0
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'people' in the given code language ?",
    "options": [
      "Either 'su' or 'tx'",
      "None",
      "qn",
      "either 'ml' or 'jd'",
      "vk"
    ],
    "o": [
      "Either 'su' or 'tx'",
      "None",
      "qn",
      "either 'ml' or 'jd'",
      "vk"
    ],
    "a": 0,
    "ci": 0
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'students' in the given code language ?",
    "options": [
      "Either 'bi' or 'la'",
      "None",
      "vo",
      "Either 'se' or 'bi'",
      "ke"
    ],
    "o": [
      "Either 'bi' or 'la'",
      "None",
      "vo",
      "Either 'se' or 'bi'",
      "ke"
    ],
    "a": 3,
    "ci": 3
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'money' in the given code language ?",
    "options": [
      "vb",
      "sr",
      "pc",
      "kx",
      "ln"
    ],
    "o": [
      "vb",
      "sr",
      "pc",
      "kx",
      "ln"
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'student' in the given code language ?",
    "options": [
      "Either 'sv' or 'xe'",
      "hl",
      "tc",
      "either 'xe' or 'mk'",
      "gd"
    ],
    "o": [
      "Either 'sv' or 'xe'",
      "hl",
      "tc",
      "either 'xe' or 'mk'",
      "gd"
    ],
    "a": 0,
    "ci": 0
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'draw parallel' in the given code language ?",
    "options": [
      "qn hi",
      "jd ml",
      "hi om",
      "None",
      "ml qn"
    ],
    "o": [
      "qn hi",
      "jd ml",
      "hi om",
      "None",
      "ml qn"
    ],
    "a": 0,
    "ci": 0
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'time fast' in the given code language ?",
    "options": [
      "la ja",
      "ja zi",
      "la te",
      "qi te",
      "du vo"
    ],
    "o": [
      "la ja",
      "ja zi",
      "la te",
      "qi te",
      "du vo"
    ],
    "a": 2,
    "ci": 2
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'change today' in the given code language ?",
    "options": [
      "dk sr",
      "sr gd",
      "ln dk",
      "None",
      "pc vb"
    ],
    "o": [
      "dk sr",
      "sr gd",
      "ln dk",
      "None",
      "pc vb"
    ],
    "a": 0,
    "ci": 0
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'teachers life' in the given code language ?",
    "options": [
      "kn tc",
      "hl rt",
      "op kn",
      "None",
      "rt kn"
    ],
    "o": [
      "kn tc",
      "hl rt",
      "op kn",
      "None",
      "rt kn"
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'telephone' in the given code language ?",
    "options": [
      "qn",
      "vk",
      "None",
      "ml",
      "ef"
    ],
    "o": [
      "qn",
      "vk",
      "None",
      "ml",
      "ef"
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'study' in the given code language ?",
    "options": [
      "ke",
      "zi",
      "None",
      "du",
      "ja"
    ],
    "o": [
      "ke",
      "zi",
      "None",
      "du",
      "ja"
    ],
    "a": 1,
    "ci": 1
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'live' in the given code language ?",
    "options": [
      "pc",
      "vb",
      "ba",
      "ln",
      "dk"
    ],
    "o": [
      "pc",
      "vb",
      "ba",
      "ln",
      "dk"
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for 'interest' in the given code language ?",
    "options": [
      "tc",
      "wa",
      "mk",
      "gd",
      "hl"
    ],
    "o": [
      "tc",
      "wa",
      "mk",
      "gd",
      "hl"
    ],
    "a": 2,
    "ci": 2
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, what does the code 'ba' stand for?",
    "options": [
      "lines",
      "two",
      "parallel",
      "are",
      "busy"
    ],
    "o": [
      "lines",
      "two",
      "parallel",
      "are",
      "busy"
    ],
    "a": 4,
    "ci": 4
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, what does the code 'ke' stand for?",
    "options": [
      "for",
      "are",
      "with",
      "in",
      "increases"
    ],
    "o": [
      "for",
      "are",
      "with",
      "in",
      "increases"
    ],
    "a": 4,
    "ci": 4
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, what does the code 'vb' stand for?",
    "options": [
      "change",
      "health",
      "good",
      "more",
      "money"
    ],
    "o": [
      "change",
      "health",
      "good",
      "more",
      "money"
    ],
    "a": 1,
    "ci": 1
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, what does the code 'op' stand for?",
    "options": [
      "very",
      "likes",
      "more",
      "games",
      "school"
    ],
    "o": [
      "very",
      "likes",
      "more",
      "games",
      "school"
    ],
    "a": 3,
    "ci": 3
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What may be the possible code for 'lines intersecting together' in the given code language ?",
    "options": [
      "ml cz hi",
      "cz ml vk",
      "vk qn cz",
      "ml vk ef",
      "jd om cz"
    ],
    "o": [
      "ml cz hi",
      "cz ml vk",
      "vk qn cz",
      "ml vk ef",
      "jd om cz"
    ],
    "a": 1,
    "ci": 1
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What may be the possible code for 'with common for' in the given code language?",
    "options": [
      "ut ja vo",
      "qi ut du",
      "ja ut qi",
      "la zi ut",
      "ut ke ja"
    ],
    "o": [
      "ut ja vo",
      "qi ut du",
      "ja ut qi",
      "la zi ut",
      "ut ke ja"
    ],
    "a": 2,
    "ci": 2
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What may be the possible code for 'good habit people' in the given code language ?",
    "options": [
      "gd ht kx",
      "ln ht sr",
      "ht ln gd",
      "ba ln ht",
      "gd ht dk"
    ],
    "o": [
      "gd ht kx",
      "ln ht sr",
      "ht ln gd",
      "ba ln ht",
      "gd ht dk"
    ],
    "a": 2,
    "ci": 2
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
    "directionHeading": "Direction (10-14): Study the given information carefully to answer the given question:",
    "passageKey": "10-14|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What may be the possible code for 'school books more' in the given code language?",
    "options": [
      "cz gd wa",
      "gd cz kn",
      "rt cz wa",
      "wa op cz",
      "tc cz gd"
    ],
    "o": [
      "cz gd wa",
      "gd cz kn",
      "rt cz wa",
      "wa op cz",
      "tc cz gd"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|A",
    "intro": "Code for the letter:",
    "lines": [
      "K"
    ],
    "body": null,
    "ask": null,
    "options": [
      "p",
      "g",
      "n",
      "x",
      "q"
    ],
    "o": [
      "p",
      "g",
      "n",
      "x",
      "q"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|B",
    "intro": "Code for the letter:",
    "lines": [
      "X"
    ],
    "body": null,
    "ask": null,
    "options": [
      "v",
      "c",
      "t",
      "j",
      "u"
    ],
    "o": [
      "v",
      "c",
      "t",
      "j",
      "u"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|C",
    "intro": "Code for the letter:",
    "lines": [
      "T"
    ],
    "body": null,
    "ask": null,
    "options": [
      "z",
      "b",
      "e",
      "x",
      "k"
    ],
    "o": [
      "z",
      "b",
      "e",
      "x",
      "k"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|D",
    "intro": "Code for the letter:",
    "lines": [
      "D"
    ],
    "body": null,
    "ask": null,
    "options": [
      "m",
      "v",
      "g",
      "x",
      "e"
    ],
    "o": [
      "m",
      "v",
      "g",
      "x",
      "e"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|A",
    "intro": "Code for the letter:",
    "lines": [
      "T"
    ],
    "body": null,
    "ask": null,
    "options": [
      "h",
      "e",
      "q",
      "Either (2) or (3)",
      "p"
    ],
    "o": [
      "h",
      "e",
      "q",
      "Either (2) or (3)",
      "p"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|B",
    "intro": "Code for the letter:",
    "lines": [
      "R"
    ],
    "body": null,
    "ask": null,
    "options": [
      "g",
      "j",
      "k",
      "Either (2) or (3)",
      "y"
    ],
    "o": [
      "g",
      "j",
      "k",
      "Either (2) or (3)",
      "y"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|C",
    "intro": "Code for the letter:",
    "lines": [
      "P"
    ],
    "body": null,
    "ask": null,
    "options": [
      "m",
      "z",
      "v",
      "Either (2) or (3)",
      "w"
    ],
    "o": [
      "m",
      "z",
      "v",
      "Either (2) or (3)",
      "w"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|D",
    "intro": "Code for the letter:",
    "lines": [
      "I"
    ],
    "body": null,
    "ask": null,
    "options": [
      "c",
      "j",
      "v",
      "Either (2) or (3)",
      "h"
    ],
    "o": [
      "c",
      "j",
      "v",
      "Either (2) or (3)",
      "h"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|A",
    "intro": "Code for the letter:",
    "lines": [
      "S"
    ],
    "body": null,
    "ask": null,
    "options": [
      "i",
      "m",
      "h",
      "t",
      "n"
    ],
    "o": [
      "i",
      "m",
      "h",
      "t",
      "n"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|B",
    "intro": "Code for the letter:",
    "lines": [
      "T"
    ],
    "body": null,
    "ask": null,
    "options": [
      "c",
      "n",
      "v",
      "k",
      "a"
    ],
    "o": [
      "c",
      "n",
      "v",
      "k",
      "a"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|C",
    "intro": "Code for the letter:",
    "lines": [
      "E"
    ],
    "body": null,
    "ask": null,
    "options": [
      "h",
      "r",
      "w",
      "k",
      "s"
    ],
    "o": [
      "h",
      "r",
      "w",
      "k",
      "s"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|D",
    "intro": "Code for the letter:",
    "lines": [
      "R"
    ],
    "body": null,
    "ask": null,
    "options": [
      "d",
      "j",
      "z",
      "s",
      "p"
    ],
    "o": [
      "d",
      "j",
      "z",
      "s",
      "p"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|A",
    "intro": "Code for the letter:",
    "lines": [
      "G"
    ],
    "body": null,
    "ask": null,
    "options": [
      "j",
      "a",
      "w",
      "Either (1) or (2)",
      "p"
    ],
    "o": [
      "j",
      "a",
      "w",
      "Either (1) or (2)",
      "p"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|B",
    "intro": "Code for the letter:",
    "lines": [
      "H"
    ],
    "body": null,
    "ask": null,
    "options": [
      "d",
      "f",
      "n",
      "Either (1) or (2)",
      "u"
    ],
    "o": [
      "d",
      "f",
      "n",
      "Either (1) or (2)",
      "u"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|C",
    "intro": "Code for the letter:",
    "lines": [
      "M"
    ],
    "body": null,
    "ask": null,
    "options": [
      "b",
      "l",
      "t",
      "Either (1) or (3)",
      "e"
    ],
    "o": [
      "b",
      "l",
      "t",
      "Either (1) or (3)",
      "e"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|D",
    "intro": "Code for the letter:",
    "lines": [
      "C"
    ],
    "body": null,
    "ask": null,
    "options": [
      "e",
      "d",
      "r",
      "Either (1) or (2)",
      "q"
    ],
    "o": [
      "e",
      "d",
      "r",
      "Either (1) or (2)",
      "q"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|A",
    "intro": "Code for the letter:",
    "lines": [
      "W"
    ],
    "body": null,
    "ask": null,
    "options": [
      "x",
      "c",
      "e",
      "y",
      "w"
    ],
    "o": [
      "x",
      "c",
      "e",
      "y",
      "w"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|B",
    "intro": "Code for the letter:",
    "lines": [
      "N"
    ],
    "body": null,
    "ask": null,
    "options": [
      "x",
      "c",
      "h",
      "v",
      "r"
    ],
    "o": [
      "x",
      "c",
      "h",
      "v",
      "r"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|C",
    "intro": "Code for the letter:",
    "lines": [
      "R"
    ],
    "body": null,
    "ask": null,
    "options": [
      "t",
      "l",
      "q",
      "h",
      "x"
    ],
    "o": [
      "t",
      "l",
      "q",
      "h",
      "x"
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
    "directionLabel": "Direction (15-19)",
    "directionHeading": "Direction (15-19): In column I below, some words are given. In column II, their codes are given but they are not arranged in the same order in which they are in Column I. Study the letters in both the columns and find out the code to the letter given in each of the following questions, from among the given alternatives.",
    "passageKey": "15-19|D",
    "intro": "Code for the letter:",
    "lines": [
      "N"
    ],
    "body": null,
    "ask": null,
    "options": [
      "w",
      "q",
      "v",
      "d",
      "p"
    ],
    "o": [
      "w",
      "q",
      "v",
      "d",
      "p"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|A",
    "intro": null,
    "lines": [
      "NOSE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(7)(21)(21)(7)",
      "(7)(14)(7)(42)",
      "(7)(42)(7)(42)",
      "(7)(21)(7)(21)",
      "(7)(35)(7)(35)"
    ],
    "o": [
      "(7)(21)(21)(7)",
      "(7)(14)(7)(42)",
      "(7)(42)(7)(42)",
      "(7)(21)(7)(21)",
      "(7)(35)(7)(35)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|B",
    "intro": null,
    "lines": [
      "KICK"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(6)(30)(6)(30)",
      "(6)(24)(6)(6)",
      "(6)(12)(6)(6)",
      "(6)(24)(6)(24)",
      "(6)(45)(6)(6)"
    ],
    "o": [
      "(6)(30)(6)(30)",
      "(6)(24)(6)(6)",
      "(6)(12)(6)(6)",
      "(6)(24)(6)(24)",
      "(6)(45)(6)(6)"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|C",
    "intro": null,
    "lines": [
      "GOOD"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(8)(32)(32)(8)",
      "(8)(16)(16)(8)",
      "(8)(56)(56)(8)",
      "(8)(47)(47)(8)",
      "(8)(38)(38)(8)"
    ],
    "o": [
      "(8)(32)(32)(8)",
      "(8)(16)(16)(8)",
      "(8)(56)(56)(8)",
      "(8)(47)(47)(8)",
      "(8)(38)(38)(8)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|D",
    "intro": null,
    "lines": [
      "FACE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(4)(26)(4)(26)",
      "(4)(20)(4)(20)",
      "(4)(8)(4)(8)",
      "(4)(16)(16)(4)",
      "(4)(24)(4)(4)"
    ],
    "o": [
      "(4)(26)(4)(26)",
      "(4)(20)(4)(20)",
      "(4)(8)(4)(8)",
      "(4)(16)(16)(4)",
      "(4)(24)(4)(4)"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|A",
    "intro": null,
    "lines": [
      "PUN"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(7)(1)(7)",
      "(1)(7)(1)",
      "(42)(7)(42)",
      "(7)(14)(7)",
      "(7)(35)(7)"
    ],
    "o": [
      "(7)(1)(7)",
      "(1)(7)(1)",
      "(42)(7)(42)",
      "(7)(14)(7)",
      "(7)(35)(7)"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|B",
    "intro": null,
    "lines": [
      "APE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(45)(6)(45)",
      "(1)(6)(1)",
      "(45)(5)(45)",
      "(6)(12)(6)",
      "(6)(30)(6)"
    ],
    "o": [
      "(45)(6)(45)",
      "(1)(6)(1)",
      "(45)(5)(45)",
      "(6)(12)(6)",
      "(6)(30)(6)"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|C",
    "intro": null,
    "lines": [
      "EAT"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(36)(36)(8)",
      "(8)(38)(8)",
      "(8)(47)(8)",
      "(16)(16)(8)",
      "(47)(47)(8)"
    ],
    "o": [
      "(36)(36)(8)",
      "(8)(38)(8)",
      "(8)(47)(8)",
      "(16)(16)(8)",
      "(47)(47)(8)"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|D",
    "intro": null,
    "lines": [
      "AGE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(4)(36)(4)",
      "(16)(4)(16)",
      "(36)(4)(36)",
      "(8)(4)(4)",
      "(26)(4)(26)"
    ],
    "o": [
      "(4)(36)(4)",
      "(16)(4)(16)",
      "(36)(4)(36)",
      "(8)(4)(4)",
      "(26)(4)(26)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|A",
    "intro": null,
    "lines": [
      "EVIL"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(1)(7)(1)(7)",
      "(42)(14)(42)(14)",
      "(42)(7)(42)(7)",
      "(35)(7)(35)(7)",
      "(45)(7)(45)(7)"
    ],
    "o": [
      "(1)(7)(1)(7)",
      "(42)(14)(42)(14)",
      "(42)(7)(42)(7)",
      "(35)(7)(35)(7)",
      "(45)(7)(45)(7)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|B",
    "intro": null,
    "lines": [
      "LIFE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(6)(12)(6)(12)",
      "(45)(6)(45)(6)",
      "(6)(30)(6)(30)",
      "(24)(6)(24)(6)",
      "(6)(18)(6)(18)"
    ],
    "o": [
      "(6)(12)(6)(12)",
      "(45)(6)(45)(6)",
      "(6)(30)(6)(30)",
      "(24)(6)(24)(6)",
      "(6)(18)(6)(18)"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|C",
    "intro": null,
    "lines": [
      "COME"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(8)(16)(8)(16)",
      "(8)(47)(8)(47)",
      "(8)(32)(8)(32)",
      "(8)(16)(8)(16)",
      "(8)(56)(8)(56)"
    ],
    "o": [
      "(8)(16)(8)(16)",
      "(8)(47)(8)(47)",
      "(8)(32)(8)(32)",
      "(8)(16)(8)(16)",
      "(8)(56)(8)(56)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|D",
    "intro": null,
    "lines": [
      "CASH"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(4)(24)(4)(4)",
      "(4)(24)(24)(4)",
      "(16)(4)(4)(16)",
      "(4)(8)(8)(4)",
      "(4)(20)(20)(4)"
    ],
    "o": [
      "(4)(24)(4)(4)",
      "(4)(24)(24)(4)",
      "(16)(4)(4)(16)",
      "(4)(8)(8)(4)",
      "(4)(20)(20)(4)"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|A",
    "intro": null,
    "lines": [
      "EYE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(1)(7)(1)",
      "(1)(21)(1)",
      "(21)(7)(21)",
      "Cannot be determined",
      "(7)(14)(7)"
    ],
    "o": [
      "(1)(7)(1)",
      "(1)(21)(1)",
      "(21)(7)(21)",
      "Cannot be determined",
      "(7)(14)(7)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|B",
    "intro": null,
    "lines": [
      "BUS"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(6)(24)(6)",
      "(6)(45)(6)",
      "(6)(12)(6)",
      "(6)(1)(6)",
      "Either 1 or 4"
    ],
    "o": [
      "(6)(24)(6)",
      "(6)(45)(6)",
      "(6)(12)(6)",
      "(6)(1)(6)",
      "Either 1 or 4"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|C",
    "intro": null,
    "lines": [
      "NAP"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(8)(24)(8)",
      "(8)(38)(8)",
      "(8)(16)(8)",
      "(16)(61)(8)",
      "Either 1 or 4"
    ],
    "o": [
      "(8)(24)(8)",
      "(8)(38)(8)",
      "(8)(16)(8)",
      "(16)(61)(8)",
      "Either 1 or 4"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|D",
    "intro": null,
    "lines": [
      "GAS"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(4)(24)(4)",
      "(4)(16)(4)",
      "(4)(36)(4)",
      "(4)(24)(4)",
      "Either 1 or 4"
    ],
    "o": [
      "(4)(24)(4)",
      "(4)(16)(4)",
      "(4)(36)(4)",
      "(4)(24)(4)",
      "Either 1 or 4"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|A",
    "intro": null,
    "lines": [
      "PURE"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(7)(42)(7)(42)",
      "(7)(35)(7)(35)",
      "(7)(21)(7)(21)",
      "(7)(14)(7)(14)",
      "(7)(45)(7)(45)"
    ],
    "o": [
      "(7)(42)(7)(42)",
      "(7)(35)(7)(35)",
      "(7)(21)(7)(21)",
      "(7)(14)(7)(14)",
      "(7)(45)(7)(45)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|B",
    "intro": null,
    "lines": [
      "FEEL"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(6)(32)(32)(6)",
      "(6)(18)(6)(18)",
      "(6)(12)(12)(16)",
      "(6)(30)(30)(6)",
      "(6)(45)(6)(45)"
    ],
    "o": [
      "(6)(32)(32)(6)",
      "(6)(18)(6)(18)",
      "(6)(12)(12)(16)",
      "(6)(30)(30)(6)",
      "(6)(45)(6)(45)"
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|C",
    "intro": null,
    "lines": [
      "FOUR"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(8)(32)(32)(8)",
      "(8)(47)(8)(47)",
      "(8)(56)(56)(8)",
      "(8)(38)(38)(8)",
      "(8)(16)(16)(8)"
    ],
    "o": [
      "(8)(32)(32)(8)",
      "(8)(47)(8)(47)",
      "(8)(56)(56)(8)",
      "(8)(38)(38)(8)",
      "(8)(16)(16)(8)"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (20-24)",
    "directionHeading": "Direction (20-24): In a certain code, letters of English alphabet (consonants & vowels) are coded as given for some words. The numeric code for each letter is given in bracket under coded form and corresponds to the letter in the word in same serial order. Study the coded forms of the given words and find out the rules for their codification. Apply those rules and answer the questions that follow.",
    "passageKey": "20-24|D",
    "intro": null,
    "lines": [
      "NEAR"
    ],
    "body": null,
    "ask": null,
    "options": [
      "(4)(24)(8)(4)",
      "(4)(8)(8)(4)",
      "(4)(20)(20)(4)",
      "(4)(16)(4)(16)",
      "(4)(36)(8)(36)"
    ],
    "o": [
      "(4)(24)(8)(4)",
      "(4)(8)(8)(4)",
      "(4)(20)(20)(4)",
      "(4)(16)(4)(16)",
      "(4)(36)(8)(36)"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"last earning was money\"?",
    "options": [
      "Xa3 Mas4 Noney5 Farnin7",
      "None5 Xa3 Mas4 Darnin7",
      "None5 Mas4 Farnin7 Xa3",
      "Mas4 Lone5 Farnin7 Xa3",
      "None of these"
    ],
    "o": [
      "Xa3 Mas4 Noney5 Farnin7",
      "None5 Xa3 Mas4 Darnin7",
      "None5 Mas4 Farnin7 Xa3",
      "Mas4 Lone5 Farnin7 Xa3",
      "None of these"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"country plan mistake\"?",
    "options": [
      "Qla4 Nistak7 Dountr7",
      "Nistake7 Dountr7 Qla4",
      "Nistak7 Qlan5 Dountr7",
      "Qla4 Dountr7 Nistak6",
      "None of these"
    ],
    "o": [
      "Qla4 Nistak7 Dountr7",
      "Nistake7 Dountr7 Qla4",
      "Nistak7 Qlan5 Dountr7",
      "Qla4 Dountr7 Nistak6",
      "None of these"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"maintain economy spend gold\"?",
    "options": [
      "8aintaiO 5pendE 4olE 7conomZ",
      "5penE 8aintaiO 4olE 7conomZ",
      "4olE 6penE 8aintaiO 7conomZ",
      "7conomZ 8aintaiO 4olE 5spenE",
      "None of these"
    ],
    "o": [
      "8aintaiO 5pendE 4olE 7conomZ",
      "5penE 8aintaiO 4olE 7conomZ",
      "4olE 6penE 8aintaiO 7conomZ",
      "7conomZ 8aintaiO 4olE 5spenE",
      "None of these"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"suggestion makes choice\"?",
    "options": [
      "Lake5 Tuggestio10 Bhoic6",
      "Lake5 Ruggestio9 Bhoice6",
      "Lake5 Ruggestio10 Bhoic6",
      "Nake5 Ruggestio10 Bhoic6",
      "Lake7 Ruggestio10 Bhoic6"
    ],
    "o": [
      "Lake5 Tuggestio10 Bhoic6",
      "Lake5 Ruggestio9 Bhoice6",
      "Lake5 Ruggestio10 Bhoic6",
      "Nake5 Ruggestio10 Bhoic6",
      "Lake7 Ruggestio10 Bhoic6"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \"money makes man perfect\" is coded as \"Nake5 Qerfec7 Na3 None5\", then what is the code for \"good people always perfect\" ?",
    "options": [
      "Qeople6 Hoo4 Blway6 Qerfec7",
      "None of these",
      "Hoo4 Qerfec7 Blway6 Qeopl6",
      "Qeople6 Hoo4 Qerfec7 Blway6",
      "Qerfec7 Blway6 Qeople5 Hoo5"
    ],
    "o": [
      "Qeople6 Hoo4 Blway6 Qerfec7",
      "None of these",
      "Hoo4 Qerfec7 Blway6 Qeopl6",
      "Qeople6 Hoo4 Qerfec7 Blway6",
      "Qerfec7 Blway6 Qeople5 Hoo5"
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \"customer things very writing\" is coded as \"Wer4 Dustome8 Xritin7 Uhing6\", then what is the code for \"rural area change things\" ?",
    "options": [
      "Bre4 Uhing6 Sural5 Dhang5",
      "Bre4 Sura5 Dhang7 Uhinge6",
      "Sural5 Bre4 Uhig6 Dhang6",
      "Uhing6 Sura5 Dhang6 Bre4",
      "Bre5 Sura5 Uhings6 Dhang6"
    ],
    "o": [
      "Bre4 Uhing6 Sural5 Dhang5",
      "Bre4 Sura5 Dhang7 Uhinge6",
      "Sural5 Bre4 Uhig6 Dhang6",
      "Uhing6 Sura5 Dhang6 Bre4",
      "Bre5 Sura5 Uhings6 Dhang6"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \"income government rate\" is coded as \"10overnmenU 6ncomF 4atF\", then what is the code for \"splurge government down\" ?",
    "options": [
      "4owO 8plurgF 10overnmenU",
      "7plurgF 4owO 10vernmenU",
      "10overnmenU 4dowO 7plurgF",
      "4owO 9overnmenU 7plurgF",
      "7plurgF 4owO 10overnmenU"
    ],
    "o": [
      "4owO 8plurgF 10overnmenU",
      "7plurgF 4owO 10vernmenU",
      "10overnmenU 4dowO 7plurgF",
      "4owO 9overnmenU 7plurgF",
      "7plurgF 4owO 10overnmenU"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \"great mobile designs available\" is coded as \"Lobil6 Frea5 Zvailabl9 Cesign7\", then what is the code for \"addition mobile great value\" ?",
    "options": [
      "Freat5 Zdditio8 Ualu5 Lobil6",
      "Frea5 Ualu5 Lobol7 Zdditio8",
      "Ualu5 Frea5 Bdditio8 Lobil6",
      "Zdditio8 Ualu5 Lobil6 Frea5",
      "Lobol7 Frea5 Zdditio8 Value5"
    ],
    "o": [
      "Freat5 Zdditio8 Ualu5 Lobil6",
      "Frea5 Ualu5 Lobol7 Zdditio8",
      "Ualu5 Frea5 Bdditio8 Lobil6",
      "Zdditio8 Ualu5 Lobil6 Frea5",
      "Lobol7 Frea5 Zdditio8 Value5"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"hence always wrong hance\"?",
    "options": [
      "Can't be determined",
      "Blway6 Iance5 Xron5 Ienc5",
      "Ianc5 Xron5 Blway5 Ienc5",
      "Ianc5 Xron5 Ienc4 Blways6",
      "Blway6 Ienc5 Ianc5 Xron5"
    ],
    "o": [
      "Can't be determined",
      "Blway6 Iance5 Xron5 Ienc5",
      "Ianc5 Xron5 Blway5 Ienc5",
      "Ianc5 Xron5 Ienc4 Blways6",
      "Blway6 Ienc5 Ianc5 Xron5"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"salary account bank value\"?",
    "options": [
      "Can't be determined",
      "Talar6 Walue5 Can4 Bccoun7",
      "Can4 Talar6 Walu5 Bccoun7",
      "Bccoun7 Can4 Talar5 Walu5",
      "Talar6 Cank4 Walu5 Bccoun7"
    ],
    "o": [
      "Can't be determined",
      "Talar6 Walue5 Can4 Bccoun7",
      "Can4 Talar6 Walu5 Bccoun7",
      "Bccoun7 Can4 Talar5 Walu5",
      "Talar6 Cank4 Walu5 Bccoun7"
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"future happy growth work\"?",
    "options": [
      "6rowtI 4orL 6uturF 5appZ",
      "5appZ 4worL 6uturF 6rowtI",
      "4orL 6rowtI 7appZ 6uturF",
      "6utreF 6rowtI 5appZ 4orL",
      "5appZ 6rowthI 4orL 6uturF"
    ],
    "o": [
      "6rowtI 4orL 6uturF 5appZ",
      "5appZ 4worL 6uturF 6rowtI",
      "4orL 6rowtI 7appZ 6uturF",
      "6utreF 6rowtI 5appZ 4orL",
      "5appZ 6rowthI 4orL 6uturF"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"people change speeches\"?",
    "options": [
      "Bhang6 Rpeeches8 Oeopl6",
      "Oeopl6 Bhang6 Rpeeche8",
      "Bhang6 Oeopl5 Rpeeche8",
      "Rpeeche8 Dhang6 Oeopl6",
      "Rpeeche9 Oeopl6 Bhang6"
    ],
    "o": [
      "Bhang6 Rpeeches8 Oeopl6",
      "Oeopl6 Bhang6 Rpeeche8",
      "Bhang6 Oeopl5 Rpeeche8",
      "Rpeeche8 Dhang6 Oeopl6",
      "Rpeeche9 Oeopl6 Bhang6"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "\"Farming\" is coded as ______.",
    "options": [
      "None of these",
      "Garmin7",
      "Gramin8",
      "Garing8",
      "Earnin7"
    ],
    "o": [
      "None of these",
      "Garmin7",
      "Gramin8",
      "Garing8",
      "Earnin7"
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "\"monthly\" is coded as ________.",
    "options": [
      "None of these",
      "Nonthl7",
      "Nonthyl7",
      "Lonthl7",
      "Nonthl6"
    ],
    "o": [
      "None of these",
      "Nonthl7",
      "Nonthyl7",
      "Lonthl7",
      "Nonthl6"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "\"produce\" is coded as ________.",
    "options": [
      "7roducD",
      "6roducF",
      "7roducF",
      "7roduceF",
      "5roducF"
    ],
    "o": [
      "7roducD",
      "6roducF",
      "7roducF",
      "7roduceF",
      "5roducF"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (25-28)",
    "directionHeading": "Direction (25-28): Study the following information carefully to answer the given questions.",
    "passageKey": "25-28|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "\"technique\" is coded as ________.",
    "options": [
      "Uechniq8",
      "Sechniqu8",
      "Uechniqu9",
      "Sechnique9",
      "Sechniqu9"
    ],
    "o": [
      "Uechniq8",
      "Sechniqu8",
      "Uechniqu9",
      "Sechnique9",
      "Sechniqu9"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, how will 'picked garden fruits' be coded as?",
    "options": [
      "@N6 %D6 *T6",
      "#S6 %D6 @N6",
      "#S6 *D6 %D6",
      "*D6 @N6 *N8",
      "*N8 #S6 @S6"
    ],
    "o": [
      "@N6 %D6 *T6",
      "#S6 %D6 @N6",
      "#S6 *D6 %D6",
      "*D6 @N6 *N8",
      "*N8 #S6 @S6"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, how will 'vinegar snail boat' be coded as?",
    "options": [
      "$L5 @R8 %T4",
      "$L5 @R7 %T4",
      "&L5 @R7 %T4",
      "$L5 %R7 %T4",
      "$L4 @R7 %T4"
    ],
    "o": [
      "$L5 @R8 %T4",
      "$L5 @R7 %T4",
      "&L5 @R7 %T4",
      "$L5 %R7 %T4",
      "$L4 @R7 %T4"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, how will 'teacher could make' be coded as ?",
    "options": [
      "^T18 %M5@C4",
      "@C4 #T18 %M6",
      "@C4 %M5 #T18",
      "%M5 #C4 #T18",
      "@C4 @M5 #T18"
    ],
    "o": [
      "^T18 %M5@C4",
      "@C4 #T18 %M6",
      "@C4 %M5 #T18",
      "%M5 #C4 #T18",
      "@C4 @M5 #T18"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, how will 'number second from' be coded as?",
    "options": [
      "D%19 M@6 R^14",
      "M@6 R%14 D%19",
      "F@6 D%19 R%14",
      "R%14 D%19 M$6",
      "D%19 S%14 M@6"
    ],
    "o": [
      "D%19 M@6 R^14",
      "M@6 R%14 D%19",
      "F@6 D%19 R%14",
      "R%14 D%19 M$6",
      "D%19 S%14 M@6"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following represents the code for 'ghostly' in the given code language?",
    "options": [
      "@Y7",
      "#M4",
      "*D6",
      "%T3",
      "Cannot be determined"
    ],
    "o": [
      "@Y7",
      "#M4",
      "*D6",
      "%T3",
      "Cannot be determined"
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following represents the code for 'magnet' in the given code language?",
    "options": [
      "@T6",
      "$T6",
      "&T5",
      "%T3",
      "&T6"
    ],
    "o": [
      "@T6",
      "$T6",
      "&T5",
      "%T3",
      "&T6"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following represents the code for 'involve' in the given code language?",
    "options": [
      "#I5",
      "$E6",
      "^I5",
      "%E5",
      "#I6"
    ],
    "o": [
      "#I5",
      "$E6",
      "^I5",
      "%E5",
      "#I6"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following represents the code for 'country' in the given code language?",
    "options": [
      "Y%4",
      "C#3",
      "C%3",
      "Y#3",
      "X@3"
    ],
    "o": [
      "Y%4",
      "C#3",
      "C%3",
      "Y#3",
      "X@3"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given code language, the code '@T5 *R7 %S5 #M4' may represent the code for ?",
    "options": [
      "farm great picked sensed",
      "great farm scanner pure",
      "packs farm great solution",
      "pure scanner farm guards",
      "packs scanner great farm"
    ],
    "o": [
      "farm great picked sensed",
      "great farm scanner pure",
      "packs farm great solution",
      "pure scanner farm guards",
      "packs scanner great farm"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given code language, the code '&R6 $S7 @S6' may represent the code for?",
    "options": [
      "vehicles mother sandals",
      "vowels mango sandals",
      "vowels mother sandals",
      "vowels mother shark",
      "vowels more sandals"
    ],
    "o": [
      "vehicles mother sandals",
      "vowels mango sandals",
      "vowels mother sandals",
      "vowels mother shark",
      "vowels more sandals"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given code language, the code '$P5 $C5 @G20' may represent the code for?",
    "options": [
      "great people change",
      "people gain change",
      "great place choice",
      "change more people",
      "choice voice great"
    ],
    "o": [
      "great people change",
      "people gain change",
      "great place choice",
      "change more people",
      "choice voice great"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given code language, the code 'Y#13 S%18' may represent the code for?",
    "options": [
      "money rupees",
      "rupees monthly",
      "vehicles more",
      "more rupees",
      "newly sandals"
    ],
    "o": [
      "money rupees",
      "rupees monthly",
      "vehicles more",
      "more rupees",
      "newly sandals"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following will represent the code for 'sacrifice' as per the given code language ?",
    "options": [
      "*E9",
      "%D6",
      "%E9",
      "*NQ",
      "*D6"
    ],
    "o": [
      "*E9",
      "%D6",
      "%E9",
      "*NQ",
      "*D6"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following will represent the code for 'butterfly' as per the given code language?",
    "options": [
      "%Y9",
      "&Z8",
      "%Y8",
      "&X8",
      "@Y8"
    ],
    "o": [
      "%Y9",
      "&Z8",
      "%Y8",
      "&X8",
      "@Y8"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following will represent the code for 'bear' as per the given code language?",
    "options": [
      "%B8",
      "%R2",
      "#B18",
      "%E5",
      "%B18"
    ],
    "o": [
      "%B8",
      "%R2",
      "#B18",
      "%E5",
      "%B18"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following will represent the code for 'language' as per the given code language?",
    "options": [
      "E@12",
      "L^12",
      "E#7",
      "E^12",
      "L@7"
    ],
    "o": [
      "E@12",
      "L^12",
      "E#7",
      "E^12",
      "L@7"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following statements is true based on the given information?",
    "options": [
      "The code for 'flake' will definitely be @E6",
      "None of the given options is true",
      "The code for 'sensed' cannot be definitely known",
      "The code for 'problem' will be either '%M8' or '@P7'",
      "'for pet growth' will be coded as '%T3 @H6 #R3'"
    ],
    "o": [
      "The code for 'flake' will definitely be @E6",
      "None of the given options is true",
      "The code for 'sensed' cannot be definitely known",
      "The code for 'problem' will be either '%M8' or '@P7'",
      "'for pet growth' will be coded as '%T3 @H6 #R3'"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following statements is true based on the given information?",
    "options": [
      "The code for 'star' will definitely be $R4",
      "None of the given options is true",
      "The code for 'voice' cannot be definitely known",
      "The code for 'butter' will be either '%R7' or '@T8'",
      "'blue star' will be coded as '$T4 @E4'"
    ],
    "o": [
      "The code for 'star' will definitely be $R4",
      "None of the given options is true",
      "The code for 'voice' cannot be definitely known",
      "The code for 'butter' will be either '%R7' or '@T8'",
      "'blue star' will be coded as '$T4 @E4'"
    ],
    "a": 0,
    "ci": 0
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following statements is true based on the given information?",
    "options": [
      "The code for 'Well' will definitely be %W5",
      "None of the given options is true",
      "The code for 'plant' cannot be definitely known",
      "The code for 'place' will be either '@P7' or '%E16'",
      "'welcome' will be coded as '#W5'"
    ],
    "o": [
      "The code for 'Well' will definitely be %W5",
      "None of the given options is true",
      "The code for 'plant' cannot be definitely known",
      "The code for 'place' will be either '@P7' or '%E16'",
      "'welcome' will be coded as '#W5'"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (29-33)",
    "directionHeading": "Direction (29-33): Study the following information to answer the given question:",
    "passageKey": "29-33|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following statements is true based on the given information?",
    "options": [
      "The code for 'move' will definitely be E@14",
      "None of the given options is true",
      "The code for 'choice' cannot be definitely known",
      "The code for 'letter' will be either 'R%9' or 'L@12'",
      "'green' will be coded as 'N$7'"
    ],
    "o": [
      "The code for 'move' will definitely be E@14",
      "None of the given options is true",
      "The code for 'choice' cannot be definitely known",
      "The code for 'letter' will be either 'R%9' or 'L@12'",
      "'green' will be coded as 'N$7'"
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, if \"fresh doors\" is coded as \"\u0394\u03c6 \u03a3\u00a9\"; then what is the code for \"may pool\" as in the given code language ?",
    "options": [
      "@\u03c8 \u0398\u00a5",
      "#\u03c0 @\u03b2",
      "&* #\u20ac",
      "@\u03b2 #\u20ac",
      "&\u03b4 +\u03a9"
    ],
    "o": [
      "@\u03c8 \u0398\u00a5",
      "#\u03c0 @\u03b2",
      "&* #\u20ac",
      "@\u03b2 #\u20ac",
      "&\u03b4 +\u03a9"
    ],
    "a": 4,
    "ci": 4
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, if \"new car\" is coded as \"$\u221e !\u00a3\" then what is the code for \"honest friend\" as in the given code language ?",
    "options": [
      "&\u03c8 !\u00a5",
      "*\u03c0 !\u03b2",
      "&% *>",
      "&\u03b2 $\u20ac",
      "$\u03b4 *\u03a9"
    ],
    "o": [
      "&\u03c8 !\u00a5",
      "*\u03c0 !\u03b2",
      "&% *>",
      "&\u03b2 $\u20ac",
      "$\u03b4 *\u03a9"
    ],
    "a": 2,
    "ci": 2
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, if \"mission ready\" is coded as \"\u0394^ %\u03c0\"; then what is the code for \"tourist spot\" be coded as in the given code language ?",
    "options": [
      "\u03a3\u03c8 \u0398\u00a5",
      "#\u03c0 \u03a3\u03b2",
      "&* @\u20ac",
      "@\u0398 \u03a3#",
      "@\u03b4 +\u03a9"
    ],
    "o": [
      "\u03a3\u03c8 \u0398\u00a5",
      "#\u03c0 \u03a3\u03b2",
      "&* @\u20ac",
      "@\u0398 \u03a3#",
      "@\u03b4 +\u03a9"
    ],
    "a": 3,
    "ci": 3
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "In the given code language, if \"various people\" is coded as \"&\u03c0 \u03a3\u00ae\"; then what is the code for \"better home\" be coded as in the given code language ?",
    "options": [
      "$\u03c8 \u0398\u00a5",
      "\u0394\u03b3 $\u2208",
      "\u0394* $\u20ac",
      "@\u03b2 $\u20ac",
      "\u0394\u03b4 +\u03a9"
    ],
    "o": [
      "$\u03c8 \u0398\u00a5",
      "\u0394\u03b3 $\u2208",
      "\u0394* $\u20ac",
      "@\u03b2 $\u20ac",
      "\u0394\u03b4 +\u03a9"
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "How may \"event yesterday\" be coded as in the given code language ?",
    "options": [
      "+\u03c8 \u0394!",
      "#\u03c0 \u00a3\u03bc",
      "\u00a3\u03bc \u0394!",
      "\u03a3\u00a9 #\u03c0",
      "#\u03c0 &*"
    ],
    "o": [
      "+\u03c8 \u0394!",
      "#\u03c0 \u00a3\u03bc",
      "\u00a3\u03bc \u0394!",
      "\u03a3\u00a9 #\u03c0",
      "#\u03c0 &*"
    ],
    "a": 1,
    "ci": 1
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "How may \"everything solved\" be coded as in the given code language ?",
    "options": [
      "@\u03c8 !\u03c0",
      "#\u03c0 $\u03bc",
      "^\u20ac *!",
      "!\u00a9 @\u03c0",
      "+\u03b1 #\u0394"
    ],
    "o": [
      "@\u03c8 !\u03c0",
      "#\u03c0 $\u03bc",
      "^\u20ac *!",
      "!\u00a9 @\u03c0",
      "+\u03b1 #\u0394"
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "How may \"bronge got\" be coded as in the given code language ?",
    "options": [
      "+\u03c8 &!",
      "*\u03c0 &\u03bc",
      "&\u03bc \u0394!",
      "&\u00a9 $\u03c0",
      "\u03b3\u221e &*"
    ],
    "o": [
      "+\u03c8 &!",
      "*\u03c0 &\u03bc",
      "&\u03bc \u0394!",
      "&\u00a9 $\u03c0",
      "\u03b3\u221e &*"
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
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "How may \"under major\" be coded as in the given code language ?",
    "options": [
      "+\u03c8 \u0394!",
      "#\u03c0 $\u03bc",
      "\u00a3\u03bc \u0394!",
      "\u03a3\u00a9 #\u03c0",
      "#\u03bc +%"
    ],
    "o": [
      "+\u03c8 \u0394!",
      "#\u03c0 $\u03bc",
      "\u00a3\u03bc \u0394!",
      "\u03a3\u00a9 #\u03c0",
      "#\u03bc +%"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "36A",
    "n": "36A",
    "number": 36,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"had\" as per the given code language ?",
    "options": [
      "\u0394\u03c6",
      "@\u03b2",
      "$\u00ae",
      "&\u03b4",
      "&*"
    ],
    "o": [
      "\u0394\u03c6",
      "@\u03b2",
      "$\u00ae",
      "&\u03b4",
      "&*"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "36B",
    "n": "36B",
    "number": 36,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "How may \"never\" be coded as in the given code language ?",
    "options": [
      "\u0394\u03c6",
      "@\u03b2",
      "$\u2208",
      "&\u03b3",
      "either 3 or 4"
    ],
    "o": [
      "\u0394\u03c6",
      "@\u03b2",
      "$\u2208",
      "&\u03b3",
      "either 3 or 4"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "36C",
    "n": "36C",
    "number": 36,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"never\" as per the given code language ?",
    "options": [
      "+\u03b4",
      "@\u03b2",
      "$\u00ae",
      "&\u03b4",
      "&*"
    ],
    "o": [
      "+\u03b4",
      "@\u03b2",
      "$\u00ae",
      "&\u03b4",
      "&*"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "36D",
    "n": "36D",
    "number": 36,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (34-36)",
    "directionHeading": "Direction (34-36): Read the given information to answer the given questions:",
    "passageKey": "34-36|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What is the code for \"traditional\" as per the given code language ?",
    "options": [
      "\u0394\u03c6",
      "@\u03b2",
      "\u0398\u00a5",
      "&\u03b4",
      "&*"
    ],
    "o": [
      "\u0394\u03c6",
      "@\u03b2",
      "\u0398\u00a5",
      "&\u03b4",
      "&*"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "37A",
    "n": "37A",
    "number": 37,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters/ numbers/ symbols followed by five combinations of symbols/ letters have been given. You have to find out which of the combinations correctly represents the group of letters/ numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|A",
    "intro": null,
    "lines": [
      "\u03bc 7 # A V 9"
    ],
    "body": null,
    "ask": null,
    "options": [
      "Y Q \u03a9 \u03a9 \u03b1 Y",
      "K Q \u03b1 \u03b1 \u03a9 K",
      "K Q \u03b1 \u03a9 \u03b1 K",
      "Z \u03bc \u00a3 \u00a3 G Z",
      "K Q \u03b1 \u03b1 \u03a9 Y"
    ],
    "o": [
      "Y Q \u03a9 \u03a9 \u03b1 Y",
      "K Q \u03b1 \u03b1 \u03a9 K",
      "K Q \u03b1 \u03a9 \u03b1 K",
      "Z \u03bc \u00a3 \u00a3 G Z",
      "K Q \u03b1 \u03b1 \u03a9 Y"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "37B",
    "n": "37B",
    "number": 37,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|B",
    "intro": null,
    "lines": [
      "@32&#8"
    ],
    "body": null,
    "ask": null,
    "options": [
      "XEDZ1L",
      "EZDPXL",
      "XLEZPL",
      "EXDPZL",
      "ZLEXPL"
    ],
    "o": [
      "XEDZ1L",
      "EZDPXL",
      "XLEZPL",
      "EXDPZL",
      "ZLEXPL"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "37C",
    "n": "37C",
    "number": 37,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters followed by five combinations of numbers / symbols have been given. You have to find out which of the combinations correctly represents the group of letters based on the following coding system and the conditions and mark that combination as your answer :",
    "passageKey": "37-40|C",
    "intro": null,
    "lines": [
      "OZTENW"
    ],
    "body": null,
    "ask": null,
    "options": [
      "*65*S%",
      "*658%$",
      "156*%$",
      "*65*%$",
      "165*%S"
    ],
    "o": [
      "*65*S%",
      "*658%$",
      "156*%$",
      "*65*%$",
      "165*%S"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "37D",
    "n": "37D",
    "number": 37,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|D",
    "intro": null,
    "lines": [
      "97#$52"
    ],
    "body": null,
    "ask": null,
    "options": [
      "BWPKQR",
      "RWPQKR",
      "RWPKQR",
      "BWPKQB",
      "RWPKQB"
    ],
    "o": [
      "BWPKQR",
      "RWPQKR",
      "RWPKQR",
      "BWPKQB",
      "RWPKQB"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "38A",
    "n": "38A",
    "number": 38,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters/ numbers/ symbols followed by five combinations of symbols/ letters have been given. You have to find out which of the combinations correctly represents the group of letters/ numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|A",
    "intro": null,
    "lines": [
      "4 \u00a3 6 U 5 X"
    ],
    "body": null,
    "ask": null,
    "options": [
      "C T D \u03a3 R *",
      "C T D R * %",
      "% T D R * C",
      "T % \u03a3 R * C",
      "% T \u03a3 R * C"
    ],
    "o": [
      "C T D \u03a3 R *",
      "C T D R * %",
      "% T D R * C",
      "T % \u03a3 R * C",
      "% T \u03a3 R * C"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "38B",
    "n": "38B",
    "number": 38,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|B",
    "intro": null,
    "lines": [
      "$45#2%"
    ],
    "body": null,
    "ask": null,
    "options": [
      "AHGEZB",
      "BHA1EG",
      "GH1EZB",
      "BHZ1AG",
      "GHA1EZ"
    ],
    "o": [
      "AHGEZB",
      "BHA1EG",
      "GH1EZB",
      "BHZ1AG",
      "GHA1EZ"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "38C",
    "n": "38C",
    "number": 38,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters followed by five combinations of numbers / symbols have been given. You have to find out which of the combinations correctly represents the group of letters based on the following coding system and the conditions and mark that combination as your answer :",
    "passageKey": "37-40|C",
    "intro": null,
    "lines": [
      "AZKEUS"
    ],
    "body": null,
    "ask": null,
    "options": [
      "*6&8*@",
      "*6&*#@",
      "@6&**3",
      "*6&*@*",
      "*6&**@"
    ],
    "o": [
      "*6&8*@",
      "*6&*#@",
      "@6&**3",
      "*6&*@*",
      "*6&**@"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "38D",
    "n": "38D",
    "number": 38,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|D",
    "intro": null,
    "lines": [
      "98+64*"
    ],
    "body": null,
    "ask": null,
    "options": [
      "CHFETB",
      "CFHETB",
      "CHFTEC",
      "BHFTEC",
      "CHFTEB"
    ],
    "o": [
      "CHFETB",
      "CFHETB",
      "CHFTEC",
      "BHFTEC",
      "CHFTEB"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "39A",
    "n": "39A",
    "number": 39,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters/ numbers/ symbols followed by five combinations of symbols/ letters have been given. You have to find out which of the combinations correctly represents the group of letters/ numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|A",
    "intro": null,
    "lines": [
      "& S 8 6 \u221e \u00a9"
    ],
    "body": null,
    "ask": null,
    "options": [
      "N $ ! R T *",
      "B $ ! D Z N",
      "N $ * D Z B",
      "N $ ! D Z B",
      "$ ! D Z B N"
    ],
    "o": [
      "N $ ! R T *",
      "B $ ! D Z N",
      "N $ * D Z B",
      "N $ ! D Z B",
      "$ ! D Z B N"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "39B",
    "n": "39B",
    "number": 39,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|B",
    "intro": null,
    "lines": [
      "@98&^6"
    ],
    "body": null,
    "ask": null,
    "options": [
      "DY1PTK",
      "LYDPTK",
      "KYLPTD",
      "LPDYTK",
      "DYL1TK"
    ],
    "o": [
      "DY1PTK",
      "LYDPTK",
      "KYLPTD",
      "LPDYTK",
      "DYL1TK"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "39C",
    "n": "39C",
    "number": 39,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters followed by five combinations of numbers / symbols have been given. You have to find out which of the combinations correctly represents the group of letters based on the following coding system and the conditions and mark that combination as your answer :",
    "passageKey": "37-40|C",
    "intro": null,
    "lines": [
      "STKPDW"
    ],
    "body": null,
    "ask": null,
    "options": [
      "@$2&45",
      "@$&452",
      "@5&24$",
      "@$&245",
      "&$@245"
    ],
    "o": [
      "@$2&45",
      "@$&452",
      "@5&24$",
      "@$&245",
      "&$@245"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "39D",
    "n": "39D",
    "number": 39,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|D",
    "intro": null,
    "lines": [
      "43@2%$"
    ],
    "body": null,
    "ask": null,
    "options": [
      "EAMRUE",
      "KARUME",
      "EAMKUR",
      "KAMRUE",
      "EAMRUK"
    ],
    "o": [
      "EAMRUE",
      "KARUME",
      "EAMKUR",
      "KAMRUE",
      "EAMRUK"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "40A",
    "n": "40A",
    "number": 40,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters/ numbers/ symbols followed by five combinations of symbols/ letters have been given. You have to find out which of the combinations correctly represents the group of letters/ numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|A",
    "intro": null,
    "lines": [
      "\u00a3 8 O \u221e U 5"
    ],
    "body": null,
    "ask": null,
    "options": [
      "* \u03a3 M Z R *",
      "T \u03a3 M M \u03b1 Z",
      "T \u03a3 M Z R *",
      "T \u03a3 M Z R T",
      "T \u03a3 M \u03b1 \u03b1 T"
    ],
    "o": [
      "* \u03a3 M Z R *",
      "T \u03a3 M M \u03b1 Z",
      "T \u03a3 M Z R *",
      "T \u03a3 M Z R T",
      "T \u03a3 M \u03b1 \u03b1 T"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "40B",
    "n": "40B",
    "number": 40,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|B",
    "intro": null,
    "lines": [
      "8^@567"
    ],
    "body": null,
    "ask": null,
    "options": [
      "LTMAKM",
      "LMKDAM",
      "LMDAKM",
      "DTLAKM",
      "DTLKAM"
    ],
    "o": [
      "LTMAKM",
      "LMKDAM",
      "LMDAKM",
      "DTLAKM",
      "DTLKAM"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "40C",
    "n": "40C",
    "number": 40,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of letters followed by five combinations of numbers / symbols have been given. You have to find out which of the combinations correctly represents the group of letters based on the following coding system and the conditions and mark that combination as your answer :",
    "passageKey": "37-40|C",
    "intro": null,
    "lines": [
      "EWDZQU"
    ],
    "body": null,
    "ask": null,
    "options": [
      "4$467#",
      "4S476#",
      "8S476#",
      "4$867#",
      "8$867#"
    ],
    "o": [
      "4$467#",
      "4S476#",
      "8S476#",
      "4$867#",
      "8$867#"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "40D",
    "n": "40D",
    "number": 40,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (37-40)",
    "directionHeading": "Direction (37-40): In this question a group of numbers/ symbols followed by five combinations of letters have been given. You have to find out which of the combinations correctly represents the group of numbers/ symbols based on the following coding system and the conditions and mark that combination as your answer:",
    "passageKey": "37-40|D",
    "intro": null,
    "lines": [
      "^@2+5%"
    ],
    "body": null,
    "ask": null,
    "options": [
      "LM&FQU",
      "LMQFRU",
      "UMRFQU",
      "LM&F&U",
      "LMRF&U"
    ],
    "o": [
      "LM&FQU",
      "LMQFRU",
      "UMRFQU",
      "LM&F&U",
      "LMRF&U"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "41A",
    "n": "41A",
    "number": 41,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'ERADICATE' as per the given coding scheme?",
    "options": [
      "$*%3@2%8$",
      "&6&3*2%8$",
      "&*&3@2&8&",
      "&*&3@2%8$",
      "*&&3@2%8$"
    ],
    "o": [
      "$*%3@2%8$",
      "&6&3*2%8$",
      "&*&3@2&8&",
      "&*&3@2%8$",
      "*&&3@2%8$"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "41B",
    "n": "41B",
    "number": 41,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'PARAMEDICAL' as per the given coding scheme?",
    "options": [
      "4*6&2$3@2%1",
      "4&4&2$3@2%1",
      "5&7&3$4@3%2",
      "4&6&2$3@2%1",
      "4&6&2$002%1"
    ],
    "o": [
      "4*6&2$3@2%1",
      "4&4&2$3@2%1",
      "5&7&3$4@3%2",
      "4&6&2$3@2%1",
      "4&6&2$002%1"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "41C",
    "n": "41C",
    "number": 41,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'AVAILABLE' as per the given coding scheme?",
    "options": [
      "%*%@1%11$",
      "&*&@1%11$",
      "&1&@1%11$",
      "&*&@1%12$",
      "%1%@1%11$"
    ],
    "o": [
      "%*%@1%11$",
      "&*&@1%11$",
      "&1&@1%11$",
      "&*&@1%12$",
      "%1%@1%11$"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "41D",
    "n": "41D",
    "number": 41,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the code for 'INTERVIEW' as per the given coding scheme ?",
    "options": [
      "@38$61@$2",
      "&49&72@$3",
      "&49&72$@3",
      "@*8$61@$2",
      "&49&27@$3"
    ],
    "o": [
      "@38$61@$2",
      "&49&72@$3",
      "&49&72$@3",
      "@*8$61@$2",
      "&49&27@$3"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "42A",
    "n": "42A",
    "number": 42,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the difference between the sum of all the digit codes of the statements 'HAPPY TO ANSWER' and 'ENLARGE TO AVAIL'?",
    "options": [
      "15",
      "16",
      "12",
      "9",
      "21"
    ],
    "o": [
      "15",
      "16",
      "12",
      "9",
      "21"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "42B",
    "n": "42B",
    "number": 42,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the difference between the sum of all the digit codes of the statements 'ONLINE MODE ONLY' and 'CANDIDATE UPLOADED FORM'?",
    "options": [
      "22",
      "25",
      "27",
      "29",
      "31"
    ],
    "o": [
      "22",
      "25",
      "27",
      "29",
      "31"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "42C",
    "n": "42C",
    "number": 42,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the difference between the sum of all the digit codes of the statements 'PLAY GAMES AWESOME' and 'POLITICS NOT ALLOW'?",
    "options": [
      "3",
      "5",
      "4",
      "2",
      "6"
    ],
    "o": [
      "3",
      "5",
      "4",
      "2",
      "6"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "42D",
    "n": "42D",
    "number": 42,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "What will be the difference between the sum of all the digit codes of the statements 'PREPARE WELL EXAM' and 'HONEST WORK INCREASE'?",
    "options": [
      "21",
      "24",
      "26",
      "29",
      "31"
    ],
    "o": [
      "21",
      "24",
      "26",
      "29",
      "31"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "43A",
    "n": "43A",
    "number": 43,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following may represent the code for 'VALUE OF LIFE' as per the given ending scheme?",
    "options": [
      "1@4$ #5 1%1\u00a9$",
      "1%1\u00a9$ #5 1*4$",
      "$4@1 #4 1%1\u00a9$",
      "1@4$ #5 1%13$",
      "1@4$ #4 1%\u00a9$"
    ],
    "o": [
      "1@4$ #5 1%1\u00a9$",
      "1%1\u00a9$ #5 1*4$",
      "$4@1 #4 1%1\u00a9$",
      "1@4$ #5 1%13$",
      "1@4$ #4 1%\u00a9$"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "43B",
    "n": "43B",
    "number": 43,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following may represent the code for 'LIFE IS BEAUTIFUL' as per the given ending scheme ?",
    "options": [
      "1@4$ @7 1&&\u00a98@4\u00a91",
      "1&&\u00a98@4\u00a91 @7 1@4$",
      "1@4$ @8 1&&\u00a98@4\u00a91",
      "1&&\u00a98@4\u00a91 @8 1@4$",
      "1&&\u00a98@4\u00a91 @9 1@4$"
    ],
    "o": [
      "1@4$ @7 1&&\u00a98@4\u00a91",
      "1&&\u00a98@4\u00a91 @7 1@4$",
      "1@4$ @8 1&&\u00a98@4\u00a91",
      "1&&\u00a98@4\u00a91 @8 1@4$",
      "1&&\u00a98@4\u00a91 @9 1@4$"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "43C",
    "n": "43C",
    "number": 43,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following may represent the code for 'ENCOURAGE PEOPLE WORTH' as per the given ending scheme?",
    "options": [
      "2#686 3$#31$ &*2&^6%5$",
      "&*3&^6%5$ 4$#41$ 2#656",
      "&*2&^6%5$ 4$#41$ 2#686",
      "2#676 4$#41$ &*2&^6%4$",
      "2#686 4$#41$ &*2&^6%5$"
    ],
    "o": [
      "2#686 3$#31$ &*2&^6%5$",
      "&*3&^6%5$ 4$#41$ 2#656",
      "&*2&^6%5$ 4$#41$ 2#686",
      "2#676 4$#41$ &*2&^6%4$",
      "2#686 4$#41$ &*2&^6%5$"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "43D",
    "n": "43D",
    "number": 43,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (41-43)",
    "directionHeading": "Direction (41-43): Study the following coding scheme to answer the given question.",
    "passageKey": "41-43|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following may represent the code for 'DO BETTER GET FUTURE' as per the given ending scheme ?",
    "options": [
      "3# 1$00$6 5$8 4!8!6$",
      "3# 5$8 1$00$6 4!8!6$",
      "5$8 4!8!6$ 1$00$6 3#",
      "4!8!6$ 5$8 1$00$6 3#",
      "4!8!6$ 1$00$6 5$8 3#"
    ],
    "o": [
      "3# 1$00$6 5$8 4!8!6$",
      "3# 5$8 1$00$6 4!8!6$",
      "5$8 4!8!6$ 1$00$6 3#",
      "4!8!6$ 5$8 1$00$6 3#",
      "4!8!6$ 1$00$6 5$8 3#"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "44A",
    "n": "44A",
    "number": 44,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following words have been correctly coded as per the given coding scheme?",
    "options": [
      "All the given options contain correctly coded words",
      "BANKER is coded as 135242",
      "SLOWLY will be coded as \u03c836\u03c8\u03942",
      "CRAWLS will be coded as 2\u03c8363\u03c8",
      "HUNDRED is coded as 675\u03942\u03943"
    ],
    "o": [
      "All the given options contain correctly coded words",
      "BANKER is coded as 135242",
      "SLOWLY will be coded as \u03c836\u03c8\u03942",
      "CRAWLS will be coded as 2\u03c8363\u03c8",
      "HUNDRED is coded as 675\u03942\u03943"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "44B",
    "n": "44B",
    "number": 44,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following words have been correctly coded as per the given coding scheme?",
    "options": [
      "All the given options contain correctly coded words",
      "GREATER is coded as 52\u03943\u03c842",
      "SENIOR will be coded as 34\u03c8562",
      "PERSONS will be coded as 6423\u039453",
      "PROTIEN is coded as 6264\u039445"
    ],
    "o": [
      "All the given options contain correctly coded words",
      "GREATER is coded as 52\u03943\u03c842",
      "SENIOR will be coded as 34\u03c8562",
      "PERSONS will be coded as 6423\u039453",
      "PROTIEN is coded as 6264\u039445"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "44C",
    "n": "44C",
    "number": 44,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following words have been correctly coded as per the given coding scheme?",
    "options": [
      "All the given options contain correctly coded words",
      "GUIDANCE is coded as 575\u03c83524",
      "PURCHASE will be coded as 67\u03c8263\u03c84",
      "ADVISOR will be coded as 3\u03c8\u03c85362",
      "BECOME is coded as 1426\u03c84"
    ],
    "o": [
      "All the given options contain correctly coded words",
      "GUIDANCE is coded as 575\u03c83524",
      "PURCHASE will be coded as 67\u03c8263\u03c84",
      "ADVISOR will be coded as 3\u03c8\u03c85362",
      "BECOME is coded as 1426\u03c84"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "44D",
    "n": "44D",
    "number": 44,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following words have been correctly coded as per the given coding scheme?",
    "options": [
      "All the given options contain correctly coded words",
      "CONDITION is coded as 2\u039453\u039445\u03945",
      "TRIANGLE will be coded as 4253\u03c8534",
      "CALENDER will be coded as 23\u03c845342",
      "CRUCIAL is coded as 2\u03c87253\u03c8"
    ],
    "o": [
      "All the given options contain correctly coded words",
      "CONDITION is coded as 2\u039453\u039445\u03945",
      "TRIANGLE will be coded as 4253\u03c8534",
      "CALENDER will be coded as 23\u03c845342",
      "CRUCIAL is coded as 2\u03c87253\u03c8"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "45A",
    "n": "45A",
    "number": 45,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "(a) ANFRACTUOSITY (b) SITRACTUOUSLY (c) AVERAREUOLITY",
    "options": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (a)",
      "All (a), (b) and (c)"
    ],
    "o": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (a)",
      "All (a), (b) and (c)"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "45B",
    "n": "45B",
    "number": 45,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "(a) NANOPARTICLES (b) FACILITATION (c) MACROCEPHALIC",
    "options": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (c)",
      "All (a), (b) and (c)"
    ],
    "o": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (c)",
      "All (a), (b) and (c)"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "45C",
    "n": "45C",
    "number": 45,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "(a) OBJECTIONABLE (b) PACIFICATIONS (c) ICHNOGRAPHIES",
    "options": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (a)",
      "All (a), (b) and (c)"
    ],
    "o": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (a)",
      "All (a), (b) and (c)"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "45D",
    "n": "45D",
    "number": 45,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "(a) ULTRACASUAL (b) BACKGROUND (c) ZINCOGRAPHER",
    "options": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (c)",
      "All (a), (b) and (c)"
    ],
    "o": [
      "Only (b)",
      "Both (a) and (c)",
      "Both (a) and (b)",
      "Only (c)",
      "All (a), (b) and (c)"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "46A",
    "n": "46A",
    "number": 46,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "SE_ _ED",
    "options": [
      "RV",
      "ND",
      "EITHER IZ or RV",
      "AR",
      "Either AM or AT"
    ],
    "o": [
      "RV",
      "ND",
      "EITHER IZ or RV",
      "AR",
      "Either AM or AT"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "46B",
    "n": "46B",
    "number": 46,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "DE_ _ED",
    "options": [
      "BT",
      "CK",
      "Either FI or AR",
      "RN",
      "Either AV or AN"
    ],
    "o": [
      "BT",
      "CK",
      "Either FI or AR",
      "RN",
      "Either AV or AN"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "46C",
    "n": "46C",
    "number": 46,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "RE_ _ER",
    "options": [
      "AP",
      "AR",
      "EITHER AL or AP",
      "IT",
      "Either AM or AL"
    ],
    "o": [
      "AP",
      "AR",
      "EITHER AL or AP",
      "IT",
      "Either AM or AL"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "46D",
    "n": "46D",
    "number": 46,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "SE_ _ES",
    "options": [
      "DG",
      "GU",
      "Either IZ or MI",
      "NS",
      "Either AM or AZ"
    ],
    "o": [
      "DG",
      "GU",
      "Either IZ or MI",
      "NS",
      "Either AM or AZ"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "47A",
    "n": "47A",
    "number": 47,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given coding scheme, what will be the code for 'FORCED STINK' ?",
    "options": [
      "46\u03945\u03c82 34\u039451",
      "46\u03c82\u03943 345\u03c82",
      "None of those given as options",
      "46\u03c85\u03942 34\u03c851",
      "46\u03942\u03c8334\u039452"
    ],
    "o": [
      "46\u03945\u03c82 34\u039451",
      "46\u03c82\u03943 345\u03c82",
      "None of those given as options",
      "46\u03c85\u03942 34\u03c851",
      "46\u03942\u03c8334\u039452"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "47B",
    "n": "47B",
    "number": 47,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given coding scheme, what will be the code for 'CHANGE PROFILE' ?",
    "options": [
      "263\u03c8\u03944 6264\u039434",
      "236\u0394\u03c84 626\u0394534",
      "263\u03c8\u03944 6264534",
      "362\u03c8\u03944 62\u03c84534",
      "623\u03c8\u03945 \u03c8264534"
    ],
    "o": [
      "263\u03c8\u03944 6264\u039434",
      "236\u0394\u03c84 626\u0394534",
      "263\u03c8\u03944 6264534",
      "362\u03c8\u03944 62\u03c84534",
      "623\u03c8\u03945 \u03c8264534"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "47C",
    "n": "47C",
    "number": 47,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given coding scheme, what will be the code for 'PEOPLE POSITION' ?",
    "options": [
      "64\u03c8634 \u03c863\u039445\u03945",
      "656\u03c834 \u03c863\u039445\u03945",
      "646\u03c834 \u03c863\u039435\u03945",
      "646\u03c834 \u03c863\u039454\u03945",
      "646\u03c834 \u03c863\u039445\u03945"
    ],
    "o": [
      "64\u03c8634 \u03c863\u039445\u03945",
      "656\u03c834 \u03c863\u039445\u03945",
      "646\u03c834 \u03c863\u039435\u03945",
      "646\u03c834 \u03c863\u039454\u03945",
      "646\u03c834 \u03c863\u039445\u03945"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "47D",
    "n": "47D",
    "number": 47,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (44-47)",
    "directionHeading": "Direction (44-47): Study the given information carefully to answer the questions below:",
    "passageKey": "44-47|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "As per the given coding scheme, what will be the code for 'PRELIMS QUALIFY'?",
    "options": [
      "62\u03943\u03c8\u03943 173\u03c8\u039442",
      "62\u03943\u0394\u03943 173\u03c8\u039442",
      "62\u0394\u03943\u03943 173\u03c8\u039442",
      "64\u03943\u0394\u03943 173\u03c8\u039442",
      "62\u03943\u0394\u03943 137\u03c8\u039442"
    ],
    "o": [
      "62\u03943\u03c8\u03943 173\u03c8\u039442",
      "62\u03943\u0394\u03943 173\u03c8\u039442",
      "62\u0394\u03943\u03943 173\u03c8\u039442",
      "64\u03943\u0394\u03943 173\u03c8\u039442",
      "62\u03943\u0394\u03943 137\u03c8\u039442"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "48A",
    "n": "48A",
    "number": 48,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following numbers is written as \u03a9\u03a9\u0394\u0394\u03a9 in the code?",
    "options": [
      "13",
      "28",
      "25",
      "18",
      "20"
    ],
    "o": [
      "13",
      "28",
      "25",
      "18",
      "20"
    ],
    "a": 2,
    "ci": 2
  },
  {
    "id": "48B",
    "n": "48B",
    "number": 48,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following numbers is written as '\u03a9\u03a9\u0394\u03a9\u0394\u03a9\u0394\u03a9' in the code?",
    "options": [
      "211",
      "228",
      "225",
      "218",
      "213"
    ],
    "o": [
      "211",
      "228",
      "225",
      "218",
      "213"
    ],
    "a": 4,
    "ci": 4
  },
  {
    "id": "48C",
    "n": "48C",
    "number": 48,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following numbers is written as \u03a9\u03a9\u0394\u0394\u03a9\u03a9\u0394 in the code?",
    "options": [
      "100",
      "102",
      "103",
      "104",
      "106"
    ],
    "o": [
      "100",
      "102",
      "103",
      "104",
      "106"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "48D",
    "n": "48D",
    "number": 48,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following numbers is written as \u03a9\u03a9\u0394\u0394\u03a9\u0394\u03a9\u03a9 in the code?",
    "options": [
      "213",
      "203",
      "205",
      "208",
      "209"
    ],
    "o": [
      "213",
      "203",
      "205",
      "208",
      "209"
    ],
    "a": 1,
    "ci": 1
  },
  {
    "id": "49A",
    "n": "49A",
    "number": 49,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following stands for 28 in the code ?",
    "options": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u03a9\u0394\u0394\u03a9",
      "\u03a9\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u0394\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u03a9\u0394\u0394\u03a9",
      "\u03a9\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u0394\u0394\u03a9\u03a9"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "49B",
    "n": "49B",
    "number": 49,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following stands for 42 in the code ?",
    "options": [
      "\u0394\u03a9\u0394\u03a9\u0394\u03a9\u0394",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u0394\u03a9\u0394\u03a9\u0394\u0394",
      "\u0394\u03a9\u0394\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u0394\u03a9\u0394\u03a9\u0394\u03a9\u0394",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u0394\u03a9\u0394\u03a9\u0394\u0394",
      "\u0394\u03a9\u0394\u0394\u03a9\u03a9"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "49C",
    "n": "49C",
    "number": 49,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following stands for 107 in the code?",
    "options": [
      "\u0394\u03a9\u0394\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9\u0394",
      "\u0394\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u0394\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u0394\u03a9\u0394\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u0394\u03a9\u0394\u03a9\u0394",
      "\u0394\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u0394\u0394\u03a9\u03a9"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "49D",
    "n": "49D",
    "number": 49,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "Which of the following stands for 27 in the code ?",
    "options": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u0394\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u03a9",
      "\u0394\u03a9\u0394\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u0394\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u03a9",
      "\u0394\u03a9\u0394\u0394\u03a9\u03a9"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "50A",
    "n": "50A",
    "number": 50,
    "version": "A",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|A",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \u03a9\u03a9\u0394\u03a9 is subtracted from \u03a9\u0394\u03a9\u03a9\u0394, what will be the resultant ?",
    "options": [
      "\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u03a9\u0394",
      "\u03a9\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u03a9\u0394",
      "\u03a9\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u03a9\u03a9"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "50B",
    "n": "50B",
    "number": 50,
    "version": "B",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|B",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \u03a9\u0394\u03a9\u0394\u03a9 is subtracted from \u03a9\u03a9\u0394\u0394\u03a9, what will be the resultant ?",
    "options": [
      "\u0394\u03a9\u0394\u03a9",
      "\u0394\u03a9\u0394\u0394",
      "\u0394\u03a9\u03a9\u0394",
      "\u0394\u0394\u03a9\u0394\u0394",
      "\u03a9\u0394\u0394\u03a9"
    ],
    "o": [
      "\u0394\u03a9\u0394\u03a9",
      "\u0394\u03a9\u0394\u0394",
      "\u0394\u03a9\u03a9\u0394",
      "\u0394\u0394\u03a9\u0394\u0394",
      "\u03a9\u0394\u0394\u03a9"
    ],
    "a": 3,
    "ci": 3
  },
  {
    "id": "50C",
    "n": "50C",
    "number": 50,
    "version": "C",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|C",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \u03a9\u0394\u03a9\u0394\u03a9 is subtracted from \u03a9\u03a9\u03a9\u03a9\u0394, what will be the resultant ?",
    "options": [
      "\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u03a9\u0394",
      "\u03a9\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u03a9\u0394\u0394\u03a9",
      "\u03a9\u0394\u03a9\u0394",
      "\u03a9\u03a9\u0394\u03a9",
      "\u03a9\u03a9\u0394\u0394",
      "\u03a9\u0394\u03a9\u03a9"
    ],
    "a": 0,
    "ci": 0
  },
  {
    "id": "50D",
    "n": "50D",
    "number": 50,
    "version": "D",
    "status": "na",
    "selectedOption": null,
    "timeSpent": 0,
    "bookmarked": false,
    "directionLabel": "Direction (48-50)",
    "directionHeading": "Direction (48-50):",
    "passageKey": "48-50|D",
    "intro": null,
    "lines": null,
    "body": null,
    "ask": "If \u03a9\u0394\u03a9\u0394\u03a9\u03a9 is subtracted from \u03a9\u03a9\u0394\u03a9\u03a9\u0394, what will be the resultant ?",
    "options": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u0394\u0394",
      "\u03a9\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394",
      "\u0394\u0394\u03a9\u0394\u03a9\u03a9"
    ],
    "o": [
      "\u03a9\u0394\u03a9\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u0394\u0394",
      "\u03a9\u03a9\u0394\u03a9\u03a9",
      "\u03a9\u03a9\u0394\u03a9\u0394",
      "\u0394\u0394\u03a9\u0394\u03a9\u03a9"
    ],
    "a": 4,
    "ci": 4
  }
];

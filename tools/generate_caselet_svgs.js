// tools/generate_caselet_svgs.js
// Generates clean, modern SVG summary tables for Caselets (Questions 110-135)
// and updates di_data_sec21_25.js with svgFile paths.

const fs = require('fs');
const path = require('path');
const { generateTableSvg } = require('./svg_generators.js');

const imgDir = path.join(__dirname, '..', 'images', 'questions', 'di');
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });

// 1. SECTION 21: Department Employee Distribution (110 - 115)
// Set A: Company ABC
const svgSec21A = generateTableSvg(
  'Company ABC - Department Distribution (Set A)',
  ['Department', 'Male', 'Female', 'Total'],
  [
    ['HR', '20', '20', '40'],
    ['Marketing', '65', '25', '90'],
    ['Accounts', '15', '5', '20'],
    ['Operations', '20', '35', '55'],
    ['Total', '120', '85', '205']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_employees_set_a.svg'), svgSec21A, 'utf8');

// Set B: Zoo XYZ
const svgSec21B = generateTableSvg(
  'Zoo XYZ - Animal Distribution (Set B)',
  ['Species', 'Male', 'Female', 'Total'],
  [
    ['LION', '10', '20', '30'],
    ['Tiger', '24', '21', '45'],
    ['Elephant', '15', '10', '25'],
    ['Zebra', '21', '29', '50'],
    ['Total', '70', '80', '150']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_employees_set_b.svg'), svgSec21B, 'utf8');

// Set C: Company PQR
const svgSec21C = generateTableSvg(
  'Company PQR - Department Distribution (Set C)',
  ['Department', 'Male', 'Female', 'Total'],
  [
    ['IT', '30', '20', '50'],
    ['Sales', '65', '40', '105'],
    ['Advertisement', '60', '30', '90'],
    ['Administration', '20', '20', '40'],
    ['Total', '175', '110', '285']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_employees_set_c.svg'), svgSec21C, 'utf8');

// Set D: Company ABC (2020)
const svgSec21D = generateTableSvg(
  'Company ABC - Department Distribution 2020 (Set D)',
  ['Department', 'Male', 'Female', 'Total'],
  [
    ['HR', '30', '25', '55'],
    ['Marketing', '45', '30', '75'],
    ['Accounts', '30', '60', '90'],
    ['Operations', '30', '25', '55'],
    ['Total', '135', '140', '275']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_employees_set_d.svg'), svgSec21D, 'utf8');

// 2. SECTION 22: Temporary & Permanent Employees (116 - 121)
// Set A: Org A & Org B
const svgSec22A = generateTableSvg(
  'Workforce & Promotion Outcomes (Set A)',
  ['Organisation', 'Permanent', 'Temporary', 'Promoted (Temp)', 'Left (Temp)', 'Total Initial'],
  [
    ['Org A', '250', '250', '50 (20%)', '200 (80%)', '500'],
    ['Org B', '480', '120', '36 (30%)', '84 (70%)', '600']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_workforce_set_a.svg'), svgSec22A, 'utf8');

// Set B: Org P & Org Q
const svgSec22B = generateTableSvg(
  'Workforce & Promotion Outcomes (Set B)',
  ['Organisation', 'Permanent', 'Temporary', 'Promoted (Temp)', 'Left (Temp)', 'Total Initial'],
  [
    ['Org P', '252', '168', '42 (25%)', '126 (75%)', '420'],
    ['Org Q', '360', '120', '48 (40%)', '72 (60%)', '480']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_workforce_set_b.svg'), svgSec22B, 'utf8');

// Set C: Org X & Org Y
const svgSec22C = generateTableSvg(
  'Workforce & Promotion Outcomes (Set C)',
  ['Organisation', 'Permanent', 'Temporary', 'Promoted (Temp)', 'Left (Temp)', 'Total Initial'],
  [
    ['Org X', '500', '500', '150 (30%)', '350 (70%)', '1000'],
    ['Org Y', '840', '360', '144 (40%)', '216 (60%)', '1200']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_workforce_set_c.svg'), svgSec22C, 'utf8');

// Set D: Org P & Org Q (600 & 900)
const svgSec22D = generateTableSvg(
  'Workforce & Promotion Outcomes (Set D)',
  ['Organisation', 'Permanent', 'Temporary', 'Promoted (Temp)', 'Left (Temp)', 'Total Initial'],
  [
    ['Org P', '240', '360', '144 (40%)', '216 (60%)', '600'],
    ['Org Q', '630', '270', '94.5 (35%)', '175.5 (65%)', '900']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_workforce_set_d.svg'), svgSec22D, 'utf8');

// 3. SECTION 23: Student Sports Participation (122 - 126)
// Set A: School T (Soccer, Cricket, Tennis)
const svgSec23A = generateTableSvg(
  'School T - Sports Preferences (Set A)',
  ['Preference Category', 'Male (400)', 'Female (350)', 'Total (750)'],
  [
    ['Only Soccer', '64 (16%)', '70 (20%)', '134'],
    ['Only Cricket', '96 (24%)', '42 (12%)', '138'],
    ['Only Tennis', '40 (10%)', '28 (8%)', '68'],
    ['Soccer & Cricket only', '56 (14%)', '98 (28%)', '154'],
    ['Cricket & Tennis only', '44 (11%)', '35 (10%)', '79'],
    ['Tennis & Soccer only', '52 (13%)', '21 (6%)', '73'],
    ['All 3 Sports', '48 (12%)', '56 (16%)', '104'],
    ['Total', '400 (100%)', '350 (100%)', '750']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_sports_set_a.svg'), svgSec23A, 'utf8');

// Set B: School M (Hockey, Basketball, Volleyball)
const svgSec23B = generateTableSvg(
  'School M - Sports Preferences (Set B)',
  ['Preference Category', 'Male (450)', 'Female (400)', 'Total (850)'],
  [
    ['Only Hockey', '72 (16%)', '80 (20%)', '152'],
    ['Only Basketball', '108 (24%)', '48 (12%)', '156'],
    ['Only Volleyball', '45 (10%)', '32 (8%)', '77'],
    ['Hockey & Basketball only', '63 (14%)', '112 (28%)', '175'],
    ['Basketball & Volleyball only', '49.5 (11%)', '40 (10%)', '89.5'],
    ['Volleyball & Hockey only', '58.5 (13%)', '24 (6%)', '82.5'],
    ['All 3 Sports', '54 (12%)', '64 (16%)', '118'],
    ['Total', '450 (100%)', '400 (100%)', '850']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_sports_set_b.svg'), svgSec23B, 'utf8');

// Set C: School P (Baseball, Golf, Football)
const svgSec23C = generateTableSvg(
  'School P - Sports Preferences (Set C)',
  ['Preference Category', 'Male (350)', 'Female (300)', 'Total (650)'],
  [
    ['Only Baseball', '56 (16%)', '60 (20%)', '116'],
    ['Only Golf', '84 (24%)', '36 (12%)', '120'],
    ['Only Football', '35 (10%)', '24 (8%)', '59'],
    ['Baseball & Golf only', '49 (14%)', '84 (28%)', '133'],
    ['Golf & Football only', '38.5 (11%)', '30 (10%)', '68.5'],
    ['Football & Baseball only', '45.5 (13%)', '18 (6%)', '63.5'],
    ['All 3 Sports', '42 (12%)', '48 (16%)', '90'],
    ['Total', '350 (100%)', '300 (100%)', '650']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_sports_set_c.svg'), svgSec23C, 'utf8');

// Set D: School J (Rugby, Badminton, Archery)
const svgSec23D = generateTableSvg(
  'School J - Sports Preferences (Set D)',
  ['Preference Category', 'Male (450)', 'Female (350)', 'Total (800)'],
  [
    ['Only Rugby', '72 (16%)', '70 (20%)', '142'],
    ['Only Badminton', '108 (24%)', '42 (12%)', '150'],
    ['Only Archery', '45 (10%)', '28 (8%)', '73'],
    ['Rugby & Badminton only', '63 (14%)', '98 (28%)', '161'],
    ['Badminton & Archery only', '49.5 (11%)', '35 (10%)', '84.5'],
    ['Archery & Rugby only', '58.5 (13%)', '21 (6%)', '79.5'],
    ['All 3 Sports', '54 (12%)', '56 (16%)', '110'],
    ['Total', '450 (100%)', '350 (100%)', '800']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_sports_set_d.svg'), svgSec23D, 'utf8');

// 4. SECTION 24: Grade Employees in Companies (127 - 130)
// Set A: Companies X, Y, Z
const svgSec24A = generateTableSvg(
  'Grade A & Grade B Employees (Set A)',
  ['Company', 'Grade A', 'Grade B', 'Total Employees'],
  [
    ['Company X', '100', '140', '240'],
    ['Company Y', '200', '220', '420'],
    ['Company Z', '240', '180', '420'],
    ['Total', '540', '540', '1080']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_grades_set_a.svg'), svgSec24A, 'utf8');

// Set B: Companies A, B, C
const svgSec24B = generateTableSvg(
  'Grade X & Grade Y Employees (Set B)',
  ['Company', 'Grade X', 'Grade Y', 'Total Employees'],
  [
    ['Company A', '120', '160', '280'],
    ['Company B', '240', '260', '500'],
    ['Company C', '280', '220', '500'],
    ['Total', '640', '640', '1280']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_grades_set_b.svg'), svgSec24B, 'utf8');

// Set C: Companies P, Q, R
const svgSec24C = generateTableSvg(
  'Grade A & Grade B Employees (Set C)',
  ['Company', 'Grade A', 'Grade B', 'Total Employees'],
  [
    ['Company P', '80', '112', '192'],
    ['Company Q', '160', '176', '336'],
    ['Company R', '192', '144', '336'],
    ['Total', '432', '432', '864']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_grades_set_c.svg'), svgSec24C, 'utf8');

// Set D: Companies J, K, L
const svgSec24D = generateTableSvg(
  'Grade A & Grade B Employees (Set D)',
  ['Company', 'Grade A', 'Grade B', 'Total Employees'],
  [
    ['Company J', '150', '210', '360'],
    ['Company K', '300', '330', '630'],
    ['Company L', '360', '270', '630'],
    ['Total', '810', '810', '1620']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_grades_set_d.svg'), svgSec24D, 'utf8');

// 5. SECTION 25: Bread / Grains Quantity Sold (131 - 135)
// Set A: Bread Sold
const svgSec25A = generateTableSvg(
  'Bread Quantity Sold by Stores (Set A)',
  ['Store', 'Brown Bread (Kg)', 'White Bread (Kg)', 'Multigrain Bread (Kg)', 'Total (Kg)'],
  [
    ['Store A', '20', '25', '15', '60'],
    ['Store B', '16', '25', '10', '51'],
    ['Total', '36', '50', '25', '111']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_bread_set_a.svg'), svgSec25A, 'utf8');

// Set B: Grains Sold (Tuesday)
const svgSec25B = generateTableSvg(
  'Grains Quantity Sold by Stores (Set B)',
  ['Store', 'Sorghum (Kg)', 'Rye (Kg)', 'Multigrain (Kg)', 'Total (Kg)'],
  [
    ['Store A', '25', '35', '20', '80'],
    ['Store B', '15', '20', '15', '50'],
    ['Total', '40', '55', '35', '130']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_bread_set_b.svg'), svgSec25B, 'utf8');

// Set C: Grains Sold (Friday)
const svgSec25C = generateTableSvg(
  'Grains Quantity Sold by Stores (Set C)',
  ['Store', 'Wheat (Kg)', 'Barley (Kg)', 'Multigrain (Kg)', 'Total (Kg)'],
  [
    ['Store A', '28', '40', '21', '89'],
    ['Store B', '17', '15', '15', '47'],
    ['Total', '45', '55', '36', '136']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_bread_set_c.svg'), svgSec25C, 'utf8');

// Set D: Grains Sold (Wednesday)
const svgSec25D = generateTableSvg(
  'Grains Quantity Sold by Stores (Set D)',
  ['Store', 'Buckwheat (Kg)', 'Oats (Kg)', 'Multigrain (Kg)', 'Total (Kg)'],
  [
    ['Store A', '45', '60', '30', '135'],
    ['Store B', '30', '20', '20', '70'],
    ['Total', '75', '80', '50', '205']
  ]
);
fs.writeFileSync(path.join(imgDir, 'caselet_bread_set_d.svg'), svgSec25D, 'utf8');

console.log('Successfully generated all 20 Caselet SVGs in images/questions/di/');

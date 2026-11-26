const fs = require('fs');
let content = fs.readFileSync('data/config.js', 'utf8');

const dakshSubject = `    },
    {
      id: 'daksh-arithmetic',
      name: 'Arithmetic',
      bookId: 'daksh',
      description: 'Daksh Book quantitative aptitude syllabus covering 20 key topics for banking exams — from Simplification to Data Interpretation.',
      topics: [
        { id: 'daksh-simplification-approximation',  num: 1,  name: 'Simplification & Approximation',    category: 'Foundation'       },
        { id: 'daksh-number-series',                 num: 2,  name: 'Number Series',                     category: 'Series & Patterns' },
        { id: 'daksh-quadratic-equation',            num: 3,  name: 'Quadratic Equation',                category: 'Algebraic'        },
        { id: 'daksh-ratio-proportion',              num: 4,  name: 'Ratio and Proportion',              category: 'Foundation'       },
        { id: 'daksh-ages-based-problems',           num: 5,  name: 'Ages Based Problems',               category: 'Foundation'       },
        { id: 'daksh-partnership',                   num: 6,  name: 'Partnership',                       category: 'Commercial'       },
        { id: 'daksh-average',                       num: 7,  name: 'Average',                           category: 'Foundation'       },
        { id: 'daksh-percentage',                    num: 8,  name: 'Percentage',                        category: 'Commercial'       },
        { id: 'daksh-profit-loss-discount',          num: 9,  name: 'Profit, Loss and Discount',         category: 'Commercial'       },
        { id: 'daksh-simple-compound-interest',      num: 10, name: 'Simple and Compound Interest',      category: 'Commercial'       },
        { id: 'daksh-mixture-alligation',            num: 11, name: 'Mixture and Alligation',            category: 'Commercial'       },
        { id: 'daksh-time-work-pipe-cistern',        num: 12, name: 'Time and Work & Pipe and Cistern',  category: 'Motion & Work'    },
        { id: 'daksh-speed-time-distance',           num: 13, name: 'Speed, Time and Distance',          category: 'Motion & Work'    },
        { id: 'daksh-boat-stream',                   num: 14, name: 'Boat and Stream',                   category: 'Motion & Work'    },
        { id: 'daksh-permutation-combination',       num: 15, name: 'Permutation & Combination',         category: 'Modern Math'      },
        { id: 'daksh-probability',                   num: 16, name: 'Probability',                       category: 'Modern Math'      },
        { id: 'daksh-mensuration',                   num: 17, name: 'Mensuration',                       category: 'Mensuration'      },
        { id: 'daksh-data-sufficiency',              num: 18, name: 'Data Sufficiency',                  category: 'DI & Analytics'   },
        { id: 'daksh-quantity-comparison',           num: 19, name: 'Quantity Comparison',               category: 'Foundation'       },
        { id: 'daksh-data-interpretation',           num: 20, name: 'Data Interpretation',               category: 'DI & Analytics'   }
      ]
    },
    {
      id: 'reasoning',
      name: 'Reasoning Ability',`;

const target = `      ]\r\n    },\r\n    {\r\n      id: 'reasoning',\r\n      name: 'Reasoning Ability',`;

if (!content.includes(target)) {
  console.error('Target not found!');
  process.exit(1);
}

content = content.replace(target, dakshSubject);
fs.writeFileSync('data/config.js', content, 'utf8');
console.log('Done! daksh-arithmetic subject added to data/config.js');

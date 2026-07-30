const fs = require('fs');
const path = require('path');

const overrides = [
  'px-4', 'py-1.5', 'rounded-full', 
  'text-sm', 'font-semibold', 'tracking-wide',
  'text-[10px]', 'px-1', 'text-xs', 'py-2',
  'h-9', 'px-3', 'py-1'
];

function walk(dir, done) {
  let results = [];
  fs.readdir(dir, function(err, list) {
    if (err) return done(err);
    let i = 0;
    (function next() {
      let file = list[i++];
      if (!file) return done(null, results);
      file = path.resolve(dir, file);
      fs.stat(file, function(err, stat) {
        if (stat && stat.isDirectory()) {
          if (file.includes('node_modules') || file.includes('.next') || file.includes('.git')) {
            next();
          } else {
            walk(file, function(err, res) {
              results = results.concat(res);
              next();
            });
          }
        } else {
          if (file.endsWith('.jsx') || file.endsWith('.js')) {
            results.push(file);
          }
          next();
        }
      });
    })();
  });
}

walk('.', function(err, files) {
  if (err) throw err;
  let count = 0;
  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Support single quotes, double quotes, and backticks
    const badgeRegex = /<Badge([^>]*?)className=([\"'`])(.*?)\2/g;
    content = content.replace(badgeRegex, (match, before, quote, classStr) => {
      let newClassStr = classStr;
      overrides.forEach(ov => {
        const regex = new RegExp('\\b' + ov.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g');
        newClassStr = newClassStr.replace(regex, '');
      });
      newClassStr = newClassStr.replace(/text-\[10px\]/g, '');
      newClassStr = newClassStr.replace(/\s+/g, ' ').trim();
      
      if (newClassStr === '') {
        return `<Badge${before}`;
      }
      return `<Badge${before}className=${quote}${newClassStr}${quote}`;
    });
    
    if (content !== original) {
      fs.writeFileSync(file, content);
      console.log('Updated', file);
      count++;
    }
  });
  console.log('Total files updated:', count);
});

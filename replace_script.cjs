const fs = require('fs');
const path = require('path');

const directory = 'c:/Users/LOQ/OneDrive/Desktop/landing meenatchi/src';

const replacements = {
  // Colors
  'gold-500': 'luxury-gold',
  'gold-400': 'luxury-gold/80',
  'gold-600': 'luxury-gold/90',
  // Fonts
  'font-serif': 'font-cinzel',
  'font-sans': 'font-inter',
  // Custom CSS classes from index.css
  'glass-dark': 'bg-black/60 backdrop-blur-xl border border-luxury-gold/10 shadow-2xl',
  'glass': 'bg-[#141414]/60 backdrop-blur-md border border-white/5 shadow-2xl',
  'text-gradient': 'bg-clip-text text-transparent bg-gradient-to-r from-luxury-gold via-[#E5C158] to-luxury-gold/90',
  'luxury-transition': 'transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]',
  // Body overrides (since we remove from CSS body tag)
  'bg-luxury-dark': 'bg-[#0B0B0B]' // Fallback suggested by user
};

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walkDir(directory);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace each occurrence
  for (const [key, value] of Object.entries(replacements)) {
    // We use a regex to match the exact class names (word boundaries mostly, except dashes)
    // For 'glass' we need to be careful, but these are mostly in className strings.
    // Let's do simple global replace.
    const regex = new RegExp(`\\b${key}\\b`, 'g');
    content = content.replace(regex, value);
  }
  
  // Specific fallback for bg-luxury-dark in classNames if needed, but user says instead of bg-luxury-dark use bg-[#0B0B0B]
  // Wait, if it's bg-luxury-dark, it's replaced by the loop above.
  
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Done replacements!');

const fs = require('fs');
const path = require('path');

function replaceColors(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceColors(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/bg-kogi-green-dark/g, 'bg-primary');
      content = content.replace(/text-kogi-green-dark/g, 'text-primary');
      content = content.replace(/border-kogi-green-dark/g, 'border-primary');
      
      content = content.replace(/bg-kogi-green-light/g, 'bg-primary-light');
      content = content.replace(/text-kogi-green-light/g, 'text-primary-light');
      content = content.replace(/border-kogi-green-light/g, 'border-primary-light');
      
      content = content.replace(/bg-kogi-green-pale/g, 'bg-primary-pale');
      content = content.replace(/text-kogi-green-pale/g, 'text-primary-pale');
      content = content.replace(/border-kogi-green-pale/g, 'border-primary-pale');
      
      content = content.replace(/bg-kogi-green/g, 'bg-primary');
      content = content.replace(/text-kogi-green/g, 'text-primary');
      content = content.replace(/border-kogi-green/g, 'border-primary');
      
      content = content.replace(/warm-white/g, 'bg-light');
      
      content = content.replace(/bg-gold/g, 'bg-accent-gold');
      content = content.replace(/text-gold/g, 'text-accent-gold');
      
      content = content.replace(/muted-stone/g, 'muted-dark');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceColors('./src');

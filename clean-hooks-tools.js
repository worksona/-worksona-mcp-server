#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧹 CLEANING HOOKS TOOL REFERENCES');
console.log('=================================\n');

const hooksFiles = [
  'teams/content-documentation/shadcn-ui-builder/hooks.json',
  'teams/content-documentation/doc-writer/hooks.json',
  'teams/software-engineering/refactor/hooks.json'
];

console.log(`📋 Processing ${hooksFiles.length} hooks files...\n`);

let processedCount = 0;
let errorCount = 0;

hooksFiles.forEach((filePath) => {
  try {
    const fullPath = path.resolve(filePath);
    
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️  File not found: ${filePath}`);
      errorCount++;
      return;
    }
    
    // Read and parse JSON
    const content = fs.readFileSync(fullPath, 'utf8');
    const hooks = JSON.parse(content);
    
    let modified = false;
    
    // Remove PostToolUse hooks that reference tools
    if (hooks.PostToolUse) {
      delete hooks.PostToolUse;
      modified = true;
    }
    
    if (modified) {
      // Write back the cleaned hooks
      fs.writeFileSync(fullPath, JSON.stringify(hooks, null, 2) + '\n', 'utf8');
      processedCount++;
      console.log(`✅ ${filePath} - PostToolUse hooks removed`);
    } else {
      console.log(`✅ ${filePath} - No tool references found`);
    }
    
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    errorCount++;
  }
});

console.log(`\n🎉 HOOKS CLEANUP COMPLETE!`);
console.log(`✅ Processed: ${processedCount} files`);
console.log(`❌ Errors: ${errorCount} files`);
console.log(`📊 Total: ${hooksFiles.length} files`);

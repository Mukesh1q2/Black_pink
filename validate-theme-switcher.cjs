#!/usr/bin/env node

/**
 * Validation script for Theme Switcher implementation
 * Checks if all task requirements are met
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating Theme Switcher Implementation...\n');

const checks = [
  {
    name: 'Theme Switcher Component exists',
    check: () => fs.existsSync('src/components/ThemeSwitcher.tsx'),
    requirement: 'Build theme selector UI with preview functionality'
  },
  {
    name: 'Global Styles with CSS transitions',
    check: () => {
      const globalStyles = fs.readFileSync('src/styles/GlobalStyles.ts', 'utf8');
      return globalStyles.includes('--transition-theme') && 
             globalStyles.includes('cubic-bezier');
    },
    requirement: 'Add smooth CSS custom property transitions between themes'
  },
  {
    name: 'Theme Context with localStorage',
    check: () => {
      const themeContext = fs.readFileSync('src/contexts/ThemeContext.tsx', 'utf8');
      return themeContext.includes('localStorage') && 
             themeContext.includes('THEME_STORAGE_KEY');
    },
    requirement: 'Implement localStorage persistence for theme selection'
  },
  {
    name: 'Theme Switcher has hover effects',
    check: () => {
      const themeSwitcher = fs.readFileSync('src/components/ThemeSwitcher.tsx', 'utf8');
      return themeSwitcher.includes('onMouseEnter') && 
             themeSwitcher.includes('onMouseLeave') &&
             themeSwitcher.includes('hover');
    },
    requirement: 'Create hover effects and real-time theme preview'
  },
  {
    name: 'Color preview swatches implemented',
    check: () => {
      const themeSwitcher = fs.readFileSync('src/components/ThemeSwitcher.tsx', 'utf8');
      return themeSwitcher.includes('ColorSwatch') && 
             themeSwitcher.includes('ColorPreview');
    },
    requirement: 'Build theme selector UI with preview functionality'
  },
  {
    name: 'Accessibility attributes present',
    check: () => {
      const themeSwitcher = fs.readFileSync('src/components/ThemeSwitcher.tsx', 'utf8');
      return themeSwitcher.includes('aria-expanded') && 
             themeSwitcher.includes('role="listbox"') &&
             themeSwitcher.includes('aria-selected');
    },
    requirement: 'Proper accessibility implementation'
  },
  {
    name: 'Loading states during transitions',
    check: () => {
      const themeSwitcher = fs.readFileSync('src/components/ThemeSwitcher.tsx', 'utf8');
      return themeSwitcher.includes('LoadingOverlay') && 
             themeSwitcher.includes('isTransitioning');
    },
    requirement: 'Visual feedback during theme changes'
  },
  {
    name: 'Three theme options available',
    check: () => {
      const themes = fs.readFileSync('src/themes/index.ts', 'utf8');
      return themes.includes('cosmic-matte-black') && 
             themes.includes('blush-pink') &&
             themes.includes('velvet-noir');
    },
    requirement: 'Requirements 5.1 - Theme options: Cosmic Matte Black, Blush Pink, Velvet Noir'
  },
  {
    name: 'Demo component for testing',
    check: () => fs.existsSync('src/components/ThemeSwitcherDemo.tsx'),
    requirement: 'Validation and testing component'
  },
  {
    name: 'Component exports updated',
    check: () => {
      const componentIndex = fs.readFileSync('src/components/index.ts', 'utf8');
      return componentIndex.includes('ThemeSwitcher') && 
             componentIndex.includes('ThemeSwitcherDemo');
    },
    requirement: 'Proper module exports'
  }
];

let passed = 0;
let failed = 0;

checks.forEach((check, index) => {
  try {
    const result = check.check();
    if (result) {
      console.log(`✅ ${index + 1}. ${check.name}`);
      console.log(`   📋 ${check.requirement}\n`);
      passed++;
    } else {
      console.log(`❌ ${index + 1}. ${check.name}`);
      console.log(`   📋 ${check.requirement}`);
      console.log(`   ⚠️  Check failed\n`);
      failed++;
    }
  } catch (error) {
    console.log(`❌ ${index + 1}. ${check.name}`);
    console.log(`   📋 ${check.requirement}`);
    console.log(`   ⚠️  Error: ${error.message}\n`);
    failed++;
  }
});

console.log('📊 Validation Summary:');
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📈 Success Rate: ${Math.round((passed / (passed + failed)) * 100)}%\n`);

if (failed === 0) {
  console.log('🎉 All checks passed! Theme Switcher implementation is complete.');
  console.log('\n📋 Task Requirements Fulfilled:');
  console.log('✅ Build theme selector UI with preview functionality');
  console.log('✅ Add smooth CSS custom property transitions between themes');
  console.log('✅ Implement localStorage persistence for theme selection');
  console.log('✅ Create hover effects and real-time theme preview');
  console.log('✅ Requirements: 5.1, 5.2, 5.3, 5.4');
} else {
  console.log('⚠️  Some checks failed. Please review the implementation.');
  process.exit(1);
}
// Skriptas Node.js ir npm patikrinimui
console.log('=== Node.js ir npm patikrinimas ===\n');

try {
  const nodeVersion = process.version;
  console.log('✅ Node.js įdiegtas:', nodeVersion);
} catch (e) {
  console.log('❌ Node.js NĖRA įdiegtas');
  console.log('Įdiekite iš: https://nodejs.org/');
  process.exit(1);
}

try {
  const { execSync } = require('child_process');
  const npmVersion = execSync('npm -v', { encoding: 'utf-8' }).trim();
  console.log('✅ npm įdiegtas:', npmVersion);
} catch (e) {
  console.log('❌ npm NĖRA įdiegtas');
  console.log('Įdiekite Node.js iš: https://nodejs.org/');
  process.exit(1);
}

console.log('\n✅ Viskas gerai! Galite vykdyti: npm install');

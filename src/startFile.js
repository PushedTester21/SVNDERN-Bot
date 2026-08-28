import { execSync } from 'child_process';

console.log('Registering commands...');

execSync('npm run register', {
    stdio: 'inherit'
});

console.log('Starting bot...');

await import('./app.js');
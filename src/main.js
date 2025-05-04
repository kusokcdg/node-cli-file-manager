import { argv } from 'node:process';
import path from 'node:path';

import './env.js';
import { showCurrentPath } from './utils.js';
import { rl } from './interface.js';
import list from './commands/directory/list.js';
import changeDirectory from './commands/navigation/change-work-dir.js';

const entryPoint = os.homedir();
let currentPath = entryPoint;

const main = async () => {
    while (true) {
        showCurrentPath(currentPath);
        const command = await rl.question('Write command > ');

        switch (command) {
            case 'up':
                currentPath = path.resolve(currentPath, '..')
                break;
            case command.startsWith('cd ') && command:
                const newPath = await changeDirectory(currentPath, command.slice(3).trim());
                if (newPath) currentPath = newPath;
                break;
            case 'ls':
                await list(currentPath);
                break;
            case '.exit':
                let getUsername, finishSuccessProgram;
                ({ getUsername, finishSuccessProgram } = await import('./utils.js'));
                const userName = getUsername(argv);
                finishSuccessProgram(userName);
                break;
            default:
                console.log('Invalid input');
        }
    }
};

main();
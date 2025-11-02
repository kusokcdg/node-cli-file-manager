import { argv } from 'node:process';
import path from 'node:path';
import { homedir } from 'node:os';

import './env.js';
import { showCurrentPath } from './utils.js';
import { rl } from './interface.js';
import list from './commands/directory/list.js';
import changeDirectory from './commands/navigation/change-work-dir.js';
import read from './commands/files/read.js';
import create from './commands/directory/create.js';
import add from './commands/files/add.js';
import wrapRename from './commands/files/rename.js';
import wrapCopy from './commands/files/copy.js';
import wrapMove from './commands/files/move.js';
import del from './commands/files/delete.js';
import calculateHash from './commands/hash/calcHash.js';
import wrapCompress from './commands/zip/compress.js';
import wrapDecompress from './commands/zip/decompress.js';
import { osArch, osCpus, osEOL, oshomeDir, osUserName } from './commands/os/utils.js';


const entryPoint = homedir();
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
            case command.startsWith('cat ') && command:
                await read(path.join(currentPath, command.slice(4).trim()));
                break;
            case command.startsWith('mkdir ') && command:
                await create(currentPath, command.slice(6).trim());
                break;
            case command.startsWith('add ') && command:
                await add(currentPath, command.slice(4).trim());
                break;
            case command.startsWith('rn ') && command:
                await wrapRename(currentPath, command.slice(3).trim());
                break;
            case command.startsWith('cp ') && command:
                await wrapCopy(currentPath, command.slice(3).trim());
                break;
            case command.startsWith('mv ') && command:
                await wrapMove(currentPath, command.slice(3).trim());
                break;
            case command.startsWith('rm ') && command:
                await del(currentPath, command.slice(3).trim());
                break;
            case 'os --EOL':
                osEOL();
                break;
            case 'os --cpus':
                osCpus();
                break;
            case 'os --homedir':
                oshomeDir();
                break;
            case 'os --username':
                osUserName();
                break;
            case 'os --architecture':
                osArch();
                break;
            case command.startsWith('hash ') && command:
                await calculateHash(currentPath, command.slice(5).trim());
                break;
            case command.startsWith('compress ') && command:
                await wrapCompress(currentPath, command.slice(9).trim());
                break;
            case command.startsWith('decompress ') && command:
                await wrapDecompress(currentPath, command.slice(11).trim());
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
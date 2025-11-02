import * as readline from 'node:readline/promises';
import { argv, stdin, stdout } from 'node:process';
import { getUsername, finishSuccessProgram } from './utils.js';

const userName = getUsername(argv);

export const rl = readline.createInterface({ input: stdin, output: stdout });

rl.on('SIGINT', () => {
    rl.write('\n');
    finishSuccessProgram(userName);
    rl.close();
});
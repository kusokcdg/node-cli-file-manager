
import { stdin, } from 'node:process';
import { EOL } from 'node:os';
import { argv } from 'node:process';

import { getUsername, finishSuccessProgram, welcomeProgram } from './utils.js';

const userName = getUsername(argv);
welcomeProgram(userName)

stdin.on("data", data => (data == '.exit' + EOL ) && finishSuccessProgram(userName));
process.on("SIGINT", () => finishSuccessProgram(userName));
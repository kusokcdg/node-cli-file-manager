import { argv } from 'node:process';

import { getUsername, welcomeProgram } from './utils.js';

const userName = getUsername(argv);
welcomeProgram(userName);
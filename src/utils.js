import { EOL } from 'node:os';
import { stdout, exit } from 'node:process';


export const getUsername = (argv) => {
    const nameParam = '--Username=';
    const found = argv.slice(2).find(arg => arg.startsWith(nameParam));
    return found?.slice(nameParam.length);
}

export const welcomeProgram = (username) => {
    stdout.write(`Welcome to the File Manager, ${username}!`);
    stdout.write(EOL);
}

export const finishSuccessProgram = (username) => {
    stdout.write(`Thank you for using File Manager, ${username}, goodbye!`);
    stdout.write(EOL);
    exit(0)
}
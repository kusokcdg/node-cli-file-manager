import { EOL, cpus, homedir,userInfo,arch } from 'node:os';

export const osEOL = () => console.log(`EOL: ${JSON.stringify(EOL)}`);

export const osCpus = () => console.log(cpus());

export const oshomeDir = () => console.log(`Homedir: ${homedir()}`);

export const osUserName = () => console.log(`UserName: ${userInfo().username}`);

export const osArch = () => console.log(`Architecture: ${arch()}`);
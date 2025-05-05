import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const calculateHash = async (workDir, file) => {
    const pathFile = path.isAbsolute(file) ? file : path.resolve(workDir, file);
    const input = createReadStream(pathFile);
    const hash = createHash('sha256');

    input.pipe(hash).setEncoding('hex');
    hash.on('data', console.log);
};

export default calculateHash;
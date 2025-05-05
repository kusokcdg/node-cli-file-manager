import { access } from 'node:fs/promises';
import path from 'node:path';

import { createWriteStream, createReadStream } from 'node:fs';
import { showFailExecute } from '../../utils.js';

const wrapCopy = async (workDir, params) => {
    try {
        let args = params.split("\"");
        let copyFile = null;
        let newDir = null;
        if (/^(").*\1$/.test(params) && args.length === 5) {
            copyFile = args[1];
            newDir = args[3];
            await copy(path.join(workDir, copyFile), path.join(workDir, newDir, path.basename(copyFile)));
            return true;
        }
        args = params.split(" ")
        if (args.length === 2) {
            copyFile = args[0];
            newDir = args[1];
            await copy(path.join(workDir, copyFile), path.join(workDir, newDir, path.basename(copyFile)));
            return true;
        }
        throw new Error('Unknown delimiter.');
    } catch (error) {
        showFailExecute();
        return false;
    }
};

export const copy = async (srcFile, newFile) => {
    try {
        await access(srcFile);
        const input = createReadStream(srcFile);
        const output = createWriteStream(newFile);
        input.pipe(output);
    } catch (error) {
        throw new Error('Failed copy function.');
    }
};

export default wrapCopy;
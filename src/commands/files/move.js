import { rm } from 'node:fs/promises';
import path from 'node:path';

import { showFailExecute } from '../../utils.js';
import { copy } from './copy.js';

const wrapMove = async (workDir, params) => {
    try {
        let args = params.split("\"");
        let copyFile = null;
        let newDir = null;
        if (/^(").*\1$/.test(params) && args.length === 5) {
            copyFile = args[1];
            newDir = args[3];
            await move(path.join(workDir, copyFile), path.join(workDir, newDir, path.basename(copyFile)));
            return true;
        }
        args = params.split(" ")
        if (args.length === 2) {
            copyFile = args[0];
            newDir = args[1];
            await move(path.join(workDir, copyFile), path.join(workDir, newDir, path.basename(copyFile)));
            return true;
        }
        throw new Error('Unknown delimiter.');
    } catch (error) {
        showFailExecute();
        return false;
    }
};
const move = async (oldFile, newFile) => {
    await copy(oldFile, newFile);
    await rm(oldFile);
}
export default wrapMove;
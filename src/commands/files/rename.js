import { rename as renameFs, access, stat } from 'node:fs/promises';
import path from 'node:path';

import { showFailExecute } from '../../utils.js';
import { changePath } from '../utils.js';

const wrapRename = async (workDir, params) => {
    try {
        let args = params.split("\"");
        let oldName = null;
        let newName = null;
        if (/^(").*\1$/.test(params) && args.length === 5) {
            oldName = args[1];
            newName = args[3];
            if (changePath(path.join(workDir, path.dirname(oldName)), newName)) throw new Error('Inject relative path in filename.');
            await rename(path.join(workDir, oldName), path.join(workDir, path.dirname(oldName), newName));
            return
        }
        args = params.split(" ")
        if (args.length === 2) {
            oldName = args[0];
            newName = args[1];
            if (changePath(workDir, path.dirname(oldName), newName)) throw new Error('Inject relative path in filename.');
            await rename(path.join(workDir, oldName), path.join(workDir, path.dirname(oldName), newName));
            return
        }
        throw new Error('Unknown delimiter.');
    } catch (error) {
        showFailExecute();
    }
};

const rename = async (oldName, newName) => {
    let existFile = null;
    try {
        existFile = await stat(newName)
    } catch (error) {
    }
    if (existFile) throw new Error('FS operation failed');

    try {
        await access(oldName);
    } catch (error) {
        throw new Error('FS operation failed');
    }
    await renameFs(oldName, newName);
};

export default wrapRename;
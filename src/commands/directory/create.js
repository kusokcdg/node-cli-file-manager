import { mkdir } from 'node:fs/promises';
import path from 'node:path';

import { showFailExecute } from '../../utils.js';
import { changePath } from '../utils.js';

const create = async (workDir, newFolder) => {
    try {
        if (changePath(workDir, newFolder)) throw new Error('Inject relative path in filename.');
        await mkdir(path.join(workDir, newFolder));
    } catch (error) {
        showFailExecute();
    }
};

export default create;
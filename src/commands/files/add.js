import { open } from 'node:fs/promises';
import path from 'node:path';

import { showFailExecute } from '../../utils.js';
import { changePath } from '../utils.js';

const add = async (workDir, file) => {
    try {
        if (changePath(workDir, file)) throw new Error('Inject relative path in filename.');
        const fd = await open(path.join(workDir, file), 'wx');
        fd.close();
    } catch (error) {
        showFailExecute();
    }
};
export default add;
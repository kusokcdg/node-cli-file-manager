import { access, rm } from 'node:fs/promises';
import path from 'node:path';

import { showFailExecute } from '../../utils.js';

const del = async (workDir, file) => {
    try {
        const pathFile = path.isAbsolute(file) ? file : path.resolve(workDir, file);
        await access(pathFile);
        await rm(pathFile);
    } catch (error) {
        showFailExecute();
    }
};
export default del;
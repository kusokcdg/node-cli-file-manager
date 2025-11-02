import path from 'node:path';
import { access } from 'node:fs/promises';
import { showFailExecute } from '../../utils.js';

const changeDirectory = async (pathFrom, pathTo) => {
    const newDirectory = path.isAbsolute(pathTo) ? pathTo : path.resolve(pathFrom, pathTo);
    let result = newDirectory;
    try {
        await access(newDirectory);
    } catch (error) {
        result = null;
        showFailExecute();
    }
    return result;
};

export default changeDirectory;
import { access, readFile } from 'node:fs/promises';

import { showFailExecute } from '../../utils.js';

const read = async (fileRead) => {
    try {
        await access(fileRead);
        const contents = await readFile(fileRead, { encoding: 'utf8' });
        console.log(contents);
    } catch (error) {
        showFailExecute();
    }
};

export default read;
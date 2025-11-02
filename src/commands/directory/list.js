import { access, readdir } from 'node:fs/promises';

import { showFailExecute } from '../../utils.js';

const showDir = (dirents) => {
    const folders = dirents.filter(dir => dir.isDirectory());
    const files = dirents.filter(dir => dir.isFile());
    const list = [];

    folders.map(dir => list.push({ name: dir.name, type: 'directory' }));
    files.map(dir => list.push({ name: dir.name, type: 'file' }));

    console.table(list);
};

const list = async (folder) => {
    try {
        await access(folder);
        const listFiles = await readdir(folder, { withFileTypes: true });
        showDir(listFiles);
    } catch (error) {
        showFailExecute();
    }
};

export default list;
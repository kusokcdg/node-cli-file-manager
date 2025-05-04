import path from 'node:path';

export const changePath = (pathFolder, name) => {
    const absPath = path.join(pathFolder, name);
    return !(path.dirname(absPath) === pathFolder);
};
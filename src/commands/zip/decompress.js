import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createBrotliDecompress } from 'node:zlib';
import path from 'node:path';

const wrapDecompress = async (workDir, params) => {
    try {
        let args = params.split("\"");
        let oldName = null;
        let newName = null;
        if (/^(").*\1$/.test(params) && args.length === 5) {
            oldName = args[1];
            newName = args[3];
            const pathOldFile = path.isAbsolute(oldName) ? oldName : path.resolve(workDir, oldName);
            const pathNewFile = path.isAbsolute(newName) ? newName : path.resolve(workDir, newName);
            await decompress(pathOldFile, pathNewFile);
            return
        }
        args = params.split(" ")
        if (args.length === 2) {
            oldName = args[0];
            newName = args[1];
            const pathOldFile = path.isAbsolute(oldName) ? oldName : path.resolve(workDir, oldName);
            const pathNewFile = path.isAbsolute(newName) ? newName : path.resolve(workDir, newName);
            await decompress(pathOldFile, pathNewFile);
            return
        }
        throw new Error('Unknown delimiter.');
    } catch (error) {
        showFailExecute();
        return false;
    }
};

const decompress = async (oldFile, newFile) => {
    try {
        const source = createReadStream(oldFile);
        const output = createWriteStream(newFile);
        const brotilzip = createBrotliDecompress();

        await pipeline(source, brotilzip, output);

    } catch (error) {
        throw new Error('Failed decompress.');
    }
};

export default wrapDecompress;
import fs from 'node:fs';
import path from 'node:path';

/**
 * Validate and create a fresh output folder, stopping if it already exists.
 */
export function createOutputFolder({ inFolderName }) {
    if (typeof inFolderName !== 'string' || inFolderName.trim() === '') {
        throw new TypeError('folderName must be a non-empty string.');
    }

    const targetDir = path.resolve(process.cwd(), inFolderName.trim());
    if (fs.existsSync(targetDir)) {
        if (!fs.statSync(targetDir).isDirectory()) {
            throw new Error(`Output path exists and is not a folder: ${targetDir}`);
        }
        throw new Error(`Output folder is already present: ${targetDir}. Generation stopped.`);
    }

    fs.mkdirSync(targetDir, { recursive: true });
    return targetDir;
}

/**
 * Create the standard css, data, and js subdirectories under targetDir.
 */
export function createOutputFolders({ inTargetDir }) {
    const folders = {
        cssDir: path.join(inTargetDir, 'css'),
        dataDir: path.join(inTargetDir, 'data'),
        jsDir: path.join(inTargetDir, 'js')
    };

    Object.values(folders).forEach((folderPath) => {
        fs.mkdirSync(folderPath, { recursive: true });
    });

    return folders;
}

/**
 * Write UTF-8 text content to a file, creating parent directories if needed.
 */
export function writeOutputFile({ inFilePath, inContent }) {
    fs.mkdirSync(path.dirname(inFilePath), { recursive: true });
    fs.writeFileSync(inFilePath, inContent, 'utf8');
}

/**
 * Copy a single file to the target path, creating parent directories if needed.
 */
export function copyOutputFile({ inSourcePath, inTargetPath }) {
    fs.mkdirSync(path.dirname(inTargetPath), { recursive: true });
    fs.copyFileSync(inSourcePath, inTargetPath);
}

/**
 * Recursively copy all files and subdirectories from sourceDir to targetDir.
 */
export function copyOutputTree({ inSourceDir, inTargetDir }) {
    fs.mkdirSync(inTargetDir, { recursive: true });

    fs.readdirSync(inSourceDir, { withFileTypes: true }).forEach((entry) => {
        const sourcePath = path.join(inSourceDir, entry.name);
        const targetPath = path.join(inTargetDir, entry.name);

        if (entry.isDirectory()) {
            copyOutputTree({ inSourceDir: sourcePath, inTargetDir: targetPath });
            return;
        }
        copyOutputFile({ inSourcePath: sourcePath, inTargetPath: targetPath });
    });
}

import fs from "node:fs";
import path from "node:path";
import traversalFunc from "json-traversal-core";

function targetPath(outputRoot, key, parentPath) {
    const parentParts = parentPath === "" ? [] : parentPath.split(".");
    return path.join(outputRoot, ...parentParts, key);
}

function createFiles({ tree, outputRoot }) {
    traversalFunc(tree, (key, value, parentPath) => {
        if (typeof value === "string") {
            const filePath = targetPath(outputRoot, key, parentPath);
            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            if (!fs.existsSync(filePath)) {
                fs.writeFileSync(filePath, "", "utf8");
            }
        }
    });

    return { outputRoot };
};

export default createFiles;
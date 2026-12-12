import test from "node:test";
import fs from "node:fs";
import path from "node:path";

import { v1 as inputV1 } from "json-api-builder-input";
import createFolders from "json-api-builder-create-folders";
import createFiles from "../../src/index.js";

test("V3 creates the folder tree from json-api-builder-input V1", () => {
    const tree = JSON.parse(fs.readFileSync(inputV1.treeConfigPath, "utf8"));
    // const outputRoot = fs.mkdtempSync(path.join(os.tmpdir(), "create-folders-v3-"));

    const outputRoot = path.resolve("test/v4/output");
    fs.mkdirSync(outputRoot, { recursive: true });

    try {
        createFolders({ tree, outputRoot });
        const result = createFiles({ tree, outputRoot });

    } finally {
        // fs.rmSync(outputRoot, { recursive: true, force: true });
    }
});

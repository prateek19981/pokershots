#!/usr/bin/env node

/**
 * publish-with-peers.js
 *
 * - Preserves original package.json and package-lock.json
 * - Runs sync-peer-deps.js to move dependencies to peerDependencies
 * - Publishes to NPM
 * - Restores original files after publish (even on failure)
 */

const { execSync } = require("child_process");
const fs = require("fs");

const PACKAGE_JSON = "package.json";
const PACKAGE_LOCK = "package-lock.json";
const PACKAGE_BACKUP = "package-publish-backup.json";
const LOCK_BACKUP = "package-lock-publish-backup.json";
const SYNC_SCRIPT = "./scripts/sync-peer-dependencies.js"; // Update path if needed

function backup(file, backupFile) {
    if (fs.existsSync(file)) {
        fs.copyFileSync(file, backupFile);
        console.log(`Backed up ${file} → ${backupFile}`);
    }
}

function restore(file, backupFile) {
    if (fs.existsSync(backupFile)) {
        fs.renameSync(backupFile, file);
        console.log(`Restored ${file} from ${backupFile}`);
    }
}

try {
    // Step 1: Backup package.json and package-lock.json
    backup(PACKAGE_JSON, PACKAGE_BACKUP);
    backup(PACKAGE_LOCK, LOCK_BACKUP);

    // Step 2: Sync peerDependencies
    console.log("Running sync-peer-dependencies script...");
    execSync(`node ${SYNC_SCRIPT}`, { stdio: "inherit" });

    // Step 3: Run npm publish
    console.log("Publishing to npm...");
    execSync("npm publish", { stdio: "inherit" });

    console.log("npm publish completed successfully.");
} catch (err) {
    console.error("Publish failed:", err.message);
} finally {
    // Step 4: Restore original files
    restore(PACKAGE_JSON, PACKAGE_BACKUP);
    restore(PACKAGE_LOCK, LOCK_BACKUP);
}

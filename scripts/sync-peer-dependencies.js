#!/usr/bin/env node
/**
 * Sync Peer Dependencies Script
 *
 * - Moves shared dependencies from dependencies → peerDependencies
 * - Removes excluded packages from both dependencies and peerDependencies
 *
 * Run this script from within the @baazi-games/poker-shots directory
 */

const fs = require("fs");
const path = require("path");

// ✅ Hardcoded excluded packages
const EXCLUDED_PACKAGES = [
    "lottie-react"
];

const PARENT_PATH = path.resolve(__dirname, "../../pokerbaazi-mobile-app/package.json");
const CHILD_PATH = path.resolve(__dirname, "../package.json");

const parentPkg = JSON.parse(fs.readFileSync(PARENT_PATH, "utf8"));
const childPkg = JSON.parse(fs.readFileSync(CHILD_PATH, "utf8"));

const parentDeps = parentPkg.dependencies || {};
const childDeps = childPkg.dependencies || {};
const childPeerDeps = childPkg.peerDependencies || {};

const updatedPeerDeps = {};
const removedDeps = [];
const excludedRemoved = [];

// 1. Remove explicitly excluded packages
for (const pkg of EXCLUDED_PACKAGES) {
    if (childDeps[pkg]) {
        delete childDeps[pkg];
        excludedRemoved.push(pkg);
    }
    if (childPeerDeps[pkg]) {
        delete childPeerDeps[pkg];
        excludedRemoved.push(pkg);
    }
}

// 2. Move shared deps from dependencies → peerDependencies
for (const pkg of Object.keys(childDeps)) {
    if (parentDeps[pkg]) {
        updatedPeerDeps[pkg] = "~" + parentDeps[pkg].replace(/^[^0-9]*/, "");
        removedDeps.push(pkg);
        delete childDeps[pkg];
    }
}

// 3. Preserve existing peerDeps already valid in parent
for (const pkg of Object.keys(childPeerDeps)) {
    if (parentDeps[pkg]) {
        updatedPeerDeps[pkg] = "~" + parentDeps[pkg].replace(/^[^0-9]*/, "");
    } else {
        console.warn(`⚠️ Peer dep "${pkg}" not found in parent. Skipped.`);
    }
}

// 4. Alphabetically sort
const sortObject = (obj) =>
    Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b)));

childPkg.dependencies = sortObject(childDeps);
childPkg.peerDependencies = sortObject(updatedPeerDeps);

// 5. Write back to package.json
fs.writeFileSync(CHILD_PATH, JSON.stringify(childPkg, null, 2));

// 6. Logs
console.log("✅ Synced peerDependencies from parent.");
if (removedDeps.length) {
    console.log("🧹 Moved to peerDependencies:", removedDeps.join(", "));
}
if (excludedRemoved.length) {
    console.log("❌ Excluded and removed from package.json:", [...new Set(excludedRemoved)].join(", "));
}
if (!removedDeps.length && !excludedRemoved.length) {
    console.log("ℹ️ No changes made to dependencies or peerDependencies.");
}

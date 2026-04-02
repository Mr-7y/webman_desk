'use strict';
const fs = require("fs");
const path = require("path");

let settingPath;

let app = null;
try {
    const electron = require("electron");
    app = electron.app;
} catch (e) {
}

if (app && typeof app.isPackaged === 'boolean' && app.isPackaged) {
    // 打包后
    settingPath = path.join(process.resourcesPath, 'extraResources', 'setting.json');
} else {
    settingPath = path.resolve(process.cwd(), 'build', 'extraResources', 'setting.json');
}

let settingConfig = {
    windowsOption: {},
    logger: {},
    webman: {}
};
let webmanConfig = {};

if (fs.existsSync(settingPath)) {
    let data = fs.readFileSync(settingPath, 'utf8');
    settingConfig = Object.assign({}, settingConfig, JSON.parse(data));
    webmanConfig = settingConfig.webman;
} else {
    throw new Error('setting.json not find');
}

module.exports = settingConfig;
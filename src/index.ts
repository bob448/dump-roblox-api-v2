#!/usr/bin/env node

import { program } from "commander";
import { getStudioVersion } from "./apis/version.js";
import { Logger } from "./utils/logging.js";
import { parseArgs } from "./program.js";
import chalk from "chalk";
import { getStudioApiDump } from "./apis/dump.js";
import { getApiDumpString } from "./utils/outputApiDump.js";

parseArgs();

const options = program.opts();

const logger = new Logger(options.verbose, chalk.gray.bold("[INFO]"));

let studioVersion: string = "";

if (program.processedArgs[0]) studioVersion = program.processedArgs[0];
else {
    try {
        studioVersion = await getStudioVersion();
    } catch (err) {
        logger.logPrefix(
            chalk.gray.bold("[ERROR]"),
            `error while getting studio version: ${err}`,
        );
    }
}

logger.log(
    chalk.gray(`Using studio version \`${studioVersion}\` for the API dump.`),
);

getStudioApiDump(studioVersion)
    .then((apiDump) => {
        console.log(getApiDumpString(apiDump, options));
    })
    .catch((err) => {
        console.log(
            chalk.red.bold("[ERROR]"),
            chalk.red(`error while fetching api dump: \"${err}\"`),
        );
    });

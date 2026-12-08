#!/usr/bin/env node

import { program } from "commander";
import { getStudioVersion } from "./apis/version.js";
import { Logger } from "./utils/logging.js";
import { parseArgs } from "./program.js";
import chalk from "chalk";
import { getStudioApiDump } from "./apis/dump.js";
import { LuaFormatter } from "formatters/builtin";
import { format } from "formatters";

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
        console.log(format(apiDump, new LuaFormatter()));
    })
    .catch((err) => {
        console.log(
            chalk.red.bold("[ERROR]"),
            chalk.red(`error while fetching api dump: \"${err}\"`),
        );
    });

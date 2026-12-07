import { Option, program } from "commander";

export function parseArgs() {
    program
        .addOption(
            new Option(
                "-l, --luau",
                "Enables `luau` formatting so the API dump can be used in a luau script.",
            )
                .default(false)
                .conflicts(["-j", "-t"]),
        )
        .addOption(
            new Option(
                "-j, --json",
                "Enables `json` formatting. This is the default if no formatting is specified.",
            )
                .default(false)
                .conflicts(["-l", "-t"]),
        )
        .option("-v, --verbose", "Enables debug messages.", false)
        .argument(
            "[studioVersion]",
            "The studio version to get an API dump for.",
        );

    program.parse();
}

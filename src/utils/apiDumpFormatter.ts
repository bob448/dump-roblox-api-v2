import type { OptionValues } from "commander";
import type { ApiDump } from "../apis/dumpType.js";

export function formatApiDump(dump: ApiDump, options: OptionValues): string {
    if (options.luau) {
        return "Luau formatting not implemented";
    }
    return JSON.stringify(dump, undefined, "    ");
}

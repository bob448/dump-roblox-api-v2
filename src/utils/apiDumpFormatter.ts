import type { OptionValues } from "commander";
import type { ApiDump } from "../apis/dumpType.js";
import { LuauFormatter } from "./formatting/luau.js";
import { format } from "./formatting/formatter.js";

// function luauStartKey(key: string): string {
//     return `["${key}"] = `;
// }

export function formatApiDump(dump: ApiDump, options: OptionValues): string {
    if (options.luau) {
        return format(new LuauFormatter(), dump);
    }
    return JSON.stringify(dump, undefined, "    ");
}

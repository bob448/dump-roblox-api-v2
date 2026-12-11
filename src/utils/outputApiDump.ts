import type { OptionValues } from "commander";
import { format } from "formatters";
import { LuaFormatter } from "formatters/builtin";

export function getApiDumpString(apiDump: unknown, options: OptionValues) {
    if (options.luau) return format(apiDump, new LuaFormatter());
    else return JSON.stringify(apiDump);
}

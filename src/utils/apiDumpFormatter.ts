import type { OptionValues } from "commander";
import type { ApiDump } from "../apis/dumpType.js";

interface Formatter {
    body(dump: ApiDump): string;
    /**
     * @returns a string that contains `{body}` which will be replaced with what `body()` returns
     */
    outer(): string;
}

function luauStartKey(key: string): string {
    return `["${key}"] = `;
}

class LuauFormatter implements Formatter {
    body(dump: ApiDump): string {
        let buf = "";

        buf += `${luauStartKey("Version")}${dump.Version},`;

        buf += `${luauStartKey("Classes")}{`;

        for (const dumpClass of dump.Classes) {
            buf += `{`;

            buf += luauStartKey("Members") + "{";

            for (const member of dumpClass.Members) {
                buf += "{";

                buf += `${luauStartKey("Category")}"${member.Category}",`;
                buf += `${luauStartKey("MemberType")}"${member.MemberType}",`;
                buf += `${luauStartKey("Name")}"${member.Name}",`;
                buf += `${luauStartKey("ThreadSafety")}"${member.ThreadSafety}",`;

                buf += `${luauStartKey("Security")}{`;

                buf += `${luauStartKey("Read")}"${member.Security.Read}",`;
                buf += `${luauStartKey("Write")}"${member.Security.Write}"`;

                if (member.Serialization || member.ValueType) buf += "},";
                else buf += "}";

                if (member.Serialization) {
                    buf += `${luauStartKey("Serialization")}{`;

                    buf += `${luauStartKey("CanLoad")}${member.Serialization.CanLoad},`;
                    buf += `${luauStartKey("CanSave")}${member.Serialization.CanSave}`;

                    buf += "},";
                }

                if (member.ValueType) {
                    buf += `${luauStartKey("ValueType")}{`;

                    buf += `${luauStartKey("Category")}"${member.ValueType.Category}",`;
                    buf += `${luauStartKey("Name")}"${member.ValueType.Name}"`;

                    buf += "}";
                }

                if (
                    dumpClass.Members.indexOf(member) !=
                    dumpClass.Members.length - 1
                )
                    buf += "},";
                else buf += "}";
            }

            buf += "},";

            buf += `${luauStartKey("MemoryCategory")}"${dumpClass.MemoryCategory}",`;
            buf += `${luauStartKey("Name")}"${dumpClass.Name}",`;
            buf += `${luauStartKey("Superclass")}"${dumpClass.Superclass}"`;

            if (dumpClass.Tags) {
                buf += ",";

                const tagsString = dumpClass.Tags.map((str) => `"${str}"`).join(
                    ",",
                );

                buf += `${luauStartKey("Tags")}{${tagsString}}`;
            }

            if (dump.Classes.indexOf(dumpClass) != dump.Classes.length - 1)
                buf += `},`;
            else buf += "}";
        }

        buf += "],";

        buf += `${luauStartKey("Enums")}{`;

        for (const dumpEnum of dump.Enums) {
            buf += `${luauStartKey("Name")}"${dumpEnum.Name}"`;

            buf += `${luauStartKey("Items")}{`;

            for (const item of dumpEnum.Items) {
                buf += "{";

                buf += `${luauStartKey("Name")}"${item.Name}",`;
                buf += `${luauStartKey("Value")}${item.Value}`;

                if (dumpEnum.Items.indexOf(item) != dumpEnum.Items.length - 1)
                    buf += "},";
                else buf += "}";
            }

            if (dump.Enums.indexOf(dumpEnum) != dump.Enums.length - 1)
                buf += "},";
            else buf += "}";
        }

        buf += "}";
        return buf;
    }
    outer(): string {
        return "{body}";
    }
}

export function format(formatter: Formatter, dump: ApiDump): string {
    return formatter.outer().replace("{body}", formatter.body(dump));
}

export function formatApiDump(dump: ApiDump, options: OptionValues): string {
    if (options.luau) {
        return format(new LuauFormatter(), dump);
    }
    return JSON.stringify(dump, undefined, "    ");
}

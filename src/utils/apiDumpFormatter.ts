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
    string(value: any): string {
        return `"${value}"`;
    }
    any(value: any): string {
        return new String(value).toString();
    }
    object_key(key: string, value: string): string {
        return `[${key}] = ${value}`;
    }
    unknown(value: unknown): string {
        if (Array.isArray(value)) return this.array(value);

        switch (typeof value) {
            case "string":
            case "bigint":
                return this.string(value);
            case "number":
            case "boolean":
                return this.any(value);
            case "object":
                return this.object(value);
            default:
                return "";
        }
    }
    array(arr: unknown[]): string {
        let buf = "";

        for (const item of arr) {
            buf += this.unknown(item);
            buf += ",";
        }

        // remove extra comma
        buf = buf.slice(0, buf.length - 1);

        return `{${buf}}`;
    }
    object(obj: any): string {
        if (typeof obj != "object")
            throw new Error("type of `obj` must be `object`.");

        let buf = "";

        for (const key in obj) {
            const value = obj[key];

            buf += this.object_key(key, this.unknown(value));
            buf += ",";
        }

        // remove extra comma
        buf = buf.slice(0, buf.length - 1);

        return `{${buf}}`;
    }

    // body(dump: ApiDump): string {
    //     let buf = "";

    //     buf += `${luauStartKey("Version")}${dump.Version},`;

    //     buf += `${luauStartKey("Classes")}{`;

    //     for (const dumpClass of dump.Classes) {
    //         buf += `{`;

    //         buf += luauStartKey("Members") + "{";

    //         for (const member of dumpClass.Members) {
    //             buf += "{";

    //             buf += `${luauStartKey("Category")}"${member.Category}",`;
    //             buf += `${luauStartKey("MemberType")}"${member.MemberType}",`;
    //             buf += `${luauStartKey("Name")}"${member.Name}",`;
    //             buf += `${luauStartKey("ThreadSafety")}"${member.ThreadSafety}",`;

    //             buf += `${luauStartKey("Security")}{`;

    //             buf += `${luauStartKey("Read")}"${member.Security.Read}",`;
    //             buf += `${luauStartKey("Write")}"${member.Security.Write}"`;

    //             if (member.Serialization || member.ValueType) buf += "},";
    //             else buf += "}";

    //             if (member.Serialization) {
    //                 buf += `${luauStartKey("Serialization")}{`;

    //                 buf += `${luauStartKey("CanLoad")}${member.Serialization.CanLoad},`;
    //                 buf += `${luauStartKey("CanSave")}${member.Serialization.CanSave}`;

    //                 buf += "},";
    //             }

    //             if (member.ValueType) {
    //                 buf += `${luauStartKey("ValueType")}{`;

    //                 buf += `${luauStartKey("Category")}"${member.ValueType.Category}",`;
    //                 buf += `${luauStartKey("Name")}"${member.ValueType.Name}"`;

    //                 buf += "}";
    //             }

    //             if (
    //                 dumpClass.Members.indexOf(member) !=
    //                 dumpClass.Members.length - 1
    //             )
    //                 buf += "},";
    //             else buf += "}";
    //         }

    //         buf += "},";

    //         buf += `${luauStartKey("MemoryCategory")}"${dumpClass.MemoryCategory}",`;
    //         buf += `${luauStartKey("Name")}"${dumpClass.Name}",`;
    //         buf += `${luauStartKey("Superclass")}"${dumpClass.Superclass}"`;

    //         if (dumpClass.Tags) {
    //             buf += ",";

    //             const tagsString = dumpClass.Tags.map((str) => `"${str}"`).join(
    //                 ",",
    //             );

    //             buf += `${luauStartKey("Tags")}{${tagsString}}`;
    //         }

    //         if (dump.Classes.indexOf(dumpClass) != dump.Classes.length - 1)
    //             buf += `},`;
    //         else buf += "}";
    //     }

    //     buf += "],";

    //     buf += `${luauStartKey("Enums")}{`;

    //     for (const dumpEnum of dump.Enums) {
    //         buf += `${luauStartKey("Name")}"${dumpEnum.Name}"`;

    //         buf += `${luauStartKey("Items")}{`;

    //         for (const item of dumpEnum.Items) {
    //             buf += "{";

    //             buf += `${luauStartKey("Name")}"${item.Name}",`;
    //             buf += `${luauStartKey("Value")}${item.Value}`;

    //             if (dumpEnum.Items.indexOf(item) != dumpEnum.Items.length - 1)
    //                 buf += "},";
    //             else buf += "}";
    //         }

    //         if (dump.Enums.indexOf(dumpEnum) != dump.Enums.length - 1)
    //             buf += "},";
    //         else buf += "}";
    //     }

    //     buf += "}";
    //     return buf;
    // }

    body(dump: ApiDump): string {
        return this.object(dump);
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

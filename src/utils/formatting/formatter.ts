export interface Formatter {
    body(value: unknown): string;
    /**
     * @returns a string that contains `{body}` which will be replaced with what `body()` returns
     */
    outer(): string;
}

export function format(formatter: Formatter, value: unknown): string {
    const outer = formatter.outer();

    if (outer.length == 0 || outer == "body") return formatter.body(value);
    else return formatter.outer().replace("{body}", formatter.body(value));
}

export class Logger {
    enabled: boolean;
    prefix: string | undefined;

    logPrefix(prefix: string, ...data: any[]) {
        if (!this.enabled) return;

        console.log(prefix, ...data);
    }

    log(...data: any[]) {
        if (!this.enabled) return;

        if (this.prefix) data = [this.prefix, ...data];

        console.log(...data);
    }

    constructor(enabled: boolean = true, prefix?: string) {
        this.enabled = enabled;
        this.prefix = prefix;
    }
}

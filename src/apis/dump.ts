import type { ApiDump } from "./dumpType.js";
import { ensureResponseOk } from "./requestUtils.js";

export const studioApiDumpEndpoint =
    "https://s3.amazonaws.com/setup.roblox.com/{version}-API-Dump.json";

/**
 * Sends a `GET` request to the `studioApiDumpEndpoint` URL.
 * @param studioVersion The studio version to use when requesting an API dump.
 * @returns The response.
 */
export const requestStudioApiDump = async (
    studioVersion: string,
): Promise<Response> =>
    fetch(studioApiDumpEndpoint.replace("{version}", studioVersion));

/**
 * Same as `requestStudioApiDump`, but returns `response.json()`.
 * If `response.ok` is `false`, will throw `Error`.
 *
 * @param studioVersion The studio version to use when requesting an API dump.
 * @returns The response json.
 */
export async function getStudioApiDump(
    studioVersion: string,
): Promise<ApiDump> {
    const response = await requestStudioApiDump(studioVersion);

    ensureResponseOk(response);

    return response.json() as Promise<ApiDump>;
}

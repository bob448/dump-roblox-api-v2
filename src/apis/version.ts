import { ensureResponseOk } from "./requestUtils.js";

export const studioVersionEndpoint =
    "https://s3.amazonaws.com/setup.roblox.com/versionQTStudio";

/**
 * Sends a `GET` request to the `studioVersionEndpoint` URL.
 *
 * @returns The response.
 */
export const requestStudioVersion = async (): Promise<Response> =>
    fetch(studioVersionEndpoint);

/**
 * Same as `requestStudioVersion`, but returns `response.text()`.
 * If `response.ok` is `false`, will throw `Error`.
 *
 * @returns The response text.
 */
export async function getStudioVersion(): Promise<string> {
    const response = await requestStudioVersion();

    ensureResponseOk(response);

    return response.text();
}

/**
 * Throws `Error` if `response.ok` is `false`.
 * @param response The response to a request.
 */
export const ensureResponseOk = (response: Response): Response => {
    if (!response.ok)
        throw new Error(
            `Response was not OK. Status: ${response.status}, Message: ${response.statusText}`,
        );
    return response;
};

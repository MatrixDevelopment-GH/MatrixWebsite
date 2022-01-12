export const base = {
    url: "https://horrible-dodo-87.telebit.io",
    headers: {
        "Access-Control-Allow-Origin": "matrixdev.xyz"
    }
}

/**
 * Fetches the server api
 * @returns {Promise<Response>}
 */
export const fetchServer = () => {
    // https://matrixdev.xyz/api/v1/get/server/755687537753718815
    const fetched = fetch(`${base.url}/api/v1/get/server/755687537753718815`, {
        credentials: "include",
        headers: base.headers
    });

    return fetched;
}

/**
 * Fetches the oauth details api
 * @returns {Promise<Response>}
 */
export const fetchOAuthDetails = () => {
    // https://matrixdev.xyz/api/v1/oauth/details
    const fetched = fetch(`${base.url}/api/v1/oauth/details`, {
        credentials: "include",
        headers: base.headers
    });

    return fetched;
}
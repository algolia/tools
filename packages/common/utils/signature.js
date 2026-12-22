const cache = {};

async function fetchSignature(appId) {
    const backendEndpoint = process.env.VUE_APP_METAPARAMS_BACKEND_ENDPOINT;
    const res = await fetch(`${backendEndpoint}/signature/${encodeURIComponent(appId)}`, {
        credentials: 'include',
        headers: {
            "Content-Type": "application/json",
        },
    });
    const json = await res.json();
    return json.signature || null;
}

export default async function (appId) {
    if (!window.currentUserEmail) return null;

    if (!cache[appId]) {
        cache[appId] = fetchSignature(appId).catch(() => null);
    }

    const signature = await cache[appId];
    if (!signature) delete cache[appId];
    return signature;
}

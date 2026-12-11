// Runs in front of the static files: http goes to https and www to the bare
// domain (301, path and query kept). Everything else is served from dist/.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isLocal = ['localhost', '127.0.0.1'].includes(url.hostname);
    const isWww = url.hostname.startsWith('www.');

    if (isLocal || (!isWww && url.protocol === 'https:')) return env.ASSETS.fetch(request);

    url.protocol = 'https:';
    if (isWww) url.hostname = url.hostname.slice(4);

    return Response.redirect(url.toString(), 301);
  },
};

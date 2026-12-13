import { onRequest as handleSharedState } from './functions/api/state.js';
import { onRequest as handleAuth } from './functions/api/auth.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/auth') {
      return handleAuth({ request, env });
    }

    if (url.pathname === '/api/state') {
      return handleSharedState({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};

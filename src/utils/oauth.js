import { generatePKCE } from './pkce';

const OAUTH_ISSUER = process.env.REACT_APP_OAUTH_ISSUER || 'http://localhost:8080';
const OAUTH_CLIENT_ID = process.env.REACT_APP_OAUTH_CLIENT_ID || '';
const OAUTH_REDIRECT_URI =
  process.env.REACT_APP_OAUTH_REDIRECT_URI || `${window.location.origin}/oauth/callback`;
const OAUTH_SCOPES = process.env.REACT_APP_OAUTH_SCOPES || 'profile email offline_access';

function assertOAuthClient() {
  if (!OAUTH_CLIENT_ID) {
    throw new Error('OAuth client не настроен. Укажите REACT_APP_OAUTH_CLIENT_ID.');
  }
}

async function prepareOAuthSession() {
  assertOAuthClient();

  const { verifier, challenge } = await generatePKCE();
  const state = crypto.randomUUID();

  sessionStorage.setItem('pkce_verifier', verifier);
  sessionStorage.setItem('oauth_state', state);

  return { challenge, state };
}

export async function loginViaOAuthAuthorize({ email, password }) {
  const { challenge, state } = await prepareOAuthSession();

  const form = document.createElement('form');
  form.method = 'POST';
  form.action = `${OAUTH_ISSUER}/oauth/authorize`;

  const fields = {
    response_type: 'code',
    client_id: OAUTH_CLIENT_ID,
    redirect_uri: OAUTH_REDIRECT_URI,
    scope: OAUTH_SCOPES,
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    email,
    password,
  };

  Object.entries(fields).forEach(([name, value]) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

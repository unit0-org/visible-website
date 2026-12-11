// Reads a Drive folder as a service account that was given Viewer on it.
import { createSign } from 'node:crypto';

const API = 'https://www.googleapis.com/drive/v3/files';
const TOKEN = 'https://oauth2.googleapis.com/token';
const base64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

async function ask(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${new URL(url).pathname} answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
  return response;
}

async function accessToken({ client_email, private_key }) {
  const now = Math.floor(Date.now() / 1000);
  const claim = { iss: client_email, scope: 'https://www.googleapis.com/auth/drive.readonly', aud: TOKEN, iat: now, exp: now + 600 };
  const unsigned = `${base64({ alg: 'RS256', typ: 'JWT' })}.${base64(claim)}`;
  const assertion = `${unsigned}.${createSign('RSA-SHA256').update(unsigned).sign(private_key, 'base64url')}`;
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion });

  return (await (await ask(TOKEN, { method: 'POST', body })).json()).access_token;
}

export async function openFolder(key, folderId) {
  const headers = { Authorization: `Bearer ${await accessToken(key)}` };
  const q = `'${folderId}' in parents and mimeType = 'application/vnd.google-apps.document' and trashed = false`;
  const query = new URLSearchParams({ q, fields: 'files(id,name,modifiedTime)', pageSize: '200', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true' });
  const { files } = await (await ask(`${API}?${query}`, { headers })).json();

  return { files, read: async (id) => (await ask(`${API}/${id}/export?mimeType=text/markdown`, { headers })).text() };
}

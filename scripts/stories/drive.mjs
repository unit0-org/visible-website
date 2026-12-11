// Reads a Drive folder shared with the Lab's client-sites reader.

const API = 'https://www.googleapis.com/drive/v3/files';

async function ask(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${new URL(url).pathname} answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
  return response;
}

export async function openFolder(token, folderId) {
  const headers = { Authorization: `Bearer ${token}` };
  const q = `'${folderId}' in parents and mimeType = 'application/vnd.google-apps.document' and trashed = false`;
  const query = new URLSearchParams({ q, fields: 'files(id,name,modifiedTime)', pageSize: '200', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true' });
  const { files } = await (await ask(`${API}?${query}`, { headers })).json();

  return { files, read: async (id) => (await ask(`${API}/${id}/export?mimeType=text/markdown`, { headers })).text() };
}

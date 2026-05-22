const DRIVE_UPLOAD_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const DRIVE_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink';
const GOOGLE_IDENTITY_TIMEOUT_MS = 10000;

export const DRIVE_FOLDER_ID = '1bNriRdBrMojiSy4NTxqcirYntauqAXZt';

function getGoogleClientId() {
  return import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
}

function waitForGoogleIdentity() {
  if (window.google?.accounts?.oauth2) return Promise.resolve(window.google);

  return new Promise((resolve, reject) => {
    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      if (window.google?.accounts?.oauth2) {
        window.clearInterval(intervalId);
        resolve(window.google);
        return;
      }

      if (Date.now() - startedAt > GOOGLE_IDENTITY_TIMEOUT_MS) {
        window.clearInterval(intervalId);
        reject(new Error('Google OAuth script failed to load'));
      }
    }, 100);
  });
}

async function requestAccessToken() {
  const clientId = getGoogleClientId();
  if (!clientId) {
    throw new Error('Missing VITE_GOOGLE_CLIENT_ID');
  }

  const google = await waitForGoogleIdentity();

  return new Promise((resolve, reject) => {
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_UPLOAD_SCOPE,
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error_description || response.error));
          return;
        }
        resolve(response.access_token);
      },
      error_callback: (error) => {
        reject(new Error(error.message || error.type || 'Google sign-in was cancelled'));
      }
    });

    tokenClient.requestAccessToken({ prompt: 'consent' });
  });
}

function buildMultipartBody(blob, filename, folderId) {
  const boundary = `drive_boundary_${crypto.randomUUID()}`;
  const metadata = {
    name: filename,
    parents: [folderId],
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  };

  const delimiter = `--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;
  const body = new Blob(
    [
      delimiter,
      'Content-Type: application/json; charset=UTF-8\r\n\r\n',
      JSON.stringify(metadata),
      '\r\n',
      delimiter,
      `${'Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}\r\n\r\n`,
      blob,
      closeDelimiter
    ],
    { type: `multipart/related; boundary=${boundary}` }
  );

  return { body, boundary };
}

export async function uploadXlsxToDrive(blob, filename, folderId = DRIVE_FOLDER_ID) {
  if (!blob) throw new Error('Generate XLSX before uploading to Google Drive');

  const accessToken = await requestAccessToken();
  const { body, boundary } = buildMultipartBody(blob, filename, folderId);

  const response = await fetch(DRIVE_UPLOAD_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`
    },
    body
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || 'Failed to upload XLSX to Google Drive');
  }

  return response.json();
}

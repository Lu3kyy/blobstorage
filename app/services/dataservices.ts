// BLOB STORAGE URL FROM AZURE PROPERTIES
const BLOB_CONTAINER_URL = 'https://csabloblucas.blob.core.windows.net/lsgbloblecture';

export const fetchBlob = async (formData: FormData): Promise<string | null> => {
  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed with status: ${response.status}`);
    }

    const data = await response.json();

    // Return the full Azure Blob URL using the container URL + returned file name
    const blobUrl = `${BLOB_CONTAINER_URL}/${data.fileName}`;
    return blobUrl;
  } catch (error) {
    console.error('Error uploading to blob storage:', error);
    return null;
  }
};

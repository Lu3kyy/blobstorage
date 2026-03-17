'use client';

import { useState } from 'react';
import { fetchBlob } from '../services/dataservices';

export default function UploadButton() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  // GRABBING THE FILE FROM THE INPUT
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  // PREVENT PAGE RESUBMISSION ON SUBMIT
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // CHECK IF A FILE HAS BEEN SELECTED
    if (!file) {
      alert('The file has not been selected, please select a file');
      return;
    }

    // USE DATE.NOW() TO MAKE EACH FILE NAME UNIQUE AND PREVENT OVERRIDING FILES
    const uniqueFile = `${Date.now()}-${file.name}`;

    const formData = new FormData();
    // APPEND THE FILE AND UNIQUE FILE NAME TO FORM DATA
    formData.append('file', file);
    formData.append('fileName', uniqueFile);

    // STORE THE RETURNED BLOB URL FROM OUR DATA SERVICE
    const uploadedBlobUrl = await fetchBlob(formData);

    if (uploadedBlobUrl) {
      console.log('File has been uploaded, this is the file path: ' + uploadedBlobUrl);
      setUploadedUrl(uploadedBlobUrl);
      setFile(null);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="file" className="font-medium">Choose a file</label>
          <input
            type="file"
            id="file"
            onChange={handleFileChange}
            className="block w-full cursor-pointer border border-gray-300 rounded p-2 bg-white text-black"
          />
          {file && <p className="text-sm text-gray-600">Selected: {file.name}</p>}
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Upload
        </button>
      </form>

      {uploadedUrl && (
        <div className="mt-4 p-4 bg-green-50 border border-green-300 rounded text-green-800">
          <p className="font-semibold">Upload successful!</p>
          <a
            href={uploadedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm break-all text-blue-600 underline"
          >
            {uploadedUrl}
          </a>
        </div>
      )}
    </>
  );
}

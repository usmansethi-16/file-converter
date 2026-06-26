import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const uploadUrl = async (url: string) => {
  const response = await api.post('/upload-url', { url });
  return response.data;
};

export const convertFile = async (id: string, ext: string, targetFormat: string) => {
  const response = await api.post('/convert', { id, ext, targetFormat });
  return response.data;
};

export const getDownloadUrl = (id: string, format: string) => {
  return `/api/download/${id}?format=${format}`;
};

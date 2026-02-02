import { api } from './api';

export interface UploadImageResponse {
  url: string;
  filename: string;
  size: number;
}

export const uploadService = {
  async uploadImage(file: File): Promise<UploadImageResponse> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<UploadImageResponse>('/uploads/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

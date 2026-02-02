import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { uploadService } from '../services/uploads';

interface ImageUploadProps {
  currentImageUrl?: string | null;
  currentAltText?: string | null;
  onImageUpload: (url: string | null) => void;
  onAltTextChange: (altText: string) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export const ImageUpload = ({
  currentImageUrl,
  currentAltText,
  onImageUpload,
  onAltTextChange,
}: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null);
  const [altText, setAltText] = useState(currentAltText || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Invalid file type. Please upload JPG, PNG, or WebP images.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File too large. Maximum size is 5MB.';
    }
    return null;
  };

  const handleFile = async (file: File) => {
    const error = validateFile(file);
    if (error) {
      setUploadError(error);
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      const response = await uploadService.uploadImage(file);
      setPreviewUrl(response.url);
      onImageUpload(response.url);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setUploadError(error.response?.data?.detail || 'Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      void handleFile(files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    onImageUpload(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAltTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAltText = e.target.value;
    setAltText(newAltText);
    onAltTextChange(newAltText);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      {/* Image Preview or Upload Zone */}
      {previewUrl ? (
        <div className="relative">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
            <img
              src={`http://localhost:8000${previewUrl}`}
              alt={altText || 'Featured image'}
              className="h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={handleRemoveImage}
            className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow-md hover:bg-red-600 transition-colors"
            title="Remove image"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />

          {isUploading ? (
            <div className="flex flex-col items-center">
              <Loader2 size={40} className="animate-spin text-primary-600 mb-3" />
              <p className="text-sm text-gray-600">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="mb-3 rounded-full bg-primary-100 p-3">
                <Upload size={24} className="text-primary-600" />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500">
                JPG, PNG, WebP up to 5MB
              </p>
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {uploadError && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {uploadError}
        </div>
      )}

      {/* Alt Text Input */}
      {previewUrl && (
        <div>
          <label htmlFor="image-alt-text" className="block text-sm font-medium text-gray-700 mb-1">
            Image Alt Text
          </label>
          <div className="flex items-center gap-2">
            <ImageIcon size={18} className="text-gray-400" />
            <input
              type="text"
              id="image-alt-text"
              value={altText}
              onChange={handleAltTextChange}
              className="input-field flex-1"
              placeholder="Describe the image for accessibility"
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Alt text helps with accessibility and SEO
          </p>
        </div>
      )}
    </div>
  );
};

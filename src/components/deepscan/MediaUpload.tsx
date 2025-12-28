import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface MediaUploadProps {
  onMediaSelect: (file: File | null, url: string, type: 'image' | 'video') => void;
  isDisabled?: boolean;
}

export function MediaUpload({ onMediaSelect, isDisabled }: MediaUploadProps) {
  const [urlInput, setUrlInput] = useState('');

  const handleFileSelect = useCallback((file: File) => {
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      toast.error('Please upload an image or video file');
      return;
    }

    const url = URL.createObjectURL(file);
    onMediaSelect(file, url, isImage ? 'image' : 'video');
  }, [onMediaSelect]);

  const handleUrlSubmit = useCallback(() => {
    if (!urlInput.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    const isVideo = /\.(mp4|webm|ogg|mov)($|\?)/i.test(urlInput);
    onMediaSelect(null, urlInput, isVideo ? 'video' : 'image');
    setUrlInput('');
  }, [urlInput, onMediaSelect]);

  return (
    <div className="space-y-4">
      {/* Compact Drop Zone */}
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-6 transition-all duration-200
          border-border hover:border-primary/50 hover:bg-muted/50
          ${isDisabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
        `}
      >
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isDisabled}
        />

        <div className="flex flex-col items-center gap-3 text-center">
          <div className="p-3 rounded-full bg-primary/10">
            <Upload className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">
              Drop media here or click to browse
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Images (JPG, PNG) or Videos (MP4)
            </p>
          </div>
        </div>
      </div>

      {/* URL Input */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="url"
            placeholder="Or paste URL..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUrlSubmit()}
            className="pl-10 h-9 text-sm"
            disabled={isDisabled}
          />
        </div>
        <Button
          onClick={handleUrlSubmit}
          variant="secondary"
          size="sm"
          disabled={isDisabled || !urlInput.trim()}
        >
          Load
        </Button>
      </div>
    </div>
  );
}

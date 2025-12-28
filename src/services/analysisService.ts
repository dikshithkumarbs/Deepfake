import { supabase } from "@/integrations/supabase/client";
import { AnalysisResult } from '@/types/analysis';

export async function analyzeMedia(imageData: string): Promise<AnalysisResult> {
  const { data, error } = await supabase.functions.invoke('analyze-media', {
    body: {
      imageData: imageData,
      mediaType: 'image'
    }
  });

  if (error) {
    throw new Error(error.message || 'Analysis failed');
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data as AnalysisResult;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function extractVideoFrame(videoUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = videoUrl;

    video.onloadeddata = () => {
      video.currentTime = 1; // Seek to 1 second
    };

    video.onseeked = () => {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const frame = canvas.toDataURL('image/jpeg');
        resolve(frame);
      } else {
        reject(new Error('Failed to get canvas context'));
      }
    };

    video.onerror = () => reject(new Error('Failed to load video'));
  });
}

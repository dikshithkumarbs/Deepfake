import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AnalysisRequest {
  imageData: string;
  mediaType: 'image' | 'video_frame';
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageData, mediaType }: AnalysisRequest = await req.json();

    if (!imageData) {
      throw new Error('No image data provided');
    }

    const DEEPFAKE_AI_API_KEY = Deno.env.get('DEEPFAKE_AI_API_KEY');
    if (!DEEPFAKE_AI_API_KEY) {
      throw new Error('AI API key is not configured');
    }

    console.log(`Analyzing ${mediaType} for deepfake detection...`);

    const analysisPrompt = `You are an expert digital forensics analyst specializing in deepfake and AI-generated media detection. Analyze this image thoroughly for signs of manipulation or AI generation.

Provide a comprehensive authenticity analysis in the following JSON structure:

{
  "authenticityScore": <number 0-100, where 100 is definitely authentic>,
  "verdict": "<'authentic' | 'suspicious' | 'likely_fake'>",
  "detectionType": "<'real' | 'deepfake' | 'face_swap' | 'ai_generated' | 'manipulated'>",
  "cyberNewsBrief": "<2-3 sentence news-style summary about the image and its authenticity status, written as if for a social media fact-check post>",
  "imageDescription": "<Detailed 2-3 sentence description of what/who is in the image, including context, setting, and notable elements>",
  "detectionPoints": [
    {
      "area": "<specific area of concern>",
      "description": "<detailed explanation of the issue found>",
      "severity": "<'low' | 'medium' | 'high'>",
      "coordinates": { "x": <0-100>, "y": <0-100>, "width": <0-100>, "height": <0-100> }
    }
  ],
  "technicalAnalysis": {
    "facial": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<Detailed analysis of facial features: symmetry, skin texture, eye reflections, teeth, ear shapes, hair-skin boundaries. Be specific about what you found.>"
    },
    "lighting": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<Detailed analysis of light sources, shadow directions, highlights, and whether they match naturally across the scene.>"
    },
    "background": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<Detailed analysis of background for warping, blurring, repetitive patterns, perspective inconsistencies, or edge artifacts.>"
    },
    "artifacts": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<Detailed analysis of compression artifacts, blending seams, color inconsistencies, resolution mismatches, or GAN-specific patterns.>"
    },
    "temporal": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<For video frames: analysis of flickering, temporal artifacts, motion blur. For images: note if single frame analysis.>"
    },
    "metadata": {
      "status": "<'clean' | 'warning' | 'issue'>",
      "description": "<Analysis of image quality, resolution, compression patterns that might indicate manipulation or AI generation.>"
    }
  }
}

IMPORTANT:
- detectionType should be 'real' for authentic images, 'deepfake' for face-swapped videos, 'face_swap' for face replacements, 'ai_generated' for fully AI-created images, or 'manipulated' for edited images
- Each technical category must have a specific, detailed description based on your actual analysis of this image
- Do not use generic placeholder text - analyze the actual image content
- Be thorough but balanced - if authentic, explain why it appears genuine`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DEEPFAKE_AI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-pro',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: analysisPrompt },
              {
                type: 'image_url',
                image_url: {
                  url: imageData.startsWith('data:') ? imageData : `data:image/jpeg;base64,${imageData}`
                }
              }
            ]
          }
        ],
        max_tokens: 4096,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'Usage quota exceeded. Please add credits.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI analysis failed: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No analysis content received');
    }

    console.log('Raw AI response:', content);

    // Parse the JSON from the response
    let analysis;
    try {
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
      const jsonString = jsonMatch ? jsonMatch[1].trim() : content.trim();
      console.log('Attempting to parse JSON:', jsonString.substring(0, 500));
      analysis = JSON.parse(jsonString);
      console.log('Parsed analysis:', JSON.stringify(analysis).substring(0, 500));

      // Validate that technicalAnalysis is an object, not a string
      if (typeof analysis.technicalAnalysis === 'string') {
        console.warn('technicalAnalysis is a string, not an object. Raw value:', analysis.technicalAnalysis);
        throw new Error('Invalid technical analysis format');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      console.error('Raw content:', content.substring(0, 1000));
      // Minimal fallback - still structured
      analysis = {
        authenticityScore: 50,
        verdict: 'suspicious' as const,
        detectionType: 'manipulated' as const,
        cyberNewsBrief: 'Analysis inconclusive. The image requires further manual review by forensics experts.',
        imageDescription: 'Image content could not be fully analyzed due to processing error.',
        detectionPoints: [],
        technicalAnalysis: {
          facial: { status: 'warning' as const, description: 'Unable to complete facial analysis due to processing error.' },
          lighting: { status: 'warning' as const, description: 'Unable to complete lighting analysis due to processing error.' },
          background: { status: 'warning' as const, description: 'Unable to complete background analysis due to processing error.' },
          artifacts: { status: 'warning' as const, description: 'Unable to complete artifact analysis due to processing error.' },
          temporal: { status: 'warning' as const, description: 'Unable to complete temporal analysis due to processing error.' },
          metadata: { status: 'warning' as const, description: 'Unable to complete metadata analysis due to processing error.' }
        }
      };
    }

    console.log('Analysis complete:', analysis.verdict, analysis.authenticityScore);

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in analyze-media function:', error);
    return new Response(JSON.stringify({
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

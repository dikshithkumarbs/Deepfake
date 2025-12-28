// Fallback Supabase configuration
export const FALLBACK_CONFIG = {
    url: 'https://cosaaddacaifllavddrb.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvc2FhZGRhY2FpZmxsYXZkZHJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY4NDA1OTUsImV4cCI6MjA4MjQxNjU5NX0.zfum0T89QluioIH797t90x6M1uQuXvK1EwQvneIpYvY'
};

// Check if fallback mode is active
export const isFallbackActive = () => {
    return localStorage.getItem('use_fallback_api') === 'true';
};

// Activate fallback mode
export const activateFallback = () => {
    localStorage.setItem('use_fallback_api', 'true');
    console.log('🔄 Fallback API activated');
};

// Deactivate fallback mode
export const deactivateFallback = () => {
    localStorage.removeItem('use_fallback_api');
    console.log('✅ Using primary API');
};

// Get active Supabase URL
export const getActiveSupabaseUrl = () => {
    if (isFallbackActive()) {
        return FALLBACK_CONFIG.url;
    }
    return import.meta.env.VITE_SUPABASE_URL || FALLBACK_CONFIG.url;
};

// Get active Supabase key
export const getActiveSupabaseKey = () => {
    if (isFallbackActive()) {
        return FALLBACK_CONFIG.anonKey;
    }
    return import.meta.env.VITE_SUPABASE_ANON_KEY || FALLBACK_CONFIG.anonKey;
};

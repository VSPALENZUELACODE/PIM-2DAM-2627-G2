// js/supabase.js (o ../js/supabase.js)
const SUPABASE_URL = 'https://eiohkyflbjdbamchvjqa.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_1ozdjhN_P1itN1j0GkixVg_ccruJiIY';

// Si quieres evitar que salte error por re-declaración si se carga dos veces, puedes usar window:
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
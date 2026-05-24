import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

let supabase = null;

function getClient() {
  if (supabase) return supabase;
  const cfg = window.SUPABASE_CONFIG;
  if (!cfg || !cfg.url || !cfg.anonKey) return null;
  supabase = createClient(cfg.url, cfg.anonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  });
  return supabase;
}

window.auth = {
  async signUp(email, password) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    return client.auth.signUp({ email, password });
  },

  async signIn(email, password) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    return client.auth.signInWithPassword({ email, password });
  },

  async signOut() {
    const client = getClient();
    if (!client) return;
    return client.auth.signOut();
  },

  async getSession() {
    const client = getClient();
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return data.session;
  },

  async getUser() {
    const client = getClient();
    if (!client) return null;
    const { data } = await client.auth.getUser();
    return data.user;
  },

  async resetPassword(email) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    return client.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/reset-password.html'
    });
  },

  async updatePassword(password) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    return client.auth.updateUser({ password });
  },

  onAuthStateChange(callback) {
    const client = getClient();
    if (!client) return { data: { subscription: { unsubscribe: () => {} } } };
    return client.auth.onAuthStateChange(callback);
  },

  async updateProfile(displayName) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    const user = await this.getUser();
    if (!user) return { error: { message: 'Not authenticated' } };
    return client.auth.updateUser({ data: { display_name: displayName } });
  },

  async signInWithMagicLink(email) {
    const client = getClient();
    if (!client) return { error: { message: 'Supabase not configured' } };
    return client.auth.signInWithOtp({ email });
  }
};

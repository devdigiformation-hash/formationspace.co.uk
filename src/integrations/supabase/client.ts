import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';
import { brokeredPreviewStorage } from './previewAuthStorage';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const SUPABASE_PUBLISHABLE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim();

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

const NOT_CONFIGURED_ERROR = new Error(
  'Backend service is not configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY, or contact formationspaceltd@gmail.com.'
);

function createUnconfiguredQuery() {
  const result = { data: null, error: NOT_CONFIGURED_ERROR, count: 0 };
  const builder: Record<string, unknown> = {};
  const chainFn = () => proxy;
  const proxy = new Proxy(builder, {
    get(_target, prop) {
      if (prop === 'then') {
        return (resolve: (val: typeof result) => void) => Promise.resolve(result).then(resolve);
      }
      if (prop === 'catch') {
        return () => Promise.resolve(result);
      }
      return chainFn;
    },
  });
  return proxy;
}

function createUnconfiguredClient(): SupabaseClient<Database> {
  const noopSub = { unsubscribe: () => {} };
  const auth = {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: noopSub } }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: NOT_CONFIGURED_ERROR }),
    signUp: async () => ({ data: { user: null, session: null }, error: NOT_CONFIGURED_ERROR }),
    resetPasswordForEmail: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
    updateUser: async () => ({ data: { user: null }, error: NOT_CONFIGURED_ERROR }),
    setSession: async () => ({ data: { user: null, session: null }, error: NOT_CONFIGURED_ERROR }),
  };

  const functions = {
    invoke: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
  };

  const storage = {
    from: () => ({
      upload: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
      download: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
      createSignedUrl: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
      remove: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
      list: async () => ({ data: [], error: NOT_CONFIGURED_ERROR }),
    }),
  };

  const channelObj = {
    on: () => channelObj,
    subscribe: () => channelObj,
  };

  return {
    auth,
    functions,
    storage,
    from: () => createUnconfiguredQuery(),
    rpc: async () => ({ data: null, error: NOT_CONFIGURED_ERROR }),
    channel: () => channelObj,
    removeChannel: async () => 'ok',
  } as unknown as SupabaseClient<Database>;
}

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase: SupabaseClient<Database> = isSupabaseConfigured
  ? createClient<Database>(SUPABASE_URL!, SUPABASE_PUBLISHABLE_KEY!, {
      auth: {
        storage: brokeredPreviewStorage(),
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : createUnconfiguredClient();

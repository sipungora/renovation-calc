Data Flow

Pre-activation: You manually insert records into licenses table when Etsy orders come in
Activation: User submits email + order_id → Supabase validates → Returns token
Usage: App checks localStorage for token → Validates format → Grants access

Why This Works

No passwords: Order ID acts as a one-time activation key
No sessions: localStorage token is sufficient for a single-user license
No profiles: Email is just metadata for support
Atomic: Database function prevents double-activation
Simple: 1 table, 1 function, minimal RLS

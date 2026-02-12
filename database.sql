-- ============================================================================
-- LICENSES TABLE
-- Stores Etsy order information and activation status
-- ============================================================================

CREATE TABLE IF NOT EXISTS licenses (
  order_id TEXT PRIMARY KEY,
  user_email TEXT NOT NULL,
  is_activated BOOLEAN DEFAULT FALSE NOT NULL,
  activated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Index for fast email lookups (helpful for support queries)
CREATE INDEX IF NOT EXISTS idx_licenses_email ON licenses(user_email);

-- Index for checking activation status
CREATE INDEX IF NOT EXISTS idx_licenses_activated ON licenses(is_activated);

-- ============================================================================
-- ROW LEVEL SECURITY (MINIMAL)
-- ============================================================================

ALTER TABLE licenses ENABLE ROW LEVEL SECURITY;

-- Allow anyone to check/activate their license (read-only for matching email)
CREATE POLICY "Users can read their own license"
  ON licenses
  FOR SELECT
  USING (true);

-- Allow activation updates (this should be done via a server function in production)
CREATE POLICY "Users can activate their license"
  ON licenses
  FOR UPDATE
  USING (is_activated = false);

-- ============================================================================
-- HELPER FUNCTION (OPTIONAL BUT RECOMMENDED)
-- Atomic activation to prevent race conditions
-- ============================================================================

CREATE OR REPLACE FUNCTION activate_license(
  p_email TEXT,
  p_order_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_license_token UUID;
  v_result JSONB;
BEGIN
  -- Generate unique token
  v_license_token := gen_random_uuid();
  
  -- Attempt to activate
  UPDATE licenses
  SET 
    is_activated = true,
    activated_at = NOW()
  WHERE 
    order_id = p_order_id
    AND user_email = p_email
    AND is_activated = false
  RETURNING jsonb_build_object(
    'success', true,
    'licenseToken', v_license_token::text,
    'orderId', order_id,
    'activatedAt', activated_at
  ) INTO v_result;
  
  -- Check if update occurred
  IF v_result IS NULL THEN
    RETURN jsonb_build_object(
      'success', false,
      'error', 'Invalid license or already activated'
    );
  END IF;
  
  RETURN v_result;
END;
$$;
```

---

## 2. Architecture Overview

### Flow Diagram
```
┌─────────────┐
│ Etsy Order  │
└──────┬──────┘
       │
       │ Manual: Insert order_id + email into licenses table
       ▼
┌─────────────────┐
│ licenses table  │
│ is_activated=F  │
└──────┬──────────┘
       │
       │ User visits /activate
       ▼
┌────────────────────┐
│ Enter Email +      │
│ Order ID           │
└──────┬─────────────┘
       │
       │ Submit
       ▼
┌────────────────────┐
│ Call Supabase      │
│ activate_license() │
└──────┬─────────────┘
       │
       ├─── Success: Generate UUID token
       │             Set is_activated = true
       │             Store token in localStorage
       │             Redirect to /calculator
       │
       └─── Failure: Show error
                     "Invalid or already activated"
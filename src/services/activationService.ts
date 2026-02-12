import { supabase } from '@/lib/supabase';  // ← ДОБАВЬ ЭТО
import type {
  ActivationRequest,
  ActivationResponse,
  StoredLicense,
  LicenseValidation,
} from '@/types/license';

// ← УДАЛИ ЭТИ СТРОКИ:
// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
// if (!supabaseUrl || !supabaseKey) { ... }
// const supabase = createClient(supabaseUrl, supabaseKey);

const LICENSE_STORAGE_KEY = 'renovation_calc_license';

export async function activateLicense(
  request: ActivationRequest
): Promise<ActivationResponse> {
  try {
    const email = request.email.trim().toLowerCase();
    const orderId = request.orderId.trim();

    if (!email || !orderId) {
      return {
        success: false,
        error: 'Email and Order ID are required',
      };
    }

    const { data, error } = await supabase.rpc('activate_license', {
      p_email: email,
      p_order_id: orderId,
    });

    if (error) {
      console.error('Activation error:', error);
      return {
        success: false,
        error: 'Activation failed. Please try again.',
      };
    }

    const response = data as ActivationResponse;

    if (response.success && response.licenseToken) {
      const storedLicense: StoredLicense = {
        token: response.licenseToken,
        orderId: response.orderId!,
        activatedAt: response.activatedAt!,
      };
      localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(storedLicense));
    }

    return response;
  } catch (err) {
    console.error('Unexpected activation error:', err);
    return {
      success: false,
      error: 'An unexpected error occurred',
    };
  }
}

export function checkLocalLicense(): LicenseValidation {
  try {
    const stored = localStorage.getItem(LICENSE_STORAGE_KEY);
    
    if (!stored) {
      return { isValid: false, error: 'No license found' };
    }

    const license: StoredLicense = JSON.parse(stored);

    if (!license.token || !license.orderId || !license.activatedAt) {
      return { isValid: false, error: 'Invalid license format' };
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(license.token)) {
      return { isValid: false, error: 'Invalid license token' };
    }

    return {
      isValid: true,
      orderId: license.orderId,
    };
  } catch (err) {
    console.error('License check error:', err);
    return { isValid: false, error: 'License verification failed' };
  }
}

export function clearLicense(): void {
  localStorage.removeItem(LICENSE_STORAGE_KEY);
}

export function getStoredLicense(): StoredLicense | null {
  try {
    const stored = localStorage.getItem(LICENSE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

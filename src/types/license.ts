export interface LicenseRecord {
  order_id: string;
  user_email: string;
  is_activated: boolean;
  activated_at: string | null;
  created_at: string;
}

export interface ActivationRequest {
  email: string;
  orderId: string;
}

export interface ActivationResponse {
  success: boolean;
  licenseToken?: string;
  orderId?: string;
  activatedAt?: string;
  error?: string;
}

export interface StoredLicense {
  token: string;
  orderId: string;
  activatedAt: string;
}

export interface LicenseValidation {
  isValid: boolean;
  orderId?: string;
  error?: string;
}

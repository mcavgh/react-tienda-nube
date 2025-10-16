export interface TiendaNubeAuthResponse {
  access_token: string;
  token_type: string;
  scope: string;
  user_id: number;
}

export interface TiendaNubeConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  apiUrl: string;
  authUrl: string;
}

export interface PaymentIntentRequest {
  amount: number;
  currency: string;
  payment_method: {
    type: 'card';
    card: {
      token: string;
    };
  };
  metadata?: Record<string, any>;
}

export interface PaymentIntentResponse {
  id: string;
  status: 'pending' | 'succeeded' | 'failed';
  amount: number;
  currency: string;
  created: string;
}
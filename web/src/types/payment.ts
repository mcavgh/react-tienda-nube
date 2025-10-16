export interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  name: string;
  dni: string;
}

export interface ValidationErrors {
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  name?: string;
  dni?: string;
}

export type PaymentState = 'idle' | 'validating' | 'processing' | 'success' | 'error';

export interface PaymentResponse {
  success: boolean;
  token?: {
    id: string;
    token: string;
    last4: string;
    brand: string;
    createdAt: string;
  };
  orderData?: any; // Datos de la orden de Tienda Nube
  error?: string;
}
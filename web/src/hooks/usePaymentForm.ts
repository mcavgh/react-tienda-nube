import { useState } from 'react';
import { validateCardNumber, validateExpiryDate, validateCVV, validateDNI } from '../utils/validation';
import type { PaymentFormData, ValidationErrors, PaymentState, PaymentResponse } from '../types/payment';

export const usePaymentForm = () => {
  const [formData, setFormData] = useState<PaymentFormData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    dni: ''
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [state, setState] = useState<PaymentState>('idle');

  const validateForm = (): boolean => {
    const newErrors: any = {};

    if (!validateCardNumber(formData.cardNumber)) {
      newErrors.cardNumber = 'Número de tarjeta inválido';
    }

    if (!validateExpiryDate(formData.expiryDate)) {
      newErrors.expiryDate = 'Fecha de vencimiento inválida';
    }

    if (!validateCVV(formData.cvv, formData.cardNumber)) {
      newErrors.cvv = 'CVV inválido';
    }

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Nombre debe tener al menos 2 caracteres';
    }

    if (!validateDNI(formData.dni)) {
      newErrors.dni = 'DNI inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitPayment = async (amount: number = 10000): Promise<PaymentResponse | undefined> => {
    setState('validating');
    
    if (!validateForm()) {
      setState('idle');
      alert(`Formulario inválido${JSON.stringify(errors)}`);
      throw new Error('Formulario inválido');
    }

    setState('processing');

    try {
      const [firstName, ...lastNameParts] = formData.name.trim().split(' ');
      const lastName = lastNameParts.join(' ') || firstName;

      const orderData = {
        contact_email: "martincavanaghx@gmail.com",
        contact_name: formData.name,
        contact_phone: "+55 11 99999-9999",
        billing_name: formData.name,
        billing_address: {
          first_name: firstName,
          last_name: lastName,
          address: "Moreno 12312",
          number: "742",
          city: "Buenos Aires",
          province: "CABA",
          country: "AR",
          zipcode: "12345"
        },
        language: "es",
        products: [
          {
            product_id: 299545884,
            variant_id: 1336444885,
            quantity: 1,
            price: amount
          }
        ],
        customer_identification: formData.dni,
        payment_method_data: {
          card_last4: formData.cardNumber.replace(/\s/g, '').slice(-4),
          card_brand: detectCardBrand(formData.cardNumber),
          expiry_month: formData.expiryDate.split('/')[0],
          expiry_year: `20${formData.expiryDate.split('/')[1]}`
        }
      };

      const response = await fetch(`${'http://localhost:3001'}/tiendanube/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
      }

      setState('success');
 
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/tokens`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...formData, amount }),
        });

        const result = await response.json();

        if (result.success) {
          setState('success');
          return result;
        } else {
          setState('error');
          throw new Error(result.error || 'Error en el procesamiento');
        }
      } catch (fallbackError) {
        setState('error');
        throw new Error('Error en el procesamiento de pago');
      }

    } catch (error) {
      setState('error');
      console.error('Error al crear orden en Tienda Nube:', error);

    }
  };

  // Función auxiliar para detectar la marca de la tarjeta
  const detectCardBrand = (cardNumber: string): string => {
    const number = cardNumber.replace(/\s/g, '');
    if (/^4/.test(number)) return 'visa';
    if (/^5[1-5]/.test(number)) return 'mastercard';
    if (/^3[47]/.test(number)) return 'amex';
    return 'unknown';
  };

  const resetForm = () => {
    setFormData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      name: '',
      dni: ''
    });
    setErrors({});
    setState('idle');
  };

  return {
    formData,
    setFormData,
    errors,
    state,
    validateForm,
    submitPayment,
    resetForm
  };
};

import React from 'react';
import "@nimbus-ds/styles/dist/index.css";

import {
  Box,
  Card,
  Title,
  Input,
  Button,
  Alert,
  Text,
  Spinner
} from "@nimbus-ds/components";
import { usePaymentForm } from '../hooks/usePaymentForm';
import { formatCardNumber, formatExpiryDate } from '../utils/validation';

const PaymentForm: React.FC = () => {
  const {
    formData,
    setFormData,
    state,
    submitPayment,
    resetForm
  } = usePaymentForm();

  const handleInputChange = (field: keyof typeof formData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value = event.target.value;

    // Formatear según el campo
    if (field === 'cardNumber') {
      value = formatCardNumber(value);
      if (value.replace(/\s/g, '').length > 19) return;
    } else if (field === 'expiryDate') {
      value = formatExpiryDate(value);
      if (value.length > 5) return;
    } else if (field === 'cvv') {
      value = value.replace(/\D/g, '');
      if (value.length > 4) return;
    } else if (field === 'dni') {
      value = value.replace(/\D/g, '');
      if (value.length > 8) return;
    }

    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitPayment();
    } catch (error) {
      console.error('Payment error:', error);
    }
  };

  const handleCancel = () => {
    resetForm();
  };

  const isProcessing = state === 'validating' || state === 'processing';

  React.useEffect(() => {
    if (state === 'success') {
      const timer = setTimeout(() => {
        resetForm();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state, resetForm]);

  return (
    <Box padding="4"  >
      <Card >
        <Title as="h2"  color={'danger-textHigh'}>
          Información de Pago
        </Title>

        {state === 'success' && (
          <Alert >
            <Text color={'success-textHigh'}>¡Pago procesado exitosamente!</Text>
          </Alert>
        )}

        {state === 'error' && (
          <Alert>
            <Text>Error al procesar el pago. Intenta nuevamente.</Text>
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Box marginBottom="4">
            <Input
             
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={handleInputChange('cardNumber')}
              disabled={isProcessing}
              required
              aria-describedby="cardNumber-error"
            />
          </Box>

          <Box display="flex" gap="3" marginBottom="4">
            <Box flex="1">
              <Input
               
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleInputChange('expiryDate')}
                disabled={isProcessing}
                required
                aria-describedby="expiryDate-error"
              />
            </Box>
            <Box flex="1">
              <Input
               
                placeholder="123"
                value={formData.cvv}
                onChange={handleInputChange('cvv')}
                            disabled={isProcessing}
                required
                aria-describedby="cvv-error"
              />
            </Box>
          </Box>

          <Box marginBottom="4">
            <Input
               
              placeholder="Juan Pérez"
              value={formData.name}
              onChange={handleInputChange('name')}
              disabled={isProcessing}
              required
              aria-describedby="name-error"
            />
          </Box>

          <Box marginBottom="6">
            <Input
               
              placeholder="12345678"
              value={formData.dni}
              onChange={handleInputChange('dni')}
                    
              disabled={isProcessing}
              required
              aria-describedby="dni-error"
            />
          </Box>

          <Box display="flex" gap="3">
            <Button
            appearance={'danger'}
              type="button"
              onClick={handleCancel}
              disabled={isProcessing}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Box display="flex" alignItems="center" gap="2">
                  <Spinner size="small" />
                  <Text>Procesando...</Text>
                </Box>
              ) : (
                'Pagar'
              )}
            </Button>
          </Box>
        </form>
      </Card>
    </Box>
  );
};

export default PaymentForm;
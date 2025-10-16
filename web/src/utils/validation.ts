export const validateCardNumber = (cardNumber: string): boolean => {
  const number = cardNumber.replace(/\s/g, '');
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = number.length - 1; i >= 0; i--) {
    let digit = parseInt(number[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0 && number.length >= 13 && number.length <= 19;
};

export const validateExpiryDate = (expiryDate: string): boolean => {
  const [month, year] = expiryDate.split('/');
  if (!month || !year) return false;
  
  const monthNum = parseInt(month);
  const yearNum = parseInt(`20${year}`);
  
  if (monthNum < 1 || monthNum > 12) return false;
  
  const now = new Date();
  const expiry = new Date(yearNum, monthNum - 1);
  
  return expiry > now;
};

export const validateCVV = (cvv: string, cardNumber: string): boolean => {
  const number = cardNumber.replace(/\s/g, '');
  const isAmex = /^3[47]/.test(number);
  
  return isAmex ? cvv.length === 4 : cvv.length === 3;
};

export const validateDNI = (dni: string): boolean => {
  const cleanDNI = dni.replace(/\D/g, '');
  return cleanDNI.length >= 7 && cleanDNI.length <= 8;
};

export const formatCardNumber = (value: string): string => {
  const number = value.replace(/\s/g, '');
  const match = number.match(/.{1,4}/g);
  return match ? match.join(' ') : '';
};

export const formatExpiryDate = (value: string): string => {
  const number = value.replace(/\D/g, '');
  if (number.length >= 2) {
    return `${number.slice(0, 2)}/${number.slice(2, 4)}`;
  }
  return number;
};
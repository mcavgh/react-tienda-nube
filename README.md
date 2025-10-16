# Formulario de Pago - Tienda Nube Extension

Una extensión de formulario de pago para Tienda Nube construida con React, TypeScript y Nimbus Design System.



## 🛠️ Instalación y Ejecución

### Prerrequisitos
- Node.js 18+
- npm o yarn

### 1. Clonar el repositorio



### 2. Instalar dependencias

**Backend (API Mock):**
```bash
cd api
npm install
```

**Frontend:**
```bash
cd ../web
npm install
```

### 3. Configurar variables de entorno

```bash
cd web
cp .env.example .env
```

### 4. Ejecutar el proyecto

**Terminal 1 - API Mock:**
```bash
cd api
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd web
npm run dev
```

La aplicación estará disponible en:
- Frontend: http://localhost:3000
- API Mock: http://localhost:3001

## 🔌 Endpoints de la API

### POST /tokens
Crea un token de pago y registra la actividad.

**Request:**
```json
{
  "cardNumber": "4111111111111111",
  "expiryDate": "12/25",
  "cvv": "123",
  "name": "Juan Pérez",
  "dni": "12345678"
}
```

**Response (Success):**
```json
{
  "success": true,
  "token": {
    "id": "1234567890",
    "token": "tok_abc123def",
    "last4": "1111",
    "brand": "visa",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### GET /tokens
Lista todos los tokens creados.

### GET /payments
Lista el log de actividad de pagos.

## 🔒 Notas de Seguridad

⚠️ **IMPORTANTE**: Este es un proyecto de demostración con un backend mock.

### Implementado:
- ✅ No se almacena PAN (número completo de tarjeta) ni CVV
- ✅ Solo se guarda: token, last4, brand, createdAt
- ✅ Log de actividad para auditoría
- ✅ Validaciones del lado del cliente

### Para producción se requiere:
- 🔐 Encriptación HTTPS/TLS
- 🔐 Tokenización real con proveedores PCI DSS
- 🔐 Validación del lado del servidor
- 🔐 Rate limiting y protección CSRF
- 🔐 Logs de seguridad y monitoreo

## 🧪 Validaciones Implementadas

- **Número de Tarjeta**: Algoritmo de Luhn + longitud (13-19 dígitos)
- **Fecha de Vencimiento**: Formato MM/YY + fecha futura
- **CVV**: 3 dígitos (4 para Amex)
- **DNI**: 7-8 dígitos numéricos
- **Nombre**: Mínimo 2 caracteres

## 🎨 Componentes Nimbus Utilizados

- `Box` - Layout y espaciado
- `Card` - Contenedor principal
- `Title` - Títulos y encabezados
- `Input` - Campos de formulario
- `Button` - Botones de acción
- `Alert` - Mensajes de estado
- `Text` - Texto y etiquetas
- `Spinner` - Indicador de carga

## 📱 Responsive Design

El formulario es completamente responsive y se adapta a:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## ♿ Accesibilidad

- Labels asociados a inputs
- ARIA attributes para errores
- Focus management
- Keyboard navigation
- Screen reader friendly


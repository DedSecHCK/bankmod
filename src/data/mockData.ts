import { Card, Account } from '../types';

export const cards: Card[] = [
  {
    id: 1,
    name: 'UnionPay Clásica',
    number: '**** **** **** 4521',
    fullNumber: '5234 8765 3421 4521',
    balance: 15420.50,
    type: 'Débito',
    provider: 'Mastercard',
    category: 'Compras Diarias',
    color: {
      from: '#1e3a8a',
      to: '#3b82f6'
    },
    transactions: [
      {
        id: 1,
        date: '2025-10-18 14:35',
        description: 'Compra en Amazon',
        amount: -1250.00,
        type: 'Envío',
        recipient: 'Amazon Payments Inc.',
        status: 'Completado',
        reference: 'TXN-AMZ-001234'
      },
      {
        id: 2,
        date: '2025-10-17 09:20',
        description: 'Transferencia Recibida',
        amount: 5000.00,
        type: 'Recibo',
        sender: 'Carlos Mendez',
        status: 'Completado',
        reference: 'TXN-RCV-005678'
      },
      {
        id: 3,
        date: '2025-10-16 18:45',
        description: 'Pago en Supermercado',
        amount: -850.50,
        type: 'Envío',
        recipient: 'Walmart México',
        status: 'Completado',
        reference: 'TXN-WAL-002341'
      },
      {
        id: 4,
        date: '2025-10-15 12:00',
        description: 'Retiro ATM',
        amount: -2000.00,
        type: 'Envío',
        recipient: 'Cajero BBVA Centro',
        status: 'Completado',
        reference: 'TXN-ATM-007890'
      },
      {
        id: 5,
        date: '2025-10-14 16:30',
        description: 'Pago de Servicios',
        amount: -450.00,
        type: 'Envío',
        recipient: 'CFE Luz',
        status: 'Completado',
        reference: 'TXN-CFE-003456'
      }
    ]
  },
  {
    id: 2,
    name: 'UnionPay Oro',
    number: '**** **** **** 8832',
    fullNumber: '4532 1098 7654 8832',
    balance: 28750.00,
    type: 'Crédito',
    provider: 'Visa',
    category: 'Viajes y Entretenimiento',
    color: {
      from: '#ca8a04',
      to: '#facc15'
    },
    transactions: [
      {
        id: 6,
        date: '2025-10-18 10:15',
        description: 'Reserva Hotel Cancún',
        amount: -8500.00,
        type: 'Envío',
        recipient: 'Booking.com',
        status: 'Completado',
        reference: 'TXN-BKG-009876'
      },
      {
        id: 7,
        date: '2025-10-17 15:40',
        description: 'Compra Boletos Avión',
        amount: -12400.00,
        type: 'Envío',
        recipient: 'Aeroméxico',
        status: 'Completado',
        reference: 'TXN-AMX-004567'
      },
      {
        id: 8,
        date: '2025-10-16 11:25',
        description: 'Restaurante La Docena',
        amount: -2850.00,
        type: 'Envío',
        recipient: 'La Docena Oyster Bar',
        status: 'Completado',
        reference: 'TXN-RST-001234'
      },
      {
        id: 9,
        date: '2025-10-15 19:50',
        description: 'Cine Cinépolis VIP',
        amount: -680.00,
        type: 'Envío',
        recipient: 'Cinépolis',
        status: 'Completado',
        reference: 'TXN-CIN-005432'
      }
    ]
  },
  {
    id: 3,
    name: 'UnionPay Platinum',
    number: '**** **** **** 1203',
    fullNumber: '6011 5432 9876 1203',
    balance: 42300.75,
    type: 'Crédito',
    provider: 'Paxum',
    category: 'Negocios y Comercio',
    color: {
      from: '#6b21a8',
      to: '#a855f7'
    },
    transactions: [
      {
        id: 10,
        date: '2025-10-18 08:00',
        description: 'Pago a Proveedor',
        amount: -15000.00,
        type: 'Envío',
        recipient: 'Suministros Industriales SA',
        status: 'Completado',
        reference: 'TXN-PRV-008765'
      },
      {
        id: 11,
        date: '2025-10-17 13:20',
        description: 'Cobro Cliente Corporativo',
        amount: 35000.00,
        type: 'Recibo',
        sender: 'Empresa TechCorp',
        status: 'Completado',
        reference: 'TXN-CLI-003214'
      },
      {
        id: 12,
        date: '2025-10-16 10:45',
        description: 'Suscripción Adobe Creative',
        amount: -1299.00,
        type: 'Envío',
        recipient: 'Adobe Systems Inc.',
        status: 'Completado',
        reference: 'TXN-ADB-007654'
      },
      {
        id: 13,
        date: '2025-10-15 16:10',
        description: 'Hosting y Dominio',
        amount: -2500.00,
        type: 'Envío',
        recipient: 'GoDaddy',
        status: 'Completado',
        reference: 'TXN-GDD-002345'
      },
      {
        id: 14,
        date: '2025-10-14 09:30',
        description: 'Pago Freelancer',
        amount: -8000.00,
        type: 'Envío',
        recipient: 'Juan Pérez Desarrollador',
        status: 'Completado',
        reference: 'TXN-FRL-009988'
      }
    ]
  }
];

export const accounts: Account[] = [
  {
    id: 1,
    name: 'Cuenta Corriente',
    number: '****6789',
    fullNumber: '0123 4567 8901 6789',
    balance: 52840.30,
    transactions: [
      {
        id: 15,
        date: '2025-10-18 07:30',
        description: 'Depósito Nómina',
        amount: 25000.00,
        type: 'Recibo',
        sender: 'Empresas I-A Global',
        status: 'Completado',
        reference: 'TXN-NOM-001122'
      },
      {
        id: 16,
        date: '2025-10-17 14:20',
        description: 'Transferencia SPEI',
        amount: -5000.00,
        type: 'Envío',
        recipient: 'María González',
        status: 'Completado',
        reference: 'TXN-SPE-003344'
      },
      {
        id: 17,
        date: '2025-10-16 11:00',
        description: 'Pago Tarjeta Crédito',
        amount: -8500.00,
        type: 'Envío',
        recipient: 'BBVA Bancomer',
        status: 'Completado',
        reference: 'TXN-TDC-005566'
      }
    ]
  },
  {
    id: 2,
    name: 'Cuenta de Ahorros',
    number: '****3421',
    fullNumber: '0987 6543 2109 3421',
    balance: 125600.00,
    transactions: [
      {
        id: 18,
        date: '2025-10-18 06:00',
        description: 'Intereses Generados',
        amount: 850.00,
        type: 'Recibo',
        sender: 'Banco Central',
        status: 'Completado',
        reference: 'TXN-INT-007788'
      },
      {
        id: 19,
        date: '2025-10-10 09:15',
        description: 'Ahorro Programado',
        amount: 10000.00,
        type: 'Recibo',
        sender: 'Transferencia Automática',
        status: 'Completado',
        reference: 'TXN-AUT-009900'
      }
    ]
  },
  {
    id: 3,
    name: 'Cuenta Inversión',
    number: '****9087',
    fullNumber: '5678 9012 3456 9087',
    balance: 89450.25,
    transactions: [
      {
        id: 20,
        date: '2025-10-18 08:45',
        description: 'Dividendos Acciones',
        amount: 4500.25,
        type: 'Recibo',
        sender: 'Casa de Bolsa',
        status: 'Completado',
        reference: 'TXN-DIV-002211'
      },
      {
        id: 21,
        date: '2025-10-15 10:30',
        description: 'Compra Fondos',
        amount: -15000.00,
        type: 'Envío',
        recipient: 'Fondo Inversión Global',
        status: 'Completado',
        reference: 'TXN-FND-004433'
      }
    ]
  }
];

import { X, ArrowUpRight, ArrowDownLeft, Eye, EyeOff } from 'lucide-react';
import { Card } from '../types';
import { useState } from 'react';

interface CardDetailViewProps {
  card: Card;
  onClose: () => void;
  showBalance: boolean;
}

const getProviderLogo = (provider: string) => {
  switch (provider) {
    case 'Mastercard':
      return (
        <div className="flex items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-red-500 opacity-80"></div>
          <div className="w-8 h-8 rounded-full bg-orange-400 opacity-80 -ml-4"></div>
        </div>
      );
    case 'Visa':
      return (
        <div className="bg-white px-3 py-1 rounded">
          <span className="text-blue-600 font-bold text-lg italic">VISA</span>
        </div>
      );
    case 'Paxum':
      return (
        <div className="bg-gradient-to-r from-green-400 to-blue-500 px-3 py-1.5 rounded">
          <span className="text-white font-bold text-sm">PAXUM</span>
        </div>
      );
    default:
      return null;
  }
};

export default function CardDetailView({ card, onClose, showBalance }: CardDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'transactions' | 'details'>('transactions');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 z-50 overflow-y-auto animate-fadeIn">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Detalles de Tarjeta</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-all transform hover:scale-110 hover:rotate-90 duration-300"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <div
            className="rounded-3xl p-8 shadow-2xl mb-8 relative overflow-hidden transform hover:scale-105 transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${card.color.from} 0%, ${card.color.to} 100%)`
            }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black opacity-10 rounded-full -ml-24 -mb-24"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <div className="text-white text-opacity-80 text-sm mb-1">UnionPay</div>
                  <div className="text-white text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full inline-block">
                    {card.type}
                  </div>
                </div>
                {getProviderLogo(card.provider)}
              </div>

              <div className="mb-8">
                <div className="text-white text-2xl font-mono tracking-widest mb-4">
                  {showBalance ? card.fullNumber : '**** **** **** ****'}
                </div>
                <div className="text-white text-opacity-70 text-sm mb-1">Categoría</div>
                <div className="text-white font-semibold">{card.category}</div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <div className="text-white text-opacity-70 text-sm mb-1">Saldo Disponible</div>
                  <div className="text-white text-3xl font-bold">
                    {showBalance ? `$${card.balance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}` : '••••••'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white text-opacity-70 text-sm mb-1">Titular</div>
                  <div className="text-white font-semibold">{card.name}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-800">
            <div className="flex border-b border-gray-800">
              <button
                onClick={() => setActiveTab('transactions')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'transactions'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-850'
                }`}
              >
                Transacciones
              </button>
              <button
                onClick={() => setActiveTab('details')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  activeTab === 'details'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-850'
                }`}
              >
                Administración
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'transactions' ? (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white mb-4">Historial de Transacciones</h3>
                  {card.transactions.length > 0 ? (
                    card.transactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition-all border border-gray-700 hover:border-gray-600 transform hover:scale-102"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                transaction.type === 'Envío'
                                  ? 'bg-red-500 bg-opacity-20'
                                  : 'bg-green-500 bg-opacity-20'
                              }`}
                            >
                              {transaction.type === 'Envío' ? (
                                <ArrowUpRight className="w-5 h-5 text-red-400" />
                              ) : (
                                <ArrowDownLeft className="w-5 h-5 text-green-400" />
                              )}
                            </div>
                            <div>
                              <div className="text-white font-semibold">{transaction.description}</div>
                              <div className="text-gray-400 text-sm">{transaction.date}</div>
                              {transaction.recipient && (
                                <div className="text-gray-500 text-xs mt-1">Para: {transaction.recipient}</div>
                              )}
                              {transaction.sender && (
                                <div className="text-gray-500 text-xs mt-1">De: {transaction.sender}</div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div
                              className={`text-lg font-bold ${
                                transaction.amount >= 0 ? 'text-green-400' : 'text-red-400'
                              }`}
                            >
                              {transaction.amount >= 0 ? '+' : ''}
                              ${Math.abs(transaction.amount).toLocaleString('es-MX', {
                                minimumFractionDigits: 2
                              })}
                            </div>
                            <div className="text-gray-500 text-xs mt-1">{transaction.status}</div>
                          </div>
                        </div>
                        <div className="text-gray-600 text-xs pt-2 border-t border-gray-700">
                          Ref: {transaction.reference}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      No hay transacciones disponibles
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4">Administración de Tarjeta</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Número de Tarjeta</div>
                      <div className="text-white font-mono">
                        {showBalance ? card.fullNumber : card.number}
                      </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Proveedor</div>
                      <div className="text-white">{card.provider}</div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Tipo</div>
                      <div className="text-white">{card.type}</div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Categoría</div>
                      <div className="text-white">{card.category}</div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105">
                      Bloquear Tarjeta
                    </button>
                    <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105 border border-gray-700">
                      Cambiar PIN
                    </button>
                    <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105 border border-gray-700">
                      Ver Límites
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

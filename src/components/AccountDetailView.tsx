import { X, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Account } from '../types';
import { useState } from 'react';

interface AccountDetailViewProps {
  account: Account;
  onClose: () => void;
  showBalance: boolean;
}

export default function AccountDetailView({ account, onClose, showBalance }: AccountDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'transactions' | 'details'>('transactions');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 z-50 overflow-y-auto animate-fadeIn">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Detalles de Cuenta</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-all transform hover:scale-110 hover:rotate-90 duration-300"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl mb-8 border border-gray-700 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="text-gray-400 text-sm mb-2">Número de Cuenta</div>
                <div className="text-white text-xl font-mono">
                  {showBalance ? account.fullNumber : account.number}
                </div>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <span className="text-white text-2xl font-bold">IA</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-gray-400 text-sm mb-1">Tipo de Cuenta</div>
              <div className="text-white text-2xl font-semibold">{account.name}</div>
            </div>

            <div>
              <div className="text-gray-400 text-sm mb-1">Saldo Disponible</div>
              <div className="text-white text-4xl font-bold">
                {showBalance ? `$${account.balance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}` : '••••••'}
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
                  {account.transactions.length > 0 ? (
                    account.transactions.map((transaction) => (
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
                  <h3 className="text-xl font-bold text-white mb-4">Administración de Cuenta</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Número de Cuenta</div>
                      <div className="text-white font-mono">
                        {showBalance ? account.fullNumber : account.number}
                      </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Tipo</div>
                      <div className="text-white">{account.name}</div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Banco</div>
                      <div className="text-white">Empresas I-A Global</div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                      <div className="text-gray-400 text-sm mb-1">Estado</div>
                      <div className="text-green-400 font-semibold">Activa</div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105">
                      Transferir Fondos
                    </button>
                    <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105 border border-gray-700">
                      Ver Estado de Cuenta
                    </button>
                    <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-all transform hover:scale-105 border border-gray-700">
                      Configurar Alertas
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

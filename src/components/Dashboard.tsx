import { useState } from 'react';
import { CreditCard, Wallet, ArrowUpRight, ArrowDownLeft, Plus, Eye, EyeOff } from 'lucide-react';
import { cards, accounts } from '../data/mockData';
import CardDetailView from './CardDetailView';
import AccountDetailView from './AccountDetailView';
import { Card, Account } from '../types';

const getProviderLogo = (provider: string) => {
  switch (provider) {
    case 'Mastercard':
      return (
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 rounded-full bg-red-500 opacity-90"></div>
          <div className="w-6 h-6 rounded-full bg-orange-400 opacity-90 -ml-3"></div>
        </div>
      );
    case 'Visa':
      return (
        <div className="bg-white px-2 py-0.5 rounded text-xs">
          <span className="text-blue-600 font-bold italic">VISA</span>
        </div>
      );
    case 'Paxum':
      return (
        <div className="bg-gradient-to-r from-green-400 to-blue-500 px-2 py-1 rounded">
          <span className="text-white font-bold text-xs">PAXUM</span>
        </div>
      );
    default:
      return null;
  }
};

export default function Dashboard() {
  const [showBalances, setShowBalances] = useState(true);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const totalBalance = [...cards, ...accounts].reduce((sum, item) => sum + item.balance, 0);

  return (
    <>
      <div className="min-h-screen bg-black">
        <div className="bg-gradient-to-r from-gray-900 to-black shadow-2xl border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-all">
                  <span className="text-white font-bold text-xl">IA</span>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Empresas I-A Global</div>
                  <h1 className="text-2xl font-bold text-white">Bienvenido Cliente I. Alarcón</h1>
                </div>
              </div>
              <button
                onClick={() => setShowBalances(!showBalances)}
                className="text-gray-400 hover:text-white transition-all transform hover:scale-110"
              >
                {showBalances ? <Eye className="w-6 h-6" /> : <EyeOff className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 shadow-2xl border border-gray-800 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wide">Balance Total</h2>
            </div>
            <div className="text-5xl font-bold text-white mb-6">
              {showBalances ? `$${totalBalance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}` : '••••••'}
            </div>
            <div className="flex gap-4">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold hover:from-blue-500 hover:to-blue-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                <ArrowUpRight className="w-5 h-5" />
                Enviar
              </button>
              <button className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-semibold hover:from-green-500 hover:to-green-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                <ArrowDownLeft className="w-5 h-5" />
                Recibir
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <CreditCard className="w-7 h-7" />
                Mis Tarjetas
              </h2>
              <button className="text-gray-400 hover:text-white transition-all transform hover:scale-110 hover:rotate-90 duration-300">
                <Plus className="w-7 h-7" />
              </button>
            </div>
            <div className="overflow-x-auto pb-4">
              <div className="flex gap-6 min-w-max">
                {cards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card)}
                    className="w-80 rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 hover:-translate-y-2 cursor-pointer border border-opacity-50"
                    style={{
                      background: `linear-gradient(135deg, ${card.color.from} 0%, ${card.color.to} 100%)`,
                      borderColor: card.color.to
                    }}
                  >
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <div className="text-white text-opacity-80 text-sm mb-2">UnionPay</div>
                        <div className="text-xs text-white bg-white bg-opacity-20 px-3 py-1 rounded-full inline-block">
                          {card.type}
                        </div>
                      </div>
                      {getProviderLogo(card.provider)}
                    </div>
                    <div className="text-white text-lg font-mono mb-6 tracking-widest">
                      {card.number}
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-white text-opacity-70 text-xs mb-1">Saldo</div>
                        <div className="text-white text-2xl font-bold">
                          {showBalances ? `$${card.balance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}` : '••••••'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white text-opacity-70 text-xs mb-1">Categoría</div>
                        <div className="text-white text-sm font-semibold">{card.category}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Wallet className="w-7 h-7" />
                Mis Cuentas
              </h2>
              <button className="text-gray-400 hover:text-white transition-all transform hover:scale-110 hover:rotate-90 duration-300">
                <Plus className="w-7 h-7" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  onClick={() => setSelectedAccount(account)}
                  className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 cursor-pointer border border-gray-800 hover:border-gray-700"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-gray-400 text-sm font-mono">{account.number}</div>
                  </div>
                  <div className="mb-3">
                    <div className="text-gray-500 text-xs mb-1">Saldo disponible</div>
                    <div className="text-white text-2xl font-bold">
                      {showBalances ? `$${account.balance.toLocaleString('es-MX', { minimumFractionDigits: 2 })}` : '••••••'}
                    </div>
                  </div>
                  <div className="text-gray-300 font-semibold text-lg">{account.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedCard && (
        <CardDetailView
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
          showBalance={showBalances}
        />
      )}

      {selectedAccount && (
        <AccountDetailView
          account={selectedAccount}
          onClose={() => setSelectedAccount(null)}
          showBalance={showBalances}
        />
      )}
    </>
  );
}

import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-black"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-md w-full text-center space-y-8 animate-fadeIn relative z-10">
        <div className="space-y-6">
          <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl transform hover:scale-110 hover:rotate-6 transition-all duration-500">
            <span className="text-white font-bold text-4xl">IA</span>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2 uppercase tracking-widest">Bienvenido a</div>
            <h1 className="text-5xl font-bold text-white tracking-tight mb-2">
              Empresas I-A Global
            </h1>
            <div className="text-blue-400 text-xl font-semibold">UnionPay</div>
          </div>

          <p className="text-gray-400 text-lg">
            Tu billetera digital completa
          </p>
        </div>

        <div className="pt-8">
          <button
            onClick={onStart}
            className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-12 py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-blue-500/50 transform hover:scale-110 transition-all duration-300 flex items-center justify-center mx-auto space-x-3 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity"></span>
            <span className="relative">Iniciar Sesión</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform relative" />
          </button>
        </div>

        <div className="pt-6 space-y-2">
          <div className="flex items-center justify-center gap-4 text-gray-600 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Sistema Activo</span>
            </div>
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            <span>Versión Demo 1.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

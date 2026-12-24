import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message || 'Terjadi kesalahan tidak terduga.' };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] dark:bg-[#0B1411] p-6">
          <div className="max-w-md w-full bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#243B32] rounded-xl p-8 text-center">
            <AlertTriangle className="w-10 h-10 text-[#B48A3E] mx-auto mb-4" />
            <h2 className="font-display text-xl font-semibold text-[#13221C] dark:text-[#F1EFE9] mb-2">
              Terjadi Gangguan Tampilan
            </h2>
            <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mb-6 leading-relaxed">
              Mohon maaf, komponen mengalami kendala saat memuat data. Silakan muat ulang halaman.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

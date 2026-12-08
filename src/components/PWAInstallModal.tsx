import React from 'react';
import { PlusSquare, Share, Smartphone, X } from 'lucide-react';

interface PWAInstallModalProps {
  open: boolean;
  onClose: () => void;
  isIOS: boolean;
  isInstallable: boolean;
  onTriggerInstall: () => Promise<boolean>;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  open,
  onClose,
  isIOS,
  isInstallable,
  onTriggerInstall,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-modal-title"
    >
      <div className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-white border border-slate-200 p-6 shadow-xl pb-safe">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 id="pwa-modal-title" className="text-base font-bold text-slate-900">
                Pasang Aplikasi di Layar Utama
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tampil penuh tanpa bar browser di iPhone & Android
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan pasang aplikasi"
            className="min-h-[40px] min-w-[40px] rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isInstallable ? (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Perangkatmu mendukung pemasangan langsung sebagai aplikasi layar penuh agar akses simulasi CAT lebih cepat.
            </p>
            <button
              type="button"
              onClick={async () => {
                await onTriggerInstall();
                onClose();
              }}
              className="w-full min-h-[46px] rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
            >
              Pasang Aplikasi Sekarang
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <p className="text-xs font-semibold text-blue-800">
              {isIOS ? 'Panduan Safari iPhone / iPad:' : 'Panduan Tambah ke Layar Utama:'}
            </p>
            <ol className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="h-6 w-6 rounded-md bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <span className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                    Ketuk ikon Share <Share className="h-4 w-4 text-blue-700 inline" />
                  </span>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Berada di bilah bawah Safari iPhone (ikon kotak dengan panah ke atas).
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="h-6 w-6 rounded-md bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <span className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                    Pilih Add to Home Screen <PlusSquare className="h-4 w-4 text-blue-700 inline" />
                  </span>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Gulir ke bawah lalu ketuk “Tambah ke Layar Utama”, kemudian ketuk “Tambah”.
                  </p>
                </div>
              </li>
            </ol>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 w-full min-h-[44px] rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              Mengerti
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

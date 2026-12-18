import { useState } from 'react';
import { FileText, FolderOpen, Image as ImageIcon, MessageSquare, ShieldAlert } from 'lucide-react';
import {
  ACA_MIDNIGHT_CHAT,
  EVIDENCE_FOLDER_DATA,
  VICKY_DOUBLE_FACE,
} from '../data/storyTwoData';

export function VickyDoubleFaceArtifact() {
  const [scene, setScene] = useState<'public' | 'secret'>('public');

  return (
    <section
      aria-label="Perbandingan sikap Vicky di depan keluarga dan di balik pintu kamar"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Arsip Kejadian · Hari Hilangnya Emas Pertama
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Dua Wajah di Bawah Atap yang Sama
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Pilih sudut pandang kejadian"
          className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scene === 'public'}
            onClick={() => setScene('public')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
              scene === 'public'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Di Depan Keluarga
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scene === 'secret'}
            onClick={() => setScene('secret')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
              scene === 'secret'
                ? 'bg-[#7C2D12] text-stone-50 dark:bg-[#C2785C] dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Malam di Kamarnya
          </button>
        </div>
      </div>

      {scene === 'public' ? (
        <div className="mt-6 space-y-5">
          <p className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            {VICKY_DOUBLE_FACE.publicScene.label} · {VICKY_DOUBLE_FACE.publicScene.time}
          </p>
          {VICKY_DOUBLE_FACE.publicScene.lines.map((entry, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-2 border-b border-stone-200/70 pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[130px_1fr] dark:border-stone-800"
            >
              <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                {entry.speaker}
              </span>
              <p className="text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                {entry.text}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 dark:border-stone-700 dark:bg-[#141311]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            <span className="font-mono text-xs font-medium text-[#7C2D12] dark:text-[#E2A890]">
              {VICKY_DOUBLE_FACE.secretScene.time}
            </span>
            <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
              {VICKY_DOUBLE_FACE.secretScene.recipient}
            </span>
          </div>
          <p className="mt-4 font-display text-xl italic leading-relaxed text-stone-950 dark:text-stone-50">
            {VICKY_DOUBLE_FACE.secretScene.message}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
            {VICKY_DOUBLE_FACE.secretScene.note}
          </p>
        </div>
      )}
    </section>
  );
}

export function ElzanMidnightChatArtifact() {
  const [showPhotoDetail, setShowPhotoDetail] = useState(false);

  return (
    <section
      aria-label="Arsip percakapan WhatsApp dari Aca kepada Elzan pukul 23.41"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/90 pb-4 dark:border-stone-800">
        <div>
          <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
            WhatsApp · {ACA_MIDNIGHT_CHAT.contact} → Elzan
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Pesan Tengah Malam dari Rumah
          </h4>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
          {ACA_MIDNIGHT_CHAT.dateLabel}
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {ACA_MIDNIGHT_CHAT.messages.map((msg) => {
          const isElzan = msg.sender === 'Elzan';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isElzan ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-md border px-4 py-3 ${
                  isElzan
                    ? 'border-stone-300 bg-[#FBF9F5] text-stone-900 dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100'
                    : 'border-stone-200/90 bg-stone-900 text-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[11px] font-semibold opacity-80">
                    {msg.sender}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums opacity-65">
                    {msg.time}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t border-stone-200/90 pt-4 dark:border-stone-800">
        <button
          type="button"
          onClick={() => setShowPhotoDetail((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-xs font-medium text-[#7C2D12] underline-offset-4 hover:underline dark:text-[#E2A890]"
        >
          <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {showPhotoDetail ? 'Sembunyikan catatan foto temuan' : 'Lihat catatan foto temuan Aca'}
        </button>

        {showPhotoDetail && (
          <p className="mt-3 border border-stone-200 bg-[#FBF9F5] p-4 text-xs italic leading-relaxed text-stone-600 dark:border-stone-800 dark:bg-[#141311] dark:text-stone-400">
            {ACA_MIDNIGHT_CHAT.photoNote}
          </p>
        )}
      </div>
    </section>
  );
}

export function ElzanEvidenceFolderArtifact() {
  const [opened, setOpened] = useState(false);
  const [tab, setTab] = useState<'receipt' | 'transfer' | 'message'>('receipt');

  return (
    <section
      aria-label="Amplop bukti yang dikeluarkan Aca"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/85 p-6 sm:p-10 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      {!opened ? (
        <div className="mx-auto max-w-lg py-5 text-center">
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Arsip Bukti · Disimpan oleh Aca
          </p>
          <div className="mt-5 border border-stone-300/90 bg-[#FBF9F5] px-6 py-8 dark:border-stone-700 dark:bg-[#141311]">
            <p className="font-display text-2xl font-medium text-stone-900 dark:text-stone-100">
              Amplop Cokelat dari Kamar Aca
            </p>
            <p className="mt-2 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
              Berisi nota pegadaian, riwayat transfer kepada Rendi, dan satu tangkapan layar pesan lama yang membongkar semuanya.
            </p>

            <div className="my-6 h-px w-full bg-stone-200 dark:bg-stone-800" />

            <button
              type="button"
              onClick={() => setOpened(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap bg-[#7C2D12] px-6 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
            >
              <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              Buka Amplop Bukti
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
            <div
              role="tablist"
              aria-label="Pilih berkas bukti"
              className="inline-flex flex-wrap items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'receipt'}
                onClick={() => setTab('receipt')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === 'receipt'
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Nota Pegadaian
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'transfer'}
                onClick={() => setTab('transfer')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === 'transfer'
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Transfer ke Rendi
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'message'}
                onClick={() => setTab('message')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === 'message'
                    ? 'bg-[#7C2D12] text-stone-50 dark:bg-[#C2785C] dark:text-stone-950'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Pesan Lama Vicky
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOpened(false)}
              className="min-h-[38px] self-start whitespace-nowrap shrink-0 text-xs text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline sm:self-auto dark:text-stone-400 dark:hover:text-stone-100"
            >
              Tutup amplop
            </button>
          </div>

          {tab === 'receipt' && (
            <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 sm:p-8 dark:border-stone-700 dark:bg-[#141311]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
                <h4 className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                  {EVIDENCE_FOLDER_DATA.pawnReceipt.heading}
                </h4>
                <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                  {EVIDENCE_FOLDER_DATA.pawnReceipt.code}
                </span>
              </div>
              <dl className="mt-4 divide-y divide-stone-200/80 dark:divide-stone-800">
                {EVIDENCE_FOLDER_DATA.pawnReceipt.items.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_1fr]"
                  >
                    <dt className="font-mono text-xs text-stone-500 dark:text-stone-400">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {tab === 'transfer' && (
            <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 sm:p-8 dark:border-stone-700 dark:bg-[#141311]">
              <h4 className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                {EVIDENCE_FOLDER_DATA.transferLog.heading}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {EVIDENCE_FOLDER_DATA.transferLog.summary}
              </p>
              <dl className="mt-5 divide-y divide-stone-200/80 border-t border-stone-200 dark:divide-stone-800 dark:border-stone-800">
                {EVIDENCE_FOLDER_DATA.transferLog.entries.map((entry) => (
                  <div
                    key={entry.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_1fr]"
                  >
                    <dt className="font-mono text-xs text-stone-500 dark:text-stone-400">
                      {entry.label}
                    </dt>
                    <dd className="text-sm text-stone-900 dark:text-stone-100">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {tab === 'message' && (
            <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 sm:p-8 dark:border-stone-700 dark:bg-[#141311]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
                <h4 className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                  {EVIDENCE_FOLDER_DATA.oldMessage.heading}
                </h4>
                <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                  {EVIDENCE_FOLDER_DATA.oldMessage.sentNote}
                </span>
              </div>
              <blockquote className="mt-5 font-display text-xl italic leading-relaxed text-[#7C2D12] sm:text-2xl dark:text-[#E2A890]">
                {EVIDENCE_FOLDER_DATA.oldMessage.quote}
              </blockquote>
              <p className="mt-4 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {EVIDENCE_FOLDER_DATA.oldMessage.aftermath}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

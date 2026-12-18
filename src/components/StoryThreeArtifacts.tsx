import { useState, type FormEvent } from 'react';
import {
  Camera,
  Check,
  KeyRound,
  MessageCircle,
  RotateCcw,
  Send,
  Smartphone,
  Users,
} from 'lucide-react';
import {
  ARAA_PHONE_AND_STAR_ARCHIVE,
  buildCustomElzanEnding,
  DAGO_ALERT_CHAT,
  ELZAN_PRESET_CHOICES,
  INSTAGRAM_DM_ARCHIVE,
  SCHOOL_GROUP_CHAT,
  THREE_YEARS_HABITS,
  type InteractiveChoiceEnding,
} from '../data/storyThreeData';

export function InstagramDmArtifact() {
  return (
    <section
      aria-label="Arsip Instagram DM pertama Elzan dan Araa 22 Juli 2024"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/90 pb-4 dark:border-stone-800">
        <div>
          <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
            {INSTAGRAM_DM_ARCHIVE.header}
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Pesan Pertama Malam Itu
          </h4>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7C2D12] dark:text-[#E2A890]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Elzan &amp; Araa
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {INSTAGRAM_DM_ARCHIVE.messages.map((msg) => {
          const isElzan = msg.sender === 'Elzan';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isElzan ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-md border px-4 py-3 ${
                  isElzan
                    ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-200 dark:bg-stone-100 dark:text-stone-950'
                    : 'border-stone-300 bg-[#FBF9F5] text-stone-900 dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100'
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

      <p className="mt-5 border-t border-stone-200/80 pt-4 text-xs italic leading-relaxed text-stone-500 dark:border-stone-800 dark:text-stone-400">
        {INSTAGRAM_DM_ARCHIVE.footerNote}
      </p>
    </section>
  );
}

export function ThreeYearsMemoriesArtifact() {
  const [period, setPeriod] = useState<'happy' | 'later'>('happy');

  return (
    <section
      aria-label="Kebiasaan Elzan dan Araa selama tiga tahun"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Arsip Tiga Tahun · 2024 – 2026
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Kebiasaan yang Pernah Jadi Kita
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Pilih periode kenangan"
          className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={period === 'happy'}
            onClick={() => setPeriod('happy')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors ${
              period === 'happy'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Saat Masih Hangat
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={period === 'later'}
            onClick={() => setPeriod('later')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors ${
              period === 'later'
                ? 'bg-[#7C2D12] text-stone-50 dark:bg-[#C2785C] dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Dua Tahun Kemudian
          </button>
        </div>
      </div>

      <div className="mt-5 divide-y divide-stone-200/80 dark:divide-stone-800">
        {THREE_YEARS_HABITS.map((item, idx) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-2 py-4 first:pt-2 last:pb-0 sm:grid-cols-[190px_1fr]"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs tabular-nums text-stone-400 dark:text-stone-500">
                0{idx + 1}
              </span>
              <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                {item.label}
              </span>
            </div>
            <p
              className={`text-sm leading-relaxed ${
                period === 'happy'
                  ? 'text-stone-700 dark:text-stone-300'
                  : 'italic text-[#7C2D12] dark:text-[#E2A890]'
              }`}
            >
              {period === 'happy' ? item.whenHappy : item.nowLater}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SchoolGossipChatArtifact() {
  return (
    <section
      aria-label="Arsip percakapan Grup WhatsApp XII IPA 1"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/90 pb-4 dark:border-stone-800">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-stone-500 dark:text-stone-400">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            {SCHOOL_GROUP_CHAT.groupName}
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Obrolan yang Tak Pernah Dibalas Elzan
          </h4>
        </div>
        <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
          {SCHOOL_GROUP_CHAT.dateLabel}
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {SCHOOL_GROUP_CHAT.messages.map((msg) => (
          <div
            key={msg.id}
            className="border border-stone-200/90 bg-[#FBF9F5] px-4 py-3 dark:border-stone-800 dark:bg-[#141311]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span
                className={`text-xs font-semibold ${
                  msg.sender === 'Dimas'
                    ? 'text-[#7C2D12] dark:text-[#E2A890]'
                    : 'text-stone-900 dark:text-stone-100'
                }`}
              >
                {msg.sender}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-stone-400">
                {msg.time}
              </span>
            </div>
            <p className="mt-1 text-sm text-stone-800 dark:text-stone-200">
              {msg.text}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-stone-500 dark:text-stone-400">
        {SCHOOL_GROUP_CHAT.statusNote}
      </p>
    </section>
  );
}

export function DagoAlertArtifact() {
  const [showPhotoNote, setShowPhotoNote] = useState(false);

  return (
    <section
      aria-label="Pesan Dimas malam Sabtu dari Dago pukul 20.17"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/90 pb-4 dark:border-stone-800">
        <div>
          <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
            WhatsApp · {DAGO_ALERT_CHAT.contact}
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Kabar dari Dago Pukul 20.17
          </h4>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
          {DAGO_ALERT_CHAT.dateLabel}
        </span>
      </div>

      <div className="mt-6 space-y-2.5">
        {DAGO_ALERT_CHAT.messages.map((msg) => {
          const isElzan = msg.sender === 'Elzan';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isElzan ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-md border px-4 py-2.5 ${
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
                <p className="mt-0.5 text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 border-t border-stone-200/90 pt-4 dark:border-stone-800">
        <button
          type="button"
          onClick={() => setShowPhotoNote((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-xs font-medium text-[#7C2D12] underline-offset-4 hover:underline dark:text-[#E2A890]"
        >
          <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {showPhotoNote ? 'Tutup keterangan foto Dimas' : 'Lihat lampiran foto dari Dimas'}
        </button>

        {showPhotoNote && (
          <p className="mt-3 border border-stone-200 bg-[#FBF9F5] p-4 text-xs italic leading-relaxed text-stone-600 dark:border-stone-800 dark:bg-[#141311] dark:text-stone-400">
            {DAGO_ALERT_CHAT.photoCaption}
          </p>
        )}
      </div>
    </section>
  );
}

export function AraaPhoneStarArtifact() {
  const [tab, setTab] = useState<'keychain' | 'notification'>('notification');

  return (
    <section
      aria-label="Arsip gantungan kunci bintang dan layar ponsel Araa pukul 07.16 WIB"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            19 Desember 2026 · Pukul 07.16 WIB
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Dua Hal di Tangan Araa Pagi Itu
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Pilih arsip adegan pukul 07.16"
          className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'notification'}
            onClick={() => setTab('notification')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === 'notification'
                ? 'bg-[#7C2D12] text-stone-50 dark:bg-[#C2785C] dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Layar Ponsel · 07.16
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'keychain'}
            onClick={() => setTab('keychain')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === 'keychain'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Gantungan Bintang
          </button>
        </div>
      </div>

      {tab === 'notification' ? (
        <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 dark:border-stone-700 dark:bg-[#141311]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            <span className="font-mono text-xs font-medium text-[#7C2D12] dark:text-[#E2A890]">
              {ARAA_PHONE_AND_STAR_ARCHIVE.notification.label}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
              Pesan masuk · {ARAA_PHONE_AND_STAR_ARCHIVE.notification.sender} ({ARAA_PHONE_AND_STAR_ARCHIVE.notification.time})
            </span>
          </div>
          <p className="mt-4 font-display text-xl italic leading-relaxed text-stone-950 dark:text-stone-50">
            {ARAA_PHONE_AND_STAR_ARCHIVE.notification.message}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
            {ARAA_PHONE_AND_STAR_ARCHIVE.notification.aftermath}
          </p>
        </div>
      ) : (
        <div className="mt-6 border border-stone-300/80 bg-[#FBF9F5] p-6 dark:border-stone-700 dark:bg-[#141311]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
              {ARAA_PHONE_AND_STAR_ARCHIVE.keychain.label}
            </span>
            <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
              {ARAA_PHONE_AND_STAR_ARCHIVE.keychain.origin}
            </span>
          </div>
          <h5 className="mt-4 font-display text-xl font-medium text-stone-950 dark:text-stone-50">
            {ARAA_PHONE_AND_STAR_ARCHIVE.keychain.title}
          </h5>
          <p className="mt-2 font-serif text-base italic text-stone-800 dark:text-stone-200">
            {ARAA_PHONE_AND_STAR_ARCHIVE.keychain.quote}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
            {ARAA_PHONE_AND_STAR_ARCHIVE.keychain.detail}
          </p>
        </div>
      )}
    </section>
  );
}

interface ElzanChoiceClimaxProps {
  proseSizeClass: string;
}

export function ElzanChoiceClimax({ proseSizeClass }: ElzanChoiceClimaxProps) {
  const [selectedEnding, setSelectedEnding] = useState<InteractiveChoiceEnding | null>(
    null
  );
  const [customDialogue, setCustomDialogue] = useState('');

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customDialogue.trim()) return;
    setSelectedEnding(buildCustomElzanEnding(customDialogue));
  };

  return (
    <section
      id="penutup"
      aria-label="Bersambung dan interaksi akhir — Kamu memegang kendali Elzan"
      className="scroll-mt-24 border-t border-stone-200 py-16 sm:py-20 dark:border-stone-800"
    >
      <div className="mx-auto max-w-3xl border border-stone-200 bg-[#F4F0E8]/80 p-7 sm:p-12 dark:border-stone-800 dark:bg-[#1B1916]">
        <p className="font-mono text-xs tracking-wide text-[#7C2D12] dark:text-[#E2A890]">
          Gantung · Pukul 07.19 WIB · Kamu Memegang Kendali Elzan
        </p>
        <h2 className="editorial-headline mt-3 font-display text-2xl font-medium text-stone-950 sm:text-3xl dark:text-stone-50">
          “Jadi… aku harus anggap ini jawaban terakhir kamu?”
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
          Bel masuk sudah berbunyi. Nadine berdiri beberapa langkah di belakang sambil membawa dua buku, Dimas memberi isyarat dari koridor, dan Araa masih menunggu jawaban terakhir Elzan. Pilih ucapan Elzan atau tulis dialog versimu sendiri.
        </p>

        {!selectedEnding ? (
          <div className="mt-8 space-y-6">
            <div className="space-y-3">
              {ELZAN_PRESET_CHOICES.map((option, idx) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedEnding(option)}
                  className="group flex w-full items-start justify-between gap-4 border border-stone-300/90 bg-[#FBF9F5] p-4 text-left transition-colors hover:border-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:border-stone-700 dark:bg-[#141311] dark:hover:border-stone-200"
                >
                  <div>
                    <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                      Pilihan 0{idx + 1} · {option.toneLabel}
                    </p>
                    <p className="mt-1.5 font-serif text-base font-medium text-stone-900 dark:text-stone-100">
                      {option.dialogue}
                    </p>
                  </div>
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-[#7C2D12] dark:group-hover:text-[#E2A890]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <form
              onSubmit={handleCustomSubmit}
              className="border-t border-stone-200/90 pt-6 dark:border-stone-800"
            >
              <label
                htmlFor="custom-elzan-dialogue"
                className="block font-mono text-xs text-stone-600 dark:text-stone-400"
              >
                Atau tulis dialog Elzan sendiri
              </label>
              <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                <input
                  id="custom-elzan-dialogue"
                  type="text"
                  value={customDialogue}
                  onChange={(e) => setCustomDialogue(e.target.value)}
                  placeholder="Ketik ucapan Elzan untuk Araa..."
                  className="min-h-[44px] flex-1 border border-stone-300 bg-[#FBF9F5] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-stone-200"
                />
                <button
                  type="submit"
                  disabled={!customDialogue.trim()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Kirim Dialog Elzan
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="mt-8 border border-stone-300/80 bg-[#FBF9F5] p-6 sm:p-8 dark:border-stone-700 dark:bg-[#141311]">
            <p className="font-mono text-[11px] text-[#7C2D12] dark:text-[#E2A890]">
              Ucapan Elzan · {selectedEnding.toneLabel}
            </p>
            <blockquote className="mt-3 font-display text-xl italic leading-relaxed text-stone-950 sm:text-2xl dark:text-stone-50">
              {selectedEnding.dialogue}
            </blockquote>

            <div className="my-6 h-px w-full bg-stone-200 dark:bg-stone-800" />

            <h3 className="font-display text-xl font-medium text-stone-900 dark:text-stone-100">
              {selectedEnding.sceneTitle}
            </h3>

            <div
              className={`mt-4 space-y-5 ${proseSizeClass} text-stone-800 dark:text-stone-200`}
            >
              {selectedEnding.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'drop-cap' : ''}>
                  {p}
                </p>
              ))}
            </div>

            <p className="mt-7 border-t border-stone-200/90 pt-5 font-display text-base italic text-stone-600 dark:border-stone-800 dark:text-stone-400">
              {selectedEnding.closingLine}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                Tamat · Aku dan Kamu · Ruang Cerita By FRHN
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedEnding(null);
                  setCustomDialogue('');
                }}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap border border-stone-300 px-4 py-2 text-xs font-medium text-stone-800 transition-colors hover:border-stone-900 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-300"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Coba Pilihan Dialog Lain
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

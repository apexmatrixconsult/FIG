import React, { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  HeartHandshake,
  QrCode,
  X,
} from 'lucide-react';
import { BANK_ACCOUNTS } from '../data/initialData';
import { GivingPledge } from '../types/church';
import { ModalDialog } from './ModalDialog';

interface GivingSectionProps {
  onRecordPledge: (pledge: Omit<GivingPledge, 'id' | 'createdAt'>) => void;
}

const PILLARS: {
  title: GivingPledge['pillar'];
  summary: string;
}[] = [
  {
    title: 'Missions & Local Outreach',
    summary:
      'Powering Operation Nehemiah food hampers, Cape Flats care drives, and local evangelism teams across Greater Cape Town.',
  },
  {
    title: 'Family & Discipleship',
    summary:
      'Sustaining weekly Sunday worship in Maitland, Arrow Kids curricula, Kingdom Woman & Real Man mentorship, and marriage care.',
  },
  {
    title: 'Leadership & Posterity',
    summary:
      'Investing in Youth Fire campus outreach at UCT, CPUT & UWC, Worship Culture training cohorts, and Southern Africa leadership development.',
  },
];

const ZAR_PRESETS = [150, 350, 750, 1500, 3000];

export const GivingSection: React.FC<GivingSectionProps> = ({ onRecordPledge }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPillar, setSelectedPillar] = useState<GivingPledge['pillar']>(
    'Missions & Local Outreach'
  );
  const [amountZar, setAmountZar] = useState<number>(350);
  const [customAmount, setCustomAmount] = useState<string>('350');
  const [frequency, setFrequency] = useState<'Once-Off' | 'Monthly'>('Once-Off');
  const [channelTab, setChannelTab] = useState<'instant' | 'qr' | 'eft'>('instant');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const referenceCode = useMemo(() => {
    const tag =
      selectedPillar === 'Missions & Local Outreach'
        ? 'MISSIONS'
        : selectedPillar === 'Family & Discipleship'
        ? 'FAMILY'
        : 'LEADERS';
    return `FIGCPT-${tag}-${amountZar}`;
  }, [selectedPillar, amountZar]);

  const handleOpenWithPillar = (pillar?: GivingPledge['pillar']) => {
    if (pillar) setSelectedPillar(pillar);
    setReceiptCode(null);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleCopy = (key: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleAmountChange = (val: string) => {
    setCustomAmount(val);
    const parsed = Math.max(0, Math.round(Number(val) || 0));
    setAmountZar(parsed);
  };

  const handlePresetClick = (preset: number) => {
    setAmountZar(preset);
    setCustomAmount(String(preset));
  };

  const handleConfirmPledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (amountZar < 10) {
      setErrorMsg('Please enter an amount of at least R10.');
      return;
    }
    const cleanName = donorName.trim() || 'Cape Town Partner';
    const cleanEmail = donorEmail.trim();
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    const channelMap: Record<typeof channelTab, GivingPledge['channel']> = {
      instant: 'Online Card / Instant EFT',
      qr: 'SnapScan / Zapper QR',
      eft: 'Bank EFT (Standard Bank / FNB)',
    };

    onRecordPledge({
      referenceCode,
      donorName: cleanName,
      email: cleanEmail,
      pillar: selectedPillar,
      amountZar,
      frequency,
      channel: channelMap[channelTab],
    });

    setReceiptCode(referenceCode);
    setErrorMsg('');
  };

  const impactDescription = useMemo(() => {
    if (amountZar >= 1500) {
      return 'Funds 4 full Cape Flats family care hampers + youth campus transport support.';
    }
    if (amountZar >= 750) {
      return 'Supports 2 Operation Nehemiah household hampers + Sunday children’s ministry resources.';
    }
    if (amountZar >= 350) {
      return 'Contributes toward 1 monthly family care hamper & weekly discipleship materials.';
    }
    return 'Seeds directly into local Cape Town worship, hospitality, and community outreach.';
  }, [amountZar]);

  return (
    <section id="give" className="py-16 sm:py-20 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111827] text-white rounded-3xl p-5 sm:p-10 lg:p-14 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F87171] mb-2">
                Partnership &amp; Generosity
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                Your partnership helps us reach people, raise families, and serve Cape Town.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleOpenWithPillar()}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              <HeartHandshake className="w-4 h-4" />
              Partner With Us / Give
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-8 sm:pt-10">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/25"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#F87171]">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-2 mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">{pillar.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenWithPillar(pillar.title)}
                  className="mt-5 text-left text-xs font-semibold text-[#F87171] hover:underline cursor-pointer"
                >
                  Give to {pillar.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* South African Giving & Instant EFT Calculator Modal */}
      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        labelledBy="giving-modal-title"
        maxWidthClass="max-w-2xl"
        backdropClassName="bg-black/55"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
              <div>
                <p className="text-xs font-semibold text-[#DC2626]">
                  South African Giving Portal · ZAR
                </p>
                <h3
                  id="giving-modal-title"
                  className="font-display text-2xl font-bold text-[#111827] mt-0.5"
                >
                  Partner With FIG Cape Town
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close giving modal"
                className="w-9 h-9 rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {receiptCode ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#1E3A8A] mx-auto mb-3" />
                <h4 className="font-display text-xl font-bold text-[#111827]">
                  Giving Reference Generated
                </h4>
                <p className="text-sm text-[#4B5563] mt-2 max-w-md mx-auto">
                  Thank you for partnering with Faith in God Ministries International — Cape
                  Town. Use the reference below for your EFT or SnapScan/Instant EFT transfer.
                </p>

                <div className="mt-5 inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#E5E7EB]">
                  <span className="font-mono-tabular text-sm font-bold text-[#111827]">
                    {receiptCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('receipt-ref', receiptCode)}
                    className="text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    {copiedKey === 'receipt-ref' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Ref
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-6 text-xs text-[#4B5563] space-y-1">
                  <p>
                    Fund: <strong className="text-[#111827]">{selectedPillar}</strong> ·{' '}
                    <strong className="text-[#111827] font-mono-tabular">
                      R{amountZar.toLocaleString('en-ZA')}
                    </strong>{' '}
                    ({frequency})
                  </p>
                </div>

                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceiptCode(null)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#1E3A8A] border border-[#E5E7EB] hover:border-[#1E3A8A] cursor-pointer"
                  >
                    Make Another Gift
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmPledge} className="pt-5 space-y-6">
                {/* Interactive ZAR Giving Calculator */}
                <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111827]">
                      1. Designate Your Gift & Amount (ZAR)
                    </span>

                    <div className="inline-flex p-0.5 bg-white border border-[#E5E7EB] rounded-lg">
                      {(['Once-Off', 'Monthly'] as const).map((freq) => (
                        <button
                          key={freq}
                          type="button"
                          onClick={() => setFrequency(freq)}
                          className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                            frequency === freq
                              ? 'bg-[#1E3A8A] text-white'
                              : 'text-[#4B5563] hover:text-[#111827]'
                          }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pillar Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PILLARS.map((p) => (
                      <button
                        key={p.title}
                        type="button"
                        onClick={() => setSelectedPillar(p.title)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                          selectedPillar === p.title
                            ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                            : 'bg-white text-[#111827] border-[#E5E7EB] hover:border-[#DC2626]'
                        }`}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>

                  {/* ZAR Presets + Custom Input */}
                  <div className="flex flex-wrap items-center gap-2">
                    {ZAR_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handlePresetClick(preset)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-mono-tabular font-semibold border transition-colors cursor-pointer ${
                          amountZar === preset
                            ? 'bg-[#DC2626] text-white border-[#DC2626]'
                            : 'bg-white text-[#111827] border-[#E5E7EB] hover:border-[#DC2626]'
                        }`}
                      >
                        R{preset.toLocaleString('en-ZA')}
                      </button>
                    ))}

                    <div className="flex items-center bg-white border border-[#E5E7EB] rounded-lg px-3 py-1.5 min-w-[140px] flex-1">
                      <span className="text-xs font-semibold text-[#4B5563] mr-1.5">ZAR R</span>
                      <input
                        type="number"
                        min={10}
                        max={500000}
                        value={customAmount}
                        onChange={(e) => handleAmountChange(e.target.value)}
                        aria-label="Custom ZAR amount"
                        className="w-full text-sm font-mono-tabular font-semibold text-[#111827] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#E5E7EB] text-xs">
                    <span className="text-[#4B5563]">{impactDescription}</span>
                    <span className="font-mono-tabular font-semibold text-[#1E3A8A] whitespace-nowrap">
                      Ref: {referenceCode}
                    </span>
                  </div>
                </div>

                {/* South African Payment Channel Tabs */}
                <div>
                  <span className="block text-xs font-semibold text-[#111827] mb-2">
                    2. Choose South African Giving Method
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl mb-4">
                    <button
                      type="button"
                      onClick={() => setChannelTab('instant')}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        channelTab === 'instant'
                          ? 'bg-white text-[#111827] shadow-xs border border-[#E5E7EB]'
                          : 'text-[#4B5563]'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span className="truncate">Card / Instant EFT</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setChannelTab('qr')}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        channelTab === 'qr'
                          ? 'bg-white text-[#111827] shadow-xs border border-[#E5E7EB]'
                          : 'text-[#4B5563]'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span className="truncate">SnapScan / Zapper</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setChannelTab('eft')}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        channelTab === 'eft'
                          ? 'bg-white text-[#111827] shadow-xs border border-[#E5E7EB]'
                          : 'text-[#4B5563]'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span className="truncate">Bank EFT</span>
                    </button>
                  </div>

                  {channelTab === 'instant' && (
                    <div className="p-4 rounded-xl border border-[#E5E7EB] bg-white space-y-3">
                      <p className="text-xs text-[#4B5563] leading-relaxed">
                        Pay securely via Visa, Mastercard, or South African Instant EFT (Ozow /
                        PayFast compatible). Enter your name below to generate your tracking
                        reference and complete your gift pledge.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          placeholder="Your Full Name (optional)"
                          className="px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                        />
                        <input
                          type="email"
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                          placeholder="Email for receipt (optional)"
                          className="px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                        />
                      </div>
                    </div>
                  )}

                  {channelTab === 'qr' && (
                    <div className="p-4 rounded-xl border border-[#E5E7EB] bg-white flex flex-col sm:flex-row items-center gap-5">
                      {/* Crisp SVG QR Code Placeholder for SnapScan / Zapper */}
                      <div className="w-32 h-32 p-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="SnapScan and Zapper QR code">
                          <rect width="100" height="100" fill="#FFFFFF" />
                          <rect x="8" y="8" width="26" height="26" fill="none" stroke="#111827" strokeWidth="5" />
                          <rect x="16" y="16" width="10" height="10" fill="#111827" />
                          <rect x="66" y="8" width="26" height="26" fill="none" stroke="#111827" strokeWidth="5" />
                          <rect x="74" y="16" width="10" height="10" fill="#111827" />
                          <rect x="8" y="66" width="26" height="26" fill="none" stroke="#111827" strokeWidth="5" />
                          <rect x="16" y="74" width="10" height="10" fill="#111827" />
                          <rect x="42" y="12" width="6" height="14" fill="#1E3A8A" />
                          <rect x="52" y="12" width="6" height="8" fill="#111827" />
                          <rect x="42" y="34" width="16" height="16" fill="#DC2626" rx="2" />
                          <rect x="12" y="44" width="14" height="8" fill="#111827" />
                          <rect x="64" y="44" width="24" height="8" fill="#1E3A8A" />
                          <rect x="44" y="60" width="10" height="18" fill="#111827" />
                          <rect x="62" y="62" width="14" height="12" fill="#111827" />
                          <rect x="80" y="62" width="12" height="28" fill="#1E3A8A" />
                          <rect x="44" y="84" width="28" height="8" fill="#111827" />
                        </svg>
                      </div>
                      <div className="space-y-2 text-xs text-[#4B5563]">
                        <p className="text-sm font-bold text-[#111827]">
                          Scan with SnapScan or Zapper
                        </p>
                        <p>
                          Merchant ID: <span className="font-mono-tabular font-semibold text-[#111827]">FIG-CAPE-TOWN</span>
                        </p>
                        <p>
                          Suggested Reference:{' '}
                          <span className="font-mono-tabular font-semibold text-[#1E3A8A]">
                            {referenceCode}
                          </span>
                        </p>
                        <p>
                          Amount pre-calculated:{' '}
                          <span className="font-mono-tabular font-semibold text-[#111827]">
                            R{amountZar.toLocaleString('en-ZA')} ({frequency})
                          </span>
                        </p>
                      </div>
                    </div>
                  )}

                  {channelTab === 'eft' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BANK_ACCOUNTS.map((acct) => (
                        <div
                          key={acct.bankName}
                          className="p-4 rounded-xl border border-[#E5E7EB] bg-white space-y-2 text-xs"
                        >
                          <p className="font-display text-sm font-bold text-[#111827]">
                            {acct.bankName}
                          </p>
                          <p className="text-[#4B5563]">{acct.accountName}</p>
                          <div className="pt-1 space-y-1.5">
                            <div className="flex items-center justify-between gap-2 bg-[#FAF9F6] px-2.5 py-1.5 rounded-lg min-w-0">
                              <span className="text-[#4B5563] shrink-0">Acc:</span>
                              <span className="font-mono-tabular font-semibold text-[#111827] truncate min-w-0">
                                {acct.accountNumber}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(`${acct.bankName}-acc`, acct.accountNumber)
                                }
                                className="text-[#DC2626] font-semibold cursor-pointer inline-flex items-center gap-1 shrink-0"
                              >
                                {copiedKey === `${acct.bankName}-acc` ? (
                                  <>
                                    <Check className="w-3 h-3" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="flex items-center justify-between gap-2 bg-[#FAF9F6] px-2.5 py-1.5 rounded-lg min-w-0">
                              <span className="text-[#4B5563] shrink-0">Branch:</span>
                              <span className="font-mono-tabular font-semibold text-[#111827] truncate min-w-0">
                                {acct.branchCode}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(`${acct.bankName}-branch`, acct.branchCode)
                                }
                                className="text-[#DC2626] font-semibold cursor-pointer inline-flex items-center gap-1 shrink-0"
                              >
                                {copiedKey === `${acct.bankName}-branch` ? (
                                  <>
                                    <Check className="w-3 h-3" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> Copy
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                          <p className="text-[11px] text-[#4B5563] pt-1">
                            {acct.branchName} · SWIFT: <span className="font-mono-tabular">{acct.swiftCode}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 border-t border-[#E5E7EB]">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors duration-200 cursor-pointer text-center"
                  >
                    Confirm R{amountZar.toLocaleString('en-ZA')} {frequency} Pledge
                  </button>
                </div>
              </form>
            )}
      </ModalDialog>
    </section>
  );
};

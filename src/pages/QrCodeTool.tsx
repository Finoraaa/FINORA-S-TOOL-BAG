import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  QrCode,
  Download,
  Trash2,
  Sparkles,
  Link as LinkIcon,
  Mail,
  Phone,
  Type,
  Wifi,
  User,
  Share2,
  Coins,
  Palette,
  Eye,
  Image as ImageIcon,
  Layout,
  Check,
  Copy,
  AlertCircle,
  ShieldCheck,
  Layers,
  FileImage,
  Sliders,
  ChevronDown,
  Upload,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  renderQrToCanvas,
  generateQrSvg,
  downloadCanvasImage,
  downloadSvgFile,
  copyCanvasToClipboard,
  DEFAULT_DESIGN_OPTIONS,
  QR_PRESETS,
  type QrDesignOptions,
  type DotStyle,
  type EyeFrameStyle,
  type EyePupilStyle,
  type GradientType,
  type FrameStyle,
  type LogoShape,
} from '../services/qrEngine';
import { PRESET_LOGOS } from '../services/qrIcons';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type DataType = 'url' | 'text' | 'wifi' | 'vcard' | 'email' | 'phone' | 'social' | 'crypto';
type StudioTab = 'content' | 'style' | 'colors' | 'logo' | 'frame';

export default function QrCodeTool() {
  const { t } = useLanguage();
  const fileInputId = useId();

  // Studio Active Tab
  const [activeTab, setActiveTab] = useState<StudioTab>('content');

  // Content state
  const [dataType, setDataType] = useState<DataType>('url');

  // Form Fields
  const [urlInput, setUrlInput] = useState('https://finora.dev');
  const [textInput, setTextInput] = useState('Finora QR Studio');
  
  // WiFi
  const [wifiSsid, setWifiSsid] = useState('MyHomeWiFi');
  const [wifiPassword, setWifiPassword] = useState('SecretKey123');
  const [wifiEncryption, setWifiEncryption] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  // vCard
  const [vcardFirst, setVcardFirst] = useState('Finora');
  const [vcardLast, setVcardLast] = useState('Developer');
  const [vcardOrg, setVcardOrg] = useState('Finora Studio');
  const [vcardTitle, setVcardTitle] = useState('Creator');
  const [vcardPhone, setVcardPhone] = useState('+90 555 123 4567');
  const [vcardEmail, setVcardEmail] = useState('hello@finora.dev');
  const [vcardUrl, setVcardUrl] = useState('https://finora.dev');

  // Email
  const [emailTo, setEmailTo] = useState('contact@example.com');
  const [emailSubject, setEmailSubject] = useState('Hello Finora');
  const [emailBody, setEmailBody] = useState('I really loved your tool!');

  // Phone / SMS
  const [phoneNumber, setPhoneNumber] = useState('+90 555 000 0000');
  const [smsMessage, setSmsMessage] = useState('Hello! Connecting from QR code.');

  // Social
  const [socialPlatform, setSocialPlatform] = useState<string>('instagram');
  const [socialHandle, setSocialHandle] = useState('finoradev');

  // Crypto
  const [cryptoCoin, setCryptoCoin] = useState<string>('bitcoin');
  const [cryptoAddress, setCryptoAddress] = useState('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
  const [cryptoAmount, setCryptoAmount] = useState('');

  // Design options state
  const [options, setOptions] = useState<QrDesignOptions>(DEFAULT_DESIGN_OPTIONS);

  // Canvas Refs & State
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [copiedTimer, setCopiedTimer] = useState<NodeJS.Timeout | null>(null);
  const [downloadFormat, setDownloadFormat] = useState<'png' | 'hd' | 'svg' | 'jpeg' | 'webp'>('png');
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string>('cyberpunk');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Calculate encoded content string
  const getRawContent = useCallback((): string => {
    switch (dataType) {
      case 'url': {
        const tr = urlInput.trim();
        if (!tr) return '';
        return /^https?:\/\//i.test(tr) ? tr : `https://${tr}`;
      }
      case 'text':
        return textInput.trim();
      case 'wifi': {
        const ssid = wifiSsid.trim();
        if (!ssid) return '';
        const enc = wifiEncryption === 'nopass' ? 'nopass' : wifiEncryption;
        const pass = wifiEncryption === 'nopass' ? '' : wifiPassword;
        return `WIFI:T:${enc};S:${ssid};P:${pass};H:${wifiHidden ? 'true' : 'false'};;`;
      }
      case 'vcard': {
        const fn = `${vcardFirst.trim()} ${vcardLast.trim()}`.trim();
        if (!fn) return '';
        return [
          'BEGIN:VCARD',
          'VERSION:3.0',
          `N:${vcardLast.trim()};${vcardFirst.trim()};;;`,
          `FN:${fn}`,
          vcardOrg.trim() ? `ORG:${vcardOrg.trim()}` : '',
          vcardTitle.trim() ? `TITLE:${vcardTitle.trim()}` : '',
          vcardPhone.trim() ? `TEL;TYPE=CELL:${vcardPhone.trim()}` : '',
          vcardEmail.trim() ? `EMAIL:${vcardEmail.trim()}` : '',
          vcardUrl.trim() ? `URL:${vcardUrl.trim()}` : '',
          'END:VCARD',
        ]
          .filter(Boolean)
          .join('\n');
      }
      case 'email': {
        const to = emailTo.trim();
        if (!to) return '';
        const query: string[] = [];
        if (emailSubject.trim()) query.push(`subject=${encodeURIComponent(emailSubject.trim())}`);
        if (emailBody.trim()) query.push(`body=${encodeURIComponent(emailBody.trim())}`);
        return `mailto:${to}${query.length ? `?${query.join('&')}` : ''}`;
      }
      case 'phone': {
        const phone = phoneNumber.trim();
        if (!phone) return '';
        if (smsMessage.trim()) {
          return `SMSTO:${phone}:${smsMessage.trim()}`;
        }
        return `tel:${phone}`;
      }
      case 'social': {
        const handle = socialHandle.trim().replace(/^@/, '');
        if (!handle) return '';
        switch (socialPlatform) {
          case 'instagram': return `https://instagram.com/${handle}`;
          case 'whatsapp': {
            const cleanDigits = handle.replace(/[^0-9]/g, '');
            return `https://wa.me/${cleanDigits}`;
          }
          case 'telegram': return `https://t.me/${handle}`;
          case 'twitter': return `https://x.com/${handle}`;
          case 'youtube': return `https://youtube.com/@${handle}`;
          case 'github': return `https://github.com/${handle}`;
          case 'linkedin': return `https://linkedin.com/in/${handle}`;
          case 'tiktok': return `https://tiktok.com/@${handle}`;
          default: return `https://${handle}`;
        }
      }
      case 'crypto': {
        const addr = cryptoAddress.trim();
        if (!addr) return '';
        const amt = cryptoAmount.trim();
        switch (cryptoCoin) {
          case 'bitcoin': return `bitcoin:${addr}${amt ? `?amount=${amt}` : ''}`;
          case 'ethereum': return `ethereum:${addr}${amt ? `?value=${amt}` : ''}`;
          case 'solana': return `solana:${addr}${amt ? `?amount=${amt}` : ''}`;
          default: return `tether:${addr}${amt ? `?amount=${amt}` : ''}`;
        }
      }
      default:
        return '';
    }
  }, [
    dataType,
    urlInput,
    textInput,
    wifiSsid,
    wifiPassword,
    wifiEncryption,
    wifiHidden,
    vcardFirst,
    vcardLast,
    vcardOrg,
    vcardTitle,
    vcardPhone,
    vcardEmail,
    vcardUrl,
    emailTo,
    emailSubject,
    emailBody,
    phoneNumber,
    smsMessage,
    socialPlatform,
    socialHandle,
    cryptoCoin,
    cryptoAddress,
    cryptoAmount,
  ]);

  const rawContent = getRawContent();

  // Render to canvas on content or option change
  useEffect(() => {
    if (!previewCanvasRef.current || !rawContent) return;

    let isMounted = true;
    const render = async () => {
      if (previewCanvasRef.current && isMounted) {
        await renderQrToCanvas(previewCanvasRef.current, rawContent, options, 600);
      }
    };
    render();

    return () => {
      isMounted = false;
    };
  }, [rawContent, options]);

  // Handle Preset Selection
  const applyPreset = (preset: typeof QR_PRESETS[0]) => {
    setActivePresetId(preset.id);
    setOptions((prev) => ({
      ...prev,
      ...preset.options,
    }));
  };

  // Handle Logo Upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Dosya boyutu çok büyük (Maks 5MB)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setOptions((prev) => ({
        ...prev,
        logoDataUrl: dataUrl,
        errorCorrectionLevel: 'H', // Ensure H level for safe logo reading
      }));
    };
    reader.readAsDataURL(file);
  };

  const selectPresetLogo = (dataUri: string) => {
    setOptions((prev) => ({
      ...prev,
      logoDataUrl: dataUri,
      errorCorrectionLevel: 'H',
    }));
  };

  const removeLogo = () => {
    setOptions((prev) => ({
      ...prev,
      logoDataUrl: null,
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Downloads
  const handleDownload = async (format: 'png' | 'hd' | 'svg' | 'jpeg' | 'webp') => {
    if (!rawContent) return;

    const filename = `finora-qr-${Date.now()}`;

    if (format === 'svg') {
      const svg = generateQrSvg(rawContent, options);
      downloadSvgFile(svg, filename);
      return;
    }

    const exportCanvas = document.createElement('canvas');
    const width = format === 'hd' ? 2048 : 1024;
    await renderQrToCanvas(exportCanvas, rawContent, options, width);

    if (format === 'hd' || format === 'png') {
      downloadCanvasImage(exportCanvas, filename, 'png');
    } else if (format === 'jpeg') {
      downloadCanvasImage(exportCanvas, filename, 'jpeg');
    } else if (format === 'webp') {
      downloadCanvasImage(exportCanvas, filename, 'webp');
    }
  };

  // Copy to Clipboard
  const handleCopyClipboard = async () => {
    if (!rawContent) return;
    const exportCanvas = document.createElement('canvas');
    await renderQrToCanvas(exportCanvas, rawContent, options, 1024);
    const success = await copyCanvasToClipboard(exportCanvas);
    if (success) {
      setIsCopied(true);
      if (copiedTimer) clearTimeout(copiedTimer);
      const timer = setTimeout(() => setIsCopied(false), 2500);
      setCopiedTimer(timer);
    }
  };

  // Reset / Clear
  const handleClearContent = () => {
    setUrlInput('');
    setTextInput('');
    setWifiSsid('');
    setWifiPassword('');
    setVcardFirst('');
    setVcardLast('');
    setEmailTo('');
    setPhoneNumber('');
    setSocialHandle('');
    setCryptoAddress('');
  };

  // Color Swatches Quick Helpers
  const COLOR_SWATCHES = [
    '#00FF00', '#00F0FF', '#3B82F6', '#8B5CF6', '#EC4899', '#F43F5E',
    '#F59E0B', '#10B981', '#FFFFFF', '#0A0A0A', '#1E293B', '#18181B'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-finora-border/60 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-finora-accent/10 border border-finora-accent/25 text-finora-accent text-xs font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('qr.badge')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight flex items-center gap-2">
              {t('qr.title')} <span className="neon-text">{t('qr.title_accent')}</span>
            </h1>
            <p className="text-neutral-400 text-sm mt-1 max-w-2xl">{t('qr.desc')}</p>
          </div>

          {/* Quick Presets Bar */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-neutral-500 uppercase mr-1 flex items-center gap-1">
              <Sliders className="w-3 h-3 text-finora-accent" />
              {t('qr.tab_presets')}:
            </span>
            {QR_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5',
                  activePresetId === p.id
                    ? 'border-finora-accent bg-finora-accent/15 text-white shadow-sm'
                    : 'border-finora-border/70 bg-finora-card/60 text-neutral-400 hover:text-white hover:border-neutral-500'
                )}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: p.options.fgColor }}
                />
                <span>{t(p.nameKey)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid: Studio Controls (Left) vs Live Preview (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Studio Workspace (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Studio Navigation Tabs */}
            <div className="glass-panel p-1.5 flex items-center gap-1 overflow-x-auto">
              <button
                onClick={() => setActiveTab('content')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all flex-1 justify-center',
                  activeTab === 'content'
                    ? 'bg-finora-accent text-black font-bold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
              >
                <Type className="w-4 h-4" />
                <span>{t('qr.tab_content')}</span>
              </button>
              <button
                onClick={() => setActiveTab('colors')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all flex-1 justify-center',
                  activeTab === 'colors'
                    ? 'bg-finora-accent text-black font-bold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
              >
                <Palette className="w-4 h-4" />
                <span>{t('qr.tab_colors')}</span>
              </button>
              <button
                onClick={() => setActiveTab('style')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all flex-1 justify-center',
                  activeTab === 'style'
                    ? 'bg-finora-accent text-black font-bold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
              >
                <Layers className="w-4 h-4" />
                <span>{t('qr.tab_style')}</span>
              </button>
              <button
                onClick={() => setActiveTab('logo')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all flex-1 justify-center',
                  activeTab === 'logo'
                    ? 'bg-finora-accent text-black font-bold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
              >
                <ImageIcon className="w-4 h-4" />
                <span>{t('qr.tab_logo')}</span>
              </button>
              <button
                onClick={() => setActiveTab('frame')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all flex-1 justify-center',
                  activeTab === 'frame'
                    ? 'bg-finora-accent text-black font-bold shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
              >
                <Layout className="w-4 h-4" />
                <span>{t('qr.tab_frame')}</span>
              </button>
            </div>

            {/* TAB CONTENT: Content Inputs */}
            {activeTab === 'content' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 space-y-6"
              >
                {/* Data Types Grid */}
                <div className="space-y-3">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.input_type')}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'url', icon: <LinkIcon className="w-4 h-4" />, labelKey: 'qr.type_url' },
                      { id: 'text', icon: <Type className="w-4 h-4" />, labelKey: 'qr.type_text' },
                      { id: 'wifi', icon: <Wifi className="w-4 h-4" />, labelKey: 'qr.type_wifi' },
                      { id: 'vcard', icon: <User className="w-4 h-4" />, labelKey: 'qr.type_vcard' },
                      { id: 'email', icon: <Mail className="w-4 h-4" />, labelKey: 'qr.type_email' },
                      { id: 'phone', icon: <Phone className="w-4 h-4" />, labelKey: 'qr.type_phone' },
                      { id: 'social', icon: <Share2 className="w-4 h-4" />, labelKey: 'qr.type_social' },
                      { id: 'crypto', icon: <Coins className="w-4 h-4" />, labelKey: 'qr.type_crypto' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setDataType(item.id as DataType)}
                        className={cn(
                          'flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all text-xs font-medium',
                          dataType === item.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/60 text-neutral-400 hover:text-white hover:border-neutral-500'
                        )}
                      >
                        <span className={dataType === item.id ? 'text-finora-accent' : 'text-neutral-400'}>
                          {item.icon}
                        </span>
                        <span className="truncate">{t(item.labelKey)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* DYNAMIC FORMS BY DATA TYPE */}
                <div className="space-y-4 pt-2 border-t border-finora-border/60">
                  {/* URL */}
                  {dataType === 'url' && (
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-neutral-400 block">URL / Web Link</label>
                      <div className="relative">
                        <input
                          type="url"
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          placeholder="https://yourwebsite.com"
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3.5 font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-finora-accent/60 transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {/* Text */}
                  {dataType === 'text' && (
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-neutral-400 block">{t('qr.placeholder_text')}</label>
                      <textarea
                        rows={4}
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        placeholder="Type any message, secret note, or text..."
                        className="w-full bg-black/50 border border-finora-border rounded-xl p-3.5 font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-finora-accent/60 transition-colors resize-none"
                      />
                    </div>
                  )}

                  {/* Wi-Fi */}
                  {dataType === 'wifi' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono text-neutral-400">{t('qr.wifi_ssid')}</label>
                          <input
                            type="text"
                            value={wifiSsid}
                            onChange={(e) => setWifiSsid(e.target.value)}
                            placeholder="Home_WiFi_5G"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white focus:border-finora-accent/60"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono text-neutral-400">{t('qr.wifi_password')}</label>
                          <input
                            type="text"
                            value={wifiPassword}
                            onChange={(e) => setWifiPassword(e.target.value)}
                            placeholder="Passphrase"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white focus:border-finora-accent/60"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-neutral-400">{t('qr.wifi_encryption')}:</span>
                          {(['WPA', 'WEP', 'nopass'] as const).map((enc) => (
                            <button
                              key={enc}
                              onClick={() => setWifiEncryption(enc)}
                              className={cn(
                                'px-2.5 py-1 rounded-lg text-xs font-mono border transition-colors',
                                wifiEncryption === enc
                                  ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                                  : 'bg-black/30 border-finora-border text-neutral-400'
                              )}
                            >
                              {enc === 'nopass' ? t('qr.wifi_none') : enc}
                            </button>
                          ))}
                        </div>

                        <label className="flex items-center gap-2 text-xs font-mono text-neutral-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={wifiHidden}
                            onChange={(e) => setWifiHidden(e.target.checked)}
                            className="rounded border-finora-border text-finora-accent focus:ring-finora-accent bg-black/40"
                          />
                          <span>{t('qr.wifi_hidden')}</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* vCard */}
                  {dataType === 'vcard' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.vcard_fn')}</label>
                          <input
                            type="text"
                            value={vcardFirst}
                            onChange={(e) => setVcardFirst(e.target.value)}
                            placeholder="Alex"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">Soyad</label>
                          <input
                            type="text"
                            value={vcardLast}
                            onChange={(e) => setVcardLast(e.target.value)}
                            placeholder="Smith"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.vcard_phone')}</label>
                          <input
                            type="tel"
                            value={vcardPhone}
                            onChange={(e) => setVcardPhone(e.target.value)}
                            placeholder="+1 234 567 8900"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.vcard_email')}</label>
                          <input
                            type="email"
                            value={vcardEmail}
                            onChange={(e) => setVcardEmail(e.target.value)}
                            placeholder="alex@work.com"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.vcard_org')}</label>
                          <input
                            type="text"
                            value={vcardOrg}
                            onChange={(e) => setVcardOrg(e.target.value)}
                            placeholder="Design Studio"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.vcard_url')}</label>
                          <input
                            type="url"
                            value={vcardUrl}
                            onChange={(e) => setVcardUrl(e.target.value)}
                            placeholder="https://portfolio.me"
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-2.5 font-mono text-white text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  {dataType === 'email' && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.email_to')}</label>
                        <input
                          type="email"
                          value={emailTo}
                          onChange={(e) => setEmailTo(e.target.value)}
                          placeholder="recipient@example.com"
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.email_subject')}</label>
                        <input
                          type="text"
                          value={emailSubject}
                          onChange={(e) => setEmailSubject(e.target.value)}
                          placeholder="Meeting Request"
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.email_body')}</label>
                        <textarea
                          rows={3}
                          value={emailBody}
                          onChange={(e) => setEmailBody(e.target.value)}
                          placeholder="Hi, I would like to inquire about..."
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Phone / SMS */}
                  {dataType === 'phone' && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.phone_number')}</label>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+90 555 123 4567"
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.sms_message')}</label>
                        <input
                          type="text"
                          value={smsMessage}
                          onChange={(e) => setSmsMessage(e.target.value)}
                          placeholder="Leave empty for direct phone call, or type SMS text"
                          className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {/* Social */}
                  {dataType === 'social' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.social_platform')}</label>
                          <select
                            value={socialPlatform}
                            onChange={(e) => setSocialPlatform(e.target.value)}
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm focus:outline-none"
                          >
                            <option value="instagram">Instagram</option>
                            <option value="whatsapp">WhatsApp (Phone number)</option>
                            <option value="telegram">Telegram</option>
                            <option value="twitter">X / Twitter</option>
                            <option value="youtube">YouTube</option>
                            <option value="github">GitHub</option>
                            <option value="linkedin">LinkedIn</option>
                            <option value="tiktok">TikTok</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.social_handle')}</label>
                          <input
                            type="text"
                            value={socialHandle}
                            onChange={(e) => setSocialHandle(e.target.value)}
                            placeholder={socialPlatform === 'whatsapp' ? '+905551234567' : 'username'}
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Crypto */}
                  {dataType === 'crypto' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.crypto_coin')}</label>
                          <select
                            value={cryptoCoin}
                            onChange={(e) => setCryptoCoin(e.target.value)}
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                          >
                            <option value="bitcoin">Bitcoin (BTC)</option>
                            <option value="ethereum">Ethereum (ETH)</option>
                            <option value="solana">Solana (SOL)</option>
                            <option value="tether">Tether (USDT)</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-xs font-mono text-neutral-400 block mb-1">{t('qr.crypto_address')}</label>
                          <input
                            type="text"
                            value={cryptoAddress}
                            onChange={(e) => setCryptoAddress(e.target.value)}
                            placeholder="Wallet address..."
                            className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clear button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={handleClearContent}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('common.clear')}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB COLORS: Colors & Gradients */}
            {activeTab === 'colors' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 space-y-6"
              >
                {/* Gradient Mode */}
                <div className="space-y-2">
                  <label className="font-mono text-xs text-neutral-400 uppercase tracking-wider block">
                    {t('qr.gradient_mode')}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'none', labelKey: 'qr.grad_none' },
                      { id: 'linear-lr', labelKey: 'qr.grad_linear_lr' },
                      { id: 'linear-tb', labelKey: 'qr.grad_linear_tb' },
                      { id: 'linear-diag', labelKey: 'qr.grad_linear_diag' },
                      { id: 'radial', labelKey: 'qr.grad_radial' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setOptions((prev) => ({ ...prev, gradientType: mode.id as GradientType }))}
                        className={cn(
                          'p-2.5 rounded-xl border text-xs font-mono transition-all text-center',
                          options.gradientType === mode.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/70 text-neutral-400 hover:text-white'
                        )}
                      >
                        {t(mode.labelKey)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Foreground Colors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Color 1 */}
                  <div className="space-y-2 p-3 bg-black/30 rounded-xl border border-finora-border/60">
                    <label className="text-xs font-mono text-neutral-400 block">{t('qr.fg_color')}</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={options.fgColor}
                        onChange={(e) => setOptions((prev) => ({ ...prev, fgColor: e.target.value }))}
                        className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={options.fgColor}
                        onChange={(e) => setOptions((prev) => ({ ...prev, fgColor: e.target.value }))}
                        className="bg-black/40 border border-finora-border rounded-lg px-2.5 py-1.5 text-xs font-mono text-white flex-1"
                      />
                    </div>
                    {/* Swatches */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {COLOR_SWATCHES.slice(0, 6).map((c) => (
                        <button
                          key={c}
                          onClick={() => setOptions((prev) => ({ ...prev, fgColor: c }))}
                          className="w-5 h-5 rounded-md border border-white/20 hover:scale-110 transition-transform"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Color 2 (If gradient active) */}
                  <div
                    className={cn(
                      'space-y-2 p-3 bg-black/30 rounded-xl border border-finora-border/60 transition-opacity',
                      options.gradientType === 'none' && 'opacity-40 pointer-events-none'
                    )}
                  >
                    <label className="text-xs font-mono text-neutral-400 block">{t('qr.fg_color_2')}</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={options.fgColor2 || '#00BFFF'}
                        onChange={(e) => setOptions((prev) => ({ ...prev, fgColor2: e.target.value }))}
                        className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={options.fgColor2 || '#00BFFF'}
                        onChange={(e) => setOptions((prev) => ({ ...prev, fgColor2: e.target.value }))}
                        className="bg-black/40 border border-finora-border rounded-lg px-2.5 py-1.5 text-xs font-mono text-white flex-1"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {COLOR_SWATCHES.slice(6, 12).map((c) => (
                        <button
                          key={c}
                          onClick={() => setOptions((prev) => ({ ...prev, fgColor2: c }))}
                          className="w-5 h-5 rounded-md border border-white/20 hover:scale-110 transition-transform"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Background Color & Transparency */}
                <div className="space-y-3 p-3 bg-black/30 rounded-xl border border-finora-border/60">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono text-neutral-400 block">{t('qr.bg_color')}</label>
                    <label className="flex items-center gap-2 text-xs font-mono text-neutral-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={options.isTransparentBg}
                        onChange={(e) => setOptions((prev) => ({ ...prev, isTransparentBg: e.target.checked }))}
                        className="rounded border-finora-border text-finora-accent focus:ring-finora-accent bg-black/40"
                      />
                      <span>{t('qr.bg_transparent')}</span>
                    </label>
                  </div>

                  {!options.isTransparentBg && (
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={options.bgColor}
                        onChange={(e) => setOptions((prev) => ({ ...prev, bgColor: e.target.value }))}
                        className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={options.bgColor}
                        onChange={(e) => setOptions((prev) => ({ ...prev, bgColor: e.target.value }))}
                        className="bg-black/40 border border-finora-border rounded-lg px-2.5 py-1.5 text-xs font-mono text-white w-32"
                      />
                      <div className="flex items-center gap-1.5 flex-wrap ml-2">
                        {['#0A0A0A', '#000000', '#0F172A', '#18181B', '#FFFFFF', '#F8FAFC'].map((bg) => (
                          <button
                            key={bg}
                            onClick={() => setOptions((prev) => ({ ...prev, bgColor: bg }))}
                            className="w-5 h-5 rounded-md border border-white/20 hover:scale-110 transition-transform"
                            style={{ backgroundColor: bg }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Custom Eye Colors */}
                <div className="space-y-3 p-3 bg-black/30 rounded-xl border border-finora-border/60">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-300 font-medium">
                      {t('qr.custom_eye_colors')}
                    </span>
                    <button
                      onClick={() => setOptions((prev) => ({ ...prev, customEyeColor: !prev.customEyeColor }))}
                      className={cn(
                        'px-2.5 py-1 rounded-lg text-xs font-mono border transition-all',
                        options.customEyeColor
                          ? 'bg-finora-accent/20 border-finora-accent text-finora-accent font-bold'
                          : 'bg-black/40 border-finora-border text-neutral-500'
                      )}
                    >
                      {options.customEyeColor ? 'AÇIK (ON)' : 'KAPALI (OFF)'}
                    </button>
                  </div>

                  {options.customEyeColor && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-finora-border/40">
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1.5">
                          {t('qr.eye_frame_color')}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={options.eyeFrameColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, eyeFrameColor: e.target.value }))}
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={options.eyeFrameColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, eyeFrameColor: e.target.value }))}
                            className="bg-black/40 border border-finora-border rounded-lg px-2 py-1 text-xs font-mono text-white flex-1"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1.5">
                          {t('qr.eye_pupil_color')}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={options.eyePupilColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, eyePupilColor: e.target.value }))}
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={options.eyePupilColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, eyePupilColor: e.target.value }))}
                            className="bg-black/40 border border-finora-border rounded-lg px-2 py-1 text-xs font-mono text-white flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB STYLE: Dots & Eyes Patterns */}
            {activeTab === 'style' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 space-y-6"
              >
                {/* Body Dots Pattern */}
                <div className="space-y-3">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.dot_style')}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'square', labelKey: 'qr.dot_square' },
                      { id: 'rounded', labelKey: 'qr.dot_rounded' },
                      { id: 'dots', labelKey: 'qr.dot_dots' },
                      { id: 'smooth', labelKey: 'qr.dot_smooth' },
                      { id: 'diamond', labelKey: 'qr.dot_diamond' },
                      { id: 'star', labelKey: 'qr.dot_star' },
                    ].map((dot) => (
                      <button
                        key={dot.id}
                        onClick={() => setOptions((prev) => ({ ...prev, dotStyle: dot.id as DotStyle }))}
                        className={cn(
                          'p-3 rounded-xl border text-xs font-mono transition-all text-center flex flex-col items-center gap-1.5',
                          options.dotStyle === dot.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/60 text-neutral-400 hover:text-white'
                        )}
                      >
                        <span>{t(dot.labelKey)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Finder Pattern Outer Frame */}
                <div className="space-y-3 pt-3 border-t border-finora-border/60">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.eye_frame')}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'square', labelKey: 'qr.eye_square' },
                      { id: 'rounded', labelKey: 'qr.eye_rounded' },
                      { id: 'circle', labelKey: 'qr.eye_circle' },
                    ].map((eye) => (
                      <button
                        key={eye.id}
                        onClick={() => setOptions((prev) => ({ ...prev, eyeFrameStyle: eye.id as EyeFrameStyle }))}
                        className={cn(
                          'p-3 rounded-xl border text-xs font-mono transition-all text-center',
                          options.eyeFrameStyle === eye.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/60 text-neutral-400 hover:text-white'
                        )}
                      >
                        {t(eye.labelKey)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Finder Pattern Inner Pupil */}
                <div className="space-y-3 pt-3 border-t border-finora-border/60">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.eye_pupil')}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { id: 'square', labelKey: 'qr.eye_square' },
                      { id: 'rounded', labelKey: 'qr.eye_rounded' },
                      { id: 'circle', labelKey: 'qr.eye_circle' },
                      { id: 'diamond', labelKey: 'qr.eye_diamond' },
                    ].map((pupil) => (
                      <button
                        key={pupil.id}
                        onClick={() => setOptions((prev) => ({ ...prev, eyePupilStyle: pupil.id as EyePupilStyle }))}
                        className={cn(
                          'p-3 rounded-xl border text-xs font-mono transition-all text-center',
                          options.eyePupilStyle === pupil.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/60 text-neutral-400 hover:text-white'
                        )}
                      >
                        {t(pupil.labelKey)}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB LOGO: Brand & Icons */}
            {activeTab === 'logo' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 space-y-6"
              >
                {/* Upload Custom Logo */}
                <div className="space-y-3">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.logo_upload')}
                  </label>
                  <div className="flex items-center gap-4">
                    <label
                      htmlFor={fileInputId}
                      className="flex-1 border-2 border-dashed border-finora-border/80 hover:border-finora-accent/60 rounded-2xl p-4 text-center cursor-pointer transition-colors bg-black/20 group"
                    >
                      <Upload className="w-6 h-6 text-neutral-500 group-hover:text-finora-accent mx-auto mb-1.5 transition-colors" />
                      <span className="text-xs font-medium text-neutral-300 block">{t('qr.logo_upload')}</span>
                      <span className="text-[11px] text-neutral-500 block mt-0.5">{t('qr.logo_upload_desc')}</span>
                      <input
                        id={fileInputId}
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/svg+xml,image/webp"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>

                    {options.logoDataUrl && (
                      <div className="flex flex-col items-center gap-2 p-3 bg-black/40 rounded-xl border border-finora-border">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-900 border border-white/10 flex items-center justify-center p-1">
                          <img src={options.logoDataUrl} alt="Logo preview" className="w-full h-full object-contain" />
                        </div>
                        <button
                          onClick={removeLogo}
                          className="text-[11px] font-mono text-red-400 hover:text-red-300 underline"
                        >
                          {t('qr.logo_remove')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Built-in Presets Icons */}
                <div className="space-y-3 pt-3 border-t border-finora-border/60">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.logo_choose_preset')}
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
                    {PRESET_LOGOS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => selectPresetLogo(item.svgDataUri)}
                        className={cn(
                          'p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all group',
                          options.logoDataUrl === item.svgDataUri
                            ? 'bg-finora-accent/20 border-finora-accent shadow-sm'
                            : 'bg-black/30 border-finora-border/60 hover:border-neutral-500'
                        )}
                      >
                        <img src={item.svgDataUri} alt={item.name} className="w-7 h-7 object-contain" />
                        <span className="text-[10px] font-mono text-neutral-400 group-hover:text-white truncate">
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logo Adjustments */}
                {options.logoDataUrl && (
                  <div className="space-y-4 pt-3 border-t border-finora-border/60">
                    {/* Scale slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-neutral-400">{t('qr.logo_scale')}:</span>
                        <span className="text-finora-accent font-bold">{Math.round(options.logoScale * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.15"
                        max="0.32"
                        step="0.01"
                        value={options.logoScale}
                        onChange={(e) => setOptions((prev) => ({ ...prev, logoScale: parseFloat(e.target.value) }))}
                        className="w-full accent-finora-accent"
                      />
                    </div>

                    {/* Logo Background Shape */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-neutral-400 block">{t('qr.logo_shape')}</label>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: 'circle', labelKey: 'qr.shape_circle' },
                          { id: 'rounded', labelKey: 'qr.shape_rounded' },
                          { id: 'square', labelKey: 'qr.shape_square' },
                          { id: 'none', labelKey: 'qr.shape_none' },
                        ].map((sh) => (
                          <button
                            key={sh.id}
                            onClick={() => setOptions((prev) => ({ ...prev, logoShape: sh.id as LogoShape }))}
                            className={cn(
                              'p-2 rounded-xl border text-xs font-mono transition-all text-center',
                              options.logoShape === sh.id
                                ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                                : 'bg-black/30 border-finora-border text-neutral-400'
                            )}
                          >
                            {t(sh.labelKey)}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Background Color & Padding */}
                    {options.logoShape !== 'none' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-mono text-neutral-400 block mb-1.5">
                            {t('qr.logo_bg_color')}
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={options.logoBgColor}
                              onChange={(e) => setOptions((prev) => ({ ...prev, logoBgColor: e.target.value }))}
                              className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                            />
                            <input
                              type="text"
                              value={options.logoBgColor}
                              onChange={(e) => setOptions((prev) => ({ ...prev, logoBgColor: e.target.value }))}
                              className="bg-black/40 border border-finora-border rounded-lg px-2 py-1 text-xs font-mono text-white flex-1"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-mono mb-1">
                            <span className="text-neutral-400">{t('qr.logo_padding')}:</span>
                            <span className="text-white">{options.logoPadding}px</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="12"
                            value={options.logoPadding}
                            onChange={(e) => setOptions((prev) => ({ ...prev, logoPadding: parseInt(e.target.value) }))}
                            className="w-full accent-finora-accent mt-2"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB FRAME: Frames & Call-To-Action */}
            {activeTab === 'frame' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 space-y-6"
              >
                {/* Frame Styles */}
                <div className="space-y-3">
                  <label className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                    {t('qr.frame_style')}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { id: 'none', labelKey: 'qr.frame_none' },
                      { id: 'bottom-banner', labelKey: 'qr.frame_bottom' },
                      { id: 'top-banner', labelKey: 'qr.frame_top' },
                      { id: 'badge', labelKey: 'qr.frame_badge' },
                    ].map((fr) => (
                      <button
                        key={fr.id}
                        onClick={() => setOptions((prev) => ({ ...prev, frameStyle: fr.id as FrameStyle }))}
                        className={cn(
                          'p-3 rounded-xl border text-xs font-mono transition-all text-center',
                          options.frameStyle === fr.id
                            ? 'bg-finora-accent/15 border-finora-accent text-finora-accent font-bold'
                            : 'bg-black/30 border-finora-border/60 text-neutral-400 hover:text-white'
                        )}
                      >
                        {t(fr.labelKey)}
                      </button>
                    ))}
                  </div>
                </div>

                {options.frameStyle !== 'none' && (
                  <div className="space-y-4 pt-3 border-t border-finora-border/60">
                    <div>
                      <label className="text-xs font-mono text-neutral-400 block mb-1.5">{t('qr.frame_text')}</label>
                      <input
                        type="text"
                        value={options.frameText}
                        onChange={(e) => setOptions((prev) => ({ ...prev, frameText: e.target.value }))}
                        placeholder="SCAN ME"
                        maxLength={24}
                        className="w-full bg-black/50 border border-finora-border rounded-xl p-3 font-mono text-white text-sm font-bold tracking-wider"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1.5">{t('qr.frame_color')}</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={options.frameColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, frameColor: e.target.value }))}
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={options.frameColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, frameColor: e.target.value }))}
                            className="bg-black/40 border border-finora-border rounded-lg px-2 py-1 text-xs font-mono text-white flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-mono text-neutral-400 block mb-1.5">
                          {t('qr.frame_text_color')}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={options.frameTextColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, frameTextColor: e.target.value }))}
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                          />
                          <input
                            type="text"
                            value={options.frameTextColor}
                            onChange={(e) => setOptions((prev) => ({ ...prev, frameTextColor: e.target.value }))}
                            className="bg-black/40 border border-finora-border rounded-lg px-2 py-1 text-xs font-mono text-white flex-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Right Column: Live Studio Preview & Action Bar (5 cols, sticky) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-6">
            <div className="glass-panel p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
              {/* Studio Top Indicator */}
              <div className="w-full flex items-center justify-between border-b border-finora-border/50 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-finora-accent animate-pulse" />
                  <span className="text-xs font-mono text-neutral-300 font-bold tracking-wider uppercase">
                    CANLI STÜDYO ÖNİZLEME
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-400">
                  <ShieldCheck className="w-3 h-3 text-finora-accent" />
                  <span>Hata Düzeltme: H (%30)</span>
                </div>
              </div>

              {/* Canvas Preview Container */}
              <div className="relative group max-w-full flex items-center justify-center py-2">
                <div className="absolute -inset-4 bg-finora-accent/10 rounded-3xl blur-2xl group-hover:bg-finora-accent/20 transition-all duration-500 pointer-events-none" />
                <div
                  className="relative p-3 rounded-2xl shadow-2xl transition-all border border-white/10 max-w-[340px] w-full flex items-center justify-center"
                  style={{
                    backgroundColor: options.isTransparentBg ? 'transparent' : options.bgColor,
                    backgroundImage: options.isTransparentBg
                      ? 'linear-gradient(45deg, #18181b 25%, transparent 25%), linear-gradient(-45deg, #18181b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #18181b 75%), linear-gradient(-45deg, transparent 75%, #18181b 75%)'
                      : 'none',
                    backgroundSize: '16px 16px',
                    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                  }}
                >
                  <canvas
                    ref={previewCanvasRef}
                    className="w-full h-auto max-w-[300px] object-contain rounded-xl"
                  />
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="w-full space-y-3 mt-6 pt-4 border-t border-finora-border/50">
                <div className="flex gap-2">
                  {/* Main Download Button */}
                  <button
                    onClick={() => handleDownload(downloadFormat)}
                    disabled={!rawContent}
                    className="flex-1 py-3.5 px-4 bg-finora-accent text-black font-extrabold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg neon-glow"
                  >
                    <Download className="w-5 h-5" />
                    <span className="uppercase tracking-wider text-xs sm:text-sm">
                      {downloadFormat === 'hd'
                        ? t('qr.download_hd')
                        : downloadFormat === 'svg'
                        ? t('qr.download_svg')
                        : downloadFormat === 'jpeg'
                        ? t('qr.download_jpeg')
                        : downloadFormat === 'webp'
                        ? t('qr.download_webp')
                        : t('qr.download_png')}
                    </span>
                  </button>

                  {/* Format Selector Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                      className="px-3 py-3.5 bg-finora-border/60 hover:bg-finora-border text-white rounded-xl border border-finora-border flex items-center justify-center transition-colors"
                      title="Biçim Seç"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </button>

                    <AnimatePresence>
                      {isExportMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute right-0 bottom-full mb-2 w-56 glass-panel p-2 shadow-2xl z-50 space-y-1"
                        >
                          {[
                            { id: 'png', label: 'PNG (1024px)' },
                            { id: 'hd', label: 'Ultra HD PNG (2048px)' },
                            { id: 'svg', label: 'Vektörel SVG (Baskı)' },
                            { id: 'jpeg', label: 'JPEG (Standart)' },
                            { id: 'webp', label: 'WebP (Web Optimize)' },
                          ].map((fmt) => (
                            <button
                              key={fmt.id}
                              onClick={() => {
                                setDownloadFormat(fmt.id as any);
                                setIsExportMenuOpen(false);
                                handleDownload(fmt.id as any);
                              }}
                              className={cn(
                                'w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-colors',
                                downloadFormat === fmt.id
                                  ? 'bg-finora-accent/20 text-finora-accent font-bold'
                                  : 'text-neutral-300 hover:bg-white/5'
                              )}
                            >
                              <span>{fmt.label}</span>
                              {downloadFormat === fmt.id && <Check className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Quick Copy to Clipboard Button */}
                <button
                  onClick={handleCopyClipboard}
                  disabled={!rawContent}
                  className={cn(
                    'w-full py-3 px-4 rounded-xl border font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all',
                    isCopied
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-black/40 border-finora-border/80 text-neutral-300 hover:text-white hover:border-neutral-500'
                  )}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{t('qr.copied_image')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t('qr.copy_image')}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Security & Client-side Info */}
              <div className="mt-5 text-center">
                <p className="text-[11px] font-mono text-neutral-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-finora-accent shrink-0" />
                  <span>{t('qr.info_text')}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

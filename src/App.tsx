/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Instagram, 
  MessageCircle, 
  ShoppingBag, 
  MapPin, 
  Star, 
  Copy, 
  Wifi, 
  Phone,
  ArrowRight,
  UserPlus,
  Menu as MenuIcon,
  X,
  User,
  Lock,
  LogOut,
  Headphones,
  ChevronDown,
  Video,
  Layout as LayoutIcon,
  Link as LinkIcon,
  Palette,
  ToggleLeft,
  ChevronLeft,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  Pencil,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { HexAlphaColorPicker } from "react-colorful";

type View = 'bio' | 'edit';

interface Link {
  iconName: string;
  label: string;
  url: string;
  type: 'standard' | 'whatsapp' | 'wifi' | 'pix';
  phone?: string;
  message?: string;
  highlight?: boolean;
}

const ColorInput = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'Hex' | 'RGB' | 'HSL'>('Hex');
  const popover = useRef<HTMLDivElement>(null);

  const close = (e: MouseEvent) => {
    if (popover.current && !popover.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("mousedown", close);
      return () => window.removeEventListener("mousedown", close);
    }
  }, [isOpen]);

  const presets = [
    '#000000', '#ffffff', '#ff0033', '#1a73e8', '#00a651', '#26a69a',
    '#fbc02d', '#9c27b0', '#ff9800', '#00bcd4'
  ];

  return (
    <div className="space-y-2 relative">
      <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">{label}</label>
      <div className="flex items-center bg-[#1a1a1a] border border-white/5 rounded-lg h-12 relative">
        <input 
          type="text" 
          value={value.replace('#', '')}
          onChange={(e) => {
            const val = e.target.value;
            onChange(val ? (val.startsWith('#') ? val : '#' + val) : '');
          }}
          className="flex-1 bg-transparent px-4 text-[11px] font-mono focus:outline-none text-white/80"
          placeholder="000000"
        />
        <div className="p-2 border-l border-white/5">
          <div className="w-8 h-8 rounded-full border border-white/10 checkerboard overflow-hidden relative shadow-inner">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="absolute inset-0 w-full h-full cursor-pointer z-10"
              aria-label="Selecionar cor"
            />
            <div 
              className="absolute inset-0 w-full h-full pointer-events-none" 
              style={{ backgroundColor: value }}
            />
          </div>
        </div>

        {isOpen && (
          <div 
            className="absolute bottom-full right-0 mb-2 z-[999] bg-[#2c2c2c] p-4 rounded-xl shadow-2xl w-[240px] border border-white/10" 
            ref={popover}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Seletor de Cores</span>
                <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
                  <X size={14} />
                </button>
              </div>

              <HexAlphaColorPicker color={value} onChange={onChange} />
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-white/10 checkerboard overflow-hidden relative">
                  <div className="absolute inset-0" style={{ backgroundColor: value }} />
                </div>
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-[#3d3d3d] border-2 border-[#1a73e8] rounded-full px-4 py-1.5 text-[11px] font-mono text-white focus:outline-none text-center"
                  />
                </div>
              </div>

              <div className="flex bg-[#3d3d3d] rounded-full p-0.5">
                {['Hex', 'RGB', 'HSL'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m as any)}
                    className={`flex-1 py-1 text-[9px] font-bold rounded-full transition-all ${
                      mode === m ? 'bg-[#555555] text-white shadow-sm' : 'text-white/40 hover:text-white/60'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-5 gap-2 pt-1">
                {presets.map((color) => (
                  <button
                    key={color}
                    onClick={() => onChange(color)}
                    className="w-6 h-6 rounded-full border border-white/10 transition-transform hover:scale-110 active:scale-95"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const IconRenderer = ({ name, size = 18, className = "" }: { name: string, size?: number, className?: string }) => {
  const icons: Record<string, any> = {
    Instagram,
    MessageCircle,
    ShoppingBag,
    MapPin,
    Star,
    Copy,
    Wifi,
    Phone,
    ArrowRight,
    UserPlus,
    MenuIcon,
    X,
    User,
    Lock,
    LogOut,
    Headphones,
    ChevronDown,
    Video,
    LayoutIcon,
    LinkIcon,
    Palette,
    ToggleLeft,
    ChevronLeft,
    ImageIcon,
    ArrowUp,
    ArrowDown,
    Pencil,
    Trash2
  };
  const Icon = icons[name] || LinkIcon;
  return <Icon size={size} className={className} />;
};

const sizeClasses = {
  'PEQUENO': 'w-20 h-20',
  'MÉDIO': 'w-32 h-32',
  'GRANDE': 'w-44 h-44'
};

const getYoutubeEmbedUrl = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
};

const getBackgroundStyle = (layoutData: any) => {
  if (layoutData.background.type === 'Cor') {
    return { backgroundColor: layoutData.background.color };
  }
  if (layoutData.background.type === 'Gradiente') {
    const { initialColor, finalColor, gradientType, angle } = layoutData.background;
    if (gradientType === 'Linear') {
      return { background: `linear-gradient(${angle}deg, ${initialColor}, ${finalColor})` };
    }
    return { background: `radial-gradient(circle, ${initialColor}, ${finalColor})` };
  }
  return { 
    backgroundImage: `url(${layoutData.background.image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  };
};

const getButtonStyle = (layoutData: any) => {
  if (layoutData.buttons.type === 'Solido' || layoutData.buttons.type === 'Cor') {
    return { backgroundColor: layoutData.buttons.color, color: layoutData.buttons.textColor };
  }
  if (layoutData.buttons.type === 'Transparente') {
    return { backgroundColor: 'transparent', border: `1px solid ${layoutData.buttons.textColor}`, color: layoutData.buttons.textColor };
  }
  const { initialColor, finalColor, gradientType, angle } = layoutData.buttons;
  const background = gradientType === 'Linear' 
    ? `linear-gradient(${angle}deg, ${initialColor}, ${finalColor})`
    : `radial-gradient(circle, ${initialColor}, ${finalColor})`;
  return { background, color: layoutData.buttons.textColor };
};

const getButtonClasses = (layoutData: any, baseClasses: string = "") => {
  const { model } = layoutData.buttons;
  let modelClass = 'rounded-2xl';
  if (model === 'modelo2') modelClass = 'rounded-none';
  else if (model === 'modelo3') modelClass = 'rounded-sm';
  else if (model === 'modelo4') modelClass = 'rounded-3xl border-b-4 border-black/20';
  
  return `${baseClasses} ${modelClass}`;
};

const getContentBoxStyle = (layoutData: any) => {
  return {
    backgroundColor: layoutData.contentBox.color,
    boxShadow: layoutData.contentBox.shadow 
      ? `0 0 ${layoutData.contentBox.shadowBlur}px ${layoutData.contentBox.shadowColor}`
      : 'none'
  };
};

const BioView = ({ 
  layoutData, 
  profileData, 
  links, 
  pixInfo, 
  wifiInfo, 
  videoData, 
  vitrineData, 
  isPreview = false,
  isMenuOpen = false,
  setIsMenuOpen = () => {},
  copiedText = null,
  handleCopy = () => {},
  onEditLink = () => {},
  onDeleteLink = () => {},
  onMoveLink = () => {}
}: { 
  layoutData: any, 
  profileData: any, 
  links: any[], 
  pixInfo: any, 
  wifiInfo: any, 
  videoData: any, 
  vitrineData: any, 
  isPreview?: boolean,
  isMenuOpen?: boolean,
  setIsMenuOpen?: (val: boolean) => void,
  copiedText?: string | null,
  handleCopy?: (text: string, label: string) => void,
  onEditLink?: (index: number) => void,
  onDeleteLink?: (index: number) => void,
  onMoveLink?: (index: number, direction: 'up' | 'down') => void
}) => (
  <div 
    className={`min-h-full w-full flex flex-col items-center py-10 px-6 relative overflow-hidden ${isPreview ? 'overflow-y-auto custom-scrollbar' : ''}`}
  >
    {/* Background Layer */}
    <div 
      className="absolute inset-0 z-0"
      style={{ 
        ...getBackgroundStyle(layoutData),
        filter: `blur(${layoutData.background.blur}px)`,
        transform: layoutData.background.blur > 0 ? 'scale(1.1)' : 'none',
        transition: 'filter 0.3s ease, transform 0.3s ease'
      }}
    />
    
    {/* Overlay Layer */}
    <div 
      className="absolute inset-0 z-[1]"
      style={{ backgroundColor: layoutData.background.overlay }}
    />

    <div className="relative z-10 w-full flex flex-col items-center">
    {/* Menu Toggle */}
      {!isPreview && (
        <button 
          onClick={() => setIsMenuOpen(true)}
          style={getButtonStyle(layoutData)}
          className={getButtonClasses(layoutData, "absolute top-6 right-6 p-2 transition-colors shadow-lg")}
        >
          <MenuIcon size={24} />
        </button>
      )}

    {/* Profile Section */}
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center mb-8 w-full"
    >
      <div 
        className={`${sizeClasses[profileData.size as keyof typeof sizeClasses]} rounded-full overflow-hidden mb-4 shadow-xl transition-all duration-300`}
        style={{
          border: layoutData.logoBorder.enabled ? `${layoutData.logoBorder.width}px solid ${layoutData.logoBorder.color}` : 'none'
        }}
      >
        <img 
          src={profileData.logo} 
          alt="Logo" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <h1 className="text-2xl font-bold text-center w-full px-4" style={{ color: layoutData.text.title }}>{profileData.title}</h1>
      <p className="text-sm opacity-80 mt-2 text-center w-full px-4" style={{ color: layoutData.text.description }}>{profileData.description}</p>
      
      {profileData.showSaveContact && (
        <button 
          style={getButtonStyle(layoutData)}
          className={getButtonClasses(layoutData, "mt-4 px-6 py-2 flex items-center gap-2 text-sm font-medium transition-colors shadow-lg")}
        >
          <UserPlus size={16} />
          Salvar Contato
        </button>
      )}
    </motion.div>

    {/* Links Section */}
    <div className="w-full max-w-md space-y-3 mb-8">
      {links.map((link, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative group"
        >
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (isPreview || !link.url) {
                e.preventDefault();
              }
            }}
            style={getButtonStyle(layoutData)}
            className={getButtonClasses(layoutData, `w-full py-4 px-6 flex items-center gap-4 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg ${link.highlight ? 'animate-pulse ring-2 ring-white/50' : ''}`)}
          >
            <IconRenderer name={link.iconName} size={18} />
            <span className="font-medium">{link.label}</span>
          </a>

          {isPreview && (
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-black rounded-xl p-1 flex items-center gap-1 shadow-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-auto">
              <button 
                onClick={() => onMoveLink?.(index, 'up')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
              >
                <ArrowUp size={16} />
              </button>
              <button 
                onClick={() => onMoveLink?.(index, 'down')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
              >
                <ArrowDown size={16} />
              </button>
              <button 
                onClick={() => onEditLink?.(index)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
              >
                <Pencil size={16} />
              </button>
              <button 
                onClick={() => onDeleteLink?.(index)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-red-500/60 hover:text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </motion.div>
      ))}
    </div>

    {/* Info Cards */}
    <div className="w-full max-w-md space-y-4 mb-8">
      {/* Pix Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={getContentBoxStyle(layoutData)}
        className="p-4 rounded-2xl"
      >
        <p className="text-center text-xs font-bold mb-1" style={{ color: layoutData.text.title }}>Chave Pix: {pixInfo.key}</p>
        <p className="text-center text-[10px] opacity-70 mb-3" style={{ color: layoutData.text.description }}>Botão para copiar:</p>
        <button 
          onClick={() => handleCopy(pixInfo.key, 'Pix')}
          className="w-full bg-black/20 py-3 px-4 rounded-xl flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div style={getButtonStyle(layoutData)} className="p-2 rounded-lg">
              <Phone size={16} />
            </div>
            <span className="text-sm font-medium" style={{ color: layoutData.text.title }}>{pixInfo.label}</span>
          </div>
          <div className="flex items-center gap-2">
            {copiedText === 'Pix' && <span className="text-[10px] text-green-400">Copiado!</span>}
            <Copy size={16} className="opacity-50 group-hover:opacity-100 transition-opacity" style={{ color: layoutData.text.title }} />
          </div>
        </button>
      </motion.div>

      {/* WiFi Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        style={getContentBoxStyle(layoutData)}
        className="p-4 rounded-2xl"
      >
        <p className="text-center text-xs font-bold mb-1" style={{ color: layoutData.text.title }}>REDE: {wifiInfo.name}</p>
        <p className="text-center text-[10px] opacity-70 mb-3" style={{ color: layoutData.text.description }}>Botão para copiar:</p>
        <button 
          onClick={() => handleCopy(wifiInfo.password, 'WiFi')}
          className="w-full bg-black/20 py-3 px-4 rounded-xl flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div style={getButtonStyle(layoutData)} className="p-2 rounded-lg">
              <Wifi size={16} />
            </div>
            <span className="text-sm font-medium" style={{ color: layoutData.text.title }}>{wifiInfo.password}</span>
          </div>
          <div className="flex items-center gap-2">
            {copiedText === 'WiFi' && <span className="text-[10px] text-green-400">Copiado!</span>}
            <Copy size={16} className="opacity-50 group-hover:opacity-100 transition-opacity" style={{ color: layoutData.text.title }} />
          </div>
        </button>
      </motion.div>
    </div>

    {/* Video Section */}
    {videoData.url && (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={getContentBoxStyle(layoutData)}
        className={`w-full max-w-md mb-8 overflow-hidden rounded-3xl border border-white/5 ${videoData.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-video'}`}
      >
        <iframe 
          className="w-full h-full"
          src={getYoutubeEmbedUrl(videoData.url) || ''}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </motion.div>
    )}

    {/* Combination Section */}
    {vitrineData.enabled && (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ ...getContentBoxStyle(layoutData), backgroundColor: layoutData.vitrine.color }}
        className="w-full max-w-md p-6 rounded-3xl"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold" style={{ color: layoutData.text.title }}>{vitrineData.title}</h2>
            <p className="text-sm opacity-70" style={{ color: layoutData.text.description }}>{vitrineData.subtitle}</p>
          </div>
          <a 
            href={`https://wa.me/${vitrineData.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            style={getButtonStyle(layoutData)}
            className={getButtonClasses(layoutData, "px-4 py-2 flex items-center gap-2 text-xs font-bold transition-all shadow-lg")}
          >
            {vitrineData.buttonText}
            <ArrowRight size={14} />
          </a>
        </div>
        
        <div className={`grid gap-3 mt-6 ${vitrineData.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {vitrineData.images.slice(0, 4).map((img, index) => (
            <div key={index} className="aspect-square rounded-2xl overflow-hidden bg-black/20">
              <img src={img} alt={`Açaí ${index + 1}`} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </motion.div>
    )}

      <footer className="mt-12 text-[10px] opacity-40 uppercase tracking-widest pb-10" style={{ color: layoutData.text.description }}>
        Desenvolvido por Mytag
      </footer>
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState<View>('bio');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>('Informações');

  const [profileData, setProfileData] = useState({
    logo: 'https://picsum.photos/seed/mytag/200/200',
    title: 'Mytag',
    description: 'Seu cartão de visitas digital e inteligente.',
    size: 'MÉDIO',
    showSaveContact: true,
    contactName: 'Mytag',
    phone: '558894848388'
  });

  const [layoutData, setLayoutData] = useState({
    background: {
      type: 'Imagem',
      color: '#1a1a1a',
      initialColor: '#1a1a1a',
      finalColor: '#000000',
      gradientType: 'Radial',
      angle: 45,
      image: 'https://picsum.photos/seed/bg/1920/1080',
      blur: 0,
      overlay: 'rgba(0,0,0,0.4)'
    },
    logoBorder: {
      enabled: true,
      color: '#ff0033',
      width: 2
    },
    buttons: {
      type: 'Gradiente',
      model: 'modelo1',
      color: '#ff0033',
      textColor: '#ffffff',
      initialColor: '#ff0033',
      finalColor: '#99001f',
      gradientType: 'Radial',
      angle: 45
    },
    contentBox: {
      color: 'rgba(255,255,255,0.05)',
      shadow: true,
      shadowColor: 'rgba(0,0,0,0.5)',
      shadowBlur: 20
    },
    text: {
      title: '#ffffff',
      description: '#a0a0a0'
    },
    vitrine: {
      color: '#2a0a0a'
    }
  });

  const [links, setLinks] = useState<Link[]>([
    { iconName: 'MessageCircle', label: 'Whatsapp', url: 'https://wa.me/558894848388', type: 'whatsapp', phone: '558894848388' },
    { iconName: 'Instagram', label: 'Instagram', url: '', type: 'standard' },
    { iconName: 'ShoppingBag', label: 'Faça seu pedido', url: '', type: 'standard' },
    { iconName: 'MapPin', label: 'Como Chegar', url: '', type: 'standard' },
    { iconName: 'Star', label: 'Deixar Avaliação', url: '', type: 'standard' },
  ]);

  const [editingLinkIndex, setEditingLinkIndex] = useState<number | null>(null);
  const [tempLink, setTempLink] = useState<Link | null>(null);

  const [pixInfo, setPixInfo] = useState({
    key: '8894848388',
    label: 'Telefone'
  });

  const [wifiInfo, setWifiInfo] = useState({
    name: 'acaimix',
    password: '12345678'
  });

  const [videoData, setVideoData] = useState({
    url: '',
    aspectRatio: '9:16'
  });

  const [isAddingVitrine, setIsAddingVitrine] = useState(false);
  const [vitrineData, setVitrineData] = useState({
    enabled: true,
    title: 'Monte sua combinação',
    subtitle: 'Açaí premium',
    buttonText: 'PEDIR Whatsapp',
    whatsapp: '558894848388',
    aspectRatio: '1:1',
    images: [
      'https://picsum.photos/seed/acai1/200/200',
      'https://picsum.photos/seed/acai2/200/200',
      'https://picsum.photos/seed/acai3/200/200',
      'https://picsum.photos/seed/acai4/200/200'
    ]
  });

  const [slug, setSlug] = useState('acaimix-frecheirinha');

  useEffect(() => {
    const savedData = localStorage.getItem('acai_mix_data');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        if (data.profileData) setProfileData(data.profileData);
        if (data.layoutData) setLayoutData(data.layoutData);
        if (data.links) setLinks(data.links);
        if (data.pixInfo) setPixInfo(data.pixInfo);
        if (data.wifiInfo) setWifiInfo(data.wifiInfo);
        if (data.videoData) setVideoData(data.videoData);
        if (data.vitrineData) setVitrineData(data.vitrineData);
        if (data.slug) setSlug(data.slug);
      } catch (e) {
        console.error('Error loading saved data', e);
      }
    }
  }, []);

  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle');

  const saveAllData = async (message = 'Informações salvas!') => {
    setIsSaving(true);
    const dataToSave = {
      profileData,
      layoutData,
      links,
      pixInfo,
      wifiInfo,
      videoData,
      vitrineData,
      slug
    };
    localStorage.setItem('acai_mix_data', JSON.stringify(dataToSave));
    
    // Simulate network delay for animation
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSaving(false);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
    // alert(message); // Removed alert to use better UI feedback
  };

  const handleEditLink = (index: number) => {
    setEditingLinkIndex(index);
    setTempLink({ ...links[index] });
  };

  const handleAddNewLink = () => {
    const newLink: Link = { iconName: 'LinkIcon', label: 'Novo Botão', url: '', type: 'standard' };
    setLinks([...links, newLink]);
    setEditingLinkIndex(links.length);
    setTempLink(newLink);
  };

  const handleDeleteLink = (index: number) => {
    const newLinks = [...links];
    newLinks.splice(index, 1);
    setLinks(newLinks);
  };

  const handleMoveLink = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newLinks = [...links];
      [newLinks[index], newLinks[index - 1]] = [newLinks[index - 1], newLinks[index]];
      setLinks(newLinks);
    } else if (direction === 'down' && index < links.length - 1) {
      const newLinks = [...links];
      [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
      setLinks(newLinks);
    }
  };

  const handleSaveLink = () => {
    if (tempLink !== null && editingLinkIndex !== null) {
      const newLinks = [...links];
      
      // Update URL based on type
      let finalLink = { ...tempLink };
      if (finalLink.type === 'whatsapp' && finalLink.phone) {
        const cleanPhone = finalLink.phone.replace(/\D/g, '');
        const message = finalLink.message ? `?text=${encodeURIComponent(finalLink.message)}` : '';
        finalLink.url = `https://wa.me/${cleanPhone}${message}`;
        finalLink.iconName = 'MessageCircle';
      } else if (finalLink.type === 'wifi') {
        finalLink.iconName = 'Wifi';
      } else if (finalLink.type === 'pix') {
        finalLink.iconName = 'Phone';
      }

      newLinks[editingLinkIndex] = finalLink;
      setLinks(newLinks);
      setEditingLinkIndex(null);
      setTempLink(null);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData({ ...profileData, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLayoutData({ ...layoutData, background: { ...layoutData.background, image: reader.result as string } });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      const filesArray = Array.from(files);
      filesArray.forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === filesArray.length) {
            setVitrineData({ ...vitrineData, images: [...vitrineData.images, ...newImages].slice(0, 8) });
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSaveInfo = () => {
    saveAllData('Informações salvas com sucesso!');
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const editSections = [
    { 
      icon: <User size={20} />, 
      label: 'Informações',
      content: (
        <div className="space-y-6 pt-4">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <div className={`${sizeClasses[profileData.size as keyof typeof sizeClasses]} rounded-full border-2 border-brand-purple overflow-hidden transition-all duration-300`}>
                <img src={profileData.logo} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <input 
                type="file" 
                id="logo-upload" 
                className="hidden" 
                accept="image/*"
                onChange={handleLogoUpload}
              />
              <label 
                htmlFor="logo-upload"
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full"
              >
                <ImageIcon size={24} />
              </label>
            </div>
            <div className="flex gap-2">
              {['PEQUENO', 'MÉDIO', 'GRANDE'].map((s) => (
                <button
                  key={s}
                  onClick={() => setProfileData({ ...profileData, size: s })}
                  className={`px-4 py-1.5 rounded text-[10px] font-bold transition-colors ${
                    profileData.size === s ? 'bg-red-600 text-white' : 'bg-[#222] text-white/40'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase">Título</label>
              <input 
                type="text" 
                value={profileData.title}
                onChange={(e) => setProfileData({ ...profileData, title: e.target.value.replace('#', '') })}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase">Descrição (Opcional)</label>
              <textarea 
                value={profileData.description}
                onChange={(e) => setProfileData({ ...profileData, description: e.target.value.replace('#', '') })}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors h-24 resize-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setProfileData({ ...profileData, showSaveContact: !profileData.showSaveContact })}
                className={`w-10 h-5 rounded-full relative transition-colors ${profileData.showSaveContact ? 'bg-red-600' : 'bg-white/10'}`}
              >
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${profileData.showSaveContact ? 'left-6' : 'left-1'}`} />
              </button>
              <span className="text-xs text-white/60">Botão Salvar Contato</span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase">Nome do Contato</label>
              <input 
                type="text" 
                value={profileData.contactName}
                onChange={(e) => setProfileData({ ...profileData, contactName: e.target.value.replace('#', '') })}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase">Telefone</label>
              <input 
                type="text" 
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value.replace('#', '') })}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveInfo}
              disabled={isSaving}
              className={`w-full py-3 rounded-lg text-xs font-bold transition-all mt-4 flex items-center justify-center gap-2 ${
                saveStatus === 'success' ? 'bg-green-600' : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isSaving ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                />
              ) : saveStatus === 'success' ? (
                <>
                  <Star size={14} className="fill-white" />
                  SALVO!
                </>
              ) : (
                'SALVAR INFORMAÇÕES'
              )}
            </motion.button>
          </div>
        </div>
      )
    },
    { 
      icon: <ToggleLeft size={20} />, 
      label: 'Botões',
      content: (
        <div className="space-y-4 pt-4">
          <div className="bg-[#1a1a1a] p-4 rounded-2xl space-y-3 border border-white/5">
            {links.map((link, index) => (
              <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 p-2 rounded-lg text-white/60">
                    <IconRenderer name={link.iconName} size={16} />
                  </div>
                  <span className="text-sm font-medium text-white/80">{link.label}</span>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleMoveLink(index, 'up')}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button 
                    onClick={() => handleMoveLink(index, 'down')}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button 
                    onClick={() => handleEditLink(index)}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
                  >
                    <Pencil size={14} />
                  </button>
                  <button 
                    onClick={() => handleDeleteLink(index)}
                    className="p-1.5 hover:bg-red-600/20 rounded-lg transition-colors text-red-500/60 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}

            <button 
              onClick={handleAddNewLink}
              className="w-full border-2 border-dashed border-white/10 py-4 rounded-xl flex items-center justify-center gap-2 text-xs font-bold opacity-40 hover:opacity-100 hover:border-white/20 transition-all mt-2"
            >
              <X size={16} className="rotate-45" />
              Adicionar botão
            </button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => saveAllData('Botões salvos com sucesso!')}
            disabled={isSaving}
            style={getButtonStyle(layoutData)}
            className={getButtonClasses(layoutData, `w-full py-3 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              saveStatus === 'success' ? 'bg-green-600' : ''
            }`)}
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
              />
            ) : saveStatus === 'success' ? (
              <>
                <Star size={14} className="fill-white" />
                SALVO!
              </>
            ) : (
              'SALVAR BOTÕES'
            )}
          </motion.button>
        </div>
      )
    },
    { 
      icon: <Video size={20} />, 
      label: 'Vídeo',
      content: (
        <div className="space-y-6 pt-4">
          <div>
            <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Url do vídeo no youtube</label>
            <input 
              type="text" 
              placeholder="https://www.youtube.com/"
              value={videoData.url}
              onChange={(e) => setVideoData({ ...videoData, url: e.target.value.replace('#', '') })}
              className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Proporção do vídeo</label>
            <div className="relative">
              <select 
                value={videoData.aspectRatio}
                onChange={(e) => setVideoData({ ...videoData, aspectRatio: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none appearance-none cursor-pointer"
              >
                <option value="9:16">9:16 Vertical</option>
                <option value="16:9">16:9 Horizontal</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => saveAllData('Vídeo salvo com sucesso!')}
              disabled={isSaving}
              style={getButtonStyle(layoutData)}
              className={getButtonClasses(layoutData, `flex-1 py-3 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                saveStatus === 'success' ? 'bg-green-600' : ''
              }`)}
            >
              {isSaving ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                />
              ) : saveStatus === 'success' ? (
                <>
                  <Star size={14} className="fill-white" />
                  SALVO!
                </>
              ) : (
                'SALVAR VÍDEO'
              )}
            </motion.button>
            <button 
              onClick={() => {
                setVideoData({ ...videoData, url: '' });
                saveAllData('Vídeo removido!');
              }}
              style={getButtonStyle(layoutData)}
              className={getButtonClasses(layoutData, "flex-1 py-3 text-xs font-bold transition-colors")}
            >
              REMOVER VÍDEO
            </button>
          </div>
        </div>
      )
    },
    { 
      icon: <LayoutIcon size={20} />, 
      label: 'Vitrine',
      content: (
        <div className="space-y-4 pt-4">
          {!isAddingVitrine ? (
            <>
              {vitrineData.enabled ? (
                <div className="bg-brand-purple p-6 rounded-[32px] space-y-4 border border-white/5 shadow-2xl relative group">
                  <button 
                    onClick={() => setVitrineData({ ...vitrineData, enabled: false })}
                    className="absolute -top-2 -right-2 bg-red-600 rounded-full p-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <X size={14} />
                  </button>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold leading-tight">{vitrineData.title}</h3>
                      <p className="text-xs opacity-60">{vitrineData.subtitle}</p>
                    </div>
                    <button className="bg-brand-dark/40 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[10px] font-bold border border-white/5">
                      {vitrineData.buttonText}
                      <ArrowRight size={10} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 aspect-square">
                    {vitrineData.images.slice(0, 4).map((img, i) => (
                      <div key={i} className="bg-black/20 rounded-xl overflow-hidden border border-white/5">
                        <img src={img} alt={`Vitrine ${i}`} className="w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsAddingVitrine(true)}
                    style={getButtonStyle(layoutData)}
                    className={getButtonClasses(layoutData, "w-full py-2 text-[10px] font-bold transition-colors")}
                  >
                    EDITAR VITRINE
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    setVitrineData({ ...vitrineData, enabled: true });
                    setIsAddingVitrine(true);
                  }}
                  style={getButtonStyle(layoutData)}
                  className={getButtonClasses(layoutData, "w-full border-2 border-dashed border-white/10 py-8 flex flex-col items-center justify-center gap-3 text-xs font-bold opacity-40 hover:opacity-100 hover:border-white/20 transition-all")}
                >
                  <div className="bg-white/5 p-3 rounded-full">
                    <X size={24} className="rotate-45" />
                  </div>
                  Adicionar Vitrine
                </button>
              )}

              {vitrineData.enabled && (
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => saveAllData('Vitrine salva com sucesso!')}
                  disabled={isSaving}
                  style={getButtonStyle(layoutData)}
                  className={getButtonClasses(layoutData, `w-full py-3 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    saveStatus === 'success' ? 'bg-green-600' : ''
                  }`)}
                >
                  {isSaving ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                    />
                  ) : saveStatus === 'success' ? (
                    <>
                      <Star size={14} className="fill-white" />
                      SALVO!
                    </>
                  ) : (
                    'SALVAR VITRINE'
                  )}
                </motion.button>
              )}
            </>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Título *</label>
                <input 
                  type="text" 
                  placeholder="Ex.: Nossos Produtos"
                  value={vitrineData.title}
                  onChange={(e) => setVitrineData({ ...vitrineData, title: e.target.value.replace('#', '') })}
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Descrição (Opcional)</label>
                <textarea 
                  placeholder="Escreva uma descrição sobre sua vitrine"
                  value={vitrineData.subtitle}
                  onChange={(e) => setVitrineData({ ...vitrineData, subtitle: e.target.value.replace('#', '') })}
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Telefone Whatsapp *</label>
                <input 
                  type="text" 
                  placeholder="Ex.: 5587999999999"
                  value={vitrineData.whatsapp}
                  onChange={(e) => setVitrineData({ ...vitrineData, whatsapp: e.target.value.replace('#', '') })}
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Nome do Botão *</label>
                <input 
                  type="text" 
                  placeholder="Ex.: Fale conosco"
                  value={vitrineData.buttonText}
                  onChange={(e) => setVitrineData({ ...vitrineData, buttonText: e.target.value.replace('#', '') })}
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Proporção das Imagens</label>
                <div className="relative">
                  <select 
                    value={vitrineData.aspectRatio}
                    onChange={(e) => setVitrineData({ ...vitrineData, aspectRatio: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="1:1">1:1 Quadrada</option>
                    <option value="4:5">4:5 Vertical</option>
                    <option value="16:9">16:9 Horizontal</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Imagens *</label>
                
                {/* Previews */}
                {vitrineData.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {vitrineData.images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-white/5 border border-white/10 group">
                        <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <button 
                          onClick={() => {
                            const newImages = [...vitrineData.images];
                            newImages.splice(i, 1);
                            setVitrineData({ ...vitrineData, images: newImages });
                          }}
                          className="absolute top-1 right-1 bg-red-600 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col items-center gap-2 p-6 border-2 border-dashed border-white/5 rounded-xl bg-[#1a1a1a]/50">
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    id="vitrine-upload"
                    onChange={handleImageUpload}
                  />
                  <label 
                    htmlFor="vitrine-upload"
                    style={getButtonStyle(layoutData)}
                    className={getButtonClasses(layoutData, "px-6 py-2 text-[10px] font-bold uppercase transition-colors cursor-pointer")}
                  >
                    Escolher Imagens
                  </label>
                  <p className="text-[10px] text-white/40">Selecione até 8 imagens (JPG, PNG ou WEBP)</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsAddingVitrine(false);
                    saveAllData('Vitrine salva com sucesso!');
                  }}
                  disabled={isSaving}
                  className={`flex-1 py-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    saveStatus === 'success' ? 'bg-green-600' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {isSaving ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                    />
                  ) : saveStatus === 'success' ? (
                    <>
                      <Star size={14} className="fill-white" />
                      SALVO!
                    </>
                  ) : (
                    'SALVAR VITRINE'
                  )}
                </motion.button>
                <button 
                  onClick={() => setIsAddingVitrine(false)}
                  className="flex-1 bg-[#e0e0e0] text-black hover:bg-white py-3 rounded-lg text-xs font-bold transition-colors"
                >
                  CANCELAR
                </button>
              </div>
            </div>
          )}
        </div>
      )
    },
    { 
      icon: <LinkIcon size={20} />, 
      label: 'URL',
      content: (
        <div className="space-y-6 pt-4">
          <div>
            <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Url Personalizada</label>
            <div className="space-y-1">
              <p className="text-xs text-white/40">https://Mytag.com/</p>
              <input 
                type="text" 
                value={slug}
                onChange={(e) => setSlug(e.target.value.replace('#', ''))}
                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors font-medium"
              />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => saveAllData('Slug salvo com sucesso!')}
            disabled={isSaving}
            className={`px-8 py-3 rounded-lg text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
              saveStatus === 'success' ? 'bg-green-600' : 'bg-[#333] hover:bg-[#444] text-white/60'
            }`}
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
              />
            ) : saveStatus === 'success' ? (
              <>
                <Star size={14} className="fill-white" />
                SALVO!
              </>
            ) : (
              'SALVAR SLUG'
            )}
          </motion.button>
        </div>
      )
    },
    { 
      icon: <Palette size={20} />, 
      label: 'Layout',
      content: (
        <div className="space-y-8 pt-4 pb-20">
          {/* A. Fundo da Pagina */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">A. Fundo da Pagina</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Tipo do Background</label>
                <div className="relative">
                  <select 
                    value={layoutData.background.type}
                    onChange={(e) => setLayoutData({ ...layoutData, background: { ...layoutData.background, type: e.target.value } })}
                    className="w-full bg-[#1a1a1a] border border-red-600 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none appearance-none cursor-pointer"
                  >
                    <option>Imagem</option>
                    <option>Cor</option>
                    <option>Gradiente</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
                </div>
              </div>

              {layoutData.background.type === 'Cor' && (
                <ColorInput 
                  label="Cor" 
                  value={layoutData.background.color} 
                  onChange={(val) => setLayoutData({ ...layoutData, background: { ...layoutData.background, color: val } })} 
                />
              )}

              {layoutData.background.type === 'Gradiente' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <ColorInput 
                      label="Cor Inicial" 
                      value={layoutData.background.initialColor} 
                      onChange={(val) => setLayoutData({ ...layoutData, background: { ...layoutData.background, initialColor: val } })} 
                    />
                    <ColorInput 
                      label="Cor Final" 
                      value={layoutData.background.finalColor} 
                      onChange={(val) => setLayoutData({ ...layoutData, background: { ...layoutData.background, finalColor: val } })} 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Tipo de Gradiente</label>
                      <div className="relative">
                        <select 
                          value={layoutData.background.gradientType}
                          onChange={(e) => setLayoutData({ ...layoutData, background: { ...layoutData.background, gradientType: e.target.value } })}
                          className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none appearance-none cursor-pointer"
                        >
                          <option>Radial</option>
                          <option>Linear</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Ângulo</label>
                      <input 
                        type="number" 
                        value={layoutData.background.angle}
                        onChange={(e) => setLayoutData({ ...layoutData, background: { ...layoutData.background, angle: parseInt(e.target.value) } })}
                        className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {layoutData.background.type === 'Imagem' && (
                <div className="space-y-2">
                  <label className="hidden text-[8px] font-bold text-white/40 uppercase tracking-widest">Imagem de Fundo</label>
                  <div className="relative group aspect-[3/4] w-48 mx-auto border-2 border-dashed border-white/10 rounded-xl bg-[#1a1a1a]/50 overflow-hidden">
                    {layoutData.background.image ? (
                      <img src={layoutData.background.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ImageIcon size={24} className="text-white/20" />
                      </div>
                    )}
                    <input 
                      type="file" 
                      id="bg-upload" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleBgUpload}
                    />
                    <label 
                      htmlFor="bg-upload"
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ImageIcon size={24} />
                    </label>
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Desfoque / Blur</label>
                  <span className="bg-red-600 text-[10px] px-1.5 py-0.5 rounded font-bold">{layoutData.background.blur}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="20" 
                  value={layoutData.background.blur}
                  onChange={(e) => setLayoutData({ ...layoutData, background: { ...layoutData.background, blur: parseInt(e.target.value) } })}
                  className="w-full accent-red-600 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <ColorInput 
                label="Overlay / Filtro" 
                value={layoutData.background.overlay} 
                onChange={(val) => setLayoutData({ ...layoutData, background: { ...layoutData.background, overlay: val } })} 
              />
            </div>
          </div>

          {/* B. Caixa de conteúdo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">B. Caixa de conteúdo</h3>
            </div>
            
            <div className="space-y-4">
              <ColorInput 
                label="Cor do Bloco" 
                value={layoutData.contentBox.color} 
                onChange={(val) => setLayoutData({ ...layoutData, contentBox: { ...layoutData.contentBox, color: val } })} 
              />

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setLayoutData({ ...layoutData, contentBox: { ...layoutData.contentBox, shadow: !layoutData.contentBox.shadow } })}
                  className={`w-10 h-5 rounded-full relative transition-colors ${layoutData.contentBox.shadow ? 'bg-red-600' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${layoutData.contentBox.shadow ? 'right-1' : 'left-1'}`} />
                </button>
                <span className="text-[10px] text-white/60">Sombra</span>
              </div>

              <ColorInput 
                label="Cor da Sombra" 
                value={layoutData.contentBox.shadowColor} 
                onChange={(val) => setLayoutData({ ...layoutData, contentBox: { ...layoutData.contentBox, shadowColor: val } })} 
              />

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Blur da Sombra</label>
                  <span className="bg-red-600 text-[10px] px-1.5 py-0.5 rounded font-bold">{layoutData.contentBox.shadowBlur}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50" 
                  value={layoutData.contentBox.shadowBlur}
                  onChange={(e) => setLayoutData({ ...layoutData, contentBox: { ...layoutData.contentBox, shadowBlur: parseInt(e.target.value) } })}
                  className="w-full accent-red-600 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* C. Cor da vitrine */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">C. Cor da vitrine</h3>
            </div>
            <ColorInput 
              label="Cor" 
              value={layoutData.vitrine.color} 
              onChange={(val) => setLayoutData({ ...layoutData, vitrine: { ...layoutData.vitrine, color: val } })} 
            />
          </div>

          {/* D. Configurações de Textos */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">D. Configurações de Textos</h3>
            </div>
            <div className="space-y-4">
              <ColorInput 
                label="Cor do Título" 
                value={layoutData.text.title} 
                onChange={(val) => setLayoutData({ ...layoutData, text: { ...layoutData.text, title: val } })} 
              />
              <ColorInput 
                label="Cor da Descrição" 
                value={layoutData.text.description} 
                onChange={(val) => setLayoutData({ ...layoutData, text: { ...layoutData.text, description: val } })} 
              />
            </div>
          </div>

          {/* E. Borda da logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">E. Borda da logo</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setLayoutData({ ...layoutData, logoBorder: { ...layoutData.logoBorder, enabled: !layoutData.logoBorder.enabled } })}
                  className={`w-10 h-5 rounded-full relative transition-colors ${layoutData.logoBorder.enabled ? 'bg-red-600' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${layoutData.logoBorder.enabled ? 'right-1' : 'left-1'}`} />
                </button>
                <span className="text-[10px] text-white/60">Borda na logo</span>
              </div>
              <ColorInput 
                label="Cor da Borda" 
                value={layoutData.logoBorder.color} 
                onChange={(val) => setLayoutData({ ...layoutData, logoBorder: { ...layoutData.logoBorder, color: val } })} 
              />
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Espessura (PX)</label>
                  <span className="bg-red-600 text-[10px] px-1.5 py-0.5 rounded font-bold">{layoutData.logoBorder.width}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={layoutData.logoBorder.width}
                  onChange={(e) => setLayoutData({ ...layoutData, logoBorder: { ...layoutData.logoBorder, width: parseInt(e.target.value) } })}
                  className="w-full accent-red-600 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* F. Configurações dos Botões */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">F. Configurações dos Botões</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Tipo do Background</label>
                <div className="relative">
                  <select 
                    value={layoutData.buttons.type}
                    onChange={(e) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, type: e.target.value } })}
                    className="w-full bg-[#1a1a1a] border border-red-600/50 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none appearance-none cursor-pointer"
                  >
                    <option>Solido</option>
                    <option>Gradiente</option>
                    <option>Transparente</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
                </div>
              </div>

              {(layoutData.buttons.type === 'Solido' || layoutData.buttons.type === 'Cor') ? (
                <ColorInput 
                  label="Cor" 
                  value={layoutData.buttons.color} 
                  onChange={(val) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, color: val } })} 
                />
              ) : layoutData.buttons.type === 'Gradiente' ? (
                <>
                  <div className="space-y-4">
                    <ColorInput 
                      label="Cor Inicial" 
                      value={layoutData.buttons.initialColor} 
                      onChange={(val) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, initialColor: val } })} 
                    />
                    <ColorInput 
                      label="Cor Final" 
                      value={layoutData.buttons.finalColor} 
                      onChange={(val) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, finalColor: val } })} 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Tipo de Gradiente</label>
                      <div className="relative">
                        <select 
                          value={layoutData.buttons.gradientType}
                          onChange={(e) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, gradientType: e.target.value } })}
                          className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none appearance-none cursor-pointer"
                        >
                          <option>Radial</option>
                          <option>Linear</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
                      </div>
                    </div>
                    {layoutData.buttons.gradientType === 'Linear' && (
                      <div>
                        <label className="block text-[8px] font-bold text-white/40 mb-1 uppercase tracking-widest">Ângulo</label>
                        <input 
                          type="number" 
                          value={layoutData.buttons.angle}
                          onChange={(e) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, angle: parseInt(e.target.value) } })}
                          className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg px-3 py-2.5 text-[10px] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                </>
              ) : null}

              <ColorInput 
                label="Texto dos Botões" 
                value={layoutData.buttons.textColor} 
                onChange={(val) => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, textColor: val } })} 
              />
            </div>
          </div>

          {/* G. Modelo dos botões */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-red-600" />
              <h3 className="text-[10px] font-bold uppercase tracking-wider">G. Modelo dos botões</h3>
            </div>
            
            <div className="space-y-3">
              {[1, 2, 3, 4].map((num) => (
                <button 
                  key={num}
                  onClick={() => setLayoutData({ ...layoutData, buttons: { ...layoutData.buttons, model: `modelo${num}` } })}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-center gap-3 ${layoutData.buttons.model === `modelo${num}` ? 'border-red-600 bg-red-600/5' : 'border-white/5 bg-black/20'}`}
                >
                  <div className="w-full bg-white text-black py-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2 uppercase">
                    <LinkIcon size={12} />
                    Modelo {num}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => saveAllData('Layout salvo com sucesso!')}
            disabled={isSaving}
            style={saveStatus === 'success' ? { backgroundColor: '#16a34a' } : getButtonStyle(layoutData)}
            className={getButtonClasses(layoutData, `w-full py-4 text-xs font-bold transition-all mt-8 flex items-center justify-center gap-2 ${
              saveStatus === 'success' ? '' : 'hover:opacity-90'
            }`)}
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
              />
            ) : saveStatus === 'success' ? (
              <>
                <Star size={14} className="fill-white" />
                PROJETO SALVO!
              </>
            ) : (
              'SALVAR LAYOUT'
            )}
          </motion.button>
        </div>
      )
    },
  ];


  const menuItems = [
    { icon: <User size={24} />, label: 'Editar Perfil', action: () => { setView('edit'); setIsMenuOpen(false); } },
    { icon: <Lock size={24} />, label: 'Alterar Senha', action: () => { setIsPasswordModalOpen(true); setIsMenuOpen(false); } },
    { icon: <Headphones size={24} />, label: 'Suporte', action: () => setIsMenuOpen(false) },
    { icon: <LogOut size={24} />, label: 'Sair', action: () => setIsMenuOpen(false), color: 'text-red-500' },
  ];

  if (view === 'edit') {
    return (
      <div className="h-screen bg-[#0a0a0a] text-white font-sans flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-[400px] border-r border-white/5 flex flex-col h-full bg-[#0a0a0a] z-50">
          <header className="p-6 border-b border-white/5 flex justify-between items-center">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <div className="bg-white text-black font-black px-2 py-1 rounded text-xs uppercase">MY</div>
                <span className="font-bold tracking-tighter uppercase">TAG</span>
              </div>
              <span className="text-[10px] text-white/40 font-mono mt-1">Mytag.com/{slug}</span>
            </div>
            <button 
              onClick={() => setView('bio')} 
              style={getButtonStyle(layoutData)}
              className={getButtonClasses(layoutData, "px-4 py-2 text-xs font-bold transition-colors flex items-center gap-2")}
            >
              <ArrowRight size={14} className="rotate-180" />
              VER BIO
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            <h2 className="text-2xl font-bold mb-6">Editar Perfil</h2>
            
            <div className="space-y-3">
              {editSections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[#141414] border border-white/5 rounded-xl"
                >
                  <button 
                    onClick={() => setExpandedSection(expandedSection === section.label ? null : section.label)}
                    className="w-full p-5 flex items-center justify-between hover:bg-[#1a1a1a] transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`transition-colors ${expandedSection === section.label ? 'text-white' : 'text-white/40 group-hover:text-white'}`}>
                        {section.icon}
                      </div>
                      <span className={`font-medium transition-colors ${expandedSection === section.label ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                        {section.label}
                      </span>
                    </div>
                    <ChevronDown 
                      size={20} 
                      className={`transition-all ${expandedSection === section.label ? 'rotate-180 text-white' : 'text-white/20 group-hover:text-white'}`} 
                    />
                  </button>
                  
                  <AnimatePresence>
                    {expandedSection === section.label && section.content && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-6 border-t border-white/5 relative"
                        style={{ overflow: 'visible' }}
                      >
                        {section.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-[#050505] flex items-center justify-center p-8 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <div className="relative">
            {/* Phone Frame */}
            <div className="w-[320px] h-[640px] bg-[#1a1a1a] rounded-[3rem] border-[12px] border-[#222] shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#222] rounded-b-2xl z-50" />
              
              {/* Content */}
              <div className="flex-1 overflow-hidden">
                <BioView 
                  layoutData={layoutData}
                  profileData={profileData}
                  links={links}
                  pixInfo={pixInfo}
                  wifiInfo={wifiInfo}
                  videoData={videoData}
                  vitrineData={vitrineData}
                  isPreview={true}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  copiedText={copiedText}
                  handleCopy={handleCopy}
                  onEditLink={handleEditLink}
                  onDeleteLink={handleDeleteLink}
                  onMoveLink={handleMoveLink}
                />
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -right-12 top-12 bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-[10px] shadow-xl rotate-12 animate-bounce">
              LIVE PREVIEW
            </div>
          </div>
        </div>

        {/* Button Edit Modal */}
        <AnimatePresence>
          {editingLinkIndex !== null && tempLink && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#141414] border border-white/10 rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl"
              >
                <div className="p-8 space-y-8">
                  <h3 className="text-xl font-bold text-center">Botões</h3>

                  {/* Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'standard', label: 'Padrão', icon: <LinkIcon size={16} /> },
                      { id: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle size={16} /> },
                      { id: 'wifi', label: 'Wi-Fi / PIX', icon: <Wifi size={16} /> }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setTempLink({ ...tempLink, type: tab.id as any })}
                        className={`flex flex-col items-center gap-2 py-3 rounded-xl border-2 transition-all ${
                          tempLink.type === tab.id || (tempLink.type === 'pix' && tab.id === 'wifi')
                            ? 'border-red-600 bg-red-600/5 text-red-500' 
                            : 'border-white/5 bg-white/5 text-white/40 hover:text-white/60'
                        }`}
                      >
                        {tab.icon}
                        <span className="text-[10px] font-bold uppercase">{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-6">
                    {/* Common Name Field */}
                    <div>
                      <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Nome do Botão (Opcional)</label>
                      <input 
                        type="text" 
                        value={tempLink.label}
                        onChange={(e) => setTempLink({ ...tempLink, label: e.target.value.replace('#', '') })}
                        className="w-full bg-[#1a1a1a] border border-white/5 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-600 transition-colors"
                        placeholder="Ex: WhatsApp"
                      />
                    </div>

                    {tempLink.type === 'standard' && (
                      <div>
                        <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">URL / Link *</label>
                        <input 
                          type="text" 
                          value={tempLink.url}
                          onChange={(e) => setTempLink({ ...tempLink, url: e.target.value.replace('#', '') })}
                          className="w-full bg-[#1a1a1a] border border-white/5 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-600 transition-colors"
                          placeholder="https://..."
                        />
                      </div>
                    )}

                    {tempLink.type === 'whatsapp' && (
                      <>
                        <div>
                          <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Telefone (Com DDD) *</label>
                          <input 
                            type="text" 
                            value={tempLink.phone || ''}
                            onChange={(e) => setTempLink({ ...tempLink, phone: e.target.value.replace('#', '') })}
                            className="w-full bg-[#1a1a1a] border border-white/5 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-600 transition-colors"
                            placeholder="88994848388"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-white/40 mb-2 uppercase tracking-wider">Mensagem (Opcional)</label>
                          <input 
                            type="text" 
                            value={tempLink.message || ''}
                            onChange={(e) => setTempLink({ ...tempLink, message: e.target.value.replace('#', '') })}
                            className="w-full bg-[#1a1a1a] border border-white/5 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-600 transition-colors"
                            placeholder="Ex.: Olá, vim do seu perfil!"
                          />
                        </div>
                      </>
                    )}

                    {(tempLink.type === 'wifi' || tempLink.type === 'pix') && (
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => setTempLink({ ...tempLink, type: 'wifi' })}
                          className={`py-3 rounded-xl border-2 text-[10px] font-bold uppercase transition-all ${tempLink.type === 'wifi' ? 'border-red-600 bg-red-600/5 text-red-500' : 'border-white/5 bg-white/5 text-white/40'}`}
                        >
                          WiFi
                        </button>
                        <button 
                          onClick={() => setTempLink({ ...tempLink, type: 'pix' })}
                          className={`py-3 rounded-xl border-2 text-[10px] font-bold uppercase transition-all ${tempLink.type === 'pix' ? 'border-red-600 bg-red-600/5 text-red-500' : 'border-white/5 bg-white/5 text-white/40'}`}
                        >
                          PIX
                        </button>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setTempLink({ ...tempLink, highlight: !tempLink.highlight })}
                        className={`w-10 h-5 rounded-full relative transition-colors ${tempLink.highlight ? 'bg-red-600' : 'bg-white/10'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${tempLink.highlight ? 'left-6' : 'left-1'}`} />
                      </button>
                      <span className="text-xs text-white/60">Destacar botão</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button 
                      onClick={handleSaveLink}
                      style={getButtonStyle(layoutData)}
                      className={getButtonClasses(layoutData, "py-4 text-xs font-bold uppercase transition-colors hover:opacity-90")}
                    >
                      Salvar Botão
                    </button>
                    <button 
                      onClick={() => {
                        setEditingLinkIndex(null);
                        setTempLink(null);
                      }}
                      className="bg-white text-black hover:bg-gray-200 py-4 rounded-xl text-xs font-bold uppercase transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <BioView 
        layoutData={layoutData}
        profileData={profileData}
        links={links}
        pixInfo={pixInfo}
        wifiInfo={wifiInfo}
        videoData={videoData}
        vitrineData={vitrineData}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        copiedText={copiedText}
        handleCopy={handleCopy}
      />
      
      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-[#121212] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-bold">Menu</h2>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {menuItems.map((item, index) => (
                <button 
                  key={index}
                  onClick={item.action}
                  className={`flex items-center gap-4 text-xl font-medium hover:translate-x-2 transition-transform text-left ${item.color || 'text-white'}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Password Modal */}
      <AnimatePresence>
        {isPasswordModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setIsPasswordModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0f0f0f] border border-white/5 w-full max-w-md rounded-3xl p-8 flex flex-col gap-8 shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-center">Alterar Senha</h2>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest">Senha Atual</label>
                  <input 
                    type="password" 
                    className="w-full bg-[#141414] border border-white/5 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest">Nova Senha</label>
                  <input 
                    type="password" 
                    className="w-full bg-[#141414] border border-white/5 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest">Confirmar Senha</label>
                  <input 
                    type="password" 
                    className="w-full bg-[#141414] border border-white/5 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>
              </div>

              <div className="flex justify-center mt-4">
                <button 
                  onClick={() => setIsPasswordModalOpen(false)}
                  style={getButtonStyle(layoutData)}
                  className={getButtonClasses(layoutData, "px-12 py-4 text-xs font-bold uppercase transition-colors shadow-lg shadow-black/20 hover:opacity-90")}
                >
                  Alterar Senha
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Listing, ChatMessage, ChatAttachment } from '../types';
import {
  X,
  Send,
  MapPin,
  ShieldCheck,
  CheckCheck,
  Camera,
  Image as ImageIcon,
  FileText,
  Paperclip,
  Sparkles,
  RefreshCw,
  Maximize2,
  Download,
  Trash2,
  File,
  ChevronDown,
  Plus,
  Check,
} from 'lucide-react';

interface LiveChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing | null;
  currentUserName: string;
}

export const LiveChatDrawer: React.FC<LiveChatDrawerProps> = ({
  isOpen,
  onClose,
  listing,
  currentUserName,
}) => {
  if (!isOpen || !listing) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [isAttachmentMenuOpen, setIsAttachmentMenuOpen] = useState(false);

  // Live Camera Viewfinder Modal State
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraFacingMode, setCameraFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isFlashActive, setIsFlashActive] = useState(false);

  // Lightbox modal for viewing attached images in full screen
  const [activeLightboxImg, setActiveLightboxImg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const attachmentMenuRef = useRef<HTMLDivElement>(null);

  // Close attachment dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        attachmentMenuRef.current &&
        !attachmentMenuRef.current.contains(e.target as Node)
      ) {
        setIsAttachmentMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Initialize messages whenever listing changes
  useEffect(() => {
    if (!listing) return;

    const isRecruit = listing.category === 're-cruit';
    const isRead = listing.category === 're-ad';

    const initialMsgs: ChatMessage[] = [];

    // Auto-generated icebreaker
    if (isRecruit) {
      initialMsgs.push({
        id: 'msg-icebreaker',
        senderId: 'current-user',
        senderName: currentUserName,
        text: `Hey! I saw your post looking for a teammate for ${listing.title} and I'd love to join your team!`,
        timestamp: 'Just now',
        isCurrentUser: true,
      });
    } else if (isRead && listing.price === 0) {
      initialMsgs.push({
        id: 'msg-notes',
        senderId: 'current-user',
        senderName: currentUserName,
        text: `Hi ${listing.seller.name}, could you share access to the study notes PDF for ${listing.title}? Thanks a lot for helping campus batchmates!`,
        timestamp: 'Just now',
        isCurrentUser: true,
      });
    } else {
      initialMsgs.push({
        id: 'msg-item',
        senderId: 'current-user',
        senderName: currentUserName,
        text: `Hi ${listing.seller.name}, is "${listing.title}" still available to pick up at ${listing.landmark}?`,
        timestamp: 'Just now',
        isCurrentUser: true,
      });
    }

    setMessages(initialMsgs);

    // Simulate seller greeting reply
    const timer = setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `reply-${Date.now()}`,
            senderId: 'seller',
            senderName: listing.seller.name,
            text: isRecruit
              ? `Hey ${currentUserName}! That's awesome. We are looking for people who can help with ${
                  listing.skillsLookingFor?.[0] || 'our project'
                }. Feel free to attach your GitHub or resume file here! Are you free to sync at ${listing.landmark}?`
              : `Hey! Yes, it's available. I'm usually near ${listing.landmark} during lunch break (around 1:15 PM) or after 4:30 PM. Feel free to send a photo of what you need or ask for more details!`,
            timestamp: 'Just now',
            isCurrentUser: false,
          },
        ]);
      }, 1200);
    }, 800);

    return () => clearTimeout(timer);
  }, [listing?.id, currentUserName]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, attachments]);

  // Handle Camera Stream Lifecycle
  useEffect(() => {
    if (!isCameraActive) {
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
        setCameraStream(null);
      }
      return;
    }

    let isCancelled = false;

    const startCamera = async () => {
      try {
        setCameraError(null);
        if (cameraStream) {
          cameraStream.getTracks().forEach((track) => track.stop());
        }

        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: cameraFacingMode,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        if (!isCancelled) {
          setCameraStream(stream);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }
      } catch (err: any) {
        console.error('Camera access error:', err);
        if (!isCancelled) {
          setCameraError(
            'Unable to access camera. You can still upload photos from your device library or use the quick sample photos below.'
          );
        }
      }
    };

    startCamera();

    return () => {
      isCancelled = true;
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isCameraActive, cameraFacingMode]);

  // Capture Snapshot from Camera Feed
  const handleCaptureSnapshot = () => {
    setIsFlashActive(true);
    setTimeout(() => setIsFlashActive(false), 200);

    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

        const newAttachment: ChatAttachment = {
          id: `camera-${Date.now()}`,
          type: 'image',
          name: `Campus_Snapshot_${new Date().toLocaleTimeString().replace(/:/g, '-')}.jpg`,
          url: dataUrl,
          size: '640 KB',
          mimeType: 'image/jpeg',
        };

        setAttachments((prev) => [...prev, newAttachment]);
        setIsCameraActive(false);
        setIsAttachmentMenuOpen(false);
      }
    }
  };

  // Switch between front / back camera
  const handleToggleFacingMode = () => {
    setCameraFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  // Handle local file uploads (Images & Docs)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'file') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      const fileSizeFormatted =
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.round(file.size / 1024)} KB`;

      reader.onload = (event) => {
        const resultUrl = event.target?.result as string;
        const newAttachment: ChatAttachment = {
          id: `att-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          type,
          name: file.name,
          url: resultUrl,
          size: fileSizeFormatted,
          mimeType: file.type,
        };
        setAttachments((prev) => [...prev, newAttachment]);
      };

      if (type === 'image') {
        reader.readAsDataURL(file);
      } else {
        // Read file as data URL so it can be previewed/downloaded
        reader.readAsDataURL(file);
      }
    });

    setIsAttachmentMenuOpen(false);
    // Reset file input value so same file can be re-uploaded if needed
    e.target.value = '';
  };

  // Add preset campus attachment sample
  const handleAddSampleAttachment = (sampleType: 'condition_pic' | 'notes_pdf' | 'qr_pass') => {
    let newAtt: ChatAttachment;

    if (sampleType === 'condition_pic') {
      newAtt = {
        id: `sample-${Date.now()}`,
        type: 'image',
        name: 'Item_Front_Back_Condition.jpg',
        url: listing.image || 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&auto=format&fit=crop&q=80',
        size: '1.4 MB',
        mimeType: 'image/jpeg',
      };
    } else if (sampleType === 'notes_pdf') {
      newAtt = {
        id: `sample-${Date.now()}`,
        type: 'file',
        name: `${listing.title.replace(/[^a-zA-Z0-9]/g, '_')}_Unit1_2_Notes.pdf`,
        url: '#',
        size: '3.8 MB',
        mimeType: 'application/pdf',
      };
    } else {
      newAtt = {
        id: `sample-${Date.now()}`,
        type: 'image',
        name: 'Milan_Verified_Entry_Pass_QR.png',
        url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&auto=format&fit=crop&q=80',
        size: '890 KB',
        mimeType: 'image/png',
      };
    }

    setAttachments((prev) => [...prev, newAtt]);
    setIsAttachmentMenuOpen(false);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend !== undefined ? textToSend : inputText;
    if (!text.trim() && attachments.length === 0) return;

    const currentAttachments = [...attachments];

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'current-user',
      senderName: currentUserName,
      text: text.trim(),
      timestamp: 'Just now',
      isCurrentUser: true,
      attachments: currentAttachments.length > 0 ? currentAttachments : undefined,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setAttachments([]);
    setIsAttachmentMenuOpen(false);

    // Simulate realistic seller reply based on attachment presence
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = `Sounds great! Let's meet up at ${listing.landmark}. See you there! 👍`;

      if (currentAttachments.some((a) => a.type === 'image')) {
        replyText = `Thanks for sending the photo! That looks spotless and verified. I'll bring the original case as well when we meet at ${listing.landmark}!`;
      } else if (currentAttachments.some((a) => a.type === 'file')) {
        replyText = `Received the file attachment! Perfect, this is super helpful. I'll review it and confirm before our meetup at ${listing.landmark}.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          senderId: 'seller',
          senderName: listing.seller.name,
          text: replyText,
          timestamp: 'Just now',
          isCurrentUser: false,
        },
      ]);
    }, 1400);
  };

  const quickChips = [
    `Can we meet at ${listing.landmark}?`,
    `Are you free today at 4:30 PM?`,
    listing.category === 're-cruit'
      ? `I'm proficient in ${listing.skillsLookingFor?.[0] || 'the required skills'}!`
      : `Is the price slightly negotiable?`,
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-lg h-full bg-[#061224] border-l border-sky-800/80 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Hidden File & Image Input Elements */}
        <input
          type="file"
          ref={imageInputRef}
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFileUpload(e, 'image')}
        />
        <input
          type="file"
          ref={fileInputRef}
          accept=".pdf,.doc,.docx,.txt,.zip,.ppt,.pptx"
          multiple
          className="hidden"
          onChange={(e) => handleFileUpload(e, 'file')}
        />

        {/* Drawer Header */}
        <div className="px-5 py-3.5 border-b border-sky-900/60 bg-gradient-to-r from-sky-950/80 via-[#061224] to-indigo-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={listing.seller.avatar}
                alt={listing.seller.name}
                className="w-10 h-10 rounded-xl bg-sky-950 border border-sky-600/50 object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-[#061224] rounded-full"></span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white leading-tight">
                  {listing.seller.name}
                </h3>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {listing.seller.karmaScore} pts
                </span>
              </div>
              <p className="text-[11px] text-sky-400/80 font-medium">
                {listing.seller.department}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-sky-400 hover:text-white hover:bg-sky-900/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Listing Context Banner */}
        <div className="p-3 bg-[#08152e] border-b border-sky-900/50 flex items-center gap-3">
          <img
            src={listing.image}
            alt={listing.title}
            className="w-12 h-12 rounded-lg object-cover bg-slate-900 flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-white truncate">
              {listing.title}
            </h4>
            <div className="flex items-center gap-2 text-[11px] text-sky-300/80 mt-0.5">
              <span className="font-extrabold text-sky-200">
                {listing.price === 0 ? 'FREE' : `₹${listing.price}`}
              </span>
              <span>•</span>
              <span className="flex items-center gap-0.5 text-sky-400">
                <MapPin className="w-3 h-3" />
                {listing.landmark}
              </span>
            </div>
          </div>
        </div>

        {/* Safe Campus Meetup Tip */}
        <div className="px-4 py-1.5 bg-emerald-950/30 border-b border-emerald-900/30 flex items-center gap-2 text-[11px] text-emerald-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span>Recommended safe handoff spot: <strong>{listing.landmark}</strong></span>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 scrollbar-thin scrollbar-thumb-sky-800">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.isCurrentUser ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-md space-y-2 ${
                  msg.isCurrentUser
                    ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-br-none'
                    : 'bg-[#0a1b38] border border-sky-800/60 text-sky-100 rounded-bl-none'
                }`}
              >
                {/* Text body if available */}
                {msg.text && <p>{msg.text}</p>}

                {/* Attachments rendering */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {msg.attachments.map((att) => (
                      <div key={att.id}>
                        {att.type === 'image' ? (
                          <div className="relative group rounded-xl overflow-hidden border border-white/20 bg-black/40">
                            <img
                              src={att.url}
                              alt={att.name}
                              className="w-full max-h-48 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setActiveLightboxImg(att.url)}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2">
                              <span className="text-[10px] text-white/90 truncate font-medium max-w-[180px]">
                                {att.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveLightboxImg(att.url)}
                                className="p-1 rounded-lg bg-white/20 text-white hover:bg-white/40"
                                title="Expand image"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Document / File card */
                          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-sky-950/70 border border-sky-600/40 text-left">
                            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-cyan-300 flex-shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-white truncate">
                                {att.name}
                              </p>
                              <p className="text-[10px] text-sky-300/80">
                                {att.size || 'Document'} • Verified Campus File
                              </p>
                            </div>
                            {att.url && att.url !== '#' && (
                              <a
                                href={att.url}
                                download={att.name}
                                className="p-1.5 text-sky-300 hover:text-white rounded-lg hover:bg-sky-800/50"
                                title="Download File"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 mt-1 text-[10px] text-sky-500/70 px-1">
                <span>{msg.timestamp}</span>
                {msg.isCurrentUser && <CheckCheck className="w-3 h-3 text-sky-400" />}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-1.5 bg-[#0a1b38] border border-sky-800/60 text-sky-300 px-3 py-2 rounded-2xl rounded-bl-none w-fit text-xs">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[10px] ml-1 text-sky-400/80">{listing.seller.name} is typing...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggested Reply Chips */}
        <div className="px-4 py-2 bg-[#050e1d] border-t border-sky-900/40 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {quickChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="text-[11px] font-medium bg-[#081730] hover:bg-sky-900/50 text-sky-300 hover:text-white px-2.5 py-1 rounded-full border border-sky-800/60 whitespace-nowrap transition-colors flex-shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Staging Attachment Tray (Gemini-Style Above Input) */}
        {attachments.length > 0 && (
          <div className="px-3 pt-2.5 pb-1 bg-[#061224] border-t border-sky-800/60 flex items-center gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-sky-800">
            {attachments.map((att) => (
              <div
                key={att.id}
                className="relative flex items-center gap-2 bg-[#0a1f42] border border-cyan-400/60 rounded-xl p-1.5 pr-2 flex-shrink-0 shadow-md animate-in zoom-in-95 duration-150"
              >
                {att.type === 'image' ? (
                  <img
                    src={att.url}
                    alt={att.name}
                    className="w-8 h-8 rounded-lg object-cover bg-black"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-cyan-300">
                    <FileText className="w-4 h-4" />
                  </div>
                )}
                <div className="max-w-[120px]">
                  <p className="text-[11px] font-bold text-white truncate">{att.name}</p>
                  <p className="text-[9px] text-cyan-300 font-semibold">{att.size || 'Attachment'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveAttachment(att.id)}
                  className="p-1 rounded-full hover:bg-rose-500/30 text-sky-300 hover:text-rose-300 transition-colors"
                  title="Remove attachment"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Gemini-Style Message Input & Attachment Action Bar */}
        <div className="p-3 border-t border-sky-900/60 bg-[#061224] relative">
          {/* Gemini-Style Multimedia Attachment Popover Menu */}
          {isAttachmentMenuOpen && (
            <div
              ref={attachmentMenuRef}
              className="absolute bottom-16 left-3 w-72 bg-[#091b38] border-2 border-sky-600/80 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1"
            >
              <div className="px-2.5 py-1 text-[11px] font-black text-cyan-300 uppercase tracking-wider border-b border-sky-800/80 mb-1 flex items-center justify-between">
                <span>Add Attachments</span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </div>

              {/* 1. Camera Snapshot */}
              <button
                type="button"
                onClick={() => {
                  setIsAttachmentMenuOpen(false);
                  setIsCameraActive(true);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-sky-100 hover:text-white rounded-xl hover:bg-sky-800/60 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 flex-shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <p className="leading-tight">Take Photo / Camera</p>
                  <p className="text-[10px] text-sky-300/70 font-normal">Live item or note snapshot</p>
                </div>
              </button>

              {/* 2. Photo / Image Library */}
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-sky-100 hover:text-white rounded-xl hover:bg-sky-800/60 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-400/20 border border-sky-400/40 flex items-center justify-center text-sky-300 flex-shrink-0">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="leading-tight">Upload Image / Gallery</p>
                  <p className="text-[10px] text-sky-300/70 font-normal">JPG, PNG, WEBP screenshots</p>
                </div>
              </button>

              {/* 3. Document / PDF Files */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-sky-100 hover:text-white rounded-xl hover:bg-sky-800/60 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-400/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300 flex-shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="leading-tight">Attach PDF / Document</p>
                  <p className="text-[10px] text-sky-300/70 font-normal">Lab manuals, syllabus, notes</p>
                </div>
              </button>

              {/* Quick Preset Samples for Testing */}
              <div className="pt-1 border-t border-sky-800/80">
                <p className="px-2.5 py-0.5 text-[10px] font-bold text-sky-400 uppercase">
                  Quick Campus Samples
                </p>
                <div className="grid grid-cols-2 gap-1 mt-1">
                  <button
                    type="button"
                    onClick={() => handleAddSampleAttachment('condition_pic')}
                    className="p-1.5 rounded-lg bg-sky-950/80 hover:bg-sky-900 border border-sky-800 text-[10px] font-bold text-sky-200 text-left transition-colors truncate"
                  >
                    📸 Item Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddSampleAttachment('notes_pdf')}
                    className="p-1.5 rounded-lg bg-sky-950/80 hover:bg-sky-900 border border-sky-800 text-[10px] font-bold text-sky-200 text-left transition-colors truncate"
                  >
                    📑 Notes PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-1.5 bg-[#08152e] border-2 border-sky-700/80 rounded-2xl p-1.5 pl-2 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/30"
          >
            {/* Gemini-Style Plus / Attachment Trigger Button */}
            <button
              type="button"
              onClick={() => setIsAttachmentMenuOpen(!isAttachmentMenuOpen)}
              className={`p-2 rounded-xl text-sky-300 hover:text-white transition-all flex-shrink-0 ${
                isAttachmentMenuOpen || attachments.length > 0
                  ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/60 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                  : 'hover:bg-sky-800/50'
              }`}
              title="Add Image, Camera photo, or Document file (Gemini style)"
            >
              <Plus className={`w-4 h-4 transition-transform ${isAttachmentMenuOpen ? 'rotate-45' : ''}`} />
            </button>

            {/* Direct Quick Camera Action Icon */}
            <button
              type="button"
              onClick={() => setIsCameraActive(true)}
              className="p-2 rounded-xl text-sky-300 hover:text-cyan-300 hover:bg-sky-800/50 transition-colors flex-shrink-0"
              title="Take photo with camera"
            >
              <Camera className="w-4 h-4" />
            </button>

            {/* Direct Quick Image File Icon */}
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="p-2 rounded-xl text-sky-300 hover:text-cyan-300 hover:bg-sky-800/50 transition-colors flex-shrink-0 hidden sm:block"
              title="Upload photo from device"
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            {/* Direct Quick Document File Icon */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-xl text-sky-300 hover:text-cyan-300 hover:bg-sky-800/50 transition-colors flex-shrink-0 hidden sm:block"
              title="Upload PDF or notes file"
            >
              <FileText className="w-4 h-4" />
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Message ${listing.seller.name} or attach files...`}
              className="flex-1 bg-transparent text-xs text-white placeholder-sky-400/60 px-1 py-1 focus:outline-none min-w-0 font-medium"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputText.trim() && attachments.length === 0}
              className={`p-2 sm:px-3 rounded-xl text-white font-bold transition-all flex-shrink-0 flex items-center gap-1 ${
                inputText.trim() || attachments.length > 0
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-md shadow-sky-500/30 active:scale-95'
                  : 'bg-sky-950 text-sky-600 cursor-not-allowed opacity-60'
              }`}
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-bold">Send</span>
            </button>
          </form>
        </div>
      </div>

      {/* LIVE CAMERA CAPTURE VIEWFINDER MODAL */}
      {isCameraActive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-[#08152e] border-2 border-cyan-400 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.5)]">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-cyan-950 via-[#0a1e42] to-sky-950 border-b border-cyan-500/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-cyan-300">
                <Camera className="w-5 h-5 animate-pulse" />
                <h3 className="text-sm font-bold text-white">Campus Camera Viewfinder</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCameraActive(false)}
                className="p-1.5 rounded-xl text-sky-300 hover:text-white hover:bg-sky-900/50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Feed / Fallback */}
            <div className="relative bg-black aspect-video sm:aspect-square flex items-center justify-center overflow-hidden">
              {isFlashActive && (
                <div className="absolute inset-0 bg-white z-20 transition-opacity duration-150"></div>
              )}

              {cameraError ? (
                <div className="p-6 text-center text-sky-300 space-y-3">
                  <Camera className="w-12 h-12 mx-auto text-rose-400 opacity-80" />
                  <p className="text-xs">{cameraError}</p>
                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-md"
                    >
                      Choose from Photo Gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddSampleAttachment('condition_pic')}
                      className="px-4 py-2 rounded-xl bg-sky-900 text-sky-200 font-bold text-xs"
                    >
                      Use Sample Condition Snapshot
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {/* Viewfinder Target Grid */}
                  <div className="absolute inset-4 border border-cyan-400/40 rounded-2xl pointer-events-none flex flex-col justify-between p-2">
                    <div className="flex justify-between">
                      <div className="w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                      <div className="w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                    </div>
                    <div className="text-center">
                      <span className="text-[10px] font-mono text-cyan-300 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-sm">
                        HD 1080p • Ready to snap
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <div className="w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
                      <div className="w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Camera Controls Footer */}
            <div className="p-4 bg-[#050f24] border-t border-sky-900 flex items-center justify-around">
              {/* Flip camera */}
              <button
                type="button"
                onClick={handleToggleFacingMode}
                className="p-3 rounded-2xl bg-sky-950 hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors"
                title="Flip Camera (Front/Back)"
              >
                <RefreshCw className="w-5 h-5" />
              </button>

              {/* Shutter Snapshot Button */}
              <button
                type="button"
                onClick={handleCaptureSnapshot}
                disabled={!!cameraError}
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-300 to-indigo-500 p-1 shadow-[0_0_25px_rgba(6,182,212,0.8)] active:scale-95 transition-transform"
                title="Capture Photo Snapshot"
              >
                <div className="w-full h-full rounded-full border-4 border-slate-950 bg-white/90 hover:bg-white flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-cyan-500"></div>
                </div>
              </button>

              {/* Upload fallback */}
              <button
                type="button"
                onClick={() => {
                  setIsCameraActive(false);
                  imageInputRef.current?.click();
                }}
                className="p-3 rounded-2xl bg-sky-950 hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors"
                title="Select from gallery"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX IMAGE VIEWER */}
      {activeLightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg animate-in fade-in duration-200"
          onClick={() => setActiveLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveLightboxImg(null)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activeLightboxImg}
              alt="Expanded preview"
              className="max-h-[80vh] w-auto max-w-full rounded-2xl border-2 border-cyan-400/50 shadow-2xl object-contain"
            />
            <div className="mt-3 flex items-center gap-3">
              <a
                href={activeLightboxImg}
                download="campus_shared_photo.jpg"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-lg hover:bg-sky-400 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Save Image</span>
              </a>
              <button
                onClick={() => setActiveLightboxImg(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-700 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

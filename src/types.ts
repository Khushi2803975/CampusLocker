export type CategoryType = 'all' | 're-use' | 're-ad' | 're-cruit' | 're-fund';

export interface CategoryInfo {
  id: CategoryType;
  label: string;
  pillar: string;
  tagline: string;
  icon: string;
  description: string;
  color: string;
}

export type SafeLandmark =
  | 'TP1'
  | 'TP2'
  | 'Arch Block'
  | 'Java'
  | 'Library'
  | 'UB'
  | 'CRC'
  | 'Arch Gate'
  | 'SRM Global Hospital';

export type ItemCondition = 'New' | 'Good' | 'Fair' | 'Like New';

export interface SellerInfo {
  name: string;
  avatar: string;
  isCurrentUser?: boolean;
  karmaScore: number;
  department: string;
  hostel?: string;
  verifiedStudent?: boolean;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: 're-use' | 're-ad' | 're-cruit' | 're-fund';
  price: number; // in INR (₹)
  isFree?: boolean;
  isRarelyUsed?: boolean;
  condition?: ItemCondition;
  studyNotesFormat?: 'PDF' | 'Physical';
  eventDate?: string;
  teammatesNeeded?: number;
  skillsLookingFor?: string[];
  landmark: SafeLandmark;
  seller: SellerInfo;
  status: 'active' | 'off_the_market';
  createdAt: string;
  isExamEssential?: boolean;
  image: string;
  views?: number;
  tags?: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  regNo: string;
  department: string;
  year: string;
  hostel: string;
  avatarUrl: string;
  karmaScore: number;
  completedTrades: number;
  freeSharedCount: number;
  bio: string;
  skills: string[];
  phone?: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Hackathon' | 'Cultural' | 'Tech' | 'Sports' | 'Workshop';
  date: string;
  time: string;
  venue: SafeLandmark | string;
  organizer: string;
  teamSize: string;
  entryFee: string;
  prizePool: string;
  eligibility: string;
  description: string;
  tags: string[];
  image: string;
  registeredCount: number;
  isFeatured?: boolean;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  userName: string;
  userRegNo: string;
  userDept: string;
  ticketCode: string;
  venue: string;
  date: string;
  time: string;
  timestamp: string;
}

export interface ChatAttachment {
  id: string;
  type: 'image' | 'file';
  name: string;
  url: string;
  size?: string;
  mimeType?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isCurrentUser: boolean;
  isOfferOrMeeting?: boolean;
  attachments?: ChatAttachment[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'karma' | 'info' | 'error';
  title: string;
  message: string;
  karmaDelta?: number;
}

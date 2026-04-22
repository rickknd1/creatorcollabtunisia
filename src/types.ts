export type CreatorCategory =
  | "Vidéo"
  | "Photo"
  | "Musique"
  | "Design"
  | "Écriture"
  | "IA"
  | "Motion"
  | "Podcast"
  | "Mode"
  | "Gaming";

export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  cover: string;
  city: string;
  category: CreatorCategory;
  niches: string[];
  bio: string;
  followers: number;
  reliability: number; // 0-100
  compatibility?: number; // 0-100, contextual match score
  level: "Micro" | "Établi" | "Pro";
  verified: boolean;
  portfolio: { id: string; title: string; cover: string; type: "video" | "photo" | "audio" }[];
  stats: {
    collabs: number;
    projects: number;
    avgRating: number;
    responseTime: string;
  };
  breakdown: {
    style: number;
    tone: number;
    values: number;
    audience: number;
  };
}

export interface Opportunity {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  category: CreatorCategory;
  tags: string[];
  budget: string;
  deadline: string;
  city: string;
  type: "urgent" | "collab" | "paid" | "organic";
  applicants: number;
  createdAt: string;
}

export interface Grant {
  id: string;
  brand: string;
  brandLogo: string;
  title: string;
  theme: string;
  description: string;
  budget: string;
  deadline: string;
  applicants: number;
  status: "open" | "closing-soon" | "closed";
  tags: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  type?: "text" | "file" | "contract";
  me?: boolean;
}

export interface Conversation {
  id: string;
  creator: Creator;
  lastMessage: string;
  unread: number;
  time: string;
  online?: boolean;
  messages: Message[];
}

export interface Transaction {
  id: string;
  type: "in" | "out";
  title: string;
  from?: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "processing";
  method: "D17" | "Flouci" | "Virement";
}

export interface Notification {
  id: string;
  type: "match" | "message" | "payment" | "grant" | "collab" | "system";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface Resource {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  category: "Preset" | "Template" | "Son" | "LUT" | "Pack";
  cover: string;
  price: number; // TND
  sales: number;
  rating: number;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: number;
  duration: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  cover: string;
  instructor: string;
  price: number;
  progress?: number;
}

export interface Event {
  id: string;
  title: string;
  type: "Speed-Collab" | "Creator Camp" | "Workshop" | "Meetup";
  date: string;
  city: string;
  venue: string;
  cover: string;
  price: number;
  going: number;
  capacity: number;
}

export interface ProjectTask {
  id: string;
  title: string;
  status: "todo" | "in-progress" | "review" | "done";
  assignee?: string;
  due?: string;
  priority: "low" | "medium" | "high";
}

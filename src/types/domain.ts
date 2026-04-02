export type ReactionType = "like" | "fire" | "clap";

export type ReactionSummary = {
  like: number;
  fire: number;
  clap: number;
};

export type ReactionState = {
  type: ReactionType;
  count: number;
  reacted: boolean;
};

export type Comment = {
  id: string;
  content?: string | null;
  userId?: string | null;
  userName?: string | null;
  userAvatarUrl?: string | null;
  parentId?: string | null;
  createdAt: string;
  deletedAt?: string | null;
  reactions?: ReactionState[];
  replies?: Comment[];
};

export interface CreatedBy {
  id: string;
  username: string;
}

export interface Manifestation {
  id: string;
  title: string;
  description: string;

  category: string;
  visibility: "public" | "private";

  status: "pending" | "completed" | "failed";
  statusLabel: string;
  isActive: boolean;

  deadline: string;

  confidenceScore: number;
  progressPercent: number;
  dayStreak: number;

  commentCount: number;
  isSaved: boolean;
  reactions?: ReactionState[];

  createdBy: CreatedBy;

  createdAt: string;
  updatedAt: string;
}

export type Proof = {
  id: string;
  manifestationId: string;
  text?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  createdAt: string;
};

export type Notification = {
  id: string;
  type: "notification_received" | "goal_completed" | "reaction_added";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type NotificationPreferences = {
  goalCompleted: boolean;
  reactions: boolean;
  reminders: boolean;
};

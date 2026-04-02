export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

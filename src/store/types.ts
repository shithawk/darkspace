export type Profile = {
  name: string;
  over18: boolean;
  acceptedNotTherapy: boolean;
  crossedAt: number;
};

export type CheckIn = {
  id: string;
  at: number;
  body: number;
  mind: number;
  load: number;
  note: string;
};

export type JournalEntry = {
  id: string;
  at: number;
  body: string;
  prompt?: string;
};

export type Dispatch = {
  id: string;
  at: number;
  author: string;
  body: string;
  flagged?: boolean;
};

export type Circle = {
  id: string;
  name: string;
  inviteCode: string;
  members: string[];
  dispatches: Dispatch[];
  muted: string[];
};

export type StoreData = {
  profile: Profile | null;
  checkIns: CheckIn[];
  entries: JournalEntry[];
  circles: Circle[];
};

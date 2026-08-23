import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CheckIn, Circle, JournalEntry, Profile, StoreData } from './types';

const KEY = 'darkspace.v1';
const CIRCLE_CAP = 8;

const empty: StoreData = {
  profile: null,
  checkIns: [],
  entries: [],
  circles: [],
};

function id() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function inviteCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

type Store = StoreData & {
  ready: boolean;
  completeThreshold: (profile: Omit<Profile, 'crossedAt'>) => Promise<void>;
  saveCheckIn: (input: Omit<CheckIn, 'id' | 'at'>) => Promise<void>;
  saveEntry: (input: Omit<JournalEntry, 'id' | 'at'>) => Promise<void>;
  createCircle: (name: string) => Promise<Circle>;
  joinCircle: (code: string) => Promise<Circle | null>;
  postDispatch: (circleId: string, body: string) => Promise<void>;
  leaveCircle: (circleId: string) => Promise<void>;
  flagDispatch: (circleId: string, dispatchId: string) => Promise<void>;
  muteMember: (circleId: string, member: string) => Promise<void>;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as StoreData;
          setData({ ...empty, ...parsed });
        }
      })
      .catch(() => {
        /* first run, empty store is fine */
      })
      .finally(() => setReady(true));
  }, []);

  const persist = useCallback(async (next: StoreData) => {
    setData(next);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  }, []);

  const completeThreshold = useCallback(
    async (profile: Omit<Profile, 'crossedAt'>) => {
      await persist({
        ...data,
        profile: { ...profile, crossedAt: Date.now() },
      });
    },
    [data, persist],
  );

  const saveCheckIn = useCallback(
    async (input: Omit<CheckIn, 'id' | 'at'>) => {
      await persist({
        ...data,
        checkIns: [{ id: id(), at: Date.now(), ...input }, ...data.checkIns].slice(0, 90),
      });
    },
    [data, persist],
  );

  const saveEntry = useCallback(
    async (input: Omit<JournalEntry, 'id' | 'at'>) => {
      await persist({
        ...data,
        entries: [{ id: id(), at: Date.now(), ...input }, ...data.entries].slice(0, 200),
      });
    },
    [data, persist],
  );

  const createCircle = useCallback(
    async (name: string) => {
      const circle: Circle = {
        id: id(),
        name: name.trim(),
        inviteCode: inviteCode(),
        members: [data.profile?.name ?? 'You'],
        dispatches: [],
        muted: [],
      };
      await persist({ ...data, circles: [circle, ...data.circles] });
      return circle;
    },
    [data, persist],
  );

  const joinCircle = useCallback(
    async (code: string) => {
      const normalized = code.trim().toUpperCase();
      const you = data.profile?.name ?? 'You';
      let joined: Circle | null = null;
      const circles = data.circles.map((circle) => {
        if (circle.inviteCode !== normalized || joined) return circle;
        if (circle.members.length >= CIRCLE_CAP) return circle;
        if (circle.members.includes(you)) {
          joined = circle;
          return circle;
        }
        joined = { ...circle, members: [...circle.members, you] };
        return joined;
      });
      if (joined) await persist({ ...data, circles });
      return joined;
    },
    [data, persist],
  );

  const postDispatch = useCallback(
    async (circleId: string, body: string) => {
      const you = data.profile?.name ?? 'You';
      await persist({
        ...data,
        circles: data.circles.map((circle) =>
          circle.id === circleId
            ? {
                ...circle,
                dispatches: [
                  {
                    id: id(),
                    at: Date.now(),
                    author: you,
                    body: body.trim(),
                  },
                  ...circle.dispatches,
                ],
              }
            : circle,
        ),
      });
    },
    [data, persist],
  );

  const leaveCircle = useCallback(
    async (circleId: string) => {
      const you = data.profile?.name ?? 'You';
      await persist({
        ...data,
        circles: data.circles
          .map((circle) =>
            circle.id === circleId
              ? { ...circle, members: circle.members.filter((member) => member !== you) }
              : circle,
          )
          .filter((circle) => circle.members.length > 0),
      });
    },
    [data, persist],
  );

  const flagDispatch = useCallback(
    async (circleId: string, dispatchId: string) => {
      await persist({
        ...data,
        circles: data.circles.map((circle) =>
          circle.id === circleId
            ? {
                ...circle,
                dispatches: circle.dispatches.map((item) =>
                  item.id === dispatchId ? { ...item, flagged: true } : item,
                ),
              }
            : circle,
        ),
      });
    },
    [data, persist],
  );

  const muteMember = useCallback(
    async (circleId: string, member: string) => {
      await persist({
        ...data,
        circles: data.circles.map((circle) =>
          circle.id === circleId && !circle.muted.includes(member)
            ? { ...circle, muted: [...circle.muted, member] }
            : circle,
        ),
      });
    },
    [data, persist],
  );

  const value = useMemo<Store>(
    () => ({
      ...data,
      ready,
      completeThreshold,
      saveCheckIn,
      saveEntry,
      createCircle,
      joinCircle,
      postDispatch,
      leaveCircle,
      flagDispatch,
      muteMember,
    }),
    [
      data,
      ready,
      completeThreshold,
      saveCheckIn,
      saveEntry,
      createCircle,
      joinCircle,
      postDispatch,
      leaveCircle,
      flagDispatch,
      muteMember,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used within StoreProvider');
  return store;
}

export { CIRCLE_CAP };

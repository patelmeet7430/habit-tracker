import { collection, doc, getDocs, getDoc, setDoc, updateDoc, query, where, addDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Habit } from "@/data/mockHabits";

// Habits
export const getUserHabits = async (userId: string): Promise<Habit[]> => {
  const q = query(collection(db, "habits"), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Habit));
};

export const createHabit = async (userId: string, habit: Omit<Habit, "id">): Promise<string> => {
  const docRef = await addDoc(collection(db, "habits"), {
    ...habit,
    userId
  });
  return docRef.id;
};

export const completeHabit = async (userId: string, habitId: string, habitName: string, currentStreak: number): Promise<void> => {
  const habitRef = doc(db, "habits", habitId);
  const timestamp = new Date().toISOString();
  
  await updateDoc(habitRef, {
    streak: currentStreak + 1,
    lastCompleted: timestamp
  });

  await addDoc(collection(db, "habit_history"), {
    userId,
    habitId,
    habitName,
    timestamp
  });
};

export const getHabitHistory = async (userId: string): Promise<any[]> => {
  const q = query(collection(db, "habit_history"), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

// User Stats
export interface UserStats {
  level: number;
  xp: number;
  maxXp: number;
  streakMulti: number;
  name: string;
  avatar: string;
}

export const getUserStats = async (userId: string): Promise<UserStats | null> => {
  const statsRef = doc(db, "userStats", userId);
  const snapshot = await getDoc(statsRef);
  if (snapshot.exists()) {
    return snapshot.data() as UserStats;
  }
  return null;
};

export const initializeUserStats = async (userId: string, name?: string, avatar?: string): Promise<void> => {
  const statsRef = doc(db, "userStats", userId);
  await setDoc(statsRef, {
    level: 1,
    xp: 0,
    maxXp: 1000,
    streakMulti: 1,
    name: name || "New Explorer",
    avatar: avatar || "👨‍🚀"
  });
};

export const syncUserProfile = async (userId: string, name: string, avatar: string): Promise<void> => {
  const statsRef = doc(db, "userStats", userId);
  await updateDoc(statsRef, {
    name,
    avatar
  });
};

export const getLeaderboard = async (): Promise<any[]> => {
  const statsRef = collection(db, "userStats");
  const snapshot = await getDocs(statsRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addXp = async (userId: string, xpToAdd: number, currentStats: any): Promise<void> => {
  const statsRef = doc(db, "userStats", userId);
  let newXp = currentStats.xp + xpToAdd;
  let newLevel = currentStats.level;
  let newMaxXp = currentStats.maxXp;

  if (newXp >= newMaxXp) {
    newLevel += 1;
    newXp = newXp - newMaxXp;
    newMaxXp = Math.floor(newMaxXp * 1.5);
  }

  await updateDoc(statsRef, {
    xp: newXp,
    level: newLevel,
    maxXp: newMaxXp
  });
};

// Battles
export interface Battle {
  id: string;
  habitName: string;
  targetDays: number;
  daysLeft: number;
  participants: {
    userId: string;
    name: string;
    avatar: string;
    progress: number;
  }[];
  status: "open" | "active" | "completed";
}

export const getUserBattles = async (userId: string): Promise<Battle[]> => {
  const q = query(
    collection(db, "battles"), 
    where("participantIds", "array-contains", userId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Battle));
};

export const getOpenBattles = async (): Promise<Battle[]> => {
  const q = query(
    collection(db, "battles"), 
    where("status", "==", "open")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Battle));
};

export const createBattle = async (userId: string, userName: string, avatar: string, habitName: string, targetDays: number): Promise<void> => {
  await addDoc(collection(db, "battles"), {
    habitName,
    targetDays,
    daysLeft: targetDays,
    participantIds: [userId],
    participants: [{
      userId,
      name: userName,
      avatar,
      progress: 0
    }],
    status: "open",
    createdAt: new Date().toISOString()
  });
};

export const joinBattle = async (battleId: string, userId: string, userName: string, avatar: string): Promise<void> => {
  const battleRef = doc(db, "battles", battleId);
  const battleSnap = await getDoc(battleRef);
  if (battleSnap.exists()) {
    const data = battleSnap.data();
    if (data.participantIds.includes(userId)) return;

    await updateDoc(battleRef, {
      participantIds: [...data.participantIds, userId],
      participants: [...data.participants, {
        userId,
        name: userName,
        avatar,
        progress: 0
      }],
      status: data.participantIds.length + 1 >= 2 ? "active" : "open"
    });
  }
};

// Wellness
export const logCheckin = async (userId: string, mood: number, energy: number): Promise<void> => {
  await addDoc(collection(db, "checkins"), {
    userId,
    mood,
    energy,
    timestamp: new Date().toISOString()
  });
};

export const getUserCheckins = async (userId: string): Promise<any[]> => {
  const q = query(collection(db, "checkins"), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

// Focus Room
export const joinFocusRoom = async (userId: string, userName: string): Promise<void> => {
  await setDoc(doc(db, "focus_room", userId), {
    name: userName,
    lastActive: new Date().toISOString(),
    status: "active"
  });
};

export const leaveFocusRoom = async (userId: string): Promise<void> => {
  await deleteDoc(doc(db, "focus_room", userId));
};

export const logFocusSession = async (userId: string, minutes: number): Promise<void> => {
  await addDoc(collection(db, "focus_sessions"), {
    userId,
    minutes,
    timestamp: new Date().toISOString()
  });
};

export const getFocusHistory = async (userId: string): Promise<any[]> => {
  const q = query(collection(db, "focus_sessions"), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

export const awardFocusXP = async (userId: string, minutes: number): Promise<void> => {
  const statsRef = doc(db, "userStats", userId);
  const statsSnap = await getDoc(statsRef);
  if (statsSnap.exists()) {
    const currentStats = statsSnap.data();
    await updateDoc(statsRef, {
      xp: currentStats.xp + (minutes * 2) // 2 XP per minute focused
    });
  }
};

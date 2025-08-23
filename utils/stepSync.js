// src/background/stepSync.js
import * as TaskManager from 'expo-task-manager';
import * as BackgroundFetch from 'expo-background-fetch';
import { Pedometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const STEP_TASK = 'step-sync-task';

// Helpers
const todayKey = (userId) => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `steps:${userId}:${y}-${m}-${day}`;
};

const lastSyncKey = (userId) => `steps:lastSync:${userId}`;

// Define the background task once (module scope)
TaskManager.defineTask(STEP_TASK, async ({ error, data }) => {
  try {
    if (error) {
      // Swallow and report no data
      return BackgroundFetch.Result.Failed;
    }

    // Load the current userId we stored (see register below)
    const userId = await AsyncStorage.getItem('steps:activeUserId');
    if (!userId) return BackgroundFetch.Result.NoData;

    // Get last sync time, default to midnight (start-of-day)
    const lastSyncIso = await AsyncStorage.getItem(lastSyncKey(userId));
    const now = new Date();
    const start = lastSyncIso ? new Date(lastSyncIso) : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0,0,0,0);

    // Ask OS for steps between start and now
    const stepObj = await Pedometer.getStepCountAsync(start, now);
    const delta = typeof stepObj?.steps === 'number' ? stepObj.steps : 0;

    // Merge into today’s stored total
    const key = todayKey(userId);
    const existing = parseInt((await AsyncStorage.getItem(key)) || '0', 10);
    const nextTotal = Math.max(existing, delta); // OS count is authoritative; keep the larger
    await AsyncStorage.setItem(key, String(nextTotal));
    await AsyncStorage.setItem(lastSyncKey(userId), now.toISOString());

    return delta > 0 ? BackgroundFetch.Result.NewData : BackgroundFetch.Result.NoData;
  } catch (e) {
    return BackgroundFetch.Result.Failed;
  }
});

// Call this at app start (once)
export async function registerStepBackgroundTask(userId) {
  // remember which user to write under
  await AsyncStorage.setItem('steps:activeUserId', userId || 'anonymous');

  const isDefined = await TaskManager.isTaskDefined(STEP_TASK);
  const isRegistered = await BackgroundFetch.getStatusAsync().then(async (status) => {
    const tasks = await TaskManager.getRegisteredTasksAsync();
    return tasks.some(t => t.taskName === STEP_TASK);
  });

  if (!isRegistered) {
    await BackgroundFetch.registerTaskAsync(STEP_TASK, {
      minimumInterval: 15 * 60, // seconds; iOS is OS-controlled, Android ~15min+
      stopOnTerminate: false,   // Android: keep after app kill
      startOnBoot: true,        // Android: start after device reboot
    });
  }
}

export async function getTodaySteps(userId) {
  const key = todayKey(userId);
  const val = await AsyncStorage.getItem(key);
  return parseInt(val || '0', 10);
}

export async function setTodaySteps(userId, total) {
  const key = todayKey(userId);
  await AsyncStorage.setItem(key, String(total));
}

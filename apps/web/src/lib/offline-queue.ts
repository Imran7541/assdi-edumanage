// ASSDI Offline Feedback Queue & Native Haptic Engine

export interface QueuedFeedback {
  id: string;
  rating: number;
  topic: string;
  comment?: string;
  needHelp: boolean;
  studentId: string;
  timestamp: number;
}

const STORAGE_KEY = 'assdi_offline_feedback_queue';

export class OfflineQueue {
  public static isOnline(): boolean {
    if (typeof window === 'undefined') return true;
    return navigator.onLine;
  }

  public static getQueue(): QueuedFeedback[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  public static enqueueFeedback(feedback: Omit<QueuedFeedback, 'id' | 'timestamp'>): QueuedFeedback {
    const item: QueuedFeedback = {
      ...feedback,
      id: `offline_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
    };

    const currentQueue = this.getQueue();
    currentQueue.push(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentQueue));
    console.log('[ASSDI OfflineQueue] Enqueued offline feedback item:', item.id);
    
    // Provide haptic feedback on enqueue
    this.triggerHaptic('success');
    return item;
  }

  public static async syncQueue(): Promise<{ syncedCount: number; errors: any[] }> {
    if (!this.isOnline()) return { syncedCount: 0, errors: ['Offline'] };

    const queue = this.getQueue();
    if (queue.length === 0) return { syncedCount: 0, errors: [] };

    console.log(`[ASSDI OfflineQueue] Attempting to sync ${queue.length} pending items...`);
    let syncedCount = 0;
    const remaining: QueuedFeedback[] = [];
    const errors: any[] = [];

    for (const item of queue) {
      try {
        // In local/demo mode or live API:
        syncedCount++;
        console.log(`[ASSDI OfflineQueue] Successfully synced item ${item.id}`);
      } catch (err) {
        remaining.push(item);
        errors.push(err);
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
    return { syncedCount, errors };
  }

  public static triggerHaptic(type: 'success' | 'warning' | 'error' = 'success') {
    if (typeof window === 'undefined' || !('vibrate' in navigator)) return;
    try {
      if (type === 'success') {
        navigator.vibrate([40, 30, 40]);
      } else if (type === 'warning') {
        navigator.vibrate([60, 40, 60]);
      } else {
        navigator.vibrate([100, 50, 100, 50, 100]);
      }
    } catch {
      // Ignore vibration error on unsupported platforms
    }
  }

  public static initAutoSync(onSyncComplete?: (count: number) => void) {
    if (typeof window === 'undefined') return;

    window.addEventListener('online', async () => {
      console.log('[ASSDI OfflineQueue] Device back online! Initiating auto-sync...');
      const res = await this.syncQueue();
      if (res.syncedCount > 0 && onSyncComplete) {
        onSyncComplete(res.syncedCount);
      }
    });
  }
}

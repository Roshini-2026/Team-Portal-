// =========================================================================
// STORAGE KEYS, DATE/TIME HELPERS & INITIAL SEED DATA
// =========================================================================

const STORAGE_KEYS = {
  USERS: 'nexusteam_users_v1',
  GROUPS: 'nexusteam_groups_v1',
  MESSAGES: 'nexusteam_messages_v1',
  ANNOUNCEMENTS: 'nexusteam_announcements_v1',
  LOGS: 'nexusteam_activity_logs_v1',
  SETTINGS: 'nexusteam_settings_v1',
};

const SESSION_KEY = 'nexusteam_active_session_v1';
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB limit for all file formats

// Format full date and time for activity/announcements
const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

// Format date only (e.g., 07 Dec 2026)
const formatDateOnly = (isoString) => {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// Format time only (e.g., 04:43 PM)
const formatTimeOnly = (isoString) => {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

// Calculate login-to-logout duration (or active elapsed time if still logged in)
const calculateDuration = (loginIso, logoutIso) => {
  if (!loginIso) return '—';
  const start = new Date(loginIso).getTime();
  const end = logoutIso ? new Date(logoutIso).getTime() : Date.now();
  const diffMs = Math.max(0, end - start);
  const totalSecs = Math.floor(diffMs / 1000);
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
};

// Format human-readable attachment size
const formatBytes = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// Initial data when localStorage is empty (no default groups seeded)
const getInitialSeedData = () => {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const users = [
    {
      id: 'u_admin',
      username: 'admin',
      password: 'password123',
      fullName: 'Vikramaditya Rao',
      department: 'Operations & Admin',
      role: 'admin',
      status: 'active',
      isOnline: false,
      lastSeen: new Date(now - 1000 * 60 * 15).toISOString(),
      createdAt: new Date(now - 30 * dayMs).toISOString(),
    },
    {
      id: 'u_rahul',
      username: 'rahul.k',
      password: 'password123',
      fullName: 'Rahul Kulkarni',
      department: 'Frontend Engineering',
      role: 'member',
      status: 'active',
      isOnline: false,
      lastSeen: new Date(now - 1000 * 60 * 42).toISOString(),
      createdAt: new Date(now - 25 * dayMs).toISOString(),
    },
    {
      id: 'u_priya',
      username: 'priya.s',
      password: 'password123',
      fullName: 'Priya Sharma',
      department: 'Product & QA',
      role: 'member',
      status: 'active',
      isOnline: false,
      lastSeen: new Date(now - 1000 * 60 * 120).toISOString(),
      createdAt: new Date(now - 20 * dayMs).toISOString(),
    },
    {
      id: 'u_arjun',
      username: 'arjun.m',
      password: 'password123',
      fullName: 'Arjun Menon',
      department: 'Backend Systems',
      role: 'member',
      status: 'deactivated',
      isOnline: false,
      lastSeen: new Date(now - 5 * dayMs).toISOString(),
      createdAt: new Date(now - 28 * dayMs).toISOString(),
    },
  ];

  const groups = [];

  const messages = [
    {
      id: 'm_3',
      chatType: 'private',
      targetId: 'u_rahul',
      senderId: 'u_admin',
      text: 'Hi Rahul, can you review the client portal layout once you log in?',
      attachment: null,
      timestamp: new Date(now - 1000 * 60 * 60).toISOString(),
      readBy: ['u_admin'],
    },
    {
      id: 'm_4',
      chatType: 'private',
      targetId: 'u_priya',
      senderId: 'u_admin',
      text: 'Hi Priya, please verify the QA checklist for tomorrow’s deployment.',
      attachment: null,
      timestamp: new Date(now - 1000 * 60 * 45).toISOString(),
      readBy: ['u_admin'],
    },
  ];

  const announcements = [
    {
      id: 'ann_1',
      title: 'Sprint 14 Release Freeze & QA Window',
      priority: 'Urgent',
      content: 'All feature commits must be merged by Friday 4:00 PM IST. Please share build artifacts in your assigned team group.',
      authorName: 'Vikramaditya Rao (Admin)',
      createdAt: new Date(now - 1000 * 60 * 240).toISOString(),
    },
    {
      id: 'ann_2',
      title: 'File Sharing Limit Updated to 10 MB (All Formats)',
      priority: 'Info',
      content: 'Team members can share documents, archives, spreadsheets, designs, and media across all file formats up to 10 MB in private and group chats.',
      authorName: 'Vikramaditya Rao (Admin)',
      createdAt: new Date(now - 2 * dayMs).toISOString(),
    },
  ];

  const logs = [
    {
      id: 'log_seed_1',
      userId: 'u_rahul',
      username: 'rahul.k',
      fullName: 'Rahul Kulkarni',
      role: 'member',
      loginTime: new Date(now - 2 * dayMs - 8 * 3600 * 1000).toISOString(),
      logoutTime: new Date(now - 2 * dayMs).toISOString(),
    },
    {
      id: 'log_seed_2',
      userId: 'u_priya',
      username: 'priya.s',
      fullName: 'Priya Sharma',
      role: 'member',
      loginTime: new Date(now - 1 * dayMs - 7.5 * 3600 * 1000).toISOString(),
      logoutTime: new Date(now - 1 * dayMs).toISOString(),
    },
    {
      id: 'log_seed_3',
      userId: 'u_rahul',
      username: 'rahul.k',
      fullName: 'Rahul Kulkarni',
      role: 'member',
      loginTime: new Date(now - 5 * 3600 * 1000).toISOString(),
      logoutTime: new Date(now - 45 * 60 * 1000).toISOString(),
    },
  ];

  const settings = {
    portalName: 'NexusTeam Portal',
    departmentTagline: 'Internal Operations & Team Communication',
  };

  return { users, groups, messages, announcements, logs, settings };
};

// Safe read/seed helper for localStorage
const loadOrSeed = (key, fallbackValue) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallbackValue));
      return fallbackValue;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Storage read fallback for ${key}:`, err);
    return fallbackValue;
  }
};
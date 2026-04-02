// Simple storage layer using localStorage
// Both partners share data via sync codes

const SHARED_KEY = 'couple-habits-shared';
const ROLE_KEY = 'couple-habits-role';

export const storage = {
  getData() {
    try {
      const raw = localStorage.getItem(SHARED_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  setData(data) {
    try {
      localStorage.setItem(SHARED_KEY, JSON.stringify(data));
    } catch (e) { console.error('Storage error:', e); }
  },

  getRole() {
    return localStorage.getItem(ROLE_KEY);
  },

  setRole(role) {
    localStorage.setItem(ROLE_KEY, role);
  },

  // Export all data as a compressed base64 string for sharing
  exportData() {
    const raw = localStorage.getItem(SHARED_KEY);
    if (!raw) return null;
    // Remove photo data for smaller export (photos are too large for codes)
    try {
      const data = JSON.parse(raw);
      if (data?.data?.verifications) {
        data.data.verifications = data.data.verifications.map(v => ({
          ...v,
          photo: v.photo ? '[foto]' : null
        }));
      }
      return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    } catch {
      return btoa(unescape(encodeURIComponent(raw)));
    }
  },

  // Import data from a base64 string
  importData(encoded) {
    try {
      const json = decodeURIComponent(escape(atob(encoded.trim())));
      const parsed = JSON.parse(json);
      // Validate basic structure
      if (parsed && (parsed.data || parsed.setup)) {
        localStorage.setItem(SHARED_KEY, JSON.stringify(parsed));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  },

  clear() {
    localStorage.removeItem(SHARED_KEY);
    localStorage.removeItem(ROLE_KEY);
  }
};

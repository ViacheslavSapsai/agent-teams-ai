const SHOW_DELETED_PROJECTS_KEY = 'dashboard:recentProjects:showDeleted';

export const recentProjectsPreferences = {
  readShowDeleted(): boolean {
    try {
      return window.localStorage.getItem(SHOW_DELETED_PROJECTS_KEY) === 'true';
    } catch {
      return false;
    }
  },

  writeShowDeleted(value: boolean): void {
    try {
      window.localStorage.setItem(SHOW_DELETED_PROJECTS_KEY, String(value));
    } catch {
      // The filter still works for the current session when storage is unavailable.
    }
  },
};

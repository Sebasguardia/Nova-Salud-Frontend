const BASE = import.meta.env.VITE_API_URL ?? 'https://nova-salud-backend.onrender.com/api'

export const API_BASE = BASE

export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN:           `${BASE}/auth/login`,
    CHANGE_PASSWORD: `${BASE}/auth/change-password`,
    ME:              `${BASE}/auth/me`,
  },
  // Users
  USERS: {
    BASE:            `${BASE}/users`,
    BY_ID:           (id: string) => `${BASE}/users/${id}`,
    PERMISSIONS:     (id: string) => `${BASE}/users/${id}/permissions`,
    RESET_PASSWORD:  (id: string) => `${BASE}/users/${id}/reset-password`,
    TOGGLE_ACTIVE:   (id: string) => `${BASE}/users/${id}/toggle-active`,
  },
  // Products
  PRODUCTS: {
    BASE:            `${BASE}/products`,
    BY_ID:           (id: string) => `${BASE}/products/${id}`,
    BARCODE:         (code: string) => `${BASE}/products/barcode/${code}`,
    ALERTS:          `${BASE}/products/alerts`,
  },
  // Sales
  SALES: {
    BASE:            `${BASE}/sales`,
    BY_ID:           (id: string) => `${BASE}/sales/${id}`,
    RECEIPT:         (id: string) => `${BASE}/sales/${id}/receipt`,
    SUMMARY_TODAY:   `${BASE}/sales/summary/today`,
  },
  // Clients
  CLIENTS: {
    BASE:            `${BASE}/clients`,
    BY_ID:           (id: string) => `${BASE}/clients/${id}`,
    SEARCH:          `${BASE}/clients/search`,
    HISTORY:         (id: string) => `${BASE}/clients/${id}/history`,
    POINTS:          (id: string) => `${BASE}/clients/${id}/points`,
  },
  // Reports
  REPORTS: {
    SALES:           `${BASE}/reports/sales`,
    TOP_PRODUCTS:    `${BASE}/reports/top-products`,
    INVENTORY:       `${BASE}/reports/inventory`,
    CLIENTS:         `${BASE}/reports/clients`,
    POINTS:          `${BASE}/reports/points`,
    EXPORT_CSV:      `${BASE}/reports/export/csv`,
  },
  // Audit
  AUDIT: {
    BASE:            `${BASE}/audit`,
    BY_ID:           (id: string) => `${BASE}/audit/${id}`,
    BY_USER:         (userId: string) => `${BASE}/audit/user/${userId}`,
  },
  // Alerts
  ALERTS: {
    BASE:            `${BASE}/alerts`,
    STOCK:           `${BASE}/alerts/stock`,
    EXPIRY:          `${BASE}/alerts/expiry`,
    COUNT:           `${BASE}/alerts/count`,
  },
  // Settings
  SETTINGS: {
    BASE:            `${BASE}/settings`,
    DISCOUNTS:       `${BASE}/settings/discounts`,
    DISCOUNT_BY_ID:  (id: string) => `${BASE}/settings/discounts/${id}`,
  },
  // Dashboard
  DASHBOARD: {
    STATS:           `${BASE}/dashboard/stats`,
    CHART:           `${BASE}/dashboard/chart`,
  },
  // Profile
  PROFILE: {
    BASE:            `${BASE}/profile`,
    CHANGE_PASSWORD: `${BASE}/profile/change-password`,
  },
} as const
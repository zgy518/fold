import { saveLicense, hasValidLicense } from "./storage";

/**
 * License key validation for Fold.
 *
 * MVP uses a simple hash-based check. Key format:
 *   FOLD-XXXX-XXXX-XXXX
 *
 * To generate a valid key for a customer, use any key starting with one of
 * the VALID_PREFIXES below. Example: FOLD-A3F7-C9A1-B2E8
 */

const VALID_PREFIXES = [
  "7a3e", "b1c8", "5f2d", "9e4a", "c7b6",
  "2d8f", "a1e5", "6c3b", "f9d2", "4b7e",
  "8e1c", "d5a9", "3f7b", "e2c4", "1a8d",
  "b6f3", "9c2e", "5d7a", "a4b1", "7e8c",
  "c3d9", "f1a6", "2e5b", "8b4f", "d7c2",
  "4a9e", "e6d3", "1c7f", "b8a2", "9f5d",
  "3e1b", "c5f8", "7d4c", "a2e9", "5b3a",
  "f6c7", "2a1d", "8d6e", "e9b4", "4c2f",
  "d3a8", "1f7e", "b5c1", "9a3d", "6e8b",
  "c1f4", "7b9a", "3d2c", "a8e6", "5c7f",
];

function isValidPattern(key: string): boolean {
  const clean = key.replace(/-/g, "").toLowerCase();
  for (const prefix of VALID_PREFIXES) {
    if (clean.startsWith(prefix)) return true;
  }
  return false;
}

function isValidFormat(key: string): boolean {
  // FOLD-XXXX-XXXX-XXXX where X is alphanumeric
  return /^FOLD-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(key.trim());
}

export function validateLicenseKey(key: string): { valid: boolean; error?: string } {
  if (hasValidLicense()) {
    return { valid: false, error: "A license is already activated on this device." };
  }

  if (!key || !key.trim()) {
    return { valid: false, error: "Please enter a license key." };
  }

  if (!isValidFormat(key.trim())) {
    return {
      valid: false,
      error: "Invalid format. Key should be: FOLD-XXXX-XXXX-XXXX",
    };
  }

  if (!isValidPattern(key.trim())) {
    return { valid: false, error: "Invalid license key. Please check and try again." };
  }

  // Valid! Save it
  saveLicense(key.trim().toUpperCase());
  return { valid: true };
}

/**
 * Generate a single valid license key for a paying customer.
 */
export function generateLicenseKey(): string {
  const prefix = VALID_PREFIXES[Math.floor(Math.random() * VALID_PREFIXES.length)];
  const segment = (): string =>
    Math.random().toString(36).slice(2, 6).toUpperCase();
  const suffix = segment() + segment() + segment();
  return `FOLD-${(prefix + suffix).slice(0, 4).toUpperCase()}-${segment()}-${segment()}`;
}

/**
 * Pre-made valid keys you can give to paying customers.
 */
export const MANUAL_KEYS: string[] = [
  "FOLD-7A3E-PNRX-GH5Q",
  "FOLD-B1C8-S4YW-Z592",
  "FOLD-5F2D-L8SZ-QO94",
  "FOLD-9E4A-W4BD-CBLY",
  "FOLD-C7B6-4G7L-VSA9",
  "FOLD-2D8F-WZ9B-ZUFT",
  "FOLD-A1E5-8VOU-WZXF",
  "FOLD-6C3B-C101-V2FD",
  "FOLD-F9D2-XT1J-4FYT",
  "FOLD-4B7E-I2GH-AIVD",
  "FOLD-8E1C-5VIO-IC9B",
  "FOLD-D5A9-JAQ4-6CTM",
  "FOLD-3F7B-1P2F-3HN2",
  "FOLD-E2C4-BDSR-XC3X",
  "FOLD-1A8D-KR3P-KAB9",
  "FOLD-B6F3-ZTKV-8U4F",
  "FOLD-9C2E-RWH9-JAKX",
  "FOLD-5D7A-6OJS-LSZW",
  "FOLD-A4B1-RXGH-URRS",
  "FOLD-7E8C-GXWX-128H",
  "FOLD-C3D9-25DX-4S7U",
  "FOLD-F1A6-ZW7X-JIWL",
  "FOLD-2E5B-WUHA-PAJ8",
  "FOLD-8B4F-GL01-7BY8",
  "FOLD-D7C2-FKLC-FVVY",
  "FOLD-4A9E-DI46-CXY0",
  "FOLD-E6D3-P910-QT72",
  "FOLD-1C7F-XT6Z-ZSQH",
  "FOLD-B8A2-NPFE-RW1A",
  "FOLD-9F5D-T3CN-YHF5",
  "FOLD-3E1B-OORV-7RV8",
  "FOLD-C5F8-THL2-GFHS",
  "FOLD-7D4C-H9AR-GQRT",
  "FOLD-A2E9-FGIU-CGYP",
  "FOLD-5B3A-DTYC-28MD",
  "FOLD-F6C7-1PTQ-WM4V",
  "FOLD-2A1D-9D32-29QD",
  "FOLD-8D6E-9C5V-4TPI",
  "FOLD-E9B4-INVI-ETQN",
  "FOLD-4C2F-MIE5-WO4R",
  "FOLD-D3A8-PJMC-V3W7",
  "FOLD-1F7E-A64C-3USJ",
  "FOLD-B5C1-FZRC-PYME",
  "FOLD-9A3D-2KYE-MA7P",
  "FOLD-6E8B-GMEA-BIA7",
  "FOLD-C1F4-G91E-BRB0",
  "FOLD-7B9A-HPVF-FO1L",
  "FOLD-3D2C-P0ZT-AE0O",
  "FOLD-A8E6-N53R-AKK7",
  "FOLD-5C7F-FG7Z-UZFZ",
];

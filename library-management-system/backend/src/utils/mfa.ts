import speakeasy from 'speakeasy';
import QRCode from 'qrcode';

export const generateMFASecret = (email: string) => {
  const secret = speakeasy.generateSecret({
    name: `Library Management System (${email})`,
    length: 32,
  });

  return {
    secret: secret.base32,
    otpauthUrl: secret.otpauth_url,
  };
};

export const generateQRCode = async (otpauthUrl: string): Promise<string> => {
  try {
    return await QRCode.toDataURL(otpauthUrl);
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
};

export const verifyMFAToken = (token: string, secret: string): boolean => {
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token,
    window: 2, // Allow 2 time steps before and after
  });
};

export const generateBackupCodes = (count: number = 10): string[] => {
  const codes: string[] = [];
  for (let i = 0; i < count; i++) {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    codes.push(code);
  }
  return codes;
};

export const hashBackupCodes = async (codes: string[]): Promise<string[]> => {
  const bcrypt = require('bcryptjs');
  return Promise.all(codes.map((code) => bcrypt.hash(code, 10)));
};

export const verifyBackupCode = async (
  code: string,
  hashedCodes: string[]
): Promise<{ isValid: boolean; remainingCodes: string[] }> => {
  const bcrypt = require('bcryptjs');
  
  for (let i = 0; i < hashedCodes.length; i++) {
    const isMatch = await bcrypt.compare(code, hashedCodes[i]);
    if (isMatch) {
      const remainingCodes = [...hashedCodes];
      remainingCodes.splice(i, 1);
      return { isValid: true, remainingCodes };
    }
  }
  
  return { isValid: false, remainingCodes: hashedCodes };
};

import { PasswordAnalysis, LocalUrlAnalysis } from '../types';

export const analyzePassword = (password: string): PasswordAnalysis => {
  const minLength = 12;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = password.length >= minLength;

  let score = 0;
  if (isLongEnough) score++;
  if (hasUpper) score++;
  if (hasLower) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;

  let strength: PasswordAnalysis['strength'] = 'Weak';
  if (score >= 5) strength = 'Very Strong';
  else if (score >= 4) strength = 'Strong';
  else if (score >= 3) strength = 'Medium';

  return {
    score,
    strength,
    length: isLongEnough,
    hasUpper,
    hasLower,
    hasNumber,
    hasSpecial,
  };
};

export const analyzeUrlLocal = (inputUrl: string): LocalUrlAnalysis => {
  const flags: string[] = [];
  let riskScore = 0;

  if (!inputUrl) {
    return { isSuspicious: false, riskScore: 0, flags: [] };
  }

  // 1. Check Protocol
  if (!inputUrl.startsWith('https://')) {
    flags.push("Not using HTTPS (Insecure Protocol)");
    riskScore += 20;
  }

  // 2. Suspicious Keywords
  const suspiciousKeywords = ['login', 'verify', 'update', 'bank', 'secure', 'account', 'confirm', 'free', 'bonus', 'wallet'];
  const foundKeywords = suspiciousKeywords.filter(kw => inputUrl.toLowerCase().includes(kw));
  
  if (foundKeywords.length > 0) {
    flags.push(`Contains suspicious keywords: ${foundKeywords.join(', ')}`);
    riskScore += 30;
  }

  // 3. IP Address Usage
  // Regex for IP address at the start of authority
  const ipRegex = /(?:[0-9]{1,3}\.){3}[0-9]{1,3}/;
  if (ipRegex.test(inputUrl)) {
    flags.push("Uses raw IP address instead of domain name");
    riskScore += 40;
  }

  // 4. Excessive Length (Obfuscation attempt)
  if (inputUrl.length > 75) {
    flags.push("URL is unusually long (>75 chars)");
    riskScore += 10;
  }

  // 5. Multiple subdomains
  const domainPart = inputUrl.split('/')[2] || '';
  if ((domainPart.match(/\./g) || []).length > 3) {
    flags.push("Excessive subdomains detected");
    riskScore += 15;
  }

  return {
    isSuspicious: riskScore >= 30,
    riskScore: Math.min(riskScore, 100),
    flags,
  };
};
import {
  getStoredAccessToken,
  isWithinPostLoginGracePeriod,
  markLoginCompleted,
  shouldShowSessionExpiredAlert,
  LOGIN_COMPLETED_AT_KEY,
  POST_LOGIN_GRACE_MS
} from './session-auth.config';

describe('session-auth.config', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should store the login completion timestamp', () => {
    markLoginCompleted();
    expect(sessionStorage.getItem(LOGIN_COMPLETED_AT_KEY)).toBeTruthy();
  });

  it('should be inside the grace period immediately after login', () => {
    markLoginCompleted();
    expect(isWithinPostLoginGracePeriod()).toBeTrue();
    expect(shouldShowSessionExpiredAlert()).toBeFalse();
  });

  it('should leave the grace period after the timeout', () => {
    sessionStorage.setItem(LOGIN_COMPLETED_AT_KEY, String(Date.now() - POST_LOGIN_GRACE_MS - 1));
    expect(isWithinPostLoginGracePeriod()).toBeFalse();
    expect(shouldShowSessionExpiredAlert()).toBeTrue();
  });

  it('should return false when no login timestamp is stored', () => {
    expect(isWithinPostLoginGracePeriod()).toBeFalse();
  });

  it('should read a JSON string token from localStorage', () => {
    localStorage.setItem('token', JSON.stringify('abc123'));
    expect(getStoredAccessToken()).toBe('abc123');
  });

  it('should return an empty string for missing or invalid tokens', () => {
    expect(getStoredAccessToken()).toBe('');
    localStorage.setItem('token', 'not-json');
    expect(getStoredAccessToken()).toBe('');
    localStorage.setItem('token', JSON.stringify({ token: 'abc' }));
    expect(getStoredAccessToken()).toBe('');
  });
});

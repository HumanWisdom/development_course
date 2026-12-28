import { SignupCredentialsService } from './signup-credentials.service';

describe('SignupCredentialsService', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('stores and restores credentials', () => {
    const service = new SignupCredentialsService();
    service.set('user@example.com', 'secret');
    expect(service.email).toBe('user@example.com');
    expect(service.password).toBe('secret');
    expect(service.hasCredentials()).toBeTrue();

    const restored = new SignupCredentialsService();
    expect(restored.email).toBe('user@example.com');
    expect(restored.password).toBe('secret');
  });

  it('clears credentials', () => {
    const service = new SignupCredentialsService();
    service.set('user@example.com', 'secret');
    service.clear();
    expect(service.hasCredentials()).toBeFalse();
    expect(sessionStorage.getItem('pendingSignupCredentials')).toBeNull();
  });

  it('ignores malformed stored credentials', () => {
    sessionStorage.setItem('pendingSignupCredentials', '{bad');
    const service = new SignupCredentialsService();
    expect(service.hasCredentials()).toBeFalse();
  });
});

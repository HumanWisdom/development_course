import { buildAwsCognitoAuthConfig } from './aws-cognito-auth.config';

describe('buildAwsCognitoAuthConfig', () => {
  it('should build adult Cognito auth settings', () => {
    const config = buildAwsCognitoAuthConfig('adults');
    expect(config.configId).toBe('aws-cognito-adults');
    expect(config.unauthorizedRoute).toBe('/adults/onboarding/login');
    expect(config.responseType).toBe('code');
    expect(config.redirectUrl).toContain('/adults/');
  });

  it('should build teenager Cognito auth settings', () => {
    const config = buildAwsCognitoAuthConfig('teenagers');
    expect(config.configId).toBe('aws-cognito-teenagers');
    expect(config.forbiddenRoute).toBe('/teenagers/onboarding/login');
    expect(config.redirectUrl).toContain('/teenagers/');
  });
});

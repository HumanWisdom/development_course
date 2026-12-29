import { environment } from '../../environments/environment';
import {
  AWS_SSO_LOGIN_METHOD,
  AWS_SSO_LOGIN_STORAGE_KEY,
  LOGIN_METHOD_STORAGE_KEY,
  buildAwsCognitoHostedLogoutUrl,
  buildAwsCognitoWellKnownEndpoints,
  clearStaleAwsCognitoOidcCache,
  getAwsCognitoLogoutUrl,
  getAwsCognitoRedirectUrl,
  getAwsCognitoTokenEndpointUrl,
  getAwsCognitoWellKnownConfigurationUrl,
  isAwsSsoLoginVisible,
  isAwsSsoSession,
  redirectToAwsCognitoLogout
} from './aws-cognito.config';

describe('aws-cognito.config', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('hides SSO login unless the storage flag is set', () => {
    expect(isAwsSsoLoginVisible()).toBeFalse();
    localStorage.setItem(AWS_SSO_LOGIN_STORAGE_KEY, 'T');
    expect(isAwsSsoLoginVisible()).toBeTrue();
  });

  it('builds Cognito hosted UI endpoints', () => {
    const endpoints = buildAwsCognitoWellKnownEndpoints();
    expect(getAwsCognitoWellKnownConfigurationUrl()).toContain('/.well-known/openid-configuration');
    expect(getAwsCognitoTokenEndpointUrl()).toContain('/oauth2/token');
    expect(endpoints.issuer).toBe(environment.awsCognito.authority);
    expect(endpoints.jwksUri).toContain('/.well-known/jwks.json');
  });

  it('uses local redirect and logout URLs on localhost', () => {
    expect(getAwsCognitoRedirectUrl('adults')).toContain('/adults/onboarding/login');
    expect(getAwsCognitoLogoutUrl('teenagers')).toContain('/teenagers/onboarding/login');
  });

  it('detects an AWS SSO session from login method or organization flags', () => {
    expect(isAwsSsoSession()).toBeFalse();
    localStorage.setItem(LOGIN_METHOD_STORAGE_KEY, AWS_SSO_LOGIN_METHOD);
    expect(isAwsSsoSession()).toBeTrue();
    localStorage.clear();
    localStorage.setItem('enterpriseOrganization', 'acme');
    expect(isAwsSsoSession()).toBeTrue();
  });

  it('builds a hosted logout URL', () => {
    const url = buildAwsCognitoHostedLogoutUrl('adults');
    expect(url).toContain('/logout?client_id=');
    expect(url).toContain(encodeURIComponent(environment.awsCognito.clientId));
  });

  it('replaces stale cognito-idp token endpoints in session storage', () => {
    sessionStorage.setItem('aws-cognito-adults', JSON.stringify({
      authWellKnownEndPoints: {
        tokenEndpoint: 'https://cognito-idp.eu-west-2.amazonaws.com/oauth2/token'
      }
    }));
    clearStaleAwsCognitoOidcCache();
    const stored = JSON.parse(sessionStorage.getItem('aws-cognito-adults') || '{}');
    expect(stored.authWellKnownEndPoints.tokenEndpoint).toBe(getAwsCognitoTokenEndpointUrl());
  });

  it('keeps a valid hosted UI token endpoint', () => {
    const expected = buildAwsCognitoWellKnownEndpoints();
    sessionStorage.setItem('aws-cognito-teenagers', JSON.stringify({
      authWellKnownEndPoints: expected
    }));
    clearStaleAwsCognitoOidcCache();
    const stored = JSON.parse(sessionStorage.getItem('aws-cognito-teenagers') || '{}');
    expect(stored.authWellKnownEndPoints.tokenEndpoint).toBe(expected.tokenEndpoint);
  });

  it('ignores malformed session entries', () => {
    sessionStorage.setItem('aws-cognito-adults', '{bad');
    expect(() => clearStaleAwsCognitoOidcCache()).not.toThrow();
  });

  it('builds the hosted logout URL used for redirects', () => {
    expect(buildAwsCognitoHostedLogoutUrl('adults')).toContain('/logout?client_id=');
    expect(typeof redirectToAwsCognitoLogout).toBe('function');
  });
});

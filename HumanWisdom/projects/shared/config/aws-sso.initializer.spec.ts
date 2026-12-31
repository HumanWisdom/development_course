import { awsSsoCallbackInitializer, awsSsoStorageCleanupInitializer } from './aws-sso.initializer';

describe('aws sso initializers', () => {
  it('should clear stale cache on storage cleanup', async () => {
    await expectAsync(awsSsoStorageCleanupInitializer()()).toBeResolved();
  });

  it('should skip token exchange when no authorization code is present', async () => {
    const oidc = { checkAuth: jasmine.createSpy('checkAuth') };
    await expectAsync(awsSsoCallbackInitializer(oidc as any)()).toBeResolved();
    expect(oidc.checkAuth).not.toHaveBeenCalled();
  });
});

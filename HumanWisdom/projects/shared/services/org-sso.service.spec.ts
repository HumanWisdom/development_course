import { TestBed } from '@angular/core/testing';
import { OrgSsoService } from './org-sso.service';

describe('OrgSsoService', () => {
  let service: OrgSsoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrgSsoService]
    });
    service = TestBed.inject(OrgSsoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should discover SSO by organization slug', (done) => {
    service.discover(undefined, 'humanwisdom').subscribe((result) => {
      expect(result.Found).toBeTrue();
      expect(result.OrganizationSlug).toBe('humanwisdom');
      expect(result.SsoEnabled).toBeTrue();
      done();
    });
  });

  it('should discover SSO by allowed email domain', (done) => {
    service.discover('user@humanwisdom.me').subscribe((result) => {
      expect(result.Found).toBeTrue();
      expect(result.OrganizationName).toBe('Human Wisdom');
      done();
    });
  });

  it('should discover SSO by an explicitly allowed email', (done) => {
    service.discover('betsy@humanwisdom.me').subscribe((result) => {
      expect(result.Found).toBeTrue();
      done();
    });
  });

  it('should return not found when email and org are missing', (done) => {
    service.discover().subscribe((result) => {
      expect(result.Found).toBeFalse();
      expect(result.Message).toContain('work email');
      done();
    });
  });

  it('should return not found for an unknown organization', (done) => {
    service.discover('user@unknown.example', 'missing-org').subscribe((result) => {
      expect(result.Found).toBeFalse();
      expect(result.Message).toContain('No organization SSO');
      done();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { GuestSessionService, GUEST_EMAIL } from './guest-session.service';
import { SharedService } from './shared.service';
import { ProgramType } from '../models/program-model';
import { environment } from '../../environments/environment';

describe('GuestSessionService', () => {
  let service: GuestSessionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GuestSessionService]
    });
    service = TestBed.inject(GuestSessionService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
    sessionStorage.clear();
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should treat a registered logged-in user as registered', () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('email', 'user@example.com');
    expect(service.isRegisteredUserLoggedIn()).toBeTrue();
  });

  it('should not treat a guest email as a registered user', () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('email', GUEST_EMAIL);
    expect(service.isRegisteredUserLoggedIn()).toBeFalse();
  });

  it('should detect auth endpoints', () => {
    expect(service.isAuthEndpoint(`${environment.apiURL}/login`)).toBeTrue();
    expect(service.isAuthEndpoint(`${environment.apiURL}/GetHomeContents`)).toBeFalse();
  });

  it('should return a stored token without calling login', (done) => {
    localStorage.setItem('token', JSON.stringify('stored-token'));
    service.getToken().subscribe((token) => {
      expect(token).toBe('stored-token');
      done();
    });
  });

  it('should log in as guest when no token is stored', (done) => {
    service.getToken().subscribe((token) => {
      expect(token).toBe('guest-token');
      expect(localStorage.getItem('token')).toBe(JSON.stringify('guest-token'));
      done();
    });

    const req = httpMock.expectOne((request) => request.url === `${environment.apiURL}/login`);
    expect(req.request.params.get('email')).toBe(GUEST_EMAIL);
    req.flush({ access_token: 'guest-token' });
  });

  it('should keep an existing token if login is already complete', (done) => {
    localStorage.setItem('isloggedin', 'T');
    service.getToken().subscribe((token) => {
      expect(token).toBe('');
      done();
    });
    const req = httpMock.expectOne((request) => request.url === `${environment.apiURL}/login`);
    req.flush({ access_token: 'guest-token' });
  });

  it('should return an empty token when guest login fails', (done) => {
    service.getToken().subscribe((token) => {
      expect(token).toBe('');
      done();
    });
    const req = httpMock.expectOne((request) => request.url === `${environment.apiURL}/login`);
    req.flush('error', { status: 500, statusText: 'Server Error' });
  });

  it('should await a guest token for anonymous API calls', () => {
    expect(service.shouldAwaitGuestToken(`${environment.apiURL}/GetHomeContents`)).toBeTrue();
  });

  it('should not await a guest token when a token is already stored', () => {
    localStorage.setItem('token', JSON.stringify('abc'));
    expect(service.shouldAwaitGuestToken(`${environment.apiURL}/GetHomeContents`)).toBeFalse();
  });
});

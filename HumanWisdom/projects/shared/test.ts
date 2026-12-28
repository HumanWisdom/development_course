import 'zone.js/testing';
import { getTestBed, TestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { AngularFireAnalytics } from '@angular/fire/analytics';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ToastrService } from 'ngx-toastr';

declare const require: {
    context(path: string, deep?: boolean, filter?: RegExp): {
        <T>(id: string): T;
        keys(): string[];
    };
};

// Handle unhandled promise rejections globally to prevent test runner from hanging
if (typeof window !== 'undefined') {
    window.addEventListener('unhandledrejection', (event) => {
        // Suppress navigation errors that occur in afterAll hooks
        if (event.reason && event.reason === 'Navigation error') {
            console.warn('Suppressed unhandled navigation error in test cleanup');
            event.preventDefault();
            return;
        }
        // Let other errors through
    });
}

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting(),
);

// Shared defaults so component specs can construct pages that inject analytics,
// HTTP, or route services without repeating the same providers in every file.
beforeEach(() => {
    TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [
            { provide: AngularFireAnalytics, useValue: { logEvent: () => {} } },
            { provide: ToastrService, useValue: { success: () => {}, error: () => {}, warning: () => {}, info: () => {} } },
            {
                provide: DeviceDetectorService,
                useValue: {
                    getDeviceInfo: () => ({ browser: 'Chrome', os: 'Mac', device: 'desktop' }),
                    isMobile: () => false,
                    isDesktop: () => true
                }
            },
            {
                provide: ActivatedRoute,
                useValue: {
                    params: of({}),
                    queryParams: of({}),
                    snapshot: {
                        params: {},
                        queryParams: {},
                        paramMap: { get: () => null },
                        queryParamMap: { get: () => null }
                    }
                }
            }
        ]
    });
});

// // Then we find all the tests.
// const context = require.context('./', true, /\.spec\.ts$/);
// // And load the modules.
// context.keys().map(context);

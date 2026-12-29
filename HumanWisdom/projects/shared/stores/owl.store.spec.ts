import { TestBed } from '@angular/core/testing';
import { OwlStore } from './owl.store';

describe('OwlStore', () => {
  let store: OwlStore;

  beforeEach(() => {
    localStorage.removeItem('owl_component_state');
    TestBed.configureTestingModule({
      providers: [OwlStore]
    });
    store = TestBed.inject(OwlStore);
  });

  afterEach(() => {
    localStorage.removeItem('owl_component_state');
  });

  it('starts enabled and not initialized', () => {
    expect(store.getIsEnabled()).toBeTrue();
    expect(store.getIsInitialized()).toBeFalse();
    expect(store.getShouldShow()).toBeTrue();
  });

  it('marks the owl as initialized and persists state', () => {
    store.markAsInitialized();
    expect(store.getIsInitialized()).toBeTrue();
    expect(store.getShouldShow()).toBeFalse();
    expect(localStorage.getItem('owl_component_state')).toContain('"isInitialized":true');
  });

  it('disables and re-enables the owl', () => {
    store.disable();
    expect(store.getIsEnabled()).toBeFalse();
    expect(store.getShouldShow()).toBeFalse();
    store.enable();
    expect(store.getIsEnabled()).toBeTrue();
  });

  it('updates partial state', () => {
    store.updateState({ isEnabled: false, isInitialized: true });
    expect(store.getIsEnabled()).toBeFalse();
    expect(store.getIsInitialized()).toBeTrue();
  });

  it('resets to the initial state', () => {
    store.markAsInitialized();
    store.disable();
    store.reset();
    expect(store.getIsEnabled()).toBeTrue();
    expect(store.getIsInitialized()).toBeFalse();
    expect(localStorage.getItem('owl_component_state')).toBeNull();
  });

  it('restores persisted state on construction', () => {
    localStorage.setItem('owl_component_state', JSON.stringify({
      isEnabled: false,
      isInitialized: true,
      lastUpdated: new Date().toISOString()
    }));
    const restored = new OwlStore();
    expect(restored.getIsEnabled()).toBeFalse();
    expect(restored.getIsInitialized()).toBeTrue();
  });

  it('clears malformed persisted state', () => {
    spyOn(console, 'error');
    localStorage.setItem('owl_component_state', '{not-json');
    const restored = new OwlStore();
    expect(restored.getIsEnabled()).toBeTrue();
    expect(localStorage.getItem('owl_component_state')).toBeNull();
  });
});

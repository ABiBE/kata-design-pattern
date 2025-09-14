import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideZonelessChangeDetection } from '@angular/core';

function getByTestId(root: HTMLElement, testId: string): HTMLElement | null {
  return root.querySelector(`[data-testid="${testId}"]`);
}

describe('App E2E', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(
          [
            {
              path: '',
              children: routes,
              component: App,
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  it('should bootstrap the app and show the top navigation', async () => {
    await harness.navigateByUrl('');
    const fixture = harness.fixture;

    const host = fixture.nativeElement as HTMLElement;
    const topNav = getByTestId(host, 'top-nav');
    expect(topNav).toBeTruthy();

    expect(getByTestId(host, 'nav-wearer')).toBeTruthy();
    expect(getByTestId(host, 'nav-order')).toBeTruthy();
    expect(getByTestId(host, 'nav-delivery')).toBeTruthy();
  });

  it('should redirect to /wearer by default and render the wearer form', async () => {
    await harness.navigateByUrl('');
    const fixture = harness.fixture;

    const host = fixture.nativeElement as HTMLElement;

    expect(getByTestId(host, 'group-wearerId')).toBeTruthy();
    expect(getByTestId(host, 'group-orderId')).toBeNull();
    expect(getByTestId(host, 'group-deliveryId')).toBeNull();
  });

  it('should navigate via the menu to Order and then Delivery and update the form fields accordingly', async () => {
    await harness.navigateByUrl('');
    const fixture = harness.fixture;
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;

    // Click Order tab
    const orderLink = getByTestId(host, 'nav-order') as HTMLAnchorElement;
    orderLink.click();
    await fixture.whenStable();

    expect(getByTestId(host, 'group-orderId')).toBeTruthy();
    expect(getByTestId(host, 'group-wearerId')).toBeNull();
    expect(getByTestId(host, 'group-deliveryId')).toBeNull();

    const deliveryLink = getByTestId(host, 'nav-delivery') as HTMLAnchorElement;
    deliveryLink.click();
    await fixture.whenStable();

    expect(getByTestId(host, 'group-deliveryId')).toBeTruthy();
    expect(getByTestId(host, 'group-orderId')).toBeNull();
    expect(getByTestId(host, 'group-wearerId')).toBeNull();

    // Back to Wearer
    const wearerLink = getByTestId(host, 'nav-wearer') as HTMLAnchorElement;
    wearerLink.click();
    await fixture.whenStable();

    expect(getByTestId(host, 'group-wearerId')).toBeTruthy();
    expect(getByTestId(host, 'group-orderId')).toBeNull();
    expect(getByTestId(host, 'group-deliveryId')).toBeNull();
  });
});

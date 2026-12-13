import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initHomePage } from './pages/home.js';
import { initMyFavoritesPage } from './pages/my-favorites.js';
import { initRestaurantDetailsPage } from './pages/restaurant-details.js';
import { initMyBookingsPage } from './pages/my-bookings.js';
import { initExplorePage } from './pages/explore.js';
import { initMyReviewsPage } from './pages/my-reviews.js';
import { initLoginPage } from './pages/login.js';
import { initRegisterPage } from './pages/register.js';
import { initVerifyEmailPage } from './pages/verify-email.js';
import { getCurrentUser, loadCurrentUser } from './services/auth.service.js';
import { STORAGE_KEYS } from './config/constants.js';
import { getStoredValue } from './utils/storage.js';
import { requireVerifiedUser } from './utils/favorite-access.js';
import { initMotion } from './utils/motion.js';
import { applySavedLanguagePreference, initLanguage } from './utils/i18n.js';

// Restore the saved theme before adding shared page components.
function initializeTheme() {
  const savedTheme = getStoredValue(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', savedTheme === 'dark' || (!savedTheme && prefersDark));
}

let authLoadFailed = false;

// Keep keyboard focus inside the active modal dialog.
function initializeModalFocusTrap() {
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const modal = [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
      .find((item) => !item.classList.contains('hidden') && item.getClientRects().length > 0);
    if (!modal) return;

    const focusable = [...modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )].filter((item) => item.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      modal.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
}

// Send visitors to sign in before loading a page that contains personal data.
function initializeProtectedPage(selector, initializePage, accessCheck = () => Boolean(getCurrentUser())) {
  if (!document.querySelector(selector)) return;
  if (authLoadFailed) {
    const page = document.querySelector(selector);
    page.innerHTML = '<section class="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-900" role="alert">Could not check your sign-in status. Refresh the page or try again later.</section>';
    return;
  }
  if (!accessCheck()) return;
  initializePage();
}

async function startApp() {
  initializeTheme();
  initializeModalFocusTrap();
  // Translate the page before waiting for the authentication request.
  applySavedLanguagePreference();
  initLanguage();
  try {
    await loadCurrentUser();
  } catch {
    authLoadFailed = true;
  }

  renderNavbar(document.querySelector('#site-header'));
  renderFooter(document.querySelector('#site-footer'));

  if (document.querySelector('[data-home-page]')) initHomePage();
  if (document.querySelector('[data-explore-page]')) initExplorePage();
  initializeProtectedPage('[data-favorites-page]', initMyFavoritesPage, requireVerifiedUser);
  if (document.querySelector('[data-restaurant-details-page]')) initRestaurantDetailsPage();
  initializeProtectedPage('[data-my-bookings-page]', initMyBookingsPage, requireVerifiedUser);
  initializeProtectedPage('[data-my-reviews-page]', initMyReviewsPage, requireVerifiedUser);
  if (document.querySelector('[data-login-page]')) initLoginPage();
  if (document.querySelector('[data-register-page]')) initRegisterPage();
  if (document.querySelector('[data-verify-email-page]')) initVerifyEmailPage();
  initMotion();
}

startApp();

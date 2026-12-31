/**
 * 문제 풀이 화면 하단 소형 배너 광고 어댑터
 *
 * - Capacitor 네이티브 앱(@capacitor-community/admob 설치 시):
 *   실제 Google AdMob 하단 배너(BOTTOM_CENTER)를 자동 표시/숨김 처리합니다.
 * - 웹 / PWA 환경:
 *   하단 52px 위치에 깔끔한 배너 영역을 표시해 레이아웃을 미리 확인하고,
 *   추후 AdMob 앱 패키징 시 동일한 공간에 네이티브 배너가 겹쳐지도록 설계되었습니다.
 *
 * Google Play 정식 출시 시 아래 bannerId를 본인 AdMob 배너 단위 ID로 교체하고
 * isTesting을 false로 변경하세요.
 */
export const AD_CONFIG = {
  enabled: true,
  isTesting: true,
  // Google 공식 Android 테스트 배너 ID
  androidBannerId: 'ca-app-pub-3940256099942544/6300978111',
  // Google 공식 iOS 테스트 배너 ID
  iosBannerId: 'ca-app-pub-3940256099942544/2934735716',
};

let admobInitialized = false;
let nativeBannerVisible = false;

function getNativeAdMob() {
  return window.Capacitor?.Plugins?.AdMob || null;
}

function getPlatform() {
  return window.Capacitor?.getPlatform?.() || 'web';
}

export async function syncQuizBanner(show) {
  if (!AD_CONFIG.enabled) return;

  const admob = getNativeAdMob();
  if (!admob) return; // 웹/PWA는 DOM 배너 슬롯 사용

  try {
    if (!admobInitialized) {
      await admob.initialize({
        initializeForTesting: AD_CONFIG.isTesting,
      });
      admobInitialized = true;
    }

    if (show && !nativeBannerVisible) {
      const adId =
        getPlatform() === 'ios'
          ? AD_CONFIG.iosBannerId
          : AD_CONFIG.androidBannerId;
      await admob.showBanner({
        adId,
        adSize: 'BANNER',
        position: 'BOTTOM_CENTER',
        margin: 0,
        isTesting: AD_CONFIG.isTesting,
      });
      nativeBannerVisible = true;
    } else if (!show && nativeBannerVisible) {
      await admob.hideBanner();
      nativeBannerVisible = false;
    }
  } catch {
    // 네이티브 플러그인 미설치/실패 시 조용히 무시
  }
}

export function renderQuizBannerSlot() {
  if (!AD_CONFIG.enabled) return '';
  // 네이티브 AdMob이 동작 중이면 하단 여백만 확보
  if (getNativeAdMob()) {
    return `<div class="ad-banner-spacer" aria-hidden="true"></div>`;
  }

  return `
    <div class="ad-banner-bar" role="complementary" aria-label="광고 배너">
      <span class="ad-pill">AD</span>
      <span class="ad-banner-text">하단 배너 영역 · Google AdMob 연동 준비됨</span>
    </div>
  `;
}

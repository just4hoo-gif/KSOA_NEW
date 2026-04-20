/**
 * layout.js
 * nav와 footer를 _partials/에서 불러오고, 현재 페이지에 맞게 active 클래스를 자동 설정합니다.
 *
 * 사용법: 각 HTML 파일 </body> 바로 앞에 아래 한 줄 추가
 *   <script src="layout.js"></script>
 *
 * 주의: file:// 프로토콜로 직접 열면 CORS 오류가 발생합니다.
 *       VS Code Live Server 또는 로컬 웹서버(예: python -m http.server)를 사용하세요.
 */

(function () {
  // 현재 파일명 → 어느 nav 항목을 active로 할지 매핑
  const PAGE_MAP = {
    'index.html': 'home',
    '': 'home',          // 루트 경로
    'about.html': 'about',
    'education.html': 'education',
    'apply.html': 'education',   // apply는 교육 메뉴 하위
    'training.html': 'training',
    'support.html': 'support',
  };

  /** 경로에서 파일명만 추출 */
  function getFilename() {
    const path = window.location.pathname;
    return path.substring(path.lastIndexOf('/') + 1) || '';
  }

  /** active 클래스 적용 */
  function applyActive(navKey) {
    if (!navKey) return;

    // 데스크톱 nav 링크
    document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
      if (link.dataset.nav === navKey) {
        link.classList.add('active');
      }
    });

    // 모바일 nav 링크
    document.querySelectorAll('.mobile-nav-link[data-nav]').forEach(function (link) {
      if (link.dataset.nav === navKey) {
        link.classList.add('active');
      }
    });
  }

  /** nav + 모바일 토글 함수 등록 */
  function initNavScripts() {
    window.toggleMobile = function () {
      document.getElementById('mobileMenu').classList.toggle('open');
    };
    window.toggleMobileSub = function (id) {
      var item = document.getElementById(id);
      item.classList.toggle('mob-open');
      item.querySelector('.mobile-sub').classList.toggle('open');
    };
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) {
        var m = document.getElementById('mobileMenu');
        if (m) m.classList.remove('open');
      }
    });
  }

  /** HTML 파셜을 fetch해서 placeholder에 삽입 */
  function loadPartial(placeholderId, url, callback) {
    var el = document.getElementById(placeholderId);
    if (!el) return;
    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load ' + url);
        return res.text();
      })
      .then(function (html) {
        el.outerHTML = html;
        if (callback) callback();
      })
      .catch(function (err) {
        console.error('[layout.js]', err);
      });
  }

  // 실행
  var currentNav = PAGE_MAP[getFilename()];

  loadPartial('nav-placeholder', '_partials/nav.html', function () {
    initNavScripts();
    applyActive(currentNav);
  });

  loadPartial('footer-placeholder', '_partials/footer.html');
})();

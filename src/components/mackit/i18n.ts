export type LangCode = 'en' | 'vi' | 'zh' | 'ja' | 'ko' | 'es';

export interface LandingStep {
    num: string;
    title: string;
    body: string;
}

export interface LandingWhy {
    title: string;
    body: string;
}

export interface LandingT {
    eyebrow: string;
    headingLine1: string;
    headingPre: string;
    headingAccent: string;
    headingPost: string;
    lead: string;
    ctaLabel: string;
    ctaGhost: string;
    howLabel: string;
    howTitle: string;
    steps: [LandingStep, LandingStep, LandingStep];
    statsLabel: string;
    statsTitle: string;
    statApps: string;
    statCategories: string;
    statPresets: string;
    statLanguages: string;
    whyLabel: string;
    whyTitle: string;
    why: [LandingWhy, LandingWhy, LandingWhy, LandingWhy];
    readyLabel: string;
    readyTitle: string;
}

export const LANDING_TRANSLATIONS: Record<LangCode, LandingT> = {
    en: {
        eyebrow: '// homebrew installer · v.alpha · open source',
        headingLine1: 'install your mac,',
        headingPre: 'in ',
        headingAccent: 'one paste',
        headingPost: '.',
        lead: 'mackit turns a click-through grid of mac apps into a single brew command. pick what you need, copy, paste in terminal. no installer, no signup, no tracking.',
        ctaLabel: '$ launch mackit →',
        ctaGhost: 'see how it works',
        howLabel: '// how it works',
        howTitle: 'three steps. zero ceremony.',
        steps: [
            {
                num: '01',
                title: 'pick apps',
                body: 'tap through a curated grid of mac apps. presets cover new mac, dev, frontend, designer.'
            },
            {
                num: '02',
                title: 'copy command',
                body: 'mackit assembles one brew command — casks and formulae merged, deduped, ready.'
            },
            {
                num: '03',
                title: 'paste in terminal',
                body: 'open terminal, paste, hit return. brew handles the rest. no installer, no GUI.'
            }
        ],
        statsLabel: '// by the numbers',
        statsTitle: 'a small tool, a wide net.',
        statApps: 'apps',
        statCategories: 'categories',
        statPresets: 'presets',
        statLanguages: 'languages',
        whyLabel: '// why mackit',
        whyTitle: 'fast, loud, honest.',
        why: [
            {
                title: 'no signup, no tracking',
                body: 'static page. selections live in your browser. share via url hash.'
            },
            { title: 'one command, every app', body: 'casks + formulae rolled into a single brew install line.' },
            { title: 'open source, contribute back', body: 'missing an app? submit it. PRs welcome.' },
            { title: 'six languages out of the box', body: 'english, tiếng việt, 中文, 日本語, 한국어, español.' }
        ],
        readyLabel: '// ready?',
        readyTitle: 'your mac, in one paste.'
    },
    vi: {
        eyebrow: '// trình cài qua homebrew · v.alpha · mã nguồn mở',
        headingLine1: 'cài mac của bạn,',
        headingPre: 'chỉ trong ',
        headingAccent: 'một lần dán',
        headingPost: '.',
        lead: 'mackit biến lưới ứng dụng mac thành một lệnh brew duy nhất. chọn những gì bạn cần, sao chép, dán vào terminal. không cần cài đặt, không đăng ký, không theo dõi.',
        ctaLabel: '$ khởi chạy mackit →',
        ctaGhost: 'xem cách hoạt động',
        howLabel: '// cách hoạt động',
        howTitle: 'ba bước. không rườm rà.',
        steps: [
            {
                num: '01',
                title: 'chọn ứng dụng',
                body: 'duyệt qua lưới ứng dụng mac. preset bao gồm mac mới, lập trình, frontend, thiết kế.'
            },
            {
                num: '02',
                title: 'sao chép lệnh',
                body: 'mackit tổng hợp một lệnh brew — casks và formulae gộp lại, loại trùng, sẵn sàng.'
            },
            {
                num: '03',
                title: 'dán vào terminal',
                body: 'mở terminal, dán, nhấn enter. brew lo phần còn lại. không cần GUI.'
            }
        ],
        statsLabel: '// con số',
        statsTitle: 'công cụ nhỏ, phạm vi rộng.',
        statApps: 'ứng dụng',
        statCategories: 'danh mục',
        statPresets: 'preset',
        statLanguages: 'ngôn ngữ',
        whyLabel: '// tại sao mackit',
        whyTitle: 'nhanh, mạnh, trung thực.',
        why: [
            {
                title: 'không đăng ký, không theo dõi',
                body: 'trang tĩnh. lựa chọn lưu trong trình duyệt. chia sẻ qua url hash.'
            },
            { title: 'một lệnh, tất cả ứng dụng', body: 'casks + formulae gộp vào một dòng brew install.' },
            { title: 'mã nguồn mở, đóng góp lại', body: 'thiếu ứng dụng? gửi PR. chào mừng mọi đóng góp.' },
            { title: 'sáu ngôn ngữ có sẵn', body: 'english, tiếng việt, 中文, 日本語, 한국어, español.' }
        ],
        readyLabel: '// sẵn sàng?',
        readyTitle: 'mac của bạn, chỉ một lần dán.'
    },
    zh: {
        eyebrow: '// Homebrew 安装器 · v.alpha · 开源',
        headingLine1: '安装你的 Mac，',
        headingPre: '只需',
        headingAccent: '一次粘贴',
        headingPost: '。',
        lead: 'mackit 将 Mac 应用列表转换为一条 brew 命令。选择你需要的，复制，粘贴到终端。无需安装程序，无需注册，无跟踪。',
        ctaLabel: '$ 启动 mackit →',
        ctaGhost: '了解工作原理',
        howLabel: '// 工作原理',
        howTitle: '三步完成，简洁至上。',
        steps: [
            { num: '01', title: '选择应用', body: '浏览精选 Mac 应用列表。预设涵盖新 Mac、开发、前端、设计师。' },
            {
                num: '02',
                title: '复制命令',
                body: 'mackit 生成一条 brew 命令 — casks 和 formulae 合并、去重，随时可用。'
            },
            { num: '03', title: '粘贴到终端', body: '打开终端，粘贴，回车。brew 搞定剩下的。无需 GUI。' }
        ],
        statsLabel: '// 数字',
        statsTitle: '小工具，大覆盖。',
        statApps: '应用',
        statCategories: '分类',
        statPresets: '预设',
        statLanguages: '语言',
        whyLabel: '// 为什么选 mackit',
        whyTitle: '快速、直接、诚实。',
        why: [
            { title: '无注册，无跟踪', body: '静态页面。选择保存在浏览器中。通过 URL hash 分享。' },
            { title: '一条命令，所有应用', body: 'casks + formulae 合并为一行 brew install。' },
            { title: '开源，欢迎贡献', body: '缺少某个应用？提交 PR，欢迎贡献。' },
            { title: '开箱即用六种语言', body: 'english, tiếng việt, 中文, 日本語, 한국어, español。' }
        ],
        readyLabel: '// 准备好了吗？',
        readyTitle: '你的 Mac，一次粘贴搞定。'
    },
    ja: {
        eyebrow: '// Homebrew インストーラ · v.alpha · オープンソース',
        headingLine1: 'Macをセットアップ、',
        headingPre: 'たった',
        headingAccent: 'ワンペースト',
        headingPost: 'で。',
        lead: 'mackitはMacアプリのグリッドを1つのbrewコマンドに変換します。必要なものを選び、コピーして、ターミナルに貼り付けるだけ。インストーラ不要、登録不要、トラッキングなし。',
        ctaLabel: '$ mackit を起動 →',
        ctaGhost: '使い方を見る',
        howLabel: '// 使い方',
        howTitle: '3ステップ。手間なし。',
        steps: [
            {
                num: '01',
                title: 'アプリを選ぶ',
                body: 'Macアプリのグリッドを見て選択。新しいMac、開発、フロントエンド、デザイナー向けプリセットあり。'
            },
            {
                num: '02',
                title: 'コマンドをコピー',
                body: 'mackitがbrewコマンドを生成 — caskとformulaeをまとめ、重複排除して準備完了。'
            },
            {
                num: '03',
                title: 'ターミナルに貼り付け',
                body: 'ターミナルを開き、貼り付け、Enterキーを押す。あとはbrewが処理します。GUIなし。'
            }
        ],
        statsLabel: '// 数字で見る',
        statsTitle: '小さなツール、広いカバレッジ。',
        statApps: 'アプリ',
        statCategories: 'カテゴリ',
        statPresets: 'プリセット',
        statLanguages: '言語',
        whyLabel: '// なぜ mackit？',
        whyTitle: '速く、シンプルで、正直。',
        why: [
            { title: '登録なし、追跡なし', body: '静的ページ。選択はブラウザに保存。URLハッシュで共有。' },
            { title: '1つのコマンドで全アプリ', body: 'cask + formulaeを1行のbrew installにまとめます。' },
            { title: 'オープンソース、貢献歓迎', body: 'アプリが足りない？PRを送ってください。' },
            { title: '6言語に対応', body: 'english, tiếng việt, 中文, 日本語, 한국어, español。' }
        ],
        readyLabel: '// 準備はいい？',
        readyTitle: 'あなたのMac、ワンペーストで。'
    },
    ko: {
        eyebrow: '// Homebrew 설치 도구 · v.alpha · 오픈 소스',
        headingLine1: 'Mac을 설치하세요,',
        headingPre: '단 ',
        headingAccent: '한 번의 붙여넣기',
        headingPost: '로.',
        lead: 'mackit은 Mac 앱 목록을 하나의 brew 명령어로 변환합니다. 필요한 것을 선택하고, 복사하고, 터미널에 붙여넣으세요. 설치 프로그램 없음, 회원가입 없음, 추적 없음.',
        ctaLabel: '$ mackit 실행 →',
        ctaGhost: '작동 방식 보기',
        howLabel: '// 작동 방식',
        howTitle: '세 단계. 복잡함 없음.',
        steps: [
            {
                num: '01',
                title: '앱 선택',
                body: '엄선된 Mac 앱 목록을 탐색하세요. 새 Mac, 개발, 프론트엔드, 디자이너 프리셋 제공.'
            },
            {
                num: '02',
                title: '명령어 복사',
                body: 'mackit이 brew 명령어를 생성합니다 — cask와 formulae를 합치고 중복 제거 후 준비 완료.'
            },
            {
                num: '03',
                title: '터미널에 붙여넣기',
                body: '터미널을 열고, 붙여넣고, 엔터를 누르세요. 나머지는 brew가 처리합니다. GUI 없음.'
            }
        ],
        statsLabel: '// 숫자로 보기',
        statsTitle: '작은 도구, 넓은 범위.',
        statApps: '앱',
        statCategories: '카테고리',
        statPresets: '프리셋',
        statLanguages: '언어',
        whyLabel: '// 왜 mackit인가',
        whyTitle: '빠르고, 직관적이고, 투명하게.',
        why: [
            { title: '회원가입 없음, 추적 없음', body: '정적 페이지. 선택은 브라우저에 저장. URL 해시로 공유.' },
            { title: '하나의 명령어, 모든 앱', body: 'cask + formulae를 하나의 brew install 줄에 통합.' },
            { title: '오픈 소스, 기여 환영', body: '앱이 없나요? PR을 보내주세요.' },
            { title: '6개 언어 기본 지원', body: 'english, tiếng việt, 中文, 日本語, 한국어, español.' }
        ],
        readyLabel: '// 준비됐나요?',
        readyTitle: '당신의 Mac, 한 번의 붙여넣기로.'
    },
    es: {
        eyebrow: '// instalador homebrew · v.alpha · código abierto',
        headingLine1: 'instala tu mac,',
        headingPre: 'en ',
        headingAccent: 'un solo paste',
        headingPost: '.',
        lead: 'mackit convierte una cuadrícula de apps de mac en un único comando brew. elige lo que necesitas, copia, pega en la terminal. sin instalador, sin registro, sin rastreo.',
        ctaLabel: '$ lanzar mackit →',
        ctaGhost: 'ver cómo funciona',
        howLabel: '// cómo funciona',
        howTitle: 'tres pasos. cero ceremonia.',
        steps: [
            {
                num: '01',
                title: 'elige apps',
                body: 'navega por una cuadrícula de apps para mac. los presets cubren mac nuevo, dev, frontend, diseñador.'
            },
            {
                num: '02',
                title: 'copia el comando',
                body: 'mackit genera un comando brew — casks y formulae combinados, deduplicados, listos.'
            },
            {
                num: '03',
                title: 'pega en la terminal',
                body: 'abre la terminal, pega, pulsa enter. brew hace el resto. sin GUI.'
            }
        ],
        statsLabel: '// en números',
        statsTitle: 'una herramienta pequeña, una red amplia.',
        statApps: 'apps',
        statCategories: 'categorías',
        statPresets: 'presets',
        statLanguages: 'idiomas',
        whyLabel: '// por qué mackit',
        whyTitle: 'rápido, directo, honesto.',
        why: [
            {
                title: 'sin registro, sin rastreo',
                body: 'página estática. las selecciones viven en tu navegador. comparte por url hash.'
            },
            { title: 'un comando, todas las apps', body: 'casks + formulae en una sola línea de brew install.' },
            { title: 'código abierto, contribuye', body: '¿falta una app? envíala. los PRs son bienvenidos.' },
            { title: 'seis idiomas de serie', body: 'english, tiếng việt, 中文, 日本語, 한국어, español.' }
        ],
        readyLabel: '// ¿listo?',
        readyTitle: 'tu mac, en un solo paste.'
    }
};

export interface Translations {
    tagline: string;
    searchPlaceholder: string;
    noBrewLabel: string;
    dismiss: string;
    presetsLabel: string;
    presets: Record<string, string>;
    cats: Record<string, string>;
    selectAll: string;
    deselectAll: string;
    selectedCount: (n: number) => string;
    reset: string;
    share: string;
    shareOk: string;
    copyCmd: string;
    copyOk: string;
    kbdHint: string;
    noResults: (q: string) => string;
}

export interface LangOption {
    code: LangCode;
    native: string;
}

export const LANG_OPTIONS: LangOption[] = [
    { code: 'en', native: 'English' },
    { code: 'vi', native: 'Tiếng Việt' },
    { code: 'zh', native: '中文' },
    { code: 'ja', native: '日本語' },
    { code: 'ko', native: '한국어' },
    { code: 'es', native: 'Español' }
];

export const DEFAULT_LANG: LangCode = 'en';

export const TRANSLATIONS: Record<LangCode, Translations> = {
    en: {
        tagline: '// select apps → copy brew command → paste in terminal → done.',
        searchPlaceholder: 'search apps... ( / )',
        noBrewLabel: '// no homebrew?',
        dismiss: 'dismiss ×',
        presetsLabel: '// quick presets:',
        presets: { 'new-mac': 'new mac setup', dev: 'dev setup', frontend: 'frontend dev', designer: 'designer' },
        cats: {
            all: 'all apps',
            browsers: 'browsers',
            dev: 'development',
            terminals: 'terminals & shell',
            productivity: 'productivity',
            communication: 'communication',
            media: 'media',
            design: 'design',
            utilities: 'utilities'
        },
        selectAll: 'select all',
        deselectAll: 'deselect all',
        selectedCount: (n) => `${n} app${n !== 1 ? 's' : ''} selected`,
        reset: 'reset',
        share: 'share',
        shareOk: '✓ link copied!',
        copyCmd: 'copy command',
        copyOk: '✓ copied!',
        kbdHint: 'press / to search',
        noResults: (q) => `no results for "${q}"`
    },
    vi: {
        tagline: '// chọn ứng dụng → sao chép lệnh brew → dán vào terminal → xong.',
        searchPlaceholder: 'tìm ứng dụng... ( / )',
        noBrewLabel: '// chưa có homebrew?',
        dismiss: 'đóng ×',
        presetsLabel: '// cấu hình nhanh:',
        presets: { 'new-mac': 'mac mới', dev: 'lập trình', frontend: 'frontend', designer: 'thiết kế' },
        cats: {
            all: 'tất cả',
            browsers: 'trình duyệt',
            dev: 'lập trình',
            terminals: 'terminal & shell',
            productivity: 'năng suất',
            communication: 'liên lạc',
            media: 'phương tiện',
            design: 'thiết kế',
            utilities: 'tiện ích'
        },
        selectAll: 'chọn tất cả',
        deselectAll: 'bỏ chọn tất cả',
        selectedCount: (n) => `đã chọn ${n} ứng dụng`,
        reset: 'đặt lại',
        share: 'chia sẻ',
        shareOk: '✓ đã sao chép liên kết!',
        copyCmd: 'sao chép lệnh',
        copyOk: '✓ đã sao chép!',
        kbdHint: 'nhấn / để tìm kiếm',
        noResults: (q) => `không tìm thấy "${q}"`
    },
    zh: {
        tagline: '// 选择应用 → 复制 brew 命令 → 粘贴到终端 → 完成。',
        searchPlaceholder: '搜索应用... ( / )',
        noBrewLabel: '// 没有 Homebrew？',
        dismiss: '关闭 ×',
        presetsLabel: '// 快速预设：',
        presets: { 'new-mac': '新 Mac 配置', dev: '开发环境', frontend: '前端开发', designer: '设计师' },
        cats: {
            all: '全部',
            browsers: '浏览器',
            dev: '开发工具',
            terminals: '终端',
            productivity: '效率',
            communication: '通讯',
            media: '媒体',
            design: '设计',
            utilities: '工具'
        },
        selectAll: '全选',
        deselectAll: '取消全选',
        selectedCount: (n) => `已选 ${n} 个应用`,
        reset: '重置',
        share: '分享',
        shareOk: '✓ 链接已复制！',
        copyCmd: '复制命令',
        copyOk: '✓ 已复制！',
        kbdHint: '按 / 搜索',
        noResults: (q) => `未找到 "${q}"`
    },
    ja: {
        tagline: '// アプリを選択 → brew コマンドをコピー → ターミナルに貼り付け → 完了。',
        searchPlaceholder: 'アプリを検索... ( / )',
        noBrewLabel: '// Homebrew がない？',
        dismiss: '閉じる ×',
        presetsLabel: '// クイックプリセット：',
        presets: { 'new-mac': '新しい Mac', dev: '開発環境', frontend: 'フロントエンド', designer: 'デザイナー' },
        cats: {
            all: 'すべて',
            browsers: 'ブラウザ',
            dev: '開発',
            terminals: 'ターミナル',
            productivity: '生産性',
            communication: '通信',
            media: 'メディア',
            design: 'デザイン',
            utilities: 'ツール'
        },
        selectAll: 'すべて選択',
        deselectAll: '選択解除',
        selectedCount: (n) => `${n} 個選択中`,
        reset: 'リセット',
        share: '共有',
        shareOk: '✓ リンクをコピー！',
        copyCmd: 'コマンドをコピー',
        copyOk: '✓ コピー済み！',
        kbdHint: '/ キーで検索',
        noResults: (q) => `"${q}" が見つかりません`
    },
    ko: {
        tagline: '// 앱 선택 → brew 명령어 복사 → 터미널에 붙여넣기 → 완료.',
        searchPlaceholder: '앱 검색... ( / )',
        noBrewLabel: '// Homebrew가 없나요?',
        dismiss: '닫기 ×',
        presetsLabel: '// 빠른 프리셋:',
        presets: { 'new-mac': '새 Mac', dev: '개발 환경', frontend: '프론트엔드', designer: '디자이너' },
        cats: {
            all: '전체',
            browsers: '브라우저',
            dev: '개발',
            terminals: '터미널',
            productivity: '생산성',
            communication: '통신',
            media: '미디어',
            design: '디자인',
            utilities: '유틸리티'
        },
        selectAll: '모두 선택',
        deselectAll: '선택 해제',
        selectedCount: (n) => `${n}개 선택됨`,
        reset: '초기화',
        share: '공유',
        shareOk: '✓ 링크 복사됨!',
        copyCmd: '명령어 복사',
        copyOk: '✓ 복사됨!',
        kbdHint: '/ 키로 검색',
        noResults: (q) => `"${q}" 검색 결과 없음`
    },
    es: {
        tagline: '// elige apps → copia el comando brew → pégalo en la terminal → listo.',
        searchPlaceholder: 'buscar apps... ( / )',
        noBrewLabel: '// ¿sin homebrew?',
        dismiss: 'cerrar ×',
        presetsLabel: '// presets rápidos:',
        presets: { 'new-mac': 'mac nuevo', dev: 'entorno dev', frontend: 'frontend', designer: 'diseñador' },
        cats: {
            all: 'todas las apps',
            browsers: 'navegadores',
            dev: 'desarrollo',
            terminals: 'terminal & shell',
            productivity: 'productividad',
            communication: 'comunicación',
            media: 'multimedia',
            design: 'diseño',
            utilities: 'utilidades'
        },
        selectAll: 'seleccionar todo',
        deselectAll: 'deseleccionar todo',
        selectedCount: (n) => `${n} app${n !== 1 ? 's' : ''} seleccionada${n !== 1 ? 's' : ''}`,
        reset: 'reiniciar',
        share: 'compartir',
        shareOk: '✓ ¡enlace copiado!',
        copyCmd: 'copiar comando',
        copyOk: '✓ ¡copiado!',
        kbdHint: 'presiona / para buscar',
        noResults: (q) => `sin resultados para "${q}"`
    }
};

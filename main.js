// 몽글 테이머 소개 페이지. 언어 전환(ko · en · ja · zh-Hant), 스토어 버튼, 플레이 영상, 게임 화면 크게 보기.
// 한국어 글은 index.html에 있고, 다른 언어는 아래 T에 있다. 용어는 docs/store/listing.md와 게임 번역(data/i18n/)을 따른다.

// 스토어 주소. 출시 상태가 바뀌면 여기만 고친다(site/README.md «스토어 버튼»).
// *_LIVE가 false면 버튼을 «곧 출시»로 흐리게 두고 눌러도 이동하지 않는다.
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.hanwoo.mongletamer";
const GOOGLE_PLAY_LIVE = true;
// 비공개 테스트 동안 true: 히어로 · 푸터의 Google Play 버튼(.store)은 스토어가 아니라 이 페이지의 «테스트 참여» 절(#test)로 내려간다.
// 테스터가 아니면 스토어 상세 주소가 «찾을 수 없음»이기 때문이다. 테스트 절의 «Google Play에서 설치»는 테스터용이라 그대로 스토어로 간다. 정식 출시 뒤 false로.
const GOOGLE_PLAY_TESTING = true;
const APP_STORE_URL = "https://apps.apple.com/app/id6846372688";
const APP_STORE_LIVE = false; // iOS 출시 뒤 true로

const LANGS = ["ko", "en", "ja", "zh-Hant"];
const STORE_KEY = "mongle-site-lang";

// 언어마다 더 불러올 글꼴(게임과 같은 제목 · 본문 글꼴). 한국어 · 영어는 index.html의 Jua · Noto Sans KR로 충분하다.
const FONTS = {
  ja: "https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&family=Noto+Sans+JP:wght@400;700&display=swap",
  "zh-Hant": "https://fonts.googleapis.com/css2?family=Huninn&family=Noto+Sans+TC:wght@400;700&display=swap",
};

const POLICY = "https://woosanggyu.github.io/mongle-tamer-policy/";
const DISCORD = "https://discord.gg/vXJQDE6X5e";   // 공식 디스코드 영구 초대 링크(#1079)

const T = {
  en: {
    _title: "Mongle Tamer - Idle RPG of Cute Monsters",
    _desc: "Catch cute monsters and build your party! An idle collecting RPG where they keep growing while you're away. Join the Android closed test now.",
    skip: "Skip to content",
    name: "Mongle Tamer",
    menuLabel: "Menu",
    navScreens: "Screens",
    navMonsters: "Monsters",
    navFaq: "FAQ",
    langLabel: "Language",
    tagline: "Idle RPG of Cute Monsters",
    lead: "Catch cute monsters and build your party! They keep growing while you're away.",
    playSmall: "Android",
    soon: "Coming soon",
    discordSmall: "Community",
    heroTest: "Android closed test now open",
    testTitle: "Join the Android Closed Test",
    testIntro: "Before the official launch, we're running a closed test on Google Play. Become a tester and play Mongle Tamer before anyone else.",
    step1Title: "Join the test group",
    step1Text: "Join our Google Group with the Google account you'll install the game on.",
    step1Btn: "Join the group",
    step2Title: "Become a tester",
    step2Text: "With the same account, open the testing page and tap \"Become a tester\".",
    step2Btn: "Join the test",
    step3Title: "Install",
    step3Text: "Install Mongle Tamer from Google Play. It may take a few minutes to show up after you join.",
    step3Btn: "Get it on Google Play",
    note14Title: "Please play now and then for 14 days",
    note14Text: "The test needs to run for 14 days before we can launch. Please keep the app installed and open it for a moment each day. It really helps!",
    notePayTitle: "Please don't make purchases during the test",
    notePayText: "Please don't buy anything with real money during the test. If you find a bug or something feels off, let us know through the support page.",
    videoTitle: "Gameplay Video",
    videoText: "From auto-hunting to capturing and Starlight Summon. Recorded straight from the game.",
    videoAlt: "Mongle Tamer gameplay video: auto-hunting, capturing, and Starlight Summon",
    screensTitle: "Screens",
    screensText: "Tap a screen to see it larger.",
    monTitle: "397 Cute Monsters",
    monIntro: "Start in the forest and travel past Volcano Isle, Candy Village, and the Galaxy Sky, all the way to the Nightmare Wellspring. Fifteen regions await! Pick a Dart, shoot a weakened monster, and catch it yourself.",
    factCodex: "Codex species",
    factElements: "elements",
    factRegions: "regions",
    factParty: "in your party",
    evoTitle: "Evolve into New Forms",
    evoText: "Gather evolution materials and evolve your monsters. Even the same species has different Potential grades, so keep looking for a better one.",
    wildTitle: "Every Region Has Its Own Monsters",
    bossTitle: "Make Bosses Your Friends",
    bossText: "Defeat a boss, then take your one shot with a Boss Dart. If you succeed, that mighty boss joins your party.",
    starTitle: "Starlight, Moonlight & Sunlight Monsters",
    starText: "20 dazzling monsters found only in Starlight, Moonlight and Sunlight Summon. Every other monster can be met and caught out in the wild.",
    togetherTitle: "More Fun Together",
    wbTitle: "Take On the World Boss Together",
    wbText: "Everyone teams up against a giant boss that changes every week. Clear stages together and everyone gets rewards. Compete in the damage ranking, too.",
    guildTitle: "Guilds",
    guildText: "Join a guild, check in and donate together to level it up. Challenge the guild boss as a team and chat in guild chat.",
    shelterTitle: "Visit Your Friends' Shelters",
    shelterText: "In your Shelter, your monsters soak in the hot spring and take naps. Drop by a friend's Shelter to pet their monsters and sign the guestbook.",
    discordTitle: "Official Discord",
    discordText: "Get news and coupons first, and share monster brags and tips with other tamers. Bug reports and suggestions are welcome too.",
    discordJoin: "Join",
    faqTitle: "FAQ",
    q1: "Is it free to play?",
    a1: `Yes, it's free to download and play. The game includes ads and in-app purchases (including random items). You can see the odds on the <a href="${POLICY}probability.html" target="_blank" rel="noopener">Probability Information</a> page.`,
    q2: "Which devices can I play on?",
    a2: "Android phones can play now through the closed test. The iPhone version is coming soon. The game is played in portrait mode.",
    q3: "Is there an age requirement?",
    a3: "You must be 14 or older. We check your age and agreement to the terms when you first start.",
    q4: "Can I keep my progress on a new device?",
    a4: "Sign in with Google (or Apple on iPhone) and your progress is saved to your account, so you can continue on another device. Guest progress is lost if you delete the app, so link an account.",
    q5: "Do my monsters grow while the app is closed?",
    a5: "Yes. Rewards pile up for up to 8 hours while the app is closed, and you collect them all at once when you come back.",
    q6: "How do I delete my account?",
    a6: `You can delete your account in the game's settings. If you can't use the app, see the <a href="${POLICY}delete.html" target="_blank" rel="noopener">account deletion guide</a>.`,
    q7: "How do I contact you?",
    a7: `For bug reports and questions, please visit the <a href="${POLICY}support.html#en" target="_blank" rel="noopener">Support</a> page. You can also post in the bug report and suggestion boards on our <a href="${DISCORD}" target="_blank" rel="noopener">official Discord</a>.`,
    footLabel: "Policies and support",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    probability: "Probability Information",
    delete: "Account Deletion",
    support: "Support",
    copy: "© 2026 Hanwoo Studio",
    viewerLabel: "Enlarged game screen",
    close: "Close",
    m_acorny: "Acorny", m_acorna: "Acorna", m_acornking: "Acornking",
    m_emberfox: "Emberfox", m_dunecat: "Dunecat",
    m_snowbunny: "Snowbunny", m_ghosty: "Ghosty", m_impy: "Impy", m_seapony: "Seapony", m_kitey: "Kitey",
    m_basacroc: "Basacroc", m_capybloom: "Capybloom", m_shardy: "Shardy", m_tickmouse: "Tickmouse",
    m_gingerkid: "Gingerkid", m_cocomonk: "Cocomonk", m_raccomet: "Raccomet", m_pillowy: "Pillowy", m_moontiger: "Moontiger", m_solhippo: "Solhippo",
    m_boss_oldoak: "Oldoak", m_boss_sharkbaron: "Sharkbaron", m_boss_stormroc: "Stormroc",
    m_novagon: "Novagon",
    _shots: [
      "Auto-Hunt While You Relax: Your party of six fights on its own",
      "Catch Cute Monsters!: Pick a Dart, take your shot, and capture",
      "Team Up on the World Boss: Join forces all week long",
      "Visit Friends' Shelters: Pet their monsters and sign the guestbook",
      "Hunt for Potential S: Every monster has its own stats",
      "Fill a 397-Species Codex: Collect evolutions and bosses, too",
      "Daily Gifts Await: Clear Daily Quests and open the Bonus Box",
      "Rewards Pile Up While You Rest: Collect them all when you come back",
    ],
  },
  ja: {
    _title: "もんぐるテイマー - モンスター収集放置RPG",
    _desc: "かわいいモンスターを捕まえて仲間に！放置でも育つモンスター収集RPG。Androidクローズドテストに参加してください。",
    skip: "本文へスキップ",
    name: "もんぐるテイマー",
    menuLabel: "メニュー",
    navScreens: "ゲーム画面",
    navMonsters: "モンスター",
    navFaq: "よくある質問",
    langLabel: "言語",
    tagline: "モンスター収集放置RPG",
    lead: "かわいいモンスターを捕まえて仲間に！放置でも育つモンスター収集RPG",
    playSmall: "Android",
    soon: "近日公開",
    discordSmall: "公式コミュニティ",
    heroTest: "Androidクローズドテスト実施中",
    testTitle: "Androidクローズドテストに参加しよう",
    testIntro: "正式リリースの前に、Google Playでクローズドテストを行っています。テスターになると、誰よりも早くもんぐるテイマーを遊べます。",
    step1Title: "テストグループに参加",
    step1Text: "Googleグループに参加してください。ゲームをインストールするGoogleアカウントで参加してください。",
    step1Btn: "グループに参加",
    step2Title: "テスターになる",
    step2Text: "同じアカウントでテスト参加ページを開き、「テスターになる」をタップします。",
    step2Btn: "テストに参加",
    step3Title: "インストール",
    step3Text: "Google Playからもんぐるテイマーをインストールします。参加してからストアに表示されるまで数分かかることがあります。",
    step3Btn: "Google Playでインストール",
    note14Title: "14日間、ときどき遊んでください",
    note14Text: "正式リリースには、テストを14日間続ける必要があります。その間アプリを削除せず、1日に少しだけでも起動していただけると大きな力になります。",
    notePayTitle: "テスト中は課金しないでください",
    notePayText: "テスト期間中は、現金で購入する商品を買わないでください。不具合や気になる点があれば、サポートページからお知らせください。",
    videoTitle: "プレイ動画",
    videoText: "自動狩りから捕獲、星光召喚まで。実際のゲーム画面を録画した動画です。",
    videoAlt: "もんぐるテイマーのプレイ動画：自動狩り、捕獲、星光召喚",
    screensTitle: "ゲーム画面",
    screensText: "画面をタップすると大きく見られます。",
    monTitle: "かわいいモンスター397種",
    monIntro: "森から始まり、火山の島やお菓子の村、銀河の空を越えて悪夢の根源まで、15の地域を旅します。弱ったモンスターに麻酔弾を選んで撃ち、自分の手で捕まえて仲間にしましょう。",
    factCodex: "種の図鑑",
    factElements: "の属性",
    factRegions: "つの地域",
    factParty: "体編成",
    evoTitle: "進化で新しい姿に",
    evoText: "進化素材を集めて進化させましょう。同じ種でも個体ごとに潜在力のランクが違うので、もっと良い個体を探す楽しさがあります。",
    wildTitle: "地域ごとに違うモンスター",
    bossTitle: "ボスも仲間に",
    bossText: "ボスを倒したら、ボス麻酔弾で一度だけ挑戦してみましょう。成功すれば頼もしいボスがパーティーに加わります。",
    starTitle: "星光・月光・陽光モンスター",
    starText: "星光・月光・陽光召喚でしか出会えない華やかなモンスター20種。それ以外のモンスターはすべて狩り場で出会って捕まえられます。",
    togetherTitle: "みんなで遊ぶともっと楽しい",
    wbTitle: "みんなでワールドボス",
    wbText: "1週間ごとに変わる巨大なボスに、みんなで一緒に挑みます。みんなで段階をクリアすれば全員が報酬をもらえ、ダメージランキングでも競えます。",
    guildTitle: "ギルド",
    guildText: "ギルドに入って一緒に出席や寄付をしてギルドを育てましょう。ギルドボスにみんなで挑み、ギルドチャットでおしゃべりもできます。",
    shelterTitle: "フレンドのいこいの場へ",
    shelterText: "いこいの場では、あなたのモンスターたちが温泉に入ったりお昼寝したりします。フレンドのいこいの場に遊びに行って、モンスターをなでたりゲストブックを書いたりしましょう。",
    discordTitle: "公式Discord",
    discordText: "最新情報とクーポンをいち早くチェックして、ほかのテイマーとモンスター自慢や攻略を語り合いましょう。不具合報告や要望も受け付けています。",
    discordJoin: "参加する",
    faqTitle: "よくある質問",
    q1: "無料で遊べますか？",
    a1: `無料でダウンロードして遊べます。ゲーム内に広告とアプリ内課金（ランダム型アイテムを含む）があります。確率は<a href="${POLICY}probability.html" target="_blank" rel="noopener">確率情報</a>で確認できます。`,
    q2: "どの端末で遊べますか？",
    a2: "Androidスマートフォンは、いまクローズドテストで遊べます。iPhone版は近日公開予定です。縦画面で遊ぶゲームです。",
    q3: "何歳から遊べますか？",
    a3: "14歳以上の方のみご利用いただけます。はじめて起動したときに年齢と規約への同意を確認します。",
    q4: "機種変更しても続きから遊べますか？",
    a4: "Googleアカウント（iPhoneではAppleアカウントも）でログインすると進行状況がアカウントに保存され、別の端末でも続きから遊べます。ゲストで始めるとアプリを削除したときに進行状況が消えるので、アカウントを連携しておいてください。",
    q5: "アプリを閉じていても育ちますか？",
    a5: "はい。アプリを閉じていても最大8時間まで報酬がたまり、戻ればまとめて受け取れます。",
    q6: "アカウントを削除したいです。",
    a6: `ゲームの設定からアカウントを削除できます。アプリを使えない場合は<a href="${POLICY}delete.html" target="_blank" rel="noopener">アカウント削除の案内</a>をご覧ください。`,
    q7: "お問い合わせはどこからできますか？",
    a7: `不具合の報告やお問い合わせは<a href="${POLICY}support.html#ja" target="_blank" rel="noopener">サポート</a>ページをご覧ください。<a href="${DISCORD}" target="_blank" rel="noopener">公式Discord</a>の不具合報告・要望掲示板に書き込んでもかまいません。`,
    footLabel: "ポリシーとサポート",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    probability: "確率情報",
    delete: "アカウント削除",
    support: "サポート",
    copy: "© 2026 Hanwoo Studio",
    viewerLabel: "ゲーム画面を拡大",
    close: "閉じる",
    m_acorny: "エイコニー", m_acorna: "エイコーナ", m_acornking: "エイコキング",
    m_emberfox: "エンバーフォックス", m_dunecat: "デューンキャット",
    m_snowbunny: "スノーバニー", m_ghosty: "ゴースティ", m_impy: "インピー", m_seapony: "シーポニー", m_kitey: "カイティ",
    m_basacroc: "バサクロック", m_capybloom: "カピブルーム", m_shardy: "シャーディ", m_tickmouse: "ティックマウス",
    m_gingerkid: "ジンジャーキッド", m_cocomonk: "ココモンク", m_raccomet: "ラコメット", m_pillowy: "ピロウィ", m_moontiger: "ムーンタイガー", m_solhippo: "ソルヒッポ",
    m_boss_oldoak: "オールドバーク", m_boss_sharkbaron: "シャークバロン", m_boss_stormroc: "ストームロック",
    m_novagon: "ノヴァゴン",
    _shots: [
      "放置でも自動で狩り：6体のパーティーが自動で戦います",
      "かわいいモンスターを仲間に！：麻酔弾を選んで撃てば捕獲成功",
      "みんなでワールドボス：1週間、力を合わせて挑戦しよう",
      "フレンドのいこいの場へ：なでなでしてゲストブックも",
      "潜在力Sを探せ：同じ種でも個体ごとに能力が違う",
      "397種の図鑑を埋めよう：進化形もボスも集めよう",
      "毎日来るとプレゼントいっぱい：デイリー任務で完了ボックスまで",
      "休んでいる間も報酬がたまる：戻ったらまとめて受け取り",
    ],
  },
  "zh-Hant": {
    _title: "夢咕馴獸師 - 收集怪物的放置型RPG",
    _desc: "捕捉可愛怪物當夥伴！放著也會成長的放置型收集RPG。歡迎參加 Android 封閉測試。",
    skip: "跳到主要內容",
    name: "夢咕馴獸師",
    menuLabel: "選單",
    navScreens: "遊戲畫面",
    navMonsters: "怪物",
    navFaq: "常見問題",
    langLabel: "語言",
    tagline: "收集怪物的放置型RPG",
    lead: "捕捉可愛怪物當夥伴！放著也會成長的放置型收集RPG",
    playSmall: "Android",
    soon: "即將推出",
    discordSmall: "官方社群",
    heroTest: "Android 封閉測試進行中",
    testTitle: "參加 Android 封閉測試",
    testIntro: "正式上架前，我們正在 Google Play 進行封閉測試。成為測試人員，就能比任何人都早玩到夢咕馴獸師。",
    step1Title: "加入測試群組",
    step1Text: "請用要安裝遊戲的 Google 帳號加入 Google 群組。",
    step1Btn: "加入群組",
    step2Title: "成為測試人員",
    step2Text: "用同一個帳號開啟測試頁面，點選「成為測試人員」。",
    step2Btn: "參加測試",
    step3Title: "安裝",
    step3Text: "從 Google Play 安裝夢咕馴獸師。參加後可能要過幾分鐘才會在商店顯示。",
    step3Btn: "在 Google Play 安裝",
    note14Title: "請在14天內不時玩一下",
    note14Text: "正式上架需要測試持續14天。這段期間請不要刪除App，每天打開一下就是很大的幫助。",
    notePayTitle: "測試期間請不要付費",
    notePayText: "測試期間請不要用現金購買商品。發現錯誤或不順手的地方，請透過客服頁面告訴我們。",
    videoTitle: "遊戲影片",
    videoText: "從自動狩獵到捕捉、星光召喚。直接錄下實際遊戲畫面的影片。",
    videoAlt: "夢咕馴獸師遊戲影片：自動狩獵、捕捉、星光召喚",
    screensTitle: "遊戲畫面",
    screensText: "點選畫面即可放大。",
    monTitle: "397種可愛怪物",
    monIntro: "從森林出發，穿越火山島、糖果村和銀河天空，一路前往惡夢之源，共有十五個地區等你探索。對虛弱的怪物選好麻醉彈射出，親手捕捉當夥伴吧。",
    factCodex: "種圖鑑",
    factElements: "種屬性",
    factRegions: "個地區",
    factParty: "隻隊伍",
    evoTitle: "進化成全新模樣",
    evoText: "收集進化材料讓怪物進化吧。同種怪物也有不同的潛力等級，尋找更優秀的個體樂趣無窮。",
    wildTitle: "每個地區都有不同的怪物",
    bossTitle: "首領也能當夥伴",
    bossText: "打倒首領後，用首領麻醉彈挑戰一次吧。成功的話，強大的首領就會加入隊伍。",
    starTitle: "星光、月光、陽光怪獸",
    starText: "只能在星光・月光・陽光召喚遇見的20種華麗怪獸。其他怪物都能在狩獵場遇見並親手捕捉。",
    togetherTitle: "一起玩更開心",
    wbTitle: "大家一起挑戰世界首領",
    wbText: "每週更換的巨大首領，由所有人一起挑戰。大家一起突破階段，所有人都能領取獎勵，還能爭奪傷害排名。",
    guildTitle: "公會",
    guildText: "加入公會，一起簽到、捐獻讓公會成長。和夥伴一起挑戰公會首領，也能在公會聊天中交流。",
    shelterTitle: "去好友的小窩玩",
    shelterText: "在小窩裡，你的怪物們會泡溫泉、睡午覺。去好友的小窩摸摸怪物、寫下留言板吧。",
    discordTitle: "官方 Discord",
    discordText: "搶先收到最新消息和序號，和其他馴獸師分享怪物與攻略。也歡迎回報錯誤和提出建議。",
    discordJoin: "加入",
    faqTitle: "常見問題",
    q1: "可以免費玩嗎？",
    a1: `可以免費下載遊玩。遊戲內有廣告和App內購買（含機率型道具）。機率可在<a href="${POLICY}probability.html" target="_blank" rel="noopener">機率資訊</a>查看。`,
    q2: "可以在哪些裝置上玩？",
    a2: "Android 手機現在可以透過封閉測試遊玩。iPhone 版即將推出。這是一款直式畫面的遊戲。",
    q3: "幾歲可以玩？",
    a3: "僅限14歲以上使用。第一次開始時會確認年齡和條款同意。",
    q4: "換手機後可以繼續玩嗎？",
    a4: "用 Google 帳號（iPhone 也可用 Apple 帳號）登入，進度會儲存在帳號中，換到其他裝置也能繼續玩。以訪客身分開始的話，刪除App時進度會消失，請記得連結帳號。",
    q5: "關掉App也會成長嗎？",
    a5: "會。就算關掉App，獎勵最多也會累積8小時，回來就能一次領取。",
    q6: "我想刪除帳號。",
    a6: `可以在遊戲的設定中刪除帳號。無法使用App時，請參考<a href="${POLICY}delete.html" target="_blank" rel="noopener">帳號刪除說明</a>。`,
    q7: "要在哪裡聯絡你們？",
    a7: `錯誤回報與問題請參考<a href="${POLICY}support.html#zh-Hant" target="_blank" rel="noopener">客服</a>頁面。也可以在<a href="${DISCORD}" target="_blank" rel="noopener">官方 Discord</a> 的錯誤回報・建議看板留言。`,
    footLabel: "政策與客服",
    privacy: "隱私權政策",
    terms: "使用條款",
    probability: "機率資訊",
    delete: "刪除帳號",
    support: "客服",
    copy: "© 2026 Hanwoo Studio",
    viewerLabel: "放大遊戲畫面",
    close: "關閉",
    m_acorny: "橡果鼠", m_acorna: "橡果俠", m_acornking: "橡果王",
    m_emberfox: "燼火狐", m_dunecat: "沙丘貓",
    m_snowbunny: "雪球兔", m_ghosty: "小幽靈", m_impy: "小頑魔", m_seapony: "小海馬", m_kitey: "風箏靈",
    m_basacroc: "玄武鱷", m_capybloom: "水豚花", m_shardy: "晶螳仔", m_tickmouse: "發條鼠",
    m_gingerkid: "薑餅小子", m_cocomonk: "椰子猴", m_raccomet: "太空浣熊", m_pillowy: "枕頭仔", m_moontiger: "月紋白虎", m_solhippo: "陽光河馬",
    m_boss_oldoak: "古樹爺", m_boss_sharkbaron: "鯊男爵", m_boss_stormroc: "雷暴鳥",
    m_novagon: "新星龍",
    _shots: [
      "放著也能自動狩獵：六隻怪物的隊伍會自己戰鬥",
      "捕捉可愛怪物當夥伴！：選好麻醉彈射出就能捕獲",
      "大家一起挑戰世界首領：整整一週齊心協力",
      "去好友的小窩玩：摸摸怪物，再寫留言板",
      "尋找潛力S：同種怪物能力也各不相同",
      "收集397種圖鑑：進化型和首領也一起收集",
      "每天來都有好禮：完成每日任務還有完成箱",
      "休息時獎勵也會累積：回來就能一次全部領取",
    ],
  },
};

// 한국어는 index.html에 적힌 글을 처음에 읽어 둔다.
const KO = { _title: document.title, _desc: metaContent("description"), _shots: [] };
document.querySelectorAll("[data-i18n]").forEach((el) => { KO[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-aria]").forEach((el) => { KO[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
document.querySelectorAll("img[data-shot]").forEach((img) => KO._shots.push(img.alt));
T.ko = KO;

function metaContent(name) {
  const m = document.querySelector(`meta[name="${name}"]`);
  return m ? m.content : "";
}

function pickLang() {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* 저장소를 못 쓰는 브라우저 */ }
  for (const l of navigator.languages || [navigator.language || "ko"]) {
    const s = String(l).toLowerCase();
    if (s.startsWith("ko")) return "ko";
    if (s.startsWith("ja")) return "ja";
    if (s.startsWith("zh")) {
      // 번체를 쓰는 곳(대만 · 홍콩 · 마카오)과 Hant만 번체로, 간체 지역은 영어로 둔다.
      return /hant|tw|hk|mo/.test(s) ? "zh-Hant" : "en";
    }
    if (s.startsWith("en")) return "en";
  }
  return "en";
}

function loadFont(lang) {
  if (!FONTS[lang] || document.querySelector(`link[data-font="${lang}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = FONTS[lang];
  link.dataset.font = lang;
  document.head.appendChild(link);
}

function applyLang(lang) {
  const t = T[lang] || T.ko;
  document.documentElement.lang = lang;
  loadFont(lang);
  document.title = t._title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t._desc;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const v = t[el.dataset.i18nAria];
    if (v !== undefined) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll("img[data-shot]").forEach((img, i) => {
    img.src = `img/shots/${lang}/${img.dataset.shot}.webp`;
    img.alt = t._shots[i] || "";
  });
  // 몬스터 그림은 바로 아래 이름이 설명하므로 alt를 비워 둔다(같은 이름을 두 번 읽지 않게).
  // 정책 링크: 처리방침은 언어마다 쪽이 있고(#1315), 고객 지원은 한 쪽 안의 언어 앵커다. 나머지는 한국어 한 쪽이다.
  document.querySelectorAll("a[data-policy]").forEach((a) => {
    const page = a.dataset.policy;
    const file = page === "privacy.html" && lang !== "ko" ? `privacy.${lang}.html` : page;
    a.href = POLICY + file + (page === "support.html" ? `#${lang}` : "");
  });
  setVideoLang(lang);
  const sel = document.getElementById("lang");
  if (sel) sel.value = lang;
}

function setupStores() {
  const conf = {
    play: [GOOGLE_PLAY_URL, GOOGLE_PLAY_LIVE],
    appstore: [APP_STORE_URL, APP_STORE_LIVE],
  };
  document.querySelectorAll("[data-store]").forEach((a) => {
    const [url, live] = conf[a.dataset.store];
    a.classList.toggle("off", !live);
    if (live && a.dataset.store === "play" && GOOGLE_PLAY_TESTING && a.classList.contains("store")) {
      a.href = "#test";
      a.removeAttribute("target");
      a.removeAttribute("rel");
      a.removeAttribute("aria-disabled");
    } else if (live) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.removeAttribute("aria-disabled");
      const small = a.querySelector("small[data-i18n='soon']");
      if (small) small.dataset.i18n = "iosSmall";
    } else {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      const small = a.querySelector("small");
      if (small && a.classList.contains("store")) small.dataset.i18n = "soon";
    }
  });
}
// App Store가 열리면 작은 글은 «iPhone»이다.
for (const l of ["en", "ja", "zh-Hant"]) T[l].iosSmall = "iPhone";
KO.iosSmall = "iPhone";

// 플레이 영상: 화면에 들어올 때 불러와 재생하고, 벗어나면 멈춘다.
let videoSeen = false;
function setVideoLang(lang) {
  const v = document.getElementById("play");
  if (!v) return;
  v.poster = `video/poster_${lang}.webp`;
  v.dataset.src = `video/play_${lang}.mp4`;
  if (videoSeen) {
    v.src = v.dataset.src;
    v.play().catch(() => {});
  }
}
function setupVideo() {
  const v = document.getElementById("play");
  if (!v) return;
  v.removeAttribute("autoplay"); // 화면에 들어올 때만 재생한다
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) v.controls = true;
  if (!("IntersectionObserver" in window)) {
    v.src = v.dataset.src;
    videoSeen = true;
    return;
  }
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        if (!videoSeen) { v.src = v.dataset.src; videoSeen = true; }
        if (!reduce) v.play().catch(() => {});
      } else if (videoSeen) {
        v.pause();
      }
    }
  }, { threshold: 0.35 }).observe(v);
}

// 게임 화면 크게 보기
function setupViewer() {
  const dlg = document.getElementById("viewer");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const big = dlg.querySelector("img");
  document.querySelectorAll(".shots button").forEach((b) => {
    b.addEventListener("click", () => {
      const img = b.querySelector("img");
      big.src = img.src;
      big.alt = img.alt;
      dlg.showModal();
    });
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

setupStores();
setupVideo();
setupViewer();
applyLang(pickLang());
document.getElementById("lang").addEventListener("change", (e) => {
  const lang = e.target.value;
  try { localStorage.setItem(STORE_KEY, lang); } catch (err) { /* 무시 */ }
  applyLang(lang);
});

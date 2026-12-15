// =========================================================
// 【1. 質問データ（Q1〜Q12）】
// ---------------------------------------------------------
// ・質問文を変えたい   → text: "..." を書き換える
// ・画像を変えたい     → illustration: "images/〇〇.png" を書き換える
// ・選択肢を変えたい   → choices の中の text を書き換える
// ・配点・タイプ変更   → type: "A"〜"H"、score: 数字 を書き換える
// ・質問を増やす/減らす→ この配列に { ... } を追加・削除すれば自動で1/13などに変わる
// =========================================================
const questions = [
  {
    text: "友達がたくさんの荷物を持って歩いています。あなたならどうする？",
    illustration: "images/Q1.png",
    label: "荷物を持っている友達",
    choices: [
      { text: "他の人にも声をかけて、一緒に運ぶ", type: "A", score: 1 },
      { text: "すぐに手伝い始める", type: "B", score: 4 },
      { text: "何を持てばいいか聞いて、手伝う", type: "G", score: 1 },
      { text: "相手が大変そうか様子を見てから声をかける", type: "H", score: 1 }
    ]
  },
  {
    text: "友達が学校のことで悩んでいると話してきました。あなたならどうする？",
    illustration: "images/Q2.png",
    label: "悩みを話す友達",
    choices: [
      { text: "身近な環境を整えたり、気分転換できる方法を提案する", type: "E", score: 1 },
      { text: "「こうしてみたら？」とアドバイスする", type: "C", score: 4 },
      { text: "悩みを整理して、一つずつ考える", type: "D", score: 3 },
      { text: "相手が少しでも安心できるように話を聞く", type: "H", score: 2 }
    ]
  },
  {
    text: "グループで作業をしていて、一人だけ作業が遅れています。あなたならどうする？",
    illustration: "images/Q3.png",
    label: "みんなで取り組む作業",
    choices: [
      { text: "「一緒にやろう」と声をかける", type: "A", score: 3 },
      { text: "自分ができる作業を見つけて、すぐに手伝う", type: "E", score: 1 },
      { text: "アドバイスを考える", type: "G", score: 2 },
      { text: "その人が困っていることを聞いてから手伝う", type: "C", score: 1 }
    ]
  },
  {
    text: "学校に転校生が来た。周りになじめるために、あなたならどうする？",
    illustration: "images/Q4.png",
    label: "転校してきた人",
    choices: [
      { text: "自分から話しかけて、みんなの輪に誘う", type: "A", score: 1 },
      { text: "楽しめそうなことに誘って、一緒に過ごす", type: "F", score: 1 },
      { text: "学校のことやルールを分かりやすく教える", type: "C", score: 3 },
      { text: "その人のペースに合わせながら関わりを持つ", type: "H", score: 3 }
    ]
  },
  {
    text: "家族が忙しそうにしているとき、あなたはどうすることが多い？",
    illustration: "images/Q5.png",
    label: "忙しそうな家族",
    choices: [
      { text: "兄弟の面倒を進んで見る", type: "B", score: 1 },
      { text: "インターホンの対応をする", type: "F", score: 3 },
      { text: "部屋の散らかってたものを片付けて、綺麗にする", type: "E", score: 2 },
      { text: "優先順位を考えて、手伝う", type: "G", score: 3 }
    ]
  },
  {
    text: "友達が勉強で分からないところがあると言っています。あなたならどうする？",
    illustration: "images/Q6.png",
    label: "勉強で困っている友達",
    choices: [
      { text: "隣で一緒に問題を解いてみる", type: "C", score: 2 },
      { text: "ゲームや例えを使って楽しく教える", type: "D", score: 1 },
      { text: "どこが分からないのか確認して、説明する", type: "B", score: 2 },
      { text: "相手のペースに合わせてゆっくり教える", type: "H", score: 4 }
    ]
  },
  {
    text: "みんなで地域のイベントの準備をしています。作業がなかなか進みません。あなたならどうする？",
    illustration: "images/Q7.png",
    label: "地域イベントの準備",
    choices: [
      { text: "「みんなでやろう！」と声をかけて働き始める", type: "A", score: 2 },
      { text: "楽しくできる方法を考えて、みんなを盛り上げる", type: "F", score: 1 },
      { text: "やることを書き出して、順番に進める", type: "D", score: 2 },
      { text: "それぞれが無理なくできる仕事を考える", type: "H", score: 3 }
    ]
  },
  {
    text: "電車やバスで、年配の人が立っています。席が空いたらどうする？",
    illustration: "images/Q8.png",
    label: "バスや電車の座席",
    choices: [
      { text: "「どうぞ」と声をかける", type: "F", score: 4 },
      { text: "すぐに立って席を譲る", type: "G", score: 4 },
      { text: "相手が笑顔になれるように、明るく優しく声をかける", type: "B", score: 3 },
      { text: "そのまま席に座っている", type: "D", score: 2 }
    ]
  },
  {
    text: "学校で友達がみんなの前で発表することになり、前日に「緊張する」と相談してきた。あなたならどうする？",
    illustration: "images/Q9.png",
    label: "発表を前に緊張する友達",
    choices: [
      { text: "「大丈夫！」と声をかけて元気づける", type: "A", score: 4 },
      { text: "一緒に練習して発表を盛り上げる", type: "B", score: 1 },
      { text: "内容を一緒に整理する", type: "C", score: 3 },
      { text: "気持ちを聞いて落ち着けるようにする", type: "H", score: 2 }
    ]
  },
  {
    text: "友達の誕生日会をみんなで準備することになりました。あなたは何をする？",
    illustration: "images/Q10.png",
    label: "誕生日会の準備",
    choices: [
      { text: "みんなに声をかけて、準備を進める", type: "A", score: 2 },
      { text: "サプライズや楽しい企画を考える", type: "D", score: 3 },
      { text: "準備中に出たゴミを率先して片付ける", type: "E", score: 4 },
      { text: "さまざまな料理や遊びを紹介して、みんなで楽しめるようにする", type: "F", score: 2 }
    ]
  },
  {
    text: "友達と街を歩いていて、道に迷っている人を見かけました。あなたならどうする？",
    illustration: "images/Q11.png",
    label: "道に迷っている人",
    choices: [
      { text: "道案内の看板や周辺の様子を確認し、分かりやすい道を探す", type: "E", score: 3 },
      { text: "一緒に地図を見ながら目的地を探す", type: "C", score: 4 },
      { text: "場所や行き方を調べて、分かりやすく説明する", type: "D", score: 4 },
      { text: "相手が困っている様子を見ながら、必要なら声をかける", type: "F", score: 2 }
    ]
  },
  {
    text: "誰かのために何かをするとき、あなたはどんなことを大切にする？",
    illustration: "images/Q12.png",
    label: "誰かを思いやる気持ち",
    choices: [
      { text: "自然や環境を大切にし、みんなが気持ちよく過ごせる場所にすること", type: "E", score: 3 },
      { text: "相手が楽しんだり、笑顔になったりすること", type: "B", score: 4 },
      { text: "必要なことを整理して、役に立つこと", type: "D", score: 4 },
      { text: "相手の気持ちや状況を考えて行動すること", type: "G", score: 2 }
    ]
  }
];

// =========================================================
// 【2. 診断タイプ（A〜Hの8種類）の定義】
// ---------------------------------------------------------
// 結果画面に表示される称号・説明・特徴・おすすめ活動・画像の内容。
// =========================================================
const types = {
  A: {
    name: "活気あふれる街頭・イベントタイプ",
    title: "にぎわい探検家",
    emoji: "🎪",
    image: "images/A.png",
    description: "人に声をかけたり、みんなを巻き込んだりする行動力が強み。人が集まる場所で、周りと協力しながら活動するのが得意そう。",
    features: ["自分から声をかけられる", "人と協力して動くのが好き", "にぎやかな場所が好き"],
    volunteer: "募金活動、地域のお祭り、スポーツイベントの運営"
  },
  B: {
    name: "笑顔を届ける子ども・交流タイプ",
    title: "えがおの応援団",
    emoji: "😊",
    image: "images/B.png",
    description: "相手が楽しく過ごせることや、笑顔になることを大切にするタイプ。人と関わりながら、場を明るくする活動が向いていそう。",
    features: ["人を笑顔にするのが好き", "明るく声をかけられる", "誰かと一緒に活動するのが好き"],
    volunteer: "子どもの遊び相手、交流会、地域のイベント補助"
  },
  C: {
    name: "じっくり支える学習支援タイプ",
    title: "まなびのサポーター",
    emoji: "📚",
    image: "images/C.png",
    description: "物事を整理し、相手が理解できるように順序立てて支えるのが得意なタイプ。相手のペースに合わせることが活かせそう。",
    features: ["順番に整理して考えられる", "分かるまで丁寧に説明できる", "コツコツ支えるのが好き"],
    volunteer: "学習支援、子どもの勉強サポート、教材づくり"
  },
  D: {
    name: "コツコツ形にする事務・クリエイティブタイプ",
    title: "アイデアのつくり手",
    emoji: "💻",
    image: "images/D.png",
    description: "情報や作業を整理し、必要なものを形にして支えるタイプ。裏方として準備や制作を進める活動で力を発揮できそう。",
    features: ["情報を整理するのが得意", "細かい作業に集中できる", "パソコンや制作に関心がある"],
    volunteer: "チラシ・資料づくり、広報、事務作業、動画制作"
  },
  E: {
    name: "地球にやさしい環境・美化タイプ",
    title: "みどりの守り手",
    emoji: "🌱",
    image: "images/E.png",
    description: "身近なことを丁寧に続け、環境や暮らしをよくすることに力を発揮しそう。自分のペースで取り組める活動も合いそう。",
    features: ["自然や環境に関心がある", "自分のペースで作業できる", "体を動かすことが好き"],
    volunteer: "公園や街の清掃、花壇の手入れ、自然保護活動"
  },
  F: {
    name: "文化を伝える地域・国際交流タイプ",
    title: "まちの文化ナビゲーター",
    emoji: "🌏",
    image: "images/F.png",
    description: "人や地域のことを知り、相手に分かりやすく伝えることが活かせそう。地域の魅力を紹介したり、異なる文化をつなぐ活動に向いていそう。",
    features: ["地域の魅力を伝えたい", "異なる文化に関心がある", "人の話を聞き、伝えるのが好き"],
    volunteer: "地域案内、文化交流、国際交流イベントの補助"
  },
  G: {
    name: "災害・復興支援タイプ",
    title: "そなえのサポーター",
    emoji: "🧰",
    image: "images/G.png",
    description: "状況を見て必要なことを考え、落ち着いて支えることが強みになりそう。安全や準備を意識して、チームで動く活動が向いていそう。",
    features: ["状況を見て行動できる", "準備や確認を大切にする", "困っている人を支えたい"],
    volunteer: "防災イベント、支援物資の整理、復興支援活動"
  },
  H: {
    name: "医療・福祉タイプ",
    title: "こころのよりそい手",
    emoji: "🫶",
    image: "images/H.png",
    description: "相手の気持ちや状態を考え、安心できるように支えるタイプ。相手の話を聞きながら、無理のない形で手助けすることが活かせそう。",
    features: ["相手の気持ちを考えられる", "話を落ち着いて聞ける", "人を支えることに関心がある"],
    volunteer: "福祉施設の交流補助、高齢者との交流、支援団体の活動補助"
  }
};

// レーダーチャートと横棒グラフに表示する短縮名（4文字以内が見やすい）
const shortTypeNames = {
  A: "イベント",
  B: "子ども",
  C: "学習",
  D: "制作",
  E: "環境",
  F: "交流",
  G: "災害",
  H: "医療"
};

// =========================================================
// 【3. Q13（やってみたいボランティア）の選択肢と外部リンク集】
// =========================================================
const interestOptions = [
  { type: "A", emoji: "🎪", text: "イベント運営・会場づくり" },
  { type: "B", emoji: "😊", text: "子どもと遊ぶ・人と交流する" },
  { type: "C", emoji: "📚", text: "勉強や学習をサポートする" },
  { type: "D", emoji: "💻", text: "チラシ・資料・動画などをつくる" },
  { type: "E", emoji: "🌱", text: "公園や街をきれいにする" },
  { type: "F", emoji: "🌏", text: "地域文化・国際交流に関わる" },
  { type: "G", emoji: "🧰", text: "防災や災害復興を支える" },
  { type: "H", emoji: "🫶", text: "高齢者や支援が必要な人と関わる" }
];

// 結果画面の下部に表示するタイプ別おすすめURL（増やしたい場合は配列に { title, desc, url } を追加）
const typeLinks = {
  A: [{
    title: "イベント・地域活動のボランティア",
    desc: "スポーツや地域交流の場、イベント運営などの活動例。",
    url: "https://www.sapporo-shakyo.or.jp/activities/volunteer/activities/index.html"
  }],
  B: [{
    title: "子どもと関わるボランティア",
    desc: "子どもの遊びやレクリエーションなどの活動例。",
    url: "https://www.sapporo-shakyo.or.jp/activities/volunteer/activities/index.html"
  }],
  C: [{
    title: "学習・教育を支えるボランティア",
    desc: "学習ボランティアや教育活動への協力など。",
    url: "https://csw-kawasaki.or.jp/volunteer-info/volunteer-pr/kind-volunteer/"
  }],
  D: [{
    title: "パソコン・広報などを活かす活動",
    desc: "パソコンの操作支援や広報づくりなど。",
    url: "https://csw-kawasaki.or.jp/volunteer-info/volunteer-pr/kind-volunteer/"
  }],
  E: [{
    title: "環境・美化のボランティア",
    desc: "清掃やリサイクル、自然環境を守る活動など。",
    url: "https://www.sapporo-shakyo.or.jp/activities/volunteer/activities/index.html"
  }],
  F: [{
    title: "文化・国際交流のボランティア",
    desc: "地域文化の継承や外国の人との交流など。",
    url: "https://www.sapporo-shakyo.or.jp/activities/volunteer/activities/index.html"
  }],
  G: [{
    title: "災害・復興支援のボランティア",
    desc: "支援物資の整理や復興支援活動など。",
    url: "https://www.gov-online.go.jp/article/201909/entry-8761.html"
  }],
  H: [
    {
      title: "病院ボランティア",
      desc: "病院内の案内や患者さんのサポートなど。",
      url: "https://www.toyotachiiki-mc.or.jp/volunteer/"
    },
    {
      title: "高齢者・障がいのある人を支える活動",
      desc: "交流や見守り、福祉分野の活動例。",
      url: "https://www.sapporo-shakyo.or.jp/activities/volunteer/activities/index.html"
    }
  ]
};

// =========================================================
// 【4. 画面の状態管理＆画面切り替え処理】
// =========================================================
let currentIndex = 0;                          // 今何問目を表示しているか（0 = Q1、11 = Q12）
const answers = Array(questions.length).fill(null); // 各質問で選んだ選択肢の番号（0〜3）を保存
let selectedInterest = null;                   // Q13で選んだタイプ（"A"〜"H"）
let autoNextTimer = null;                      // 選択後に自動で次の問題へ進むタイマー
let showChoicesTimer = null;                   // ★選択肢を遅れて表示させるタイマー

// ★選択肢が表示されるまでの待ち時間（ミリ秒）
// 1000 = 1秒、1500 = 1.5秒、2000 = 2秒
const CHOICES_DELAY_MS = 1500;

// document.getElementById("...") を短く書くための便利関数
const $ = id => document.getElementById(id);

// 指定したIDの画面だけを表示し、他の画面を隠す関数
function showScreen(id) {
  ["start-screen", "quiz-screen", "interest-screen", "result-screen"].forEach(x => {
    $(x).classList.toggle("hidden", x !== id);
  });

  const isQuiz = id === "quiz-screen";
  const isStart = id === "start-screen";

  // 質問画面のときだけ背景イラストレイヤー（quiz-bg）を有効にする
  $("quiz-bg").classList.toggle("hidden", !isQuiz);
  document.body.classList.toggle("quiz-bg-mode", isQuiz);

  // 質問画面ではサブタイトルを隠して進捗ドットバーを出し、スタート画面では「‹ もどる」を隠す
  $("brand-subtitle").classList.toggle("hidden", isQuiz);
  $("header-progress").classList.toggle("hidden", !isQuiz);
  $("header-back-btn").style.visibility = isStart ? "hidden" : "visible";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ヘッダーの進捗ドット（●─●─●）を問題数分だけ作る関数
function renderProgressDots() {
  const wrap = $("progress-dots");
  wrap.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    const dot = document.createElement("span");
    // 現在の問題には active、回答済みの問題には done クラスを付ける
    dot.className = "dot" + (i === currentIndex ? " active" : i < currentIndex ? " done" : "");
    wrap.appendChild(dot);
  }
}

// =========================================================
// 【5. 背景イラストの切り替え処理（早押し対策＆先読み対応）】
// =========================================================
let bgRequestId = 0; // 画像切り替えの最新番号（古い読み込みが後から上書きするのを防ぐ）

function updateBackgroundIllustration(imagePath) {
  const bg = $("quiz-bg");
  const currentRequestId = ++bgRequestId; // 今回のリクエスト番号を発行

  // 前の質問の画像が残らないよう、切り替わった瞬間に一度リセットする
  bg.style.backgroundImage = "none";

  const testImg = new Image();

  // 画像が正しく読み込めたら背景にセットする
  testImg.onload = () => {
    // すでに次の問題へ進んでいた場合は、古い画像で上書きしない
    if (currentRequestId !== bgRequestId) return;
    bg.style.backgroundImage = `url("${imagePath}")`;
  };

  // 万が一画像ファイルが見つからない時はパステルグラデーションにする
  testImg.onerror = () => {
    if (currentRequestId !== bgRequestId) return;
    bg.style.backgroundImage = "linear-gradient(160deg, #dff4ff 0%, #fff4f8 50%, #f1f8e9 100%)";
  };

  testImg.src = imagePath;
}

// ページを開いた裏側でQ1〜Q12と結果画面の画像をあらかじめ先読みしておく関数
function preloadIllustrations() {
  questions.forEach(q => {
    if (!q.illustration) return;
    const img = new Image();
    img.src = q.illustration;
  });
  Object.values(types).forEach(t => {
    if (!t.image) return;
    const img = new Image();
    img.src = t.image;
  });
}

// =========================================================
// 【6. 質問画面（Q1〜Q12）の描画とタップ時の自動遷移】
// =========================================================
function renderQuestion() {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer);
    autoNextTimer = null;
  }
  if (showChoicesTimer) {
    clearTimeout(showChoicesTimer);
    showChoicesTimer = null;
  }

  const q = questions[currentIndex];

  // 「1/12」「Q1」と質問文を更新
  $("step-label").textContent = `${currentIndex + 1}/${questions.length}`;
  renderProgressDots();
  $("question-number").textContent = `Q${currentIndex + 1}`;
  $("question-text").textContent = q.text;

  // 背景イラストを更新
  updateBackgroundIllustration(q.illustration);

  // 4つの選択肢ボタンを生成（最初は隠した状態にしておく）
  const choicesWrap = $("choices");
  choicesWrap.innerHTML = "";
  choicesWrap.classList.add("choices-hidden");

  q.choices.forEach((choice, index) => {
    const b = document.createElement("button");
    const isSelected = answers[currentIndex] === index;

    b.type = "button";
    b.className = "choice" + (isSelected ? " selected" : "");
    b.setAttribute("aria-pressed", isSelected ? "true" : "false");

    // ボタンの中のHTML（左の番号丸・真ん中の文字・右のハートアイコン）
    b.innerHTML = `
      <span class="choice-num">${index + 1}</span>
      <span class="choice-text"></span>
      <span class="heart" aria-hidden="true">
        <svg viewBox="0 0 32 32">
          <path d="M16 27s-12-7.3-12-15.1C4 5.2 12.1 3.7 16 10c3.9-6.3 12-4.8 12 1.9C28 19.7 16 27 16 27Z"/>
        </svg>
      </span>
    `;

    b.querySelector(".choice-text").textContent = choice.text;

    // 選択肢をタップした時の動き
    b.addEventListener("click", () => {
      answers[currentIndex] = index;

      // 選んだ選択肢だけピンク色（selected）にする
      document.querySelectorAll("#choices .choice").forEach((el, idx) => {
        el.classList.toggle("selected", idx === index);
        el.setAttribute("aria-pressed", idx === index ? "true" : "false");
      });

      // ピンク色の選択演出を見せたあと、0.36秒後に自動で次の質問へ進む
      // ※待ち時間を変えたい場合は最後の「360」（ミリ秒）を変更する
      if (autoNextTimer) clearTimeout(autoNextTimer);
      autoNextTimer = setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          renderQuestion();
        } else {
          renderInterests();
          showScreen("interest-screen");
        }
      }, 360);
    });

    choicesWrap.appendChild(b);
  });

  // ★指定した秒数（1.5秒）後に選択肢をふわっと表示する
  showChoicesTimer = setTimeout(() => {
    choicesWrap.classList.remove("choices-hidden");
  }, CHOICES_DELAY_MS);
}

// =========================================================
// 【7. Q13（やってみたいボランティア）画面の描画】
// =========================================================
function renderInterests() {
  $("interest-grid").innerHTML = "";

  interestOptions.forEach(o => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "interest-option" + (selectedInterest === o.type ? " selected" : "");
    b.setAttribute("aria-pressed", selectedInterest === o.type ? "true" : "false");

    const s = document.createElement("span");
    s.textContent = o.emoji;

    const t = document.createElement("div");
    t.textContent = o.text;

    b.append(s, t);

    // 同じボタンをもう一度押すと選択解除できる
    b.addEventListener("click", () => {
      selectedInterest = selectedInterest === o.type ? null : o.type;
      renderInterests();
    });

    $("interest-grid").appendChild(b);
  });
}

// =========================================================
// 【8. 点数計算＆1位タイプの判定】
// =========================================================
function calculateScores() {
  const scores = {
    A: 0, B: 0, C: 0, D: 0,
    E: 0, F: 0, G: 0, H: 0
  };

  // Q1〜Q12の回答を順番にたどり、対応するタイプに score を足していく
  answers.forEach((answer, i) => {
    if (answer === null) return;
    const choice = questions[i].choices[answer];
    scores[choice.type] += Number(choice.score) || 0;
  });

  return scores;
}

// 点数が一番高いタイプ（"A"〜"H"）を返す
function getWinningType(scores) {
  return Object.keys(scores)
    .sort((a, b) => scores[b] - scores[a])[0];
}

// =========================================================
// 【9. 8角形レーダーチャートの描画（Canvas）】
// =========================================================
function drawRadar(scores) {
  const c = $("radar-chart");
  const ctx = c.getContext("2d");

  const w = 440;
  const h = 400;
  const dpr = window.devicePixelRatio || 1; // スマホの高精細画面でもぼやけないようにする倍率

  c.width = w * dpr;
  c.height = h * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const keys = Object.keys(scores);
  const cx = w / 2;
  const cy = h / 2 + 3;
  const radius = 116;

  // 最大点数に合わせてチャートの目盛り上限を自動調整
  const max = Math.max(6, ...Object.values(scores));
  const scale = Math.ceil(max / 3) * 3;

  const point = (i, r) => ({
    x: cx + Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 8) * r,
    y: cy + Math.sin(-Math.PI / 2 + i * 2 * Math.PI / 8) * r
  });

  // 背景のクモの巣（4重の八角形）を描画
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    keys.forEach((_, i) => {
      const p = point(i, radius * ring / 4);
      i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = "#eadfe8";
    ctx.stroke();
  }

  // 中心からの軸線と、外側のラベル文字（イベント・子ども等）を描画
  keys.forEach((key, i) => {
    const p = point(i, radius);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = "#eadfe8";
    ctx.stroke();

    const lp = point(i, radius + 26);
    ctx.fillStyle = "#5d5360";
    ctx.font = "12px Yu Gothic, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(shortTypeNames[key], lp.x, lp.y);
  });

  // ユーザーの点数を結んだピンクの塗りつぶし領域を描画
  ctx.beginPath();
  keys.forEach((key, i) => {
    const p = point(i, radius * scores[key] / scale);
    i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(241,142,175,.3)";
  ctx.strokeStyle = "#dd789d";
  ctx.lineWidth = 2.5;
  ctx.fill();
  ctx.stroke();

  // 各頂点の丸ポチを描画
  keys.forEach((key, i) => {
    const p = point(i, radius * scores[key] / scale);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#dd789d";
    ctx.fill();
  });
}

// =========================================================
// 【10. 診断結果画面の組み立て】
// =========================================================
function renderResult() {
  const scores = calculateScores();
  const winner = getWinningType(scores);
  const type = types[winner];

  // 1位タイプのタイトル・名前・説明・イラスト（または絵文字）をセット
  $("result-title").textContent = type.title;
  $("result-type-name").textContent = type.name;
  $("result-description").textContent = type.description;

  const charImg = $("result-character-img");
  const charEmoji = $("result-character-emoji");
  charEmoji.textContent = type.emoji;
  charEmoji.classList.remove("hidden");
  charImg.classList.add("hidden");

  if (type.image) {
    charImg.onload = () => {
      charImg.classList.remove("hidden");
      charEmoji.classList.add("hidden");
    };
    charImg.onerror = () => {
      charImg.classList.add("hidden");
      charEmoji.classList.remove("hidden");
    };
    charImg.src = type.image;
  }

  // 特徴タグ（3つ）を生成
  $("feature-list").innerHTML = "";
  type.features.forEach(x => {
    const li = document.createElement("li");
    li.textContent = x;
    $("feature-list").appendChild(li);
  });

  // 8タイプ分の横棒グラフを生成
  $("score-list").innerHTML = "";
  const max = Math.max(1, ...Object.values(scores));
  Object.entries(scores).forEach(([key, score]) => {
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `
      <strong>${shortTypeNames[key]}</strong>
      <div class="score-track">
        <div class="score-bar" style="width:${score / max * 100}%"></div>
      </div>
      <span>${score}点</span>
    `;
    $("score-list").appendChild(row);
  });

  // Q13の回答と気質から見たおすすめを並べて表示
  const selected = interestOptions.find(x => x.type === selectedInterest);
  const note = $("interest-note").value.trim();

  $("interest-result").textContent = selected
    ? `${selected.emoji} ${selected.text}${note ? "／補足：" + note : ""}`
    : (note || "まだ選択されていません。気になる活動から探してみよう。");

  $("recommended-result").textContent =
    `${type.emoji} ${type.name}：${type.volunteer}`;

  // タイプ別おすすめリンクカードを生成
  $("type-links-intro").textContent =
    `「${type.name}」に関連する活動紹介ページだよ。${type.volunteer}などに興味があれば、リンク先で内容を確認してみてね。`;

  $("type-links").innerHTML = "";
  (typeLinks[winner] || []).forEach(item => {
    const box = document.createElement("div");
    box.className = "url-box";
    box.style.marginBottom = "10px";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const desc = document.createElement("p");
    desc.style.margin = "5px 0 7px";
    desc.textContent = item.desc;

    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "詳しく見る ↗";

    box.append(title, desc, link);
    $("type-links").appendChild(box);
  });

  drawRadar(scores);
  showScreen("result-screen");
}

// =========================================================
// 【11. 各種ボタンのクリック動作登録】
// =========================================================

// スタートボタン → Q1から診断開始
$("start-btn").addEventListener("click", () => {
  currentIndex = 0;
  renderQuestion();
  showScreen("quiz-screen");
});

// 左上の「‹ もどる」ボタン → 1つ前の質問または前の画面に戻る
$("header-back-btn").addEventListener("click", () => {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer);
    autoNextTimer = null;
  }
  if (showChoicesTimer) {
    clearTimeout(showChoicesTimer);
    showChoicesTimer = null;
  }

  if (!$("quiz-screen").classList.contains("hidden")) {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    } else {
      showScreen("start-screen");
    }
  } else if (!$("interest-screen").classList.contains("hidden")) {
    currentIndex = questions.length - 1;
    renderQuestion();
    showScreen("quiz-screen");
  } else if (!$("result-screen").classList.contains("hidden")) {
    showScreen("interest-screen");
  }
});

// Q13画面の下部「← もどる」ボタン → Q12に戻る
$("interest-back-btn").addEventListener("click", () => {
  currentIndex = questions.length - 1;
  renderQuestion();
  showScreen("quiz-screen");
});

// 「診断結果を見る →」ボタン → 結果計算＆表示
$("show-result-btn").addEventListener("click", renderResult);

// 「もう一度診断する ↻」ボタン → 回答データをすべてリセットして最初に戻る
$("restart-btn").addEventListener("click", () => {
  currentIndex = 0;
  answers.fill(null);
  selectedInterest = null;
  $("interest-note").value = "";
  showScreen("start-screen");
});

// 「結果を印刷する」ボタン
$("print-btn").addEventListener("click", () => {
  window.print();
});

// 画面の向きやウィンドウサイズが変わった時にレーダーチャートを描き直す
window.addEventListener("resize", () => {
  if (!$("result-screen").classList.contains("hidden")) {
    drawRadar(calculateScores());
  }
});

// ページを開いた直後はスタート画面を表示し、裏側で質問画像を先読みする
preloadIllustrations();
showScreen("start-screen");
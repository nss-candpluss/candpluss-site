export const laboContent = {
  title: "LABO",
  hero: {
    image: "/images/labo/labo-hero.webp",
    title: "C AND+S LABO",
    titleLogo: "/assets/logos/logo-candpluss-labo.svg",
    label: "SEE. TOUCH. EXPERIENCE.",
    body:
      "C AND+S（シーアンドプラスエス） LABOは、製品を実際に見て、触れて、\nその品質やサイズ感を確かめていただける\nブランド体験スペースです。",
    visitLink: {
      label: "LABO見学予約はこちら",
    },
  },
} as const;

export const laboAboutContent = {
  number: "01.",
  title: "LABOについて",
  titleWrapSegments: ["LABOに", "ついて"],
  label: "ABOUT C AND+S LABO",
  bodyTitle: "製品をもっと深く知るための場所",
  body:
    "MOYAシリーズの製品展示をはじめ、JIG STAKEなど、C AND+Sの製品を実際にご覧いただけます。オンラインでは感じることのできないサイズ感や素材感、細部のこだわりまで、ぜひご体感ください。",
  image: {
    src: "/images/labo/labo-about-image01.webp",
    alt: "C AND+S LABO",
  },
  bodyImage: {
    src: "/images/labo/labo-about-image02.webp",
    alt: "LABOに展示されたMOYAシリーズ",
  },
} as const;

export const laboActivitiesContent = {
  number: "02.",
  title: "LABOでできること",
  titleWrapSegments: ["LABOで", "できること"],
  label: "WHAT YOU CAN DO",
  /** PC では各項目の画像が本文の反対列に入る（SP は order で画像→本文の順に並ぶ） */
  items: [
    {
      id: "moya",
      title: "MOYAシリーズを実寸サイズで",
      body: "MOYA500、MOYA420、各オプション製品を展示。サイズ感や内部空間、生地、フレーム、カラーなど各部のディテールを直接ご確認いただけます。",
      image: "/images/labo/labo-can-image02.webp",
    },
    {
      id: "jig-stake",
      title: "細部まで手に取って確かめる",
      body: "燕三条で製造するJIG STAKEを展示。重量感や形状、仕上げなど写真ではわからない細部の品質を、実物を手に取って触って直接ご体感いただけます。",
      image: "/images/labo/labo-can-image01.webp",
    },
    {
      id: "purchase",
      title: "確かめてその場で選ぶ",
      body: "展示製品を実際に確認したうえで、C AND+Sの各種製品をその場でご購入いただけます。気になる製品、実際に見てみたい製品がございましたら、ご予約時にお伝えください。",
      image: "/images/labo/labo-can-image03.webp",
    },
  ],
} as const;

const laboDesignTitleLead = "LABOでは";
const laboDesignTitleWrapSegments = [
  "デザイン・開発を",
  "行っています",
] as const;

export const laboDesignContent = {
  number: "03.",
  title: `${laboDesignTitleLead}${laboDesignTitleWrapSegments.join("")}`,
  titleLead: laboDesignTitleLead,
  titleWrapSegments: laboDesignTitleWrapSegments,
  label: "DESIGN & DEVELOPMENT",
  body:
    "C AND+S LABOは、製品を生み出す拠点でもあります。実際に使い、検証し、改善を重ねることで、美しさと機能を両立した製品を生み出しています。",
  image: "/images/labo/labo-design-image01.webp",
} as const;

export const laboVisitContent = {
  id: "labo-visit",
  number: "04.",
  title: "LABO見学予約",
  titleWrapSegments: ["LABO", "見学予約"],
  label: "VISIT THE LABO",
  body:
    "C AND+S LABOの見学は事前予約制です。MOYAシリーズの実製品の確認など、見学をご希望の方は下記よりご予約ください。",
  notes: [
    "※完全予約制です。事前にLINEまたはお問い合わせフォームにてご予約ください。",
    "※見学時間の目安は1組様あたり60分程度とさせていただきます。",
    "※複数名での見学ご希望のグループ様は最大4名までとさせていただきます。",
  ],
  lineButton: {
    label: "LINEでご予約",
    body: "スマートフォン版LINEで下記QRコードをスキャンし、友達追加してください。",
    qrImage: "/images/common/line-qr.png",
    qrAlt: "LINE公式アカウントのQRコード",
  },
  contactButton: {
    label: "お問い合わせフォームよりご予約",
    href: "/contact",
  },
} as const;

export const laboAccessContent = {
  number: "05.",
  title: "LABOへのアクセス",
  titleWrapSegments: ["LABOへの", "アクセス"],
  label: "ACCESS",
  address: {
    postal: "〒816-0902",
    street: "福岡県大野城市乙金1-10-40-1F",
  },
  details: [
    { label: "営業時間", value: "10:00〜17:00" },
    { label: "定休日", value: "祝日・年末年始" },
    { label: "駐車場", value: "あり" },
  ],
  map: {
    src: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1z56aP5bKh55yM5aSn6YeO5Z-O5biC5LmZ6YeRMS0xMC00MA!6i16!3m1!1sja!5m1!1sja",
    title: "C AND+S LABO の地図",
  },
} as const;

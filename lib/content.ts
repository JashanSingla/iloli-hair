export const navItems = [
  { href: "#concept", label: "Concept" },
  { href: "#features", label: "Features" },
  { href: "#menu", label: "Menu" },
  { href: "#staff", label: "Staff" },
  { href: "#access", label: "Access" },
] as const;

export const reserveUrl =
  "https://beauty.hotpepper.jp/CSP/bt/reserve/?storeId=H000480990";

export const features = [
  {
    key: "space",
    label: ["Space"],
    title: "プライベート空間",
    grad: 1,
    image: "/images/feature_space.jpg",
    width: 960,
    height: 1280,
    text: "席と席の間隔を広くとっていますので、周りを気にせずプライベートな空間でリラックスしていただけます。シャンプースペースも照明を落として、思わず眠ってしまいそうな空間で癒やしのひとときをお過ごしください。",
  },
  {
    key: "treatment",
    label: ["Ordermade Treatment &", "Aroma Head Spa"],
    title: "oggiottoトリートメント",
    grad: 2,
    image: "/images/feature_treatment.jpg",
    width: 960,
    height: 1280,
    text: "お客様の髪質に合わせたオーダーメイドトリートメント。髪につける高濃度オーガニック美容液で、重ねれば重ねるほど髪質改善が出来るサプリメントトリートメントです。ヘッドスパでは100%精油のこだわりのエッセンシャルオイルを使用。アロマセラピーも兼ねた高品質なアロマヘッドスパで、日々のストレスや心身のトラブルをほぐす癒やしのひとときを提供いたします。",
  },
  {
    key: "technic",
    label: ["Technic"],
    title: "技術",
    grad: 3,
    image: "/images/feature_technic.jpg",
    width: 960,
    height: 1280,
    text: "伸びてきても気になりづらいグラデーションカラー、骨格に合わせたカット&パーマなど、時間が経ってもきれいに素敵でいられる再現性の高い技術にこだわっています。",
  },
  {
    key: "facility",
    label: ["Facility"],
    title: "夢シャンプー台",
    grad: 4,
    image: "/images/feature_facility.jpg",
    width: 960,
    height: 1280,
    text: "フルフラットになるまるでベッドのような寝心地のシャンプー台。専用のヘッドクッションにより、首の負担も全くありません。まさに「夢心地」のお時間を過ごしていただけます。",
  },
] as const;

export type MenuItem = readonly [name: string, price: string];

export type MenuSection = {
  label: string;
  grad: number;
  items: readonly MenuItem[];
};

export type MenuBlock = {
  sections: readonly MenuSection[];
};

export const menuBlocks: readonly MenuBlock[] = [
  {
    sections: [
      {
        label: "Cut Menu",
        grad: 5,
        items: [
          ["カット", "¥4,200"],
          ["フロントカット", "¥1,200"],
          ["サイドカット", "¥2,200"],
          ["カットその他", "¥-"],
        ],
      },
    ],
  },
  {
    sections: [
      {
        label: "Color Menu",
        grad: 6,
        items: [
          ["カラー", "¥6,200"],
          ["イルミナカラー", "¥8,200"],
          ["グロスカラー", "¥2,200"],
          ["シャイニーグロス", "¥3,700"],
          ["リタッチ", "¥4,700"],
          ["ハイライト", "¥-"],
          ["ブリーチ", "¥10,200"],
          ["カラーその他", "¥-"],
        ],
      },
    ],
  },
  {
    sections: [
      {
        label: "Other Menu",
        grad: 7,
        items: [
          ["シャンプー・ブロー", "¥2,000"],
          ["アイブロー", "¥1,500"],
          ["セット", "¥5,200"],
          ["セット（和装）", "¥7,200"],
        ],
      },
    ],
  },
  {
    sections: [
      {
        label: "Treatment Menu",
        grad: 8,
        items: [
          ["オッジオット（クイック）", "¥3,700"],
          ["オッジオット（ベーシック）", "¥4,700"],
          ["オッジオット（アドバンス）", "¥6,200"],
          ["オッジオット（プレミアム）", "¥8,200"],
          ["トリートメントその他", "¥-"],
        ],
      },
    ],
  },
  {
    sections: [
      {
        label: "Parm Menu",
        grad: 9,
        items: [
          ["パーマ", "¥6,200"],
          ["クリープパーマ", "¥8,200"],
          ["特殊パーマ", "¥10,200"],
          ["縮毛　S", "¥20,200"],
          ["縮毛　M", "¥25,200"],
          ["縮毛　L", "¥30,200"],
          ["部分縮毛", "¥-"],
          ["ストレートパーマ　S", "¥12,200"],
          ["ストレートパーマ　M", "¥14,400"],
          ["ストレートパーマ　L", "¥16,600"],
          ["デジタルパーマ", "¥14,200"],
        ],
      },
    ],
  },
  {
    sections: [
      {
        label: "Spa Menu",
        grad: 10,
        items: [
          ["アロマスパ", "¥3,700"],
          ["エイジングアロマスパ", "¥6,200"],
          ["メディカルスパ", "¥4,700"],
          ["プレミアムメディカルスパ", "¥7,700"],
        ],
      },
      {
        label: "Esthe Menu",
        grad: 11,
        items: [["エステ", "¥-"]],
      },
    ],
  },
] as const;

export const staff = [
  {
    key: "takagi",
    nameJa: "高木 将偉",
    nameEn: "Shoui Takagi",
    grad: 12,
    image: "/images/staff_takagi.jpg",
    text: "変化を楽しみたい方、一緒に楽しくスタイルを決めていきましょう。一人一人にあった形でご提案させていただきます。お客様の人生に、少しでも関わることができたら幸いです。",
  },
  {
    key: "makino",
    nameJa: "牧野 友洋",
    nameEn: "Tomohiro Makino",
    grad: 13,
    image: "/images/staff_makino.jpg",
    text: "コンプレックスも捉え方を変えればチャームポイントに。もっと自分を好きになってもらえる技術・提案を心がけています。ヘアスタイルを通して、日常をより楽しくしていきましょう。",
  },
  {
    key: "sato",
    nameJa: "佐藤 樹里",
    nameEn: "Juri Sato",
    grad: 14,
    image: "/images/staff_sato.jpg",
    text: "お客様のライフスタイルや理想のイメージを一緒に考えながら、最大限に素敵なスタイルをご提案させていただきます。また、ヘアアレンジやメイク、エステや着付けなどの資格も修得しておりますので、お気軽にご相談ください。",
  },
] as const;

export const asides = [
  {
    key: "blog",
    href: "https://beauty.hotpepper.jp/slnH000480990/blog/",
    label: "Blog",
    text: "おすすめのメニューやスタイルをご紹介",
    domain: "beauty.hotpepper.jp",
  },
  {
    key: "styling",
    href: "https://beauty.hotpepper.jp/slnH000480990/style/",
    label: "Styling",
    text: "ILOLIでのスタイリング作例をご紹介",
    domain: "beauty.hotpepper.jp",
  },
  {
    key: "instagram",
    href: "https://www.instagram.com/__iloli.hair__/",
    label: "Instagram",
    text: "日常のスナップ写真を掲載",
    domain: "beauty.hotpepper.jp",
  },
] as const;

export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1626.7536345182318!2d136.74200174406036!3d35.36787270000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6003afcb7bc8941f%3A0xb456e5d8ad85cc3b!2z576O5a655a6kSUxPTEkgSEFJUu-8iOOCpOODreODquODmOOCou-8iQ!5e0!3m2!1sja!2sjp!4v1595068298589!5m2!1sja!2sjp";

export const mapUrl = "https://goo.gl/maps/3tVaYJDV2Q4htBRY8";

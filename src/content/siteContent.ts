export const siteContent = {
  business: {
    name: 'ASAKUSA SAIKOO KIMONO RENTAL',
    shortName: 'SAIKOO KIMONO',
    phoneDisplay: '070-9088-3005',
    phoneLink: 'tel:+817090883005',
    address: '東京都台東区浅草3丁目33ー11 コーポ藤1F',
    station: '浅草駅（銀座線）から徒歩10分',
    hours: [
      { label: '平日', value: '8:00–20:00' },
      { label: '土日祝', value: '8:00–20:00' }
    ],
    closed: 'なし'
  },
  seo: {
    title: 'ASAKUSA SAIKOO KIMONO RENTAL｜浅草の着物レンタル',
    description:
      '浅草の着物レンタル、ASAKUSA SAIKOO KIMONO RENTAL。レース着物、カップル着物、浴衣プラン、ヘアセット込み、当日予約、撮影付き。浅草駅（銀座線）から徒歩10分。',
    canonicalUrl: ''
  },
  navigation: [
    { label: '着物プラン', href: '#plans' },
    { label: 'サービス', href: '#service' },
    { label: '店舗情報', href: '#access' }
  ],
  hero: {
    eyebrow: 'KIMONO RENTAL IN ASAKUSA',
    titleLines: ['浅草を纏う、', 'あなたらしい一日。'],
    lead: '着物を選ぶ時間から、浅草を歩くひとときまで。'
  },
  plans: [
    {
      number: '01',
      title: 'レース着物',
      english: 'LACE KIMONO',
      imageKey: 'lace'
    },
    {
      number: '02',
      title: 'カップル着物',
      english: 'COUPLE KIMONO',
      imageKey: 'couple'
    },
    {
      number: '03',
      title: '浴衣プラン',
      english: 'YUKATA PLAN',
      imageKey: 'yukata'
    }
  ],
  services: ['ヘアセット込み', '当日予約OK', '撮影付き'],
  social: {
    instagram: {
      label: 'Instagram',
      href: 'https://www.instagram.com/saikoo.vn?igsh=dWYwZWdwNWczbGJo&utm_source=qr'
    },
    tiktok: {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@saikoo.kimono.rent'
    }
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%893%E4%B8%81%E7%9B%AE33%E3%83%BC11%E3%82%B3%E3%83%BC%E3%83%9D%E8%97%A41F'
} as const;

export type SocialIconName = keyof typeof siteContent.social;

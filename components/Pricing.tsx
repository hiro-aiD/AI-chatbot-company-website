
import React from 'react';

const CheckIcon: React.FC = () => (
  <svg className="h-6 w-5 flex-none text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5"></path>
  </svg>
);

const tiers = [
  {
    name: 'スタンダード',
    id: 'tier-standard',
    href: '#contact',
    priceMonthly: '50,000',
    description: 'まずは始めてみたい企業様向けの基本的なプランです。',
    features: ['月間1,000セッションまで', '基本的なQ&A対応', 'シナリオビルダー', 'メールサポート'],
    mostPopular: false,
  },
  {
    name: 'プロ',
    id: 'tier-pro',
    href: '#contact',
    priceMonthly: '150,000',
    description: '本格的な運用を目指す企業様向けの推奨プランです。',
    features: [
      '月間5,000セッションまで',
      '有人チャット連携',
      '外部ツール連携',
      '専任担当者によるサポート',
    ],
    mostPopular: true,
  },
  {
    name: 'エンタープライズ',
    id: 'tier-enterprise',
    href: '#contact',
    priceMonthly: '個別見積',
    description: '大規模な運用や独自要件に対応する最上位プランです。',
    features: [
      'セッション数無制限',
      '高度なセキュリティ要件対応',
      '独自機能開発',
      'コンサルティング',
    ],
    mostPopular: false,
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">料金プラン</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            貴社の成長に合わせた最適なプランを
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
          初期費用0円。月額費用のみで、すぐにAIチャットボットを導入いただけます。
        </p>
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier, tierIdx) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 xl:p-10 ${tier.mostPopular ? 'ring-2 ring-indigo-600' : 'ring-1 ring-gray-200'} ${tierIdx > 0 ? 'lg:mt-8' : ''}`}
            >
              <div className="flex items-center justify-between gap-x-4">
                <h3 id={tier.id} className="text-lg font-semibold leading-8 text-gray-900">
                  {tier.name}
                </h3>
                {tier.mostPopular ? (
                  <p className="rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-semibold leading-5 text-indigo-600">
                    一番人気
                  </p>
                ) : null}
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.priceMonthly}</span>
                 { tier.priceMonthly !== "個別見積" && <span className="text-sm font-semibold leading-6 text-gray-600">円/月〜 (税抜)</span>}
              </p>
              <a
                href={tier.href}
                aria-describedby={tier.id}
                className={`mt-6 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  tier.mostPopular
                    ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-indigo-600'
                    : 'bg-white text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 focus-visible:outline-indigo-600'
                }`}
              >
                このプランで相談
              </a>
              <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600 xl:mt-10">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

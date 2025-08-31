
import React from 'react';

const steps = [
  {
    name: 'お問い合わせ・ヒアリング',
    description: 'まずは貴社の課題やご要望をお聞かせください。専門のコンサルタントが最適なプランをご提案します。',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" y1="2" x2="8" y2="4"/><line x1="16" y1="2" x2="16" y2="4"/></svg>
    ),
  },
  {
    name: '設計・カスタマイズ',
    description: 'ヒアリング内容を基に、貴社専用のAIチャットボットを設計。会話シナリオやデザインを最適化します。',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/><line x1="2" y1="15.5" x2="12" y2="22"/><line x1="22" y1="15.5" x2="12" y2="22"/><line x1="12" y1="2" x2="12" y2="8.5"/></svg>
    ),
  },
  {
    name: '導入・運用開始',
    description: '貴社ウェブサイトへの設置から運用開始まで、専任チームが責任を持ってサポート。最短1週間で導入可能です。',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.1S6.15 15.65 4.5 16.5z"/><path d="m12 15-3-3a2.25 2.25 0 0 0-3 3l3 3"/><path d="m15 12 3 3a2.25 2.25 0 0 0 3-3l-3-3"/><path d="m3 21 3-3"/><path d="M21 3l-3 3"/><path d="m15 3-3.04 3.04a2.5 2.5 0 0 0 0 3.53L15 12.53a2.5 2.5 0 0 0 3.53 0L21 9.96a2.5 2.5 0 0 0 0-3.53Z"/><path d="m9 21-2.96-2.96a2.5 2.5 0 0 1 0-3.53L9 12.47a2.5 2.5 0 0 1 3.53 0L15.53 15a2.5 2.5 0 0 1 0 3.53Z"/></svg>
    ),
  },
    {
    name: '分析・改善サポート',
    description: '導入後も安心。会話データの分析レポートを定期的にご提供し、継続的な改善サイクルを支援します。',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/><circle cx="12" cy="12" r="10"/></svg>
    ),
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">導入フロー</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            簡単4ステップで、すぐに始められます。
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            専門知識は一切不要です。お問い合わせから運用開始まで、私たちが一貫してサポートします。
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {steps.map((step) => (
              <div key={step.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600">
                    <step.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {step.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">{step.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

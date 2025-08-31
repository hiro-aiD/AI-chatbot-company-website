
import React from 'react';

const cases = [
  {
    industry: 'ECサイト',
    title: '購入率を15%向上させる接客オートメーション',
    description: '商品に関する質問への即時回答やレコメンド機能で、顧客のスムーズな購買体験をサポート。カゴ落ち対策にも効果的です。',
    imageUrl: 'https://picsum.photos/seed/ecommerce/600/400',
  },
  {
    industry: '不動産業界',
    title: '24時間対応の内見予約・物件問い合わせ窓口',
    description: '営業時間外の問い合わせにも自動で対応し、見込み客を逃しません。内見予約もチャットボット上で完結できます。',
    imageUrl: 'https://picsum.photos/seed/realestate/600/400',
  },
  {
    industry: '人材・採用',
    title: '応募者対応の効率化と採用ミスマッチの削減',
    description: '一次スクリーニングや面接日程の調整を自動化。応募者からのよくある質問に即座に回答し、エンゲージメントを高めます。',
    imageUrl: 'https://picsum.photos/seed/recruitment/600/400',
  },
];

const UseCases: React.FC = () => {
  return (
    <section id="use-cases" className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">活用事例</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                あらゆる業界で、成果を創出。
            </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {cases.map((caseItem) => (
            <article key={caseItem.title} className="flex flex-col items-start justify-between bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="relative w-full">
                <img src={caseItem.imageUrl} alt="" className="aspect-[16/9] w-full bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl p-6">
                <div className="group relative">
                  <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                    {caseItem.industry}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    {caseItem.title}
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{caseItem.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;

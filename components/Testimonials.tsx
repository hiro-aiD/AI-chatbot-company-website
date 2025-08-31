
import React from 'react';

const testimonials = [
  {
    body: '導入後、問い合わせ対応の工数が80%削減され、コア業務に集中できるようになりました。顧客満足度も目に見えて向上しています。',
    author: {
      name: '田中 太郎',
      handle: '株式会社A / マーケティング部長',
      imageUrl: 'https://picsum.photos/seed/person1/100/100',
    },
  },
  {
    body: '24時間対応できるようになったことで、深夜や早朝の潜在顧客を逃さなくなりました。Webサイトからのコンバージョン率が1.5倍に増加しました。',
    author: {
      name: '鈴木 花子',
      handle: 'Bサービス / カスタマーサポート責任者',
      imageUrl: 'https://picsum.photos/seed/person2/100/100',
    },
  },
  {
    body: '直感的な操作でシナリオを簡単に更新できるのが魅力です。キャンペーンに合わせて柔軟に対応できるので、非常に助かっています。',
    author: {
      name: '佐藤 次郎',
      handle: 'Cコマース / サイト運営担当',
      imageUrl: 'https://picsum.photos/seed/person3/100/100',
    },
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="relative isolate bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-600">お客様の声</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            多くの企業様にご満足いただいています
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root sm:mt-20">
          <div className="-m-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author.handle} className="pt-8 sm:inline-block sm:w-full sm:px-4">
                <figure className="rounded-2xl bg-white p-8 text-sm leading-6 shadow-lg">
                  <blockquote className="text-gray-900">
                    <p>{`“${testimonial.body}”`}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-x-4">
                    <img className="h-10 w-10 rounded-full bg-gray-50" src={testimonial.author.imageUrl} alt="" />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.author.name}</div>
                      <div className="text-gray-600">{testimonial.author.handle}</div>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

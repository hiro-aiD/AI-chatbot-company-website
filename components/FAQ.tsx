
import React, { useState } from 'react';

const faqs = [
  {
    question: '導入までどのくらいの期間がかかりますか？',
    answer:
      'ヒアリングから最短1週間で導入可能です。カスタマイズの内容によって期間は変動しますので、詳しくはお問い合わせください。',
  },
  {
    question: '専門的な知識がなくても使えますか？',
    answer:
      'はい、問題ありません。当社のAIチャットボットは、プログラミングなどの専門知識が不要なノーコードツールです。直感的な操作でシナリオ作成や編集が可能です。導入後のサポートも充実しておりますのでご安心ください。',
  },
  {
    question: '料金の支払い方法について教えてください。',
    answer:
      '銀行振込またはクレジットカード払いに対応しております。詳細については、ご契約時にご案内いたします。',
  },
  {
    question: '現在使っているツールと連携できますか？',
    answer:
      'はい、各種CRM、SFA、MAツールなどとの連携が可能です。API連携にも対応しておりますので、貴社独自のシステムとの連携もご相談いただけます。',
  },
   {
    question: 'セキュリティ対策は万全ですか？',
    answer:
      'はい。お客様の大切なデータをお守りするため、通信の暗号化やIPアドレス制限、不正アクセス検知など、業界最高水準のセキュリティ対策を講じております。',
  },
];

const FAQItem: React.FC<{ faq: typeof faqs[0] }> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 py-6">
            <dt>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex w-full items-start justify-between text-left text-gray-900"
                >
                    <span className="text-base font-semibold leading-7">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                        {isOpen ? (
                             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                             </svg>
                        ) : (
                             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                             </svg>
                        )}
                    </span>
                </button>
            </dt>
            {isOpen && (
                <dd className="mt-2 pr-12">
                    <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                </dd>
            )}
        </div>
    )
}

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900">
            よくあるご質問
          </h2>
          <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
                <FAQItem key={faq.question} faq={faq} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

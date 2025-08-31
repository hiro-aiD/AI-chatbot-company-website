
import React from 'react';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white bg-indigo-500 rounded-full p-1"><path d="M20 6 9 17l-5-5"/></svg>
);

const featureList = [
    { title: "24時間365日の自動応答", description: "機会損失を防ぎ、顧客満足度を向上させます。" },
    { title: "多言語対応", description: "グローバルなビジネス展開をサポートします。" },
    { title: "有人チャット連携", description: "AIが対応できない複雑な問い合わせはスムーズに担当者へ。" },
    { title: "豊富な外部ツール連携", description: "CRMやSFAなど、お使いのツールとシームレスに連携可能です。" },
    { title: "高度な分析機能", description: "会話データを分析し、マーケティング施策に活用できます。" },
    { title: "ノーコードで簡単構築", description: "専門知識は不要。直感的な操作でシナリオを作成できます。" },
];

const Features: React.FC = () => {
    return (
        <section id="features" className="bg-gray-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-600">CogniSphere AIの強み</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        ビジネスを成長させるための、すべてがここに。
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        顧客対応の自動化からデータドリブンなインサイト獲得まで、CogniSphere AIは貴社のビジネス課題を包括的に解決します。
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {featureList.map((feature, index) => (
                             <div key={index} className="flex flex-col p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <CheckIcon />
                                    {feature.title}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
};

export default Features;

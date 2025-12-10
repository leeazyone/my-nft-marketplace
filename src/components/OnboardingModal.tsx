"use client";

import { useState } from "react";

export function OnboardingModal({ onClose }: { onClose: () => void }) {
  const steps = [
    {
      title: "지갑 연결하기",
      desc: "메타마스크 또는 지갑을 연결해야 NFT를 구매하거나 민팅할 수 있습니다.",
    },
    {
      title: "마켓 둘러보기",
      desc: "판매 중인 NFT를 확인하고 원하는 작품을 클릭해 상세 정보를 살펴보세요.",
    },
    {
      title: "NFT 구매하기",
      desc: "지갑에 MTK 토큰이 있다면 바로 구매할 수 있습니다. 거래는 블록체인에서 안전하게 처리됩니다.",
    },
  ];

  const [step, setStep] = useState(0);

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow-xl w-[90%] max-w-md border border-gray-200 dark:border-gray-700">
        
        <h2 className="text-xl font-bold mb-2">{steps[step].title}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{steps[step].desc}</p>

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
          >
            다시 보지 않기
          </button>

          <button
            onClick={next}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {step < steps.length - 1 ? "다음" : "완료"}
          </button>
        </div>
      </div>
    </div>
  );
}

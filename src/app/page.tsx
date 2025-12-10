'use client'

import { WalletConnect } from '@/components/WalletConnect'
import { MyNFT } from '@/components/MyNFT'
import { Marketplace } from '@/components/Marketplace'
import { Profile } from '@/components/Profile'
import { ContractInfo } from '@/components/ContractInfo'
import { useState } from 'react'
import { AirdropButton } from '@/components/AirdropButton'
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [activeTab, setActiveTab] = useState<
    'marketplace' | 'mynft' | 'profile' | 'contracts'
  >('marketplace')

  return (
    <div className="min-h-screen bg-white text-gray-900 
                    dark:bg-[#020617] dark:text-slate-100 transition-colors duration-300">
      {/* 헤더 */}
      <header className="bg-white/90 backdrop-blur 
                        shadow-sm 
                        dark:bg-black/40 dark:border-b dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
              My NFT Marketplace
            </h1>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </div>

        {/* 에어드랍 버튼 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <AirdropButton />
        </div>
      </header>

      {/* 탭 네비게이션 */}
      <nav className="bg-white dark:bg-black/30 border-b dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">

            {/* Tab 버튼 공통 스타일 */}
            {[
              { key: 'marketplace', label: '마켓플레이스' },
              { key: 'mynft', label: '내 NFT' },
              { key: 'profile', label: '내 프로필' },
              { key: 'contracts', label: '컨트랙트 정보' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-4 px-1 border-b-2 font-bold text-base transition-colors
                  ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 메인 컨텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* 탭별 컨텐츠 */}
        {activeTab === 'marketplace' && <Marketplace />}
        {activeTab === 'mynft' && <MyNFT />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'contracts' && <ContractInfo />}
      </main>

      {/* 푸터 */}
      <footer className="bg-white dark:bg-black/40 border-t dark:border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
            Sepolia 테스트넷에서 운영 중
          </p>
        </div>
      </footer>
    </div>
  )
}

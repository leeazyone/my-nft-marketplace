'use client'

import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { requestAirdrop } from '@/lib/contracts'

export function AirdropButton() {
  const { address, isConnected } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  // 브라우저에 마운트된 이후라는 플래그
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleClick = async () => {
    if (!mounted) return

    if (!isConnected || !address) {
      alert('지갑을 먼저 연결해주세요.')
      return
    }

    try {
      setIsLoading(true)
      const receipt = await requestAirdrop()
      console.log('에어드랍 성공:', receipt)
      alert('1000 MTK 에어드랍이 완료되었습니다!')
    } catch (error: any) {
      console.error('에어드랍 실패:', error)
      alert(error?.shortMessage || error?.message || '에어드랍에 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  // 🔥 서버/클라 첫 렌더 둘 다에서 같은 값이 나오도록 통일
  // mounted === false 인 동안에는 무조건 disabled = true
  const disabled = !mounted || !isConnected || isLoading

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium
                 disabled:opacity-50 disabled:cursor-not-allowed
                 hover:bg-indigo-700 transition-colors"
    >
      {isLoading ? '에어드랍 요청 중...' : '1000 MTK 에어드랍 받기'}
    </button>
  )
}

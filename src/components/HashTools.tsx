import { useState } from 'react'

type HashType = 'md5' | 'sha1' | 'sha256' | 'sha512' | 'crc32'

interface HashOption {
  id: HashType
  name: string
  icon: string
  length: number
}

const hashOptions: HashOption[] = [
  { id: 'md5', name: 'MD5', icon: '🔒', length: 32 },
  { id: 'sha1', name: 'SHA-1', icon: '🔐', length: 40 },
  { id: 'sha256', name: 'SHA-256', icon: '🛡️', length: 64 },
  { id: 'sha512', name: 'SHA-512', icon: '🔑', length: 128 },
  { id: 'crc32', name: 'CRC32', icon: '📊', length: 8 },
]

export default function HashTools() {
  const [inputValue, setInputValue] = useState('')
  const [hashType, setHashType] = useState<HashType>('md5')
  const [outputValue, setOutputValue] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const calculateHash = async () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要计算哈希的文本')
      setOutputValue('')
      return
    }

    try {
      let result = ''

      switch (hashType) {
        case 'md5':
          result = await md5(inputValue)
          break
        case 'sha1':
          result = await sha1(inputValue)
          break
        case 'sha256':
          result = await sha256(inputValue)
          break
        case 'sha512':
          result = await sha512(inputValue)
          break
        case 'crc32':
          result = crc32(inputValue)
          break
      }

      setOutputValue(result)
    } catch (e) {
      setError('计算失败')
      setOutputValue('')
    }
  }

  const md5 = async (str: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(str)
    const hash = await crypto.subtle.digest('MD5', data)
    return Array.from(new Uint8Array(hash))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  const sha1 = async (str: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(str)
    const hash = await crypto.subtle.digest('SHA-1', data)
    return Array.from(new Uint8Array(hash))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  const sha256 = async (str: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(str)
    const hash = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hash))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  const sha512 = async (str: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(str)
    const hash = await crypto.subtle.digest('SHA-512', data)
    return Array.from(new Uint8Array(hash))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  const crc32 = (str: string): string => {
    let crc = 0xFFFFFFFF
    const table: number[] = []

    for (let i = 0; i < 256; i++) {
      let c = i
      for (let j = 0; j < 8; j++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
      }
      table[i] = c
    }

    for (let i = 0; i < str.length; i++) {
      crc = table[(crc ^ str.charCodeAt(i)) & 0xFF] ^ (crc >>> 8)
    }

    return ((crc ^ 0xFFFFFFFF) >>> 0).toString(16).toUpperCase().padStart(8, '0')
  }

  const copyToClipboard = async () => {
    if (outputValue) {
      await navigator.clipboard.writeText(outputValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearAll = () => {
    setInputValue('')
    setOutputValue('')
    setError('')
  }

  const hasValidInput = inputValue.trim().length > 0

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">哈希计算</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">计算文本的各种哈希值</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyToClipboard}
            disabled={!outputValue}
            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {copied ? '✓ 已复制' : '📋 复制'}
          </button>
          <button
            onClick={clearAll}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
          >
            清空
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        {hashOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => {
              setHashType(option.id)
              setError('')
              setOutputValue('')
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              hashType === option.id
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title={`${option.length} 位`}
          >
            <span>{option.icon}</span>
            {option.name}
            <span className="text-xs opacity-70">({option.length}位)</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输入文本</label>
          <textarea
            className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
            placeholder="输入要计算哈希的文本..."
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
          />
          {!hasValidInput && (
            <p className="text-amber-500 text-sm mt-1">请输入要计算哈希的文本</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">哈希结果</label>
          <textarea
            className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-accent-500'
            }`}
            placeholder="哈希结果将显示在这里..."
            value={outputValue}
            readOnly
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={calculateHash}
          disabled={!hasValidInput}
          className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          🧮 计算哈希
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/30 dark:to-accent-900/30 rounded-lg">
        <h3 className="font-medium text-gray-700 dark:text-gray-200 mb-2">💡 哈希算法说明</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-400">
          <p><strong>MD5:</strong> 128位，已不推荐用于安全场景</p>
          <p><strong>SHA-1:</strong> 160位，安全性已不足</p>
          <p><strong>SHA-256:</strong> 256位，广泛用于安全场景</p>
          <p><strong>SHA-512:</strong> 512位，更高安全性</p>
          <p><strong>CRC32:</strong> 32位，主要用于数据校验</p>
        </div>
      </div>
    </div>
  )
}
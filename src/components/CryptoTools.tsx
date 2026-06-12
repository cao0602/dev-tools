import { useState } from 'react'

type CryptoToolType = 'aes' | 'des' | 'rsa' | 'base64'

interface CryptoToolTab {
  id: CryptoToolType
  name: string
  icon: string
}

const cryptoToolTabs: CryptoToolTab[] = [
  { id: 'aes', name: 'AES加密', icon: '🔐' },
  { id: 'des', name: 'DES加密', icon: '🔑' },
  { id: 'rsa', name: 'RSA工具', icon: '🔒' },
  { id: 'base64', name: 'Base64编解码', icon: '📦' },
]

export default function CryptoTools() {
  const [activeTool, setActiveTool] = useState<CryptoToolType>('aes')
  const [inputValue, setInputValue] = useState('')
  const [outputValue, setOutputValue] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [key, setKey] = useState('')
  const [action, setAction] = useState<'encrypt' | 'decrypt'>('encrypt')

  const encryptAES = async () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要加密的内容')
      setOutputValue('')
      return
    }
    if (!key.trim()) {
      setError('请输入密钥')
      setOutputValue('')
      return
    }

    try {
      const keyBytes = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(key.padEnd(32, ' ')!.slice(0, 32)),
        { name: 'AES-CBC' },
        false,
        ['encrypt']
      )
      const ivBytes = new Uint8Array(16)
      crypto.getRandomValues(ivBytes)
      const ivHex = Array.from(ivBytes).map(b => b.toString(16).padStart(2, '0')).join('')

      const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-CBC', iv: ivBytes },
        keyBytes,
        new TextEncoder().encode(inputValue)
      )

      const encryptedHex = Array.from(new Uint8Array(encrypted)).map(b => b.toString(16).padStart(2, '0')).join('')
      setOutputValue(ivHex + ':' + encryptedHex)
    } catch (e: any) {
      setError('加密失败: ' + e.message)
      setOutputValue('')
    }
  }

  const decryptAES = async () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要解密的内容')
      setOutputValue('')
      return
    }
    if (!key.trim()) {
      setError('请输入密钥')
      setOutputValue('')
      return
    }

    try {
      const [ivHex, encryptedHex] = inputValue.split(':')
      if (!ivHex || !encryptedHex) {
        setError('无效的加密格式')
        return
      }

      const ivBytes = new Uint8Array(ivHex.match(/.{1,2}/g)!.map(h => parseInt(h, 16)))
      const encryptedBytes = new Uint8Array(encryptedHex.match(/.{1,2}/g)!.map(h => parseInt(h, 16)))

      const keyBytes = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(key.padEnd(32, ' ')!.slice(0, 32)),
        { name: 'AES-CBC' },
        false,
        ['decrypt']
      )

      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-CBC', iv: ivBytes },
        keyBytes,
        encryptedBytes
      )

      setOutputValue(new TextDecoder().decode(decrypted))
    } catch (e: any) {
      setError('解密失败: ' + e.message)
      setOutputValue('')
    }
  }

  const encryptDES = async () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要加密的内容')
      setOutputValue('')
      return
    }
    if (!key.trim()) {
      setError('请输入密钥')
      setOutputValue('')
      return
    }

    try {
      const keyBytes = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(key.padEnd(8, ' ')!.slice(0, 8)),
        { name: 'DES-CBC' },
        false,
        ['encrypt']
      )
      const ivBytes = new Uint8Array(8)
      crypto.getRandomValues(ivBytes)
      const ivHex = Array.from(ivBytes).map(b => b.toString(16).padStart(2, '0')).join('')

      const encrypted = await crypto.subtle.encrypt(
        { name: 'DES-CBC', iv: ivBytes },
        keyBytes,
        new TextEncoder().encode(inputValue)
      )

      const encryptedHex = Array.from(new Uint8Array(encrypted)).map(b => b.toString(16).padStart(2, '0')).join('')
      setOutputValue(ivHex + ':' + encryptedHex)
    } catch (e: any) {
      setError('加密失败: ' + e.message)
      setOutputValue('')
    }
  }

  const decryptDES = async () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要解密的内容')
      setOutputValue('')
      return
    }
    if (!key.trim()) {
      setError('请输入密钥')
      setOutputValue('')
      return
    }

    try {
      const [ivHex, encryptedHex] = inputValue.split(':')
      if (!ivHex || !encryptedHex) {
        setError('无效的加密格式')
        return
      }

      const ivBytes = new Uint8Array(ivHex.match(/.{1,2}/g)!.map(h => parseInt(h, 16)))
      const encryptedBytes = new Uint8Array(encryptedHex.match(/.{1,2}/g)!.map(h => parseInt(h, 16)))

      const keyBytes = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(key.padEnd(8, ' ')!.slice(0, 8)),
        { name: 'DES-CBC' },
        false,
        ['decrypt']
      )

      const decrypted = await crypto.subtle.decrypt(
        { name: 'DES-CBC', iv: ivBytes },
        keyBytes,
        encryptedBytes
      )

      setOutputValue(new TextDecoder().decode(decrypted))
    } catch (e: any) {
      setError('解密失败: ' + e.message)
      setOutputValue('')
    }
  }

  const generateRSAKey = async () => {
    setError('')
    try {
      const keyPair = await crypto.subtle.generateKey(
        { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([0x01, 0x00, 0x01]), hash: 'SHA-256' },
        true,
        ['encrypt', 'decrypt']
      )

      const publicKey = await crypto.subtle.exportKey('spki', keyPair.publicKey)
      const privateKey = await crypto.subtle.exportKey('pkcs8', keyPair.privateKey)

      const publicKeyPem = '-----BEGIN PUBLIC KEY-----\n' + btoa(String.fromCharCode(...new Uint8Array(publicKey))) + '\n-----END PUBLIC KEY-----'
      const privateKeyPem = '-----BEGIN PRIVATE KEY-----\n' + btoa(String.fromCharCode(...new Uint8Array(privateKey))) + '\n-----END PRIVATE KEY-----'

      setOutputValue('公钥:\n' + publicKeyPem + '\n\n私钥:\n' + privateKeyPem)
    } catch (e: any) {
      setError('生成密钥失败: ' + e.message)
      setOutputValue('')
    }
  }

  const encodeBase64 = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要编码的内容')
      setOutputValue('')
      return
    }
    setOutputValue(btoa(inputValue))
  }

  const decodeBase64 = () => {
    setError('')
    if (!inputValue.trim()) {
      setError('请输入要解码的内容')
      setOutputValue('')
      return
    }
    try {
      setOutputValue(atob(inputValue))
    } catch (e: any) {
      setError('Base64解码失败')
      setOutputValue('')
    }
  }

  const handleAction = () => {
    if (activeTool === 'aes') {
      if (action === 'encrypt') {
        encryptAES()
      } else {
        decryptAES()
      }
    } else if (activeTool === 'des') {
      if (action === 'encrypt') {
        encryptDES()
      } else {
        decryptDES()
      }
    } else if (activeTool === 'rsa') {
      generateRSAKey()
    } else if (activeTool === 'base64') {
      if (action === 'encrypt') {
        encodeBase64()
      } else {
        decodeBase64()
      }
    }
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
    setKey('')
    setError('')
  }

  const hasValidInput = inputValue.trim().length > 0
  const hasValidKey = key.trim().length > 0

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">加密解密</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">AES/DES加密、RSA密钥生成、Base64编解码</p>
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

      <div className="flex flex-wrap gap-2 mb-6">
        {cryptoToolTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTool(tab.id)
              setOutputValue('')
              setError('')
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTool === tab.id
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {(activeTool === 'aes' || activeTool === 'des' || activeTool === 'base64') && (
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setAction('encrypt')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              action === 'encrypt'
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            🔐 加密/编码
          </button>
          <button
            onClick={() => setAction('decrypt')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              action === 'decrypt'
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            🔓 解密/解码
          </button>
        </div>
      )}

      {(activeTool === 'aes' || activeTool === 'des') && (
        <div className="mb-4">
          <input
            type="password"
            placeholder={`${activeTool === 'aes' ? 'AES' : 'DES'}密钥（${activeTool === 'aes' ? '256位' : '64位'}）`}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-gray-100"
          />
          {!hasValidKey && (
            <p className="text-amber-500 text-sm mt-1">请输入密钥</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            {activeTool === 'rsa' ? '点击下方按钮生成RSA密钥对' : '输入内容'}
          </label>
          <textarea
            className={`w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
            }`}
            placeholder={activeTool === 'rsa' ? 'RSA密钥将显示在输出框中...' : '输入要加密/解密的内容...'}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
            disabled={activeTool === 'rsa'}
          />
          {!hasValidInput && activeTool !== 'rsa' && (
            <p className="text-amber-500 text-sm mt-1">请输入内容</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">输出结果</label>
          <textarea
            className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
            placeholder="输出结果将显示在这里..."
            value={outputValue}
            readOnly
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={handleAction}
          disabled={activeTool !== 'rsa' && (!hasValidInput || (activeTool !== 'base64' && !hasValidKey))}
          className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {activeTool === 'rsa' ? '🔑 生成RSA密钥对' : action === 'encrypt' ? '🔐 加密/编码' : '🔓 解密/解码'}
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  )
}
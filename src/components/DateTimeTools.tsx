import { useState } from 'react'

export default function DateTimeTools() {
  const [timestamp, setTimestamp] = useState('')
  const [dateString, setDateString] = useState('')
  const [outputFormat, setOutputFormat] = useState('YYYY-MM-DD HH:mm:ss')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const formats = [
    { id: 'YYYY-MM-DD HH:mm:ss', name: '标准格式' },
    { id: 'YYYY/MM/DD HH:mm:ss', name: '斜杠分隔' },
    { id: 'DD-MM-YYYY', name: '日-月-年' },
    { id: 'YYYY年MM月DD日 HH时mm分ss秒', name: '中文格式' },
    { id: 'YYYY-MM-DD', name: '仅日期' },
    { id: 'HH:mm:ss', name: '仅时间' },
  ]

  const convertTimestamp = () => {
    setError('')
    if (!timestamp.trim()) {
      setError('请输入时间戳')
      setDateString('')
      return
    }

    const ts = parseInt(timestamp)
    if (isNaN(ts)) {
      setError('无效的时间戳，请输入数字')
      setDateString('')
      return
    }

    try {
      const date = new Date(ts * (ts.toString().length === 10 ? 1000 : 1))
      if (isNaN(date.getTime())) {
        setError('无效的时间戳')
        setDateString('')
        return
      }
      setDateString(formatDate(date, outputFormat))
    } catch (e) {
      setError('转换失败')
      setDateString('')
    }
  }

  const formatDate = (date: Date, format: string): string => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')

    return format
      .replace('YYYY', String(year))
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  }

  const getCurrentTimestamp = () => {
    const now = Date.now()
    setTimestamp(String(Math.floor(now / 1000)))
    setDateString(formatDate(new Date(), outputFormat))
    setError('')
  }

  const copyToClipboard = async () => {
    if (dateString || timestamp) {
      await navigator.clipboard.writeText(dateString || timestamp)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const hasValidInput = timestamp.trim().length > 0 && !isNaN(parseInt(timestamp))

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">日期时间工具</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">时间戳转换和日期格式化</p>
        </div>
        <button
          onClick={copyToClipboard}
          disabled={!dateString && !timestamp}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? '✓ 已复制' : '📋 复制'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              时间戳 (秒/毫秒)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                className={`flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent text-gray-800 dark:text-gray-100 ${
                  error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
                }`}
                placeholder="输入时间戳..."
                value={timestamp}
                onChange={(e) => {
                  setTimestamp(e.target.value)
                  setError('')
                }}
              />
              <button
                onClick={getCurrentTimestamp}
                className="px-4 py-3 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                title="获取当前时间戳"
              >
                ⏰
              </button>
            </div>
            {!hasValidInput && timestamp.trim() && (
              <p className="text-amber-500 text-sm mt-1">请输入有效的数字时间戳</p>
            )}
          </div>
          <button
            onClick={convertTimestamp}
            disabled={!hasValidInput}
            className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            🔄 转换为日期
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              输出格式
            </label>
            <select
              value={outputFormat}
              onChange={(e) => {
                setOutputFormat(e.target.value)
                if (timestamp && hasValidInput) {
                  convertTimestamp()
                }
              }}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-700 dark:text-gray-200"
            >
              {formats.map((format) => (
                <option key={format.id} value={format.id}>
                  {format.name} - {format.id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              转换结果
            </label>
            <textarea
              className="w-full h-24 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg resize-none font-mono text-sm text-gray-800 dark:text-gray-100"
              placeholder="结果将显示在这里..."
              value={dateString}
              readOnly
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary-500">{Math.floor(Date.now() / 1000)}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">当前时间戳(秒)</div>
        </div>
        <div className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-500">{Date.now()}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">当前时间戳(毫秒)</div>
        </div>
        <div className="p-4 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-lg text-center">
          <div className="text-lg font-bold text-orange-500">{new Date().toLocaleDateString()}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">当前日期</div>
        </div>
        <div className="p-4 bg-gradient-to-br from-purple-500/10 to-violet-500/10 rounded-lg text-center">
          <div className="text-lg font-bold text-purple-500">{new Date().toLocaleTimeString()}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">当前时间</div>
        </div>
      </div>
    </div>
  )
}
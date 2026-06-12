import { useState } from 'react'

export default function RegexTester() {
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [testString, setTestString] = useState('')
  const [matches, setMatches] = useState<string[]>([])
  const [isValid, setIsValid] = useState(true)
  const [error, setError] = useState('')

  const flagOptions = [
    { id: 'g', name: 'global', description: '全局匹配' },
    { id: 'i', name: 'ignoreCase', description: '忽略大小写' },
    { id: 'm', name: 'multiline', description: '多行模式' },
    { id: 's', name: 'dotAll', description: '. 匹配换行符' },
  ]

  const toggleFlag = (flag: string) => {
    if (flags.includes(flag)) {
      setFlags(flags.replace(flag, ''))
    } else {
      setFlags(flags + flag)
    }
  }

  const testRegex = () => {
    setError('')
    if (!pattern) {
      setIsValid(true)
      setMatches([])
      return
    }

    if (!testString) {
      setError('请输入测试文本')
      setMatches([])
      return
    }

    try {
      const regex = new RegExp(pattern, flags)
      setIsValid(true)
      setError('')

      const results: string[] = []
      let match

      if (flags.includes('g')) {
        while ((match = regex.exec(testString)) !== null) {
          results.push(match[0])
          if (match[0].length === 0) {
            regex.lastIndex++
          }
        }
      } else {
        match = regex.exec(testString)
        if (match) {
          results.push(match[0])
        }
      }

      setMatches(results)
    } catch (e: any) {
      setIsValid(false)
      setError('正则表达式错误: ' + e.message)
      setMatches([])
    }
  }

  const commonPatterns = [
    { name: '邮箱', pattern: '[\\w.-]+@[\\w.-]+\\.\\w{2,}', description: '匹配电子邮箱地址' },
    { name: '手机号', pattern: '1[3-9]\\d{9}', description: '匹配中国大陆手机号' },
    { name: 'URL', pattern: 'https?://[\\w.-]+(?:\\.[\\w.-]+)+[\\w._~:/?#[\\]@!$&\'()*+,;=-]*', description: '匹配网址' },
    { name: 'IP地址', pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}', description: '匹配IPv4地址' },
    { name: '身份证', pattern: '[1-9]\\d{5}(?:19|20)\\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\\d|3[01])\\d{3}[\\dXx]', description: '匹配身份证号' },
  ]

  const applyPattern = (p: string) => {
    setPattern(p)
    setError('')
    setIsValid(true)
    if (testString) {
      testRegex()
    }
  }

  const hasValidPattern = pattern.trim().length > 0
  const hasValidInput = hasValidPattern && testString.trim().length > 0

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">正则表达式测试</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">测试和调试正则表达式</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {commonPatterns.map((item, index) => (
          <button
            key={index}
            onClick={() => applyPattern(item.pattern)}
            className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <span className="font-medium text-gray-800 dark:text-gray-100">{item.name}</span>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{item.description}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              正则表达式
            </label>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-mono">/</span>
              <input
                type="text"
                className={`flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent font-mono text-sm ${
                  isValid ? 'border-gray-200 dark:border-gray-700 focus:ring-primary-500' : 'border-red-300 focus:ring-red-500'
                }`}
                placeholder="输入正则表达式..."
                value={pattern}
                onChange={(e) => {
                  setPattern(e.target.value)
                  setError('')
                  setIsValid(true)
                }}
              />
              <span className="text-gray-400 font-mono">/</span>
              <input
                type="text"
                className="w-16 px-3 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm text-center"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
              />
            </div>
            {!hasValidPattern && (
              <p className="text-amber-500 text-sm mt-1">请输入正则表达式</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              标志位
            </label>
            <div className="flex flex-wrap gap-2">
              {flagOptions.map((flag) => (
                <button
                  key={flag.id}
                  onClick={() => toggleFlag(flag.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    flags.includes(flag.id)
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                  title={flag.description}
                >
                  {flag.id} - {flag.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            测试文本
          </label>
          <textarea
            className={`w-full h-48 p-4 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent resize-none font-mono text-sm text-gray-800 dark:text-gray-100 ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
            }`}
            placeholder="输入要测试的文本..."
            value={testString}
            onChange={(e) => {
              setTestString(e.target.value)
              setError('')
            }}
          />
          {!testString.trim() && hasValidPattern && (
            <p className="text-amber-500 text-sm mt-1">请输入测试文本</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={testRegex}
          disabled={!hasValidInput}
          className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          🔍 测试匹配
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      {matches.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-3">
            匹配结果 ({matches.length} 个匹配)
          </h3>
          <div className="flex flex-wrap gap-2">
            {matches.map((match, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm font-mono"
              >
                {match}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
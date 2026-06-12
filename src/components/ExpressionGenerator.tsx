import { useState } from 'react'

interface ExpressionTemplate {
  id: string
  name: string
  category: string
  generate: () => string
}

export default function ExpressionGenerator() {
  const [generated, setGenerated] = useState<string>('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', '随机数', '字符串', '日期', 'UUID', '颜色', '正则', '数学']

  const templates: ExpressionTemplate[] = [
    {
      id: 'random-int',
      name: '随机整数',
      category: '随机数',
      generate: () => Math.floor(Math.random() * 1000).toString(),
    },
    {
      id: 'random-float',
      name: '随机浮点数',
      category: '随机数',
      generate: () => Math.random().toFixed(4),
    },
    {
      id: 'random-range',
      name: '指定范围随机数',
      category: '随机数',
      generate: () => {
        const min = Math.floor(Math.random() * 50)
        const max = min + Math.floor(Math.random() * 50)
        return `Math.floor(Math.random() * (${max} - ${min} + 1)) + ${min}`
      },
    },
    {
      id: 'random-string',
      name: '随机字符串',
      category: '字符串',
      generate: () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
      },
    },
    {
      id: 'random-word',
      name: '随机单词',
      category: '字符串',
      generate: () => {
        const words = ['apple', 'banana', 'cherry', 'orange', 'grape', 'melon', 'peach', 'pear']
        return words[Math.floor(Math.random() * words.length)]
      },
    },
    {
      id: 'current-date',
      name: '当前日期',
      category: '日期',
      generate: () => new Date().toISOString().split('T')[0],
    },
    {
      id: 'current-time',
      name: '当前时间',
      category: '日期',
      generate: () => new Date().toLocaleTimeString(),
    },
    {
      id: 'timestamp',
      name: '时间戳',
      category: '日期',
      generate: () => Date.now().toString(),
    },
    {
      id: 'uuid',
      name: 'UUID',
      category: 'UUID',
      generate: () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0
          const v = c === 'x' ? r : (r & 0x3) | 0x8
          return v.toString(16)
        })
      },
    },
    {
      id: 'short-uuid',
      name: '短UUID',
      category: 'UUID',
      generate: () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
      },
    },
    {
      id: 'hex-color',
      name: '十六进制颜色',
      category: '颜色',
      generate: () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
    },
    {
      id: 'rgb-color',
      name: 'RGB颜色',
      category: '颜色',
      generate: () => {
        const r = Math.floor(Math.random() * 256)
        const g = Math.floor(Math.random() * 256)
        const b = Math.floor(Math.random() * 256)
        return `rgb(${r}, ${g}, ${b})`
      },
    },
    {
      id: 'email-regex',
      name: '邮箱正则',
      category: '正则',
      generate: () => '^[\\w.-]+@[\\w.-]+\\.\\w{2,}$',
    },
    {
      id: 'phone-regex',
      name: '手机号正则',
      category: '正则',
      generate: () => '^1[3-9]\\d{9}$',
    },
    {
      id: 'url-regex',
      name: 'URL正则',
      category: '正则',
      generate: () => 'https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+[\\w._~:/?#[\\]@!$&\'()*+,;=-]*',
    },
    {
      id: 'fibonacci',
      name: '斐波那契数列',
      category: '数学',
      generate: () => {
        const n = Math.floor(Math.random() * 10) + 5
        let a = 0, b = 1
        const seq = [a, b]
        for (let i = 2; i < n; i++) {
          const c = a + b
          a = b
          b = c
          seq.push(c)
        }
        return seq.join(', ')
      },
    },
    {
      id: 'prime',
      name: '随机质数',
      category: '数学',
      generate: () => {
        const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
        return primes[Math.floor(Math.random() * primes.length)].toString()
      },
    },
  ]

  const filteredTemplates = selectedCategory === 'all'
    ? templates
    : templates.filter(t => t.category === selectedCategory)

  const handleGenerate = (generate: () => string) => {
    setGenerated(generate())
  }

  const copyToClipboard = async () => {
    if (generated) {
      await navigator.clipboard.writeText(generated)
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">表达式生成器</h2>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {filteredTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => handleGenerate(template.generate)}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors text-left"
          >
            <span className="text-sm text-gray-500">{template.category}</span>
            <p className="font-medium text-gray-800">{template.name}</p>
          </button>
        ))}
      </div>

      {generated && (
        <div className="p-4 border border-gray-300 rounded-lg bg-gray-50">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-gray-700">生成结果</span>
            <button
              onClick={copyToClipboard}
              className="text-sm text-blue-500 hover:text-blue-700"
            >
              复制
            </button>
          </div>
          <p className="text-lg text-gray-800 font-mono break-all">{generated}</p>
        </div>
      )}
    </div>
  )
}

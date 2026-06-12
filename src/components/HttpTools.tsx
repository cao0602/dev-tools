import { useState } from 'react'

interface HttpStatus {
  code: number
  message: string
  description: string
  category: string
}

const httpStatuses: HttpStatus[] = [
  { code: 100, message: 'Continue', description: '服务器已收到请求头，客户端应继续发送请求体', category: '信息性响应' },
  { code: 101, message: 'Switching Protocols', description: '服务器已理解并将切换协议', category: '信息性响应' },
  { code: 102, message: 'Processing', description: '服务器正在处理请求', category: '信息性响应' },
  { code: 200, message: 'OK', description: '请求成功', category: '成功响应' },
  { code: 201, message: 'Created', description: '请求成功且创建了新资源', category: '成功响应' },
  { code: 202, message: 'Accepted', description: '请求已接受但尚未处理完成', category: '成功响应' },
  { code: 203, message: 'Non-Authoritative Information', description: '返回的元信息来自非源服务器', category: '成功响应' },
  { code: 204, message: 'No Content', description: '请求成功但无内容返回', category: '成功响应' },
  { code: 205, message: 'Reset Content', description: '重置内容', category: '成功响应' },
  { code: 206, message: 'Partial Content', description: '部分内容', category: '成功响应' },
  { code: 300, message: 'Multiple Choices', description: '多种选择', category: '重定向响应' },
  { code: 301, message: 'Moved Permanently', description: '永久重定向', category: '重定向响应' },
  { code: 302, message: 'Found', description: '临时重定向', category: '重定向响应' },
  { code: 303, message: 'See Other', description: '查看其他位置', category: '重定向响应' },
  { code: 304, message: 'Not Modified', description: '资源未修改，使用缓存', category: '重定向响应' },
  { code: 307, message: 'Temporary Redirect', description: '临时重定向，保持请求方法', category: '重定向响应' },
  { code: 308, message: 'Permanent Redirect', description: '永久重定向，保持请求方法', category: '重定向响应' },
  { code: 400, message: 'Bad Request', description: '请求语法错误', category: '客户端错误' },
  { code: 401, message: 'Unauthorized', description: '未授权访问', category: '客户端错误' },
  { code: 402, message: 'Payment Required', description: '需要付费', category: '客户端错误' },
  { code: 403, message: 'Forbidden', description: '服务器拒绝请求', category: '客户端错误' },
  { code: 404, message: 'Not Found', description: '资源未找到', category: '客户端错误' },
  { code: 405, message: 'Method Not Allowed', description: '请求方法不允许', category: '客户端错误' },
  { code: 406, message: 'Not Acceptable', description: '无法接受请求的内容类型', category: '客户端错误' },
  { code: 407, message: 'Proxy Authentication Required', description: '需要代理认证', category: '客户端错误' },
  { code: 408, message: 'Request Timeout', description: '请求超时', category: '客户端错误' },
  { code: 409, message: 'Conflict', description: '请求冲突', category: '客户端错误' },
  { code: 410, message: 'Gone', description: '资源已永久删除', category: '客户端错误' },
  { code: 411, message: 'Length Required', description: '需要Content-Length', category: '客户端错误' },
  { code: 412, message: 'Precondition Failed', description: '前置条件失败', category: '客户端错误' },
  { code: 413, message: 'Payload Too Large', description: '请求体过大', category: '客户端错误' },
  { code: 414, message: 'URI Too Long', description: 'URI过长', category: '客户端错误' },
  { code: 415, message: 'Unsupported Media Type', description: '不支持的媒体类型', category: '客户端错误' },
  { code: 416, message: 'Range Not Satisfiable', description: '请求的范围无效', category: '客户端错误' },
  { code: 417, message: 'Expectation Failed', description: '期望失败', category: '客户端错误' },
  { code: 418, message: "I'm a teapot", description: '愚人节彩蛋', category: '客户端错误' },
  { code: 422, message: 'Unprocessable Entity', description: '无法处理的实体', category: '客户端错误' },
  { code: 423, message: 'Locked', description: '资源被锁定', category: '客户端错误' },
  { code: 424, message: 'Failed Dependency', description: '依赖失败', category: '客户端错误' },
  { code: 425, message: 'Too Early', description: '请求过早', category: '客户端错误' },
  { code: 426, message: 'Upgrade Required', description: '需要升级协议', category: '客户端错误' },
  { code: 428, message: 'Precondition Required', description: '需要前置条件', category: '客户端错误' },
  { code: 429, message: 'Too Many Requests', description: '请求过多', category: '客户端错误' },
  { code: 431, message: 'Request Header Fields Too Large', description: '请求头过大', category: '客户端错误' },
  { code: 451, message: 'Unavailable For Legal Reasons', description: '因法律原因不可用', category: '客户端错误' },
  { code: 500, message: 'Internal Server Error', description: '服务器内部错误', category: '服务器错误' },
  { code: 501, message: 'Not Implemented', description: '未实现', category: '服务器错误' },
  { code: 502, message: 'Bad Gateway', description: '网关错误', category: '服务器错误' },
  { code: 503, message: 'Service Unavailable', description: '服务不可用', category: '服务器错误' },
  { code: 504, message: 'Gateway Timeout', description: '网关超时', category: '服务器错误' },
  { code: 505, message: 'HTTP Version Not Supported', description: 'HTTP版本不支持', category: '服务器错误' },
  { code: 506, message: 'Variant Also Negotiates', description: '变体协商', category: '服务器错误' },
  { code: 507, message: 'Insufficient Storage', description: '存储空间不足', category: '服务器错误' },
  { code: 508, message: 'Loop Detected', description: '检测到循环', category: '服务器错误' },
  { code: 510, message: 'Not Extended', description: '未扩展', category: '服务器错误' },
  { code: 511, message: 'Network Authentication Required', description: '需要网络认证', category: '服务器错误' },
]

const categories = ['全部', '信息性响应', '成功响应', '重定向响应', '客户端错误', '服务器错误']

export default function HttpTools() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [foundStatus, setFoundStatus] = useState<HttpStatus | null>(null)

  const searchStatus = () => {
    setFoundStatus(null)
    if (!searchQuery.trim()) return

    const code = parseInt(searchQuery)
    if (!isNaN(code)) {
      const status = httpStatuses.find(s => s.code === code)
      setFoundStatus(status || null)
    } else {
      const status = httpStatuses.find(s => 
        s.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFoundStatus(status || null)
    }
  }

  const filteredStatuses = httpStatuses.filter(status => {
    if (selectedCategory !== '全部' && status.category !== selectedCategory) {
      return false
    }
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return (
      status.code.toString().includes(searchQuery) ||
      status.message.toLowerCase().includes(query) ||
      status.description.toLowerCase().includes(query)
    )
  })

  const getCategoryColor = (category: string) => {
    switch (category) {
      case '信息性响应': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
      case '成功响应': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
      case '重定向响应': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800'
      case '客户端错误': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800'
      case '服务器错误': return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
      default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">HTTP工具</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">HTTP状态码查询和说明</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 dark:text-gray-100"
            placeholder="搜索状态码或描述..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setFoundStatus(null)
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                searchStatus()
              }
            }}
          />
        </div>
        <button
          onClick={searchStatus}
          className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg"
        >
          🔍 搜索
        </button>
      </div>

      {foundStatus && (
        <div className={`p-6 rounded-lg border mb-6 ${getCategoryColor(foundStatus.category)}`}>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold">{foundStatus.code}</span>
            <div>
              <h3 className="text-xl font-semibold">{foundStatus.message}</h3>
              <p className="text-sm mt-1 opacity-70">{foundStatus.description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStatuses.map((status) => (
          <div
            key={status.code}
            className={`p-4 rounded-lg border transition-all hover:shadow-md ${getCategoryColor(status.category)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xl font-bold">{status.code}</span>
              <span className="text-xs px-2 py-1 bg-white/50 dark:bg-black/20 rounded-full">
                {status.category}
              </span>
            </div>
            <h4 className="font-semibold">{status.message}</h4>
            <p className="text-sm mt-1 opacity-70">{status.description}</p>
          </div>
        ))}
      </div>

      {filteredStatuses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">未找到匹配的HTTP状态码</p>
        </div>
      )}
    </div>
  )
}
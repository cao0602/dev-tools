import { useState } from 'react'

type UnitCategory = 'length' | 'weight' | 'temperature' | 'time' | 'storage'

interface Unit {
  id: string
  name: string
  symbol: string
  factor: number
}

const units: Record<UnitCategory, Unit[]> = {
  length: [
    { id: 'meter', name: '米', symbol: 'm', factor: 1 },
    { id: 'kilometer', name: '千米', symbol: 'km', factor: 1000 },
    { id: 'centimeter', name: '厘米', symbol: 'cm', factor: 0.01 },
    { id: 'millimeter', name: '毫米', symbol: 'mm', factor: 0.001 },
    { id: 'inch', name: '英寸', symbol: 'in', factor: 0.0254 },
    { id: 'foot', name: '英尺', symbol: 'ft', factor: 0.3048 },
    { id: 'yard', name: '码', symbol: 'yd', factor: 0.9144 },
    { id: 'mile', name: '英里', symbol: 'mi', factor: 1609.34 },
  ],
  weight: [
    { id: 'kilogram', name: '千克', symbol: 'kg', factor: 1 },
    { id: 'gram', name: '克', symbol: 'g', factor: 0.001 },
    { id: 'milligram', name: '毫克', symbol: 'mg', factor: 0.000001 },
    { id: 'pound', name: '磅', symbol: 'lb', factor: 0.453592 },
    { id: 'ounce', name: '盎司', symbol: 'oz', factor: 0.0283495 },
    { id: 'ton', name: '吨', symbol: 't', factor: 1000 },
  ],
  temperature: [
    { id: 'celsius', name: '摄氏度', symbol: '°C', factor: 1 },
    { id: 'fahrenheit', name: '华氏度', symbol: '°F', factor: 1 },
    { id: 'kelvin', name: '开尔文', symbol: 'K', factor: 1 },
  ],
  time: [
    { id: 'second', name: '秒', symbol: 's', factor: 1 },
    { id: 'minute', name: '分钟', symbol: 'min', factor: 60 },
    { id: 'hour', name: '小时', symbol: 'h', factor: 3600 },
    { id: 'day', name: '天', symbol: 'd', factor: 86400 },
    { id: 'week', name: '周', symbol: 'w', factor: 604800 },
    { id: 'month', name: '月', symbol: 'mo', factor: 2592000 },
    { id: 'year', name: '年', symbol: 'y', factor: 31536000 },
  ],
  storage: [
    { id: 'byte', name: '字节', symbol: 'B', factor: 1 },
    { id: 'kilobyte', name: '千字节', symbol: 'KB', factor: 1024 },
    { id: 'megabyte', name: '兆字节', symbol: 'MB', factor: 1048576 },
    { id: 'gigabyte', name: '吉字节', symbol: 'GB', factor: 1073741824 },
    { id: 'terabyte', name: '太字节', symbol: 'TB', factor: 1099511627776 },
    { id: 'petabyte', name: '拍字节', symbol: 'PB', factor: 1125899906842624 },
  ],
}

const categoryNames: Record<UnitCategory, string> = {
  length: '长度',
  weight: '重量',
  temperature: '温度',
  time: '时间',
  storage: '存储',
}

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('length')
  const [inputValue, setInputValue] = useState('')
  const [fromUnit, setFromUnit] = useState('')
  const [toUnit, setToUnit] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const currentUnits = units[category]

  if (!fromUnit) setFromUnit(currentUnits[0].id)
  if (!toUnit) setToUnit(currentUnits[1].id)

  const convert = () => {
    setError('')
    if (!inputValue) {
      setError('请输入数值')
      setResult('')
      return
    }

    const value = parseFloat(inputValue)
    if (isNaN(value)) {
      setError('请输入有效的数字')
      setResult('')
      return
    }

    try {
      if (category === 'temperature') {
        setResult(convertTemperature(value, fromUnit, toUnit))
      } else {
        const from = currentUnits.find(u => u.id === fromUnit)!
        const to = currentUnits.find(u => u.id === toUnit)!
        const meters = value * from.factor
        const resultValue = meters / to.factor
        setResult(resultValue.toFixed(10).replace(/\.?0+$/, ''))
      }
    } catch (e) {
      setError('转换失败')
      setResult('')
    }
  }

  const convertTemperature = (value: number, from: string, to: string): string => {
    let celsius = value

    if (from === 'fahrenheit') {
      celsius = (value - 32) * (5 / 9)
    } else if (from === 'kelvin') {
      celsius = value - 273.15
    }

    let resultValue = celsius

    if (to === 'fahrenheit') {
      resultValue = celsius * (9 / 5) + 32
    } else if (to === 'kelvin') {
      resultValue = celsius + 273.15
    }

    return resultValue.toFixed(4)
  }

  const swapUnits = () => {
    const temp = fromUnit
    setFromUnit(toUnit)
    setToUnit(temp)
    convert()
  }

  const hasValidInput = inputValue.trim().length > 0 && !isNaN(parseFloat(inputValue))

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">单位换算</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">支持多种单位之间的换算</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        {(Object.keys(units) as UnitCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat)
              setFromUnit(units[cat][0].id)
              setToUnit(units[cat][1].id)
              setResult('')
              setError('')
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              category === cat
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {categoryNames[cat]}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <div className="flex-1 max-w-xs">
          <input
            type="number"
            className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-lg focus:ring-2 focus:border-transparent text-gray-800 dark:text-gray-100 text-center text-lg ${
              error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
            }`}
            placeholder="输入数值"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setError('')
            }}
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full mt-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200"
          >
            {currentUnits.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} ({unit.symbol})
              </option>
            ))}
          </select>
          {!hasValidInput && inputValue.trim() && (
            <p className="text-amber-500 text-sm mt-1">请输入有效的数字</p>
          )}
        </div>

        <div className="flex flex-col items-center">
          <button
            onClick={swapUnits}
            className="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors mb-2"
            title="交换单位"
          >
            ⇄
          </button>
          <button
            onClick={convert}
            disabled={!hasValidInput}
            className="px-6 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-accent-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            转换
          </button>
        </div>

        <div className="flex-1 max-w-xs">
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent text-gray-800 dark:text-gray-100 text-center text-lg font-mono"
            placeholder="结果"
            value={result}
            readOnly
          />
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full mt-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200"
          >
            {currentUnits.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} ({unit.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  )
}
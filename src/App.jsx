import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const currencies = ['USD', 'IND','EUR', 'GBP', 'JPY', 'CAD', 'AUD']

  const convertCurrency = async () => {
    if (!amount || isNaN(amount)) {
      alert('Please enter a valid amount')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
      const data = await response.json()
      const rate = data.rates[toCurrency]
      const converted = (amount * rate).toFixed(2)
      setResult(`${amount} ${fromCurrency} = ${converted} ${toCurrency}`)
    } catch (error) {
      console.error('Error fetching exchange rates:', error)
      setResult('Error fetching exchange rates. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="converter">
      <h1>Currency Converter</h1>
      <div className="input-group">
        <label>Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </div>
      <div className="input-group">
        <label>From:</label>
        <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
      <div className="input-group">
        <label>To:</label>
        <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
      <button onClick={convertCurrency} disabled={loading}>
        {loading ? 'Converting...' : 'Convert'}
      </button>
      {result && <p className="result">{result}</p>}
    </div>
  )
}

export default App

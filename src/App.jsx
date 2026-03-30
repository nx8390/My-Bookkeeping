import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [currentTransaction, setCurrentTransaction] = useState({
    id: null,
    type: 'expense',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  })

  // Load transactions from local storage on initial render
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions')
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions))
    }
  }, [])

  // Save transactions to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setCurrentTransaction(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (currentTransaction.id) {
      // Update existing transaction
      setTransactions(prev => prev.map(transaction => 
        transaction.id === currentTransaction.id ? currentTransaction : transaction
      ))
    } else {
      // Add new transaction
      const newTransaction = {
        ...currentTransaction,
        id: Date.now()
      }
      setTransactions(prev => [...prev, newTransaction])
    }
    
    // Reset form
    setCurrentTransaction({
      id: null,
      type: 'expense',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    })
    setShowAddForm(false)
  }

  const handleEdit = (transaction) => {
    setCurrentTransaction(transaction)
    setShowAddForm(true)
  }

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id))
  }

  const categories = ['Food', 'Transportation', 'Entertainment', 'Utilities', 'Shopping', 'Health', 'Education', 'Other']

  // Calculate category breakdown for expenses
  const getCategoryBreakdown = () => {
    const breakdown = {};
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    
    expenseTransactions.forEach(transaction => {
      if (!breakdown[transaction.category]) {
        breakdown[transaction.category] = 0;
      }
      breakdown[transaction.category] += parseFloat(transaction.amount);
    });
    
    return Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  };

  const categoryBreakdown = getCategoryBreakdown();

  return (
    <div className="App">
      <header className="app-header">
        <h1>my-bookkeeping</h1>
      </header>
      
      <main className="app-main">
        {/* Quick Stats */}
        <section className="stats-section">
          <div className="stat-card income">
            <h3>Income</h3>
            <p>${transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0).toFixed(2)}</p>
          </div>
          <div className="stat-card expense">
            <h3>Expense</h3>
            <p>${transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0).toFixed(2)}</p>
          </div>
          <div className="stat-card balance">
            <h3>Balance</h3>
            <p>${(transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0) - 
               transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0)).toFixed(2)}</p>
          </div>
        </section>
        
        {/* Category Breakdown */}
        {categoryBreakdown.length > 0 && (
          <section className="category-breakdown">
            <h2>Category Breakdown</h2>
            <div className="breakdown-items">
              {categoryBreakdown.map(([category, amount]) => (
                <div key={category} className="breakdown-item">
                  <div className="breakdown-category">{category}</div>
                  <div className="breakdown-amount">${amount.toFixed(2)}</div>
                  <div className="breakdown-bar-container">
                    <div 
                      className="breakdown-bar" 
                      style={{
                        width: `${(amount / transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 1)) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        
        {/* Transaction List */}
        <section className="transaction-list">
          <h2>Transactions</h2>
          <div className="transaction-items">
            {transactions.length === 0 ? (
              <p className="empty-state">No transactions yet. Add your first one!</p>
            ) : (
              transactions.map(transaction => (
                <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                  <div className="transaction-info">
                    <div className="transaction-category">{transaction.category}</div>
                    <div className="transaction-date">{transaction.date}</div>
                    {transaction.notes && <div className="transaction-notes">{transaction.notes}</div>}
                  </div>
                  <div className="transaction-amount">${parseFloat(transaction.amount).toFixed(2)}</div>
                  <div className="transaction-actions">
                    <button onClick={() => handleEdit(transaction)} className="btn-edit">Edit</button>
                    <button onClick={() => handleDelete(transaction.id)} className="btn-delete">Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
      
      {/* Add Transaction Button */}
      <button 
        className="add-btn" 
        onClick={() => setShowAddForm(true)}
      >
        +
      </button>
      
      {/* Add/Edit Transaction Form */}
      {showAddForm && (
        <div className="form-overlay" onClick={() => setShowAddForm(false)}>
          <div className="form-container" onClick={(e) => e.stopPropagation()}>
            <h2>{currentTransaction.id ? 'Edit Transaction' : 'Add Transaction'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Type</label>
                <div className="form-radio">
                  <label>
                    <input 
                      type="radio" 
                      name="type" 
                      value="income" 
                      checked={currentTransaction.type === 'income'} 
                      onChange={handleInputChange} 
                    />
                    Income
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="type" 
                      value="expense" 
                      checked={currentTransaction.type === 'expense'} 
                      onChange={handleInputChange} 
                    />
                    Expense
                  </label>
                </div>
              </div>
              
              <div className="form-group">
                <label>Amount</label>
                <input 
                  type="number" 
                  name="amount" 
                  value={currentTransaction.amount} 
                  onChange={handleInputChange} 
                  placeholder="Enter amount" 
                  required
                  step="0.01"
                />
              </div>
              
              <div className="form-group">
                <label>Category</label>
                <select 
                  name="category" 
                  value={currentTransaction.category} 
                  onChange={handleInputChange}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={currentTransaction.date} 
                  onChange={handleInputChange} 
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Notes (Optional)</label>
                <textarea 
                  name="notes" 
                  value={currentTransaction.notes} 
                  onChange={handleInputChange} 
                  placeholder="Add notes..."
                  rows="3"
                ></textarea>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAddForm(false)}>Cancel</button>
                <button type="submit" className="btn-save">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
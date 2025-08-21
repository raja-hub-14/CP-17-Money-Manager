import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

import MoneyDetails from '../MoneyDetails'

import TransactionItem from '../TransactionItem'

import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    title: '',
    amount: '',
    type: transactionTypeOptions[0].optionId,
    transactions: [],
  }

  addTransaction = event => {
    event.preventDefault()
    const {title, amount, type, transactions} = this.state

    if (!title || !amount) return
    console.log(title)
    const newTransaction = {
      id: uuidv4(),
      title,
      amount: parseInt(amount),
      type,
    }

    this.setState(prevState => ({
      transactions: [...prevState.transactions, newTransaction],
      title: '',
      amount: '',
      type: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    this.setState(prevState => ({
      transactions: [
        ...prevState.transactions.filter(
          eachTransaction => eachTransaction.id !== id,
        ),
      ],
    }))
  }

  calculateBalance = () => {
    const {transactions} = this.state
    const income = transactions
      .filter(eachTran => eachTran.type === 'INCOME')
      .reduce((sum, eachTran) => sum + eachTran.amount, 0)

    const expenses = transactions
      .filter(eachTran => eachTran.type === 'EXPENSES')
      .reduce((sum, eachTran) => sum + eachTran.amount, 0)

    return {
      balance: income - expenses,
      income,
      expenses,
    }
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeSelectType = event => {
    this.setState({type: event.target.value})
  }

  render() {
    const {title, amount, type, transactions} = this.state
    const {balance, income, expenses} = this.calculateBalance()

    return (
      <div className="money-mangager-app">
        <div className="user-profile-card">
          <h1 className="profile-name">Hi, Richard</h1>
          <p className="card-description">
            Welcome back to your <p className="app-name">Money Manager</p>
          </p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />
        <div className="transaction-section">
          <div className="transaction-card">
            <h1 className="transaction-card-heading">Add Transaction</h1>
            <form className="transaction-form" onSubmit={this.addTransaction}>
              <label htmlFor="title" className="label">
                TITLE
              </label>
              <input
                id="title"
                placeholder="TITLE"
                value={title}
                onChange={this.onChangeTitle}
                className="input"
              />
              <label htmlFor="amount" className="label">
                AMOUNT
              </label>
              <input
                id="amount"
                placeholder="AMOUNT"
                value={amount}
                onChange={this.onChangeAmount}
                className="input"
              />
              <label htmlFor="type" className="label">
                TYPE
              </label>
              <select
                id="type"
                className="input"
                value={type}
                onChange={this.onChangeSelectType}
              >
                {transactionTypeOptions.map(option => (
                  <option key={option.optionId} value={option.optionId}>
                    {option.displayText}
                  </option>
                ))}
              </select>
              <button className="add-transaction-btn">Add</button>
            </form>
          </div>

          <div className="transaction-history">
            <h1 className="history-card-heading">History</h1>
            <div className="history-list-items">
              <ul className="history-list-container">
                <li className="header">
                  <div className="header-section">
                    <p className="heading">Title</p>
                    <p className="heading">Amount</p>
                    <p className="heading">Type</p>
                    <p className="heading" />
                  </div>
                  {transactions.map(eachTransaction => (
                    <TransactionItem
                      key={eachTransaction.id}
                      eachTransaction={eachTransaction}
                      onDelete={this.deleteTransaction}
                      transactionTypeOptions={transactionTypeOptions}
                    />
                  ))}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager

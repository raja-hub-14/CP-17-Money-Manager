import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props

  return (
    <div className="cards-container">
      <div className="balance-card-container">
        <img
          alt="balance"
          className="card-image"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
        />
        <div className="card-text-container">
          <p className="balance-text">Your Balance</p>
          <div>
            <p className="balance">Rs</p>
            <p data-testid="balanceAmount" className="balance">
              {balance}
            </p>
          </div>
        </div>
      </div>
      <div className="income-card-container">
        <img
          alt="income"
          className="card-image"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
        />
        <div className="card-text-container">
          <p className="balance-text">Your Income</p>
          <div>
            <p className="balance">Rs</p>
            <p data-testid="incomeAmount" className="balance">
              {income}
            </p>
          </div>
        </div>
      </div>
      <div className="expenses-card-container">
        <img
          alt="expenses"
          className="card-image"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
        />
        <div className="card-text-container">
          <p className="balance-text">Your Expenses</p>
          <div>
            <p className="balance">Rs </p>
            <p data-testid="expensesAmount" className="balance">
              {expenses}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails

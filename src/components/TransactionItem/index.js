import './index.css'

const TransactionItem = props => {
  const {eachTransaction, onDelete, transactionTypeOptions} = props
  const {id, title, amount, type} = eachTransaction

  const displayText = transactionTypeOptions.find(
    transaction => transaction.optionId === type,
  ).displayText

  const onDeleteTransaction = () => {
    onDelete(id)
  }

  return (
    <li className="transaction-item">
      <div className="transaction-details">
        <p className="text">{title}</p>
        <p className="text">{amount}</p>
        <p className="text">{displayText}</p>
        <button
          type="button"
          data-testid="delete"
          className="delete-btn"
          onClick={onDeleteTransaction}
        >
          <img
            alt="delete"
            className="delete-img"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          />
        </button>
      </div>
    </li>
  )
}

export default TransactionItem

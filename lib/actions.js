// Client-side wrappers that call server API routes for user/transaction persistence.
export async function addUserAction(walletAddress) {
  try {
    if (!walletAddress) return null
    const res = await fetch('/api/users/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ walletAddress })
    })
    return await res.json()
  } catch (err) {
    console.error('addUserAction error', err)
    return null
  }
}

export async function addTransactionAction({ walletAddress, txHash, type = 'other', token = '', amount = '', status = 'pending', meta = {} }) {
  try {
    if (!walletAddress) return null
    const res = await fetch('/api/transactions/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ walletAddress, txHash, type, token, amount, status, meta })
    })
    return await res.json()
  } catch (err) {
    console.error('addTransactionAction error', err)
    return null
  }
}

export async function getTransactionsAction({ walletAddress, type } = {}) {
  try {
    if (!walletAddress) return { items: [] }
    const res = await fetch('/api/transactions/get', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ walletAddress, type })
    })
    return await res.json()
  } catch (err) {
    console.error('getTransactionsAction error', err)
    return { items: [] }
  }
}

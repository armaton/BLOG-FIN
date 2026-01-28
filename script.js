document.addEventListener('DOMContentLoaded', function() {

  // --- Finance Tracker ---
  let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

  function updateUI() {
    const list = document.getElementById('transactions');
    const balanceEl = document.getElementById('balance');

    list.innerHTML = '';
    let balance = 0;

    transactions.forEach(tx => {
      const div = document.createElement('div');
      div.textContent = `${tx.description} - ${tx.type} KES ${tx.amount}`;
      list.appendChild(div);
      balance += tx.type === 'income' ? tx.amount : -tx.amount;
    });

    balanceEl.textContent = balance.toLocaleString();
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }

  function addTransaction() {
    const desc = document.getElementById('description').value.trim();
    const amount = Number(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (!desc || amount <= 0) return alert('Invalid input');

    transactions.push({ description: desc, amount, type });
    updateUI();

    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
  }

  // Attach addTransaction to the button
  const addBtn = document.getElementById('addTransactionBtn');
  if (addBtn) addBtn.addEventListener('click', addTransaction);

  // --- Paystack M-Pesa Subscription ---
  const payButton = document.getElementById('payButton');

  if (payButton) {
    payButton.addEventListener('click', function payWithPaystack() {
      const email = prompt("Enter your email for Paystack receipt:");
      if (!email) return alert("Email is required");

      const phone = prompt("Enter your M-Pesa phone number (2547XXXXXXXX):");
      if (!phone) return alert("Phone number required");

      const ref = 'SUB_' + Date.now(); // Unique reference

      const handler = PaystackPop.setup({
        key: 'pk_live_c9f8e814c268d9c878a8edd8eb77e9c34dea9b0c', // Your Paystack public key
        email: email,
        amount: 500, // KES 500 in kobo
        currency: 'KES',
        channels: ['mobile_money'], // Only allow M-Pesa
        mobile_money: { phone: phone },
        ref: ref,
        label: "Premium Subscription",
        callback: function(response) {
          localStorage.setItem('subscribed', 'true'); // Unlock subscription
          alert(`Payment successful! Reference: ${response.reference}`);
        },
        onClose: function() {
          alert('Payment was not completed. You can try again.');
        }
      });

      handler.openIframe();
    });
  }

  updateUI();
});

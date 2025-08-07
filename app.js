const exchangeRates = {
  USD: {
      EUR: 0.93,
      GBP: 0.82,
      INR: 82.45
  },
  EUR: {
      USD: 1.08,
      GBP: 0.88,
      INR: 88.62
  },
  GBP: {
      USD: 1.22,
      EUR: 1.14,
      INR: 100.68
  },
  INR: {
      USD: 0.012,
      EUR: 0.011,
      GBP: 0.0099
  }
};

// Function to convert currency
function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  const fromCurrency = document.getElementById('fromCurrency').value;
  const toCurrency = document.getElementById('toCurrency').value;
  
  if (isNaN(amount) || amount <= 1) {
      alert("Please enter a valid amount.");
      return;
  }
  
  // Get the exchange rate based on the selected currencies
  const rate = exchangeRates[fromCurrency] && exchangeRates[fromCurrency][toCurrency];
  
  if (rate) {
      const convertedAmount = amount * rate;
      document.getElementById('resultAmount').textContent = convertedAmount.toFixed(2);
  } else {
      alert("Exchange rate not available for the selected currencies.");
  }
}
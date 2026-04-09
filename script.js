const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('from-currency');
const toSelect = document.getElementById('to-currency');
const resultInput = document.getElementById('result');
const rateText = document.getElementById('rate-text');
const swapBtn = document.getElementById('swap-btn');

let currentRates = {};
let lastFrom = 'USD';

async function fetchRates(baseCurrency = 'USD') {
    try {
        rateText.textContent = 'Загрузка курсов...';

        const response = await fetch(API_URL + baseCurrency);
        const data = await response.json();
        currentRates = data.rates;

        lastFrom = baseCurrency;
        updateRateInfo();
        convertCurrency();
    } catch (error) {
        console.error('Ошибка загрузки курсов:', error);
        rateText.textContent = 'Ошибка загрузки. Проверьте интернет.';
    }
}

function updateRateInfo() {
    const from = fromSelect.value;
    const to = toSelect.value;

    if (currentRates[from] && currentRates[to]) {
        const rate = currentRates[to] / currentRates[from];
        rateText.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
    }
}

function convertCurrency() {
    const amount = parseFloat(amountInput.value) || 0;
    const from = fromSelect.value;
    const to = toSelect.value;

    if (currentRates[from] && currentRates[to]) {
        const rate = currentRates[to] / currentRates[from];
        const converted = amount * rate;
        resultInput.value = converted.toFixed(4);
        updateRateInfo();
    }
}

function swapCurrencies() {
    const fromVal = fromSelect.value;
    const toVal = toSelect.value;

    fromSelect.value = toVal;
    toSelect.value = fromVal;

    if (fromSelect.value !== lastFrom) {
        fetchRates(fromSelect.value);
    } else {
        convertCurrency();
    }
}

amountInput.addEventListener('input', convertCurrency);
fromSelect.addEventListener('change', () => {
    fetchRates(fromSelect.value);
});
toSelect.addEventListener('change', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);

fetchRates('USD');
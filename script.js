document.addEventListener('DOMContentLoaded', () => {
    const amountInput = document.getElementById('amount');
    const currencyFrom = document.getElementById('currency-from');
    const currencyTo = document.getElementById('currency-to');
    const swapButton = document.getElementById('swap-button');
    const resultDisplay = document.getElementById('result-display');
    const rateInfo = document.getElementById('rate-info');

    // שער חליפין מזויף לדוגמה.
    const exchangeRates = {
        'USDILS': 3.65, // שערים מעודכנים קלות
        'EURILS': 4.10,
        'GBPILS': 4.75,
        'JPYILS': 0.025,
        'USDEUR': 0.93,
        'USDGBP': 0.80,
        'USDJPY': 150.0,
        'ILSUSD': 1 / 3.65,
        'ILSEUR': 1 / 4.10,
        'ILSGBP': 1 / 4.75,
        'ILSJPY': 1 / 0.025,
        'EURUSD': 1 / 0.93,
        'GBPUSD': 1 / 0.80,
        'JPYUSD': 1 / 150.0,
        // ניתן להוסיף עוד שערים לפי הצורך
    };

    function convertCurrency() {
        const from = currencyFrom.value;
        const to = currencyTo.value;
        const amount = parseFloat(amountInput.value);

        if (isNaN(amount) || amount <= 0) {
            resultDisplay.textContent = '0.00';
            rateInfo.textContent = 'הכנס סכום';
            return;
        }

        let rateKey = from + to;
        let rate = exchangeRates[rateKey];

        // אם אין שער ישיר, ננסה את השער ההפוך
        if (!rate) {
            const inverseRateKey = to + from;
            if (exchangeRates[inverseRateKey]) {
                rate = 1 / exchangeRates[inverseRateKey];
            }
        }
        
        // אנימציית Fade Out/Scale Out לפני שינוי התוצאה
        resultDisplay.style.animation = 'none'; // איפוס אנימציה
        resultDisplay.offsetHeight; // Triggers reflow
        resultDisplay.style.animation = 'result-appear 0.6s ease-out forwards reverse';


        setTimeout(() => { 
            if (rate) {
                const result = (amount * rate).toFixed(2);
                resultDisplay.textContent = result;
                rateInfo.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
            } else {
                resultDisplay.textContent = 'שגיאה';
                rateInfo.textContent = 'שער לא זמין';
            }
            // הפעלת אנימציית הופעה דרמטית לאחר שינוי התוצאה
            resultDisplay.style.animation = 'result-appear 0.6s ease-out forwards';
        }, 300); // זמן השהיה קצר לאפקט

    }

    swapButton.addEventListener('click', () => {
        const temp = currencyFrom.value;
        currencyFrom.value = currencyTo.value;
        currencyTo.value = temp;
        
        // הפעלת אנימציית הסיבוב ב-CSS עם הקפיצה
        swapButton.classList.add('rotate-animation');
        setTimeout(() => {
            swapButton.classList.remove('rotate-animation');
        }, 600); // תואם לזמן האנימציה ב-CSS
        
        convertCurrency();
    });

    amountInput.addEventListener('input', convertCurrency);
    currencyFrom.addEventListener('change', convertCurrency);
    currencyTo.addEventListener('change', convertCurrency);
    
    // הפעלת ההמרה הראשונית
    convertCurrency();
});
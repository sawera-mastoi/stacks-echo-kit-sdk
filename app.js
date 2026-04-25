// FlowLedger App Logic
document.addEventListener('DOMContentLoaded', () => {
    const connectBtn = document.getElementById('connect-wallet');
    const transactionForm = document.getElementById('transaction-form');
    const quickButtons = document.querySelectorAll('.quick-btn');
    const transactionList = document.getElementById('transaction-list');

    // Mock data for initial state
    let transactions = [];
    let totals = { income: 0, expense: 0, balance: 0 };

    // Initialize Chart
    const ctx = document.getElementById('analyticsChart').getContext('2d');
    let analyticsChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#00FF94', '#FF4D4D'],
                borderColor: 'transparent',
                borderWidth: 0
            }]
        },
        options: {
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#F0F0F0', font: { family: 'Outfit' } }
                }
            }
        }
    });

    // Wallet Connection Simulation
    connectBtn.addEventListener('click', () => {
        connectBtn.innerText = 'Connecting...';
        setTimeout(() => {
            const mockAddress = "SP3AMZ74TRAWC92ZB110E38SZB7F1T06EHZ38QMH4";
            connectBtn.innerText = mockAddress.substring(0, 6) + '...' + mockAddress.substring(38);
            updateDashboard();
        }, 1000);
    });

    // Handle Quick Buttons
    quickButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            const category = btn.dataset.category;
            const amount = type === 'expense' ? 5 : 50; // Mock amounts
            addTransaction(category, amount, type);
        });
    });

    // Handle Form Submission
    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const desc = document.getElementById('tx-description').value;
        const amount = parseFloat(document.getElementById('tx-amount').value);
        const type = document.getElementById('tx-type').value;

        addTransaction(desc, amount, type);
        transactionForm.reset();
    });

    function addTransaction(desc, amount, type) {
        const tx = {
            id: Date.now(),
            description: desc,
            amount: amount,
            type: type,
            timestamp: new Date().toLocaleTimeString()
        };

        transactions.unshift(tx);
        updateDashboard();
    }

    function updateDashboard() {
        // Calculate Totals
        totals.income = transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
        
        totals.expense = transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
        
        totals.balance = totals.income - totals.expense;

        // Update UI
        document.getElementById('total-balance').innerText = totals.balance.toFixed(2) + ' STX';
        document.getElementById('total-income').innerText = totals.income.toFixed(2) + ' STX';
        document.getElementById('total-expenses').innerText = totals.expense.toFixed(2) + ' STX';

        // Update Chart
        analyticsChart.data.datasets[0].data = [totals.income, totals.expense];
        analyticsChart.update();

        // Update List
        renderTransactions();
    }

    function renderTransactions() {
        if (transactions.length === 0) {
            transactionList.innerHTML = '<p class="placeholder-text">No transactions logged yet.</p>';
            return;
        }

        transactionList.innerHTML = transactions.map(tx => `
            <div class="transaction-item" style="display: flex; justify-content: space-between; padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05)">
                <div>
                    <div style="font-weight: 600">${tx.description}</div>
                    <div style="font-size: 0.8rem; color: #A0A0A0">${tx.timestamp}</div>
                </div>
                <div style="font-weight: 700; color: ${tx.type === 'income' ? '#00FF94' : '#FF4D4D'}">
                    ${tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)} STX
                </div>
            </div>
        `).join('');
    }
});

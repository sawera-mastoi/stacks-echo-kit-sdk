// FlowLedger SDK Main Entry
const utils = require('./utils');

class FlowLedgerSDK {
    constructor(network = 'mainnet') {
        this.network = network;
    }

    async submitTransaction(description, amount, type) {
        if (!utils.validateTxData(description, amount)) {
            throw new Error('Invalid transaction data');
        }

        const payload = utils.prepareTxPayload(description, amount, type);
        console.log(`Submitting to ${this.network}:`, payload);
        
        // Integration with Leather wallet would go here
        return { success: true, txId: '0x' + Math.random().toString(16).slice(2) };
    }

    async fetchUserTransactions(address) {
        console.log(`Fetching transactions for ${address}`);
        return []; // Mock return
    }
}

module.exports = FlowLedgerSDK;

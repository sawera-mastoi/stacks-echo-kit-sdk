// FlowLedger SDK Utilities
const kit = require('stacks-echo-kit');

/**
 * Validates transaction data before submission
 * @param {string} description 
 * @param {number} amount 
 * @returns {boolean}
 */
function validateTxData(description, amount) {
    if (!description || description.length > 50) return false;
    if (isNaN(amount) || amount <= 0) return false;
    return true;
}

/**
 * Formats a transaction for on-chain storage
 * @param {string} description 
 * @param {number} amount 
 * @param {string} type 
 * @returns {object}
 */
function prepareTxPayload(description, amount, type) {
    return {
        description: description,
        amount: kit.stxToMicro(amount),
        type: type
    };
}

module.exports = {
    validateTxData,
    prepareTxPayload
};

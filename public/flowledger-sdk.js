// Browser-ready bundle for FlowLedger SDK (Mock)
window.FlowLedgerSDK = class {
    constructor(network) {
        this.network = network;
    }
    async submitTransaction(d, a, t) {
        console.log("On-chain submission mock:", {d, a, t});
        return { success: true };
    }
};

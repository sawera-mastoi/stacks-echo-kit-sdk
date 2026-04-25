;; FlowLedger Smart Contract
;; Track and store transaction summaries on-chain

(define-map Transactions
  { user: principal, tx-id: uint }
  {
    description: (string-ascii 50),
    amount: uint,
    tx-type: (string-ascii 10),
    timestamp: uint
  }
)

(define-data-var last-tx-id uint u0)

;; Public function to log a transaction
(define-public (log-transaction (description (string-ascii 50)) (amount uint) (tx-type (string-ascii 10)))
  (let
    (
      (new-id (+ (var-get last-tx-id) u1))
    )
    (map-set Transactions
      { user: tx-sender, tx-id: new-id }
      {
        description: description,
        amount: amount,
        tx-type: tx-type,
        timestamp: block-height
      }
    )
    (var-set last-tx-id new-id)
    (ok new-id)
  )
)

;; Read-only function to get transaction details
(define-read-only (get-transaction (user principal) (tx-id uint))
  (map-get? Transactions { user: user, tx-id: tx-id })
)

;; Read-only function to get last transaction ID
(define-read-only (get-last-tx-id)
  (ok (var-get last-tx-id))
)

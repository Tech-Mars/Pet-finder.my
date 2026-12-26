Feature: PetFinder.my PawPulse — Verified, Zero-Overhead, Low-Cost Fundraising Core Journeys
  As a Malaysian animal welfare ecosystem participant (pet owner, donor, shelter, or sponsor)
  I want verifiable, scam-resistant, low-friction, and sustainable fundraising flows
  So that every ringgit reliably funds animal food, sterilization, rabies vaccination, and vet care.

  Scenario: Direct-to-vet invoice verification with pre-disclosed surplus rollover
    Given a verified shelter "SHL-SPCA01" has an active campaign "CMP-KOPI01" with surplus policy "NEXT_LONG_WAIT_PET"
    And the campaign has collected 45000 sen (RM 450.00) in restricted escrow
    When the shelter submits clinic invoice "INV-2026-088" for 38000 sen (RM 380.00) with a valid SHA-256 hash
    And the invoice passes deterministic checks and HITL moderator approval
    Then 38000 sen is disbursed directly to account "5010_DISBURSEMENT_VET_CLINIC_DIRECT"
    And 7000 sen surplus is moved to "2020_SURPLUS_ROLLOVER_RESERVE" earmarked for "NEXT_LONG_WAIT_PET"
    And the public proof ledger reports total_debits_sen equal to total_credits_sen and donor_overhead_pct equal to 0.0

  Scenario: Atomic 1:1 sponsor match allocation and pool exhaustion cap
    Given a corporate sponsor pool "POOL-PETCO1" has 5000 sen (RM 50.00) remaining at match ratio "1:1"
    And two concurrent donors each pledge 4000 sen (RM 40.00) via DuitNow QR
    When both pledges request 1:1 sponsor matching inside atomic transactions
    Then the first settled pledge receives 4000 sen matched leaving 1000 sen in the pool
    And the second settled pledge receives at most 1000 sen matched (partial match cap) and never overdraws the pool
    And no 2:1 or 3:1 multiplier is allocated (Karlan & List, 2007 [P03])

  Scenario: Idempotent DuitNow QR webhook replay safety
    Given pledge "PLG-ABC123" was created with Idempotency-Key "11111111-2222-4333-8444-555555555555"
    And a valid HMAC-SHA256 webhook for provider_txn_id "DNQR-9988" settled 1500 sen (RM 15.00)
    When the payment provider replays the identical webhook 60 seconds later
    Then the API returns HTTP 200 with status "IGNORED_DUPLICATE" and deduplicated true
    And no duplicate ledger journal or sponsor match event is emitted
    And a webhook arriving with timestamp skew greater than 300 seconds returns HTTP 401

  Scenario: Client-side CLAHE dark-photo enhancement at zero server GPU cost
    Given a pet owner or rescuer uploads a dimly lit photo of a black cat in the browser PWA
    When the user toggles "Auto-Brighten for Visibility"
    Then Canvas 2D CLAHE luminance enhancement executes locally inside the user's browser device
    And zero raw image bytes are sent to a paid cloud GPU or LLM vision API
    And total server inference cost for the enhancement equals 0 sen

  Scenario: FIT and inter-arrival timing click-fraud quarantine with HITL escalation
    Given an automated bot submits 12 "DAILY_CARE_LOG" events within 800 milliseconds on one session hash
    When POST /v1/engagement/actions scores the burst with FIT rules and Isolation Forest
    Then the suspicious events receive decision "QUARANTINED_HITL" or "REJECTED_BOT"
    And sponsor_unlock_sen equals 0 while quarantined
    And a "fraud_signal.quarantined.v1" event is emitted with reason codes for moderator review within 24 hours

  Scenario: PDPA 2024 anonymous withdrawal and PII erasure
    Given a survey respondent opted in for follow-up email and received withdrawal code "PFM-AB12CD34"
    When DELETE /v1/privacy/withdrawal/PFM-AB12CD34 is called
    Then the PII vault record containing the email is tombstoned with pii_erased true
    And any aggregated ledger or anonymized ML survey rows remain intact without personal identifiers
    And a "pdpa_erasure.requested.v1" audit event is emitted

  Scenario: Zero-burnout rescuer 2-tap weekly update flow
    Given a verified rescuer manages 18 animals and configured a weekly reminder slot
    When the rescuer taps the reminder, uploads 1 phone photo, and picks a personality quirk chip
    Then total active rescuer effort is under 60 seconds (keeping weekly admin <= 10-15 minutes)
    And the platform automatically dispatches bilingual EN/BM photo thank-you updates within 24 hours

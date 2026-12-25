# Open questions for the owner

Source: `intents/I-001.md`. These need the owner's answers before mechanisms are planned.

## Missing text

- The intent stops after Section 2. Where are Section 3 and the sections after it?
- Section 0 is titled with "honest guarantees", but Section 0.2 is absent (0.1 is followed by 0.3). What does the system guarantee, and what does it not?
- The status line requires every mechanism to be validated in the adversarial simulator of Section 17, which is absent. What does the simulator model, and what result counts as passing?

## Defenses in the threat table that are not fully defined

### Spammer

- Base weight 0: how does a key gain weight above 0, and what can a weight 0 key do?
- PoW rate limit: which function, what difficulty, which actions, and how is difficulty adjusted?
- Per-key quotas: how many of which actions, over what period?
- Epoch expiry: what expires, and after how many epochs?

### Sybil farm

- Trust-graph weight: what creates an edge, which algorithm computes weight, and where does it start from?
- Bridging approval: what approval rule and threshold apply?
- Slot cap: what is a slot, how many are there, and per what period?

### Organized faction

- Bridging score across viewpoint axes: how are the axes derived, and how is the score computed?
- Supermajority veto: who can veto, at what fraction, and counted by heads or by weight?
- Cooling-off: how long, applied to what, and what can happen during it?

### Prompt injector

- Typed memories: which types exist, and what may each one do?
- Instruction hierarchy: which levels exist, in what order, and how is the order enforced?
- Classifier gate: which classifier, what threshold, who runs it, and how is it updated?
- Regression suite: which cases, what pass mark, who maintains it, and what happens on failure?

### Malicious thinker

- Seeded sampling: where does the seed come from, and how are matching outputs checked across different hardware?
- Audits: who audits, how often, how are they selected, and what follows a failure?
- Reputation: how is it computed, raised, lowered and recovered?
- Anonymity: what is hidden from whom, and by which method?
- Local tier: which models and devices qualify, and when is it used?

### Long-con infiltrator

- Trust decay: what decays, at what rate, and what restores it?
- Accountable vouching: what does a voucher lose, under what conditions, and how far up the chain?
- Delay and rollback: how long is the delay, who can trigger a rollback, and how far back can it go?
- Committee (named as this adversary's target): what does it decide, how large is it, and how is it chosen?

### Censor

- Mirrors: who hosts them, and how does a client find them?
- Offline builds: what is included, and how are they distributed and verified?
- Hash-anchored forks: what is anchored where, and how does a client choose between forks?

### Content abuser

- Narrow content format: which fields, character sets and size limits are allowed?
- Tombstones: who can issue one, and what remains afterwards?
- Jury: how is it selected, how large is it, what threshold decides, and is there an appeal?
- Compliant-client purge: what must a compliant client delete, and by when?

### All adversaries

- Tool-less AI is described by design principle 3 (no tools, secrets or code execution). Is anything more needed, for example on how output is rendered (links, images)?

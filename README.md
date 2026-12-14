# Verdict Braid

Reconcile two independent code reviews by file and line range before triage.

**Claude Code × Codex** · Offline · No dependencies · MIT

## Try it in a minute

Download [index.html](index.html) using GitHub’s **Download raw file** button and open the saved file in a modern browser. The example runs immediately. Replace the sample inputs, click **Analyze**, then use **Copy report** to bring the result back to your coding agent.

Ask each reviewer for path:start-end | finding or path:line | finding, one per line on the same revision. Shared locations indicate overlap only. Reviewers can disagree. Each overlapping pair appears separately, followed by unmatched findings.

## Worked example

**Claude Code findings**

```text
cart.ts:10-14 | Missing rounding
api.ts:7 | Empty response
```

**Codex findings**

```text
cart.ts:12 | Check currency units
ui.ts:8-9 | Missing label
```

**Report**

```text
BOTH  cart.ts:12-12
  Claude: Missing rounding
  Codex: Check currency units
CLAUDE  api.ts:7 | Empty response
CODEX  ui.ts:8-9 | Missing label
```

## Privacy and development

All analysis runs in the tab. The page makes no network requests and uses no persistent storage. Review reports before sharing them because they can contain input data. Closing or reloading may discard your edits.

Run `node --test test.mjs` with Node.js 20+ to exercise the analysis function directly from the HTML. To contribute a regression case, add a small synthetic input and expected output fragment to the cases array.

Independent community project. No affiliation with Anthropic or OpenAI.

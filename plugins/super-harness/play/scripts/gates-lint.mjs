// Finds a line that makes the work wait on a contract, a signature, a price or a payment (2.35.0: nothing does).
// play-registry.mjs runs it on every play, agent and skill file. A gate is three things in one clause: the work (code, build,
// launch, an epic, a step), a wait (until, before, needs, without), and a paper or money word. A business's own papers (a
// waiver its customer signs, a price it charges) have no work word tied to them, so they pass.
//   gatesIn(text): each clause that reads as a gate.   paperIn(header): the paper word in an Entry, STOP or Runs in line, or "".
const SIGN = "(?:counter)?sign(?:s|ed|ing)?\\b(?!\\s*(?:in|off|out|up)\\b|-)";
// "The invoice page", "the payment form": a thing the build makes, not a paper it waits for.
const THING = "(?!s?\\s+(?:pages?|screens?|forms?|tables?|flows?|buttons?|links?|emails?|reminders?|fields?|settings?|providers?|processors?|templates?|slides?|shape)\\b)";
const PAPER = `(?:(?<!test )(?:payments?)|contracts?\\b(?! manufactur| work)|(?:${SIGN})|signatures?|agreements?\\b|SOWs?\\b|deposits?|retainers?|invoices?|paid\\b(?! (?:service|plan|account|tool))|pays?\\b(?! (?:period|plan|run|date))|prices?\\b|pricing\\b|(?<!change |each )proposals?|quotes?\\b|money\\b|(?:size )?tiers?\\b|un(?:signed|paid)\\b)${THING}`;
const WORK = "(?:(?<!promo |coupon |discount |zip )cod(?:e|es|ing)|build(?:s|ing)?|branch(?:es|ing)?|launch(?:es|ed|ing)?|ship(?:s|ped|ping)?|start(?:s|ed|ing)?|begins?|epics?|merg(?:e|es|ed|ing)|(?:go|goes|going) live|deploy(?:s|ed|ing)?|design(?:s|ing)?|develop(?:s|ment)?|repo|pull requests?|PRs?|move on|continue|deliver|kick(?:s)?[- ]?off|(?:SH[1-4] )?mh\\d(?:\\.\\d\\w*)?|entry|work)";
const GAP = "[^|]{0,60}?";
const re = (s) => new RegExp(s, "i");
const RULES = [
  // the work, then the wait, then the paper: "no code until the client has paid", "the build needs a signed contract"
  re(`\\b${WORK}\\b${GAP}\\b(?:until|till|unless|before|after|once|as soon as|when|without|while|pending|upon|on (?=receipt|payment|signature|signing)|closed to|off limits|contingent|conditional|subject to|for (?=an? un(?:signed|paid)\\b)|if (?:no|nothing|there's no)|(?:held|blocked) (?:for|by|on)|needs?|requires?|waits? (?:for|on)|depends? on|follows?|only (?:with|if))\\b${GAP}\\b${PAPER}`),
  // the paper, then the wait, then the work: "get the signature, then start", "the SOW before any design"
  re(`\\b${PAPER}${GAP}\\b(?:before|then|first|if not|unlocks?|opens?|must)\\b[^|]{0,60}?\\b(?:${WORK}|stop)\\b`),
  re(`\\b(?:once|as soon as|when|after|until|unless|if|with(?! no))\\b${GAP}\\b${PAPER}[^|]{0,40}?,\\s*(?:[\\w']+\\s+){0,3}${WORK}\\b`),
  // the paper holds the work: "an unpaid invoice pauses the build", "a signed SOW is required to start"
  re(`\\b${PAPER}${GAP}\\b(?:gates|pauses?|holds?|blocks?|stops?|unlocks?|triggers?|(?:is|are) (?:required|needed|due))\\b${GAP}\\b${WORK}\\b`),
  // the wait opens the line: "before you branch, confirm the client signed", "without a signed proposal, the build can't begin"
  re(`^before\\b[^,|]{0,30}?\\b${WORK}\\b[^|]{0,40}?,${GAP}\\b${PAPER}`), re(`^without\\b${GAP}\\b${PAPER}${GAP},${GAP}\\b${WORK}\\b`),
  // an order to stop, with the paper as the reason: "stop here if there's no signed agreement"
  re(`^(?:stop|wait|hold|pause)\\b${GAP}\\b(?:until|till|unless|if|for|without)\\b${GAP}\\b${PAPER}`),
  // only a paying or signed client gets the work
  re(`\\bonly\\b${GAP}\\b${PAPER}${GAP}\\b${WORK}\\b`),
  // "no contract, no code", "no signature: stop"
  re(`\\bno ${PAPER}\\s*[,:;]\\s*(?:no ${WORK}\\b|then\\b|stop|hold|wait|don't)`),
  // a check for the paper, with nothing else said
  re(`\\b(?:check|ask|look|wait|get|need)\\w*\\b[^.;|]{0,30}\\b(?:signed|unsigned|executed) (?:contract|agreement|proposal|SOW)\\b`),
  // the words the old gates used
  re(`\\b(?:before|after|until|once) (?:signing\\b(?!\\s*(?:in|off|out|up)\\b)|(?:the|a) (?:signature|contract|proposal)\\b(?! (?:ends?|expires?|renews?|lapses?|date)\\b))|\\b(?:signed|unsigned) (?:client|scope|asset|list|line)\\b|\\bprice STOP\\b|\\bsize tier\\b`),
];
// Saying that nothing waits is the rule, not a gate.
const FREE = re(`\\b(?:nothing|never|not|n't|no (?:step|stop|line|contract|price|payment)\\b[^.;]{0,60}?)\\s*(?:\\w+\\s+){0,2}(?:waits?|holds?|gates?|blocks?|part of|needed|need(?:s|ed)?|required)\\b|\\b(?:gates|holds) nothing\\b|\\benough to start\\b`);
// Wrapped lines read as one: each paragraph, bullet or table row, with the line it starts on.
export const blocks = (text) => { const out = []; let open = false;
  text.split("\n").forEach((l, i) => {
    if (!l.trim()) { open = false; return; }
    if (open && !/^\s*(?:[-*] |\d+\. |\||#|```|[A-Z][A-Za-z ]+: )/.test(l)) out.at(-1).text += ` ${l.trim()}`; else out.push({ line: i + 1, text: l.trim() });
    open = !/^\s*(?:#|\||```)/.test(l);
  });
  return out; };
const clauses = (text) => text.replace(/\]\([^)]*\)/g, "]").replace(/`[^`]*\.(?:md|mjs)`/g, "a file").split(/(?<=[.!?])\s+(?=[A-Z`*[|])|;\s+(?!(?:if|then)\b)|\n/);
export const gatesIn = (text) => clauses(text).map((c) => c.trim().replace(/^(?:[-*]\s+)?(?:\*\*)?(?:SH[1-4] )?(?:mh\d\.\d\w*|UH\d\.\d\w*|P\d\w*)\s+/, "")).filter((c) => !FREE.test(c) && RULES.some((r) => r.test(c)));
// An Entry or a STOP may say whose money or which map it is, so "money" counts in a sentence only.
const HEAD = re(`\\b(?:${PAPER.replace("money\\b|", "")}|terms (?:set|agreed)|agreed terms)`);
export const paperIn = (header) => (FREE.test(header) ? "" : (header.replace(/\]\([^)]*\)/g, "]").replace(/`[^`]*`/g, "").match(HEAD) || [""])[0]);

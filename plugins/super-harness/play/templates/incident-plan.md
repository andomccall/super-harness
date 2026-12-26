# Template: incident plan

One page, one per client, filled at SH1 mh4.2k3 and read again at every sweep. An incident is
anything that may have let the wrong person see, change or lose the company's data, money or
accounts. Names and phone numbers go in the client's copy, never in the public play. No passwords or keys.

## Who
| Job | Name | Phone | Backup |
|---|---|---|---|
| Runs the response, at the client | | | |
| Fixes the software (the builder) | | | |
| Tells customers and staff, at the client | | | |

Keep a printed copy, or one outside these accounts: the plan has to open when they don't.

Also call: the police, the insurer (policy number), the bank, and support for hosting, database, code, domain, email and AI, each with its link.

## Anyone who spots something
- Call the person who runs the response the same hour, by phone, not by an email that may be compromised.
- Say what you saw, when, on which account or screen, and what you've touched since.
- Leave the computer on and delete nothing.

## First hour
1. Write down the time and what's known. Keep adding to it.
2. Stop the spread, whichever applies. Each row names who has the login. A person does each of these, never an agent.

| What happened | Shut off first | Who can |
|---|---|---|
| A key leaked | replace that key, then check its use since the leak | |
| Someone got into an account | sign out every session, new password, two-step on | |
| Customer data is open | close the table, bucket or page; take the app offline if that's quicker | |
| A computer is stolen or hacked | remove it from the private network, then its SSH key and sessions | |
| The domain or email is hijacked | call the registrar, then the email provider | |
| The AI is saying or doing harm | turn off the AI feature | |

3. Save the logs before they expire.

## After
- List whose data was touched, which kinds, and the states they live in, the first day. Notice deadlines differ by state and kind of data, and can start the day you first have reason to believe it happened. Write each deadline here with its source.
- The person named above tells the customers and staff affected: what happened, what was affected, what's been done, what they should do, and who to contact. They also tell each state office, regulator, credit bureau or business whose data it was, wherever the law calls for it.
- Restore from the last good backup (`security.md` has the tested steps) when data was lost or changed.
- Within a week, write what let it in and the check that stops a repeat; it goes to SH1 mh4.3.

Last read through with the client: [date]

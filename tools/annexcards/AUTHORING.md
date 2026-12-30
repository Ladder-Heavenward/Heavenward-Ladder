# Crosswalk cards and standing-question trees for the new annexes

Pages: /home/user/heavenward-ladder/docs/<stem>.html (read it with `python3 /mnt/project-files/ladder-work/annexlaundry/txt.py <page>`).
What each page needs is in want.json (this folder): `x` (true: write crosswalk cards), `u` (the understanding questions that need a card: [qid, question]), `ch` (the challenges that need a tree: [chid, question]).
Finished examples to read first: ../gapbuild2/cards/src/b01.py (card shape), ../gapbuild2/sqtrees/src/r01comp2.txt and r03comp2.txt (tree shape).

## Files you write (one of each per page)
- `cards/<stem>.py`:
  ```
  C = {'<stem>': dict(
   x=[(question, right, wrong1, wrong2, wrong3, why), ...],      # 6 to 10 crosswalk cards
   u=[(qid, right, wrong1, wrong2, wrong3, why), ...],           # one per understanding question in want.json, qid as listed
  )}
  ```
- `trees/<stem>.txt`, one block per challenge in want.json:
  ```
  ## <chid>
  a: first node question
  + right answer ¦ why it is right
  - wrong answer ¦ why it is wrong
  - wrong answer ¦ why it is wrong
  b: next node ...
  ```
  2 to 4 nodes (a, b, c, d), each with one right and two (better three) wrongs. The right answer at each node leads to the next; the last wins. Separator is ` ¦ ` (space, broken bar, space).

## What they ask
- Crosswalk cards (Andrew's name; never "flash cards"): short multiple-choice items on the SUBJECT: the accepted names of its techniques and objects, what a technique gives on a small case, when it applies, the slip it guards against. The kind of item a school test or textbook exercise on the subject would set. Mix names, quick computations and when-does-it-apply.
- Understanding cards: answer the page's understanding question as asked, in general terms. The question text is on the page; the card only carries the answer and three wrongs.
- Trees (standing questions, "challenge"): a short path of multiple-choice steps that works the challenge the page sets, using the page's techniques in ways the page enables but does not show. Each node stands alone: give the data in its question. The last node of a "do" style challenge pushes one step past the page; an "edge" challenge's last node says what the edge shows about the technique.

## Rules (all from Andrew)
- ANNEX QUESTION RULE: ask about the subject's techniques, never the page's examples. No people's names and no props from the page's stories (Joy, Evita, Randy, the toy, the cafe ...). Before you finish, scan your files for every name and prop the page's examples use.
- RIGHT ANSWERS ARE NOT GIVEAWAYS: "too long to be wrong gives tests away". The right choice is short (the answer only; reasoning goes in the why). Wrongs are real mistakes a learner makes, of similar length to the right one. check.py enforces: right no longer than 1.25 x longest wrong + 10 characters; no wrong of 12 characters or fewer when the right one is over 20; when the right one is 30 or more, no wrong under half its length.
- No maths ahead of the rung: use only what the page and the rungs below it use.
- Made-up numbers are said as cases ("say a ... of 12 m").
- Words: law (observed), technique (proved), axiom (logic breaks without it). Never "rule", "theorem", "lemma", "conjecture", "result" (except a function's output), "debt", "flash card". A member of a space is a vector, never an arrow. No en or em dashes: use a hyphen, or rewrite.
- Facts must be right. If a page's own figure is rounded or doubtful, do not build on it; say so in your report.
- Plain text with Unicode maths (x², √, ≤, π, →); no TeX, no HTML.

## Check
`python3 -I /mnt/project-files/ladder-work/annexcards/check.py <your drafts folder>` must end with faults 0. Then read every card and tree once as a learner would: is the right answer right, is each wrong really wrong, does each node stand alone?

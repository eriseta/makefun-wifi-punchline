# The Wi-Fi Password Is a Punchline — make.fun entry

Bounty: https://make.fun/bounty/u-anhtan7d123-the-wi-fi-password-is-a-punchline-0dad0050
Deadline (UTC): 2026-12-07T17:10:00Z | Reward pool: $2 | Paid places: 3 | Entry fee: $0.10

## Format
Program at `main.ts` (Node 22+, standard library only) writes one text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader).
Gate: UTF-8 text of 1 to 120 characters, not only whitespace.

## Theme
Funniest Wi-Fi password a host has ever set (English, one line, <=120 chars). Judge weighs surprise, wordplay, speakability; stock router gags lose.

## Entry text (34 characters)
```
MyTherapistKnowsWhyIKeepChangingIt
```

## Run / validate locally
```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

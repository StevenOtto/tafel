# Revise on the same sheet

`2026-12-22` · Steven Otto

Status: in behandeling

## Waarom

The first drawing is rarely the last. The natural next step is to write on the same
sheet: circle a button, cross out a block, add a note in red. The agent now gets
that photo as a new prompt, with nothing to say that most of it was already built.
It may build everything again or miss what is new. A desk camera sees the same
sheet from the same place each time, so comparing two photos works well here.

## Scope

- **Wel:** each delivery names the one before it from the same camera, and the
  workflow says how to read a marked-up sheet.
- **Niet:** sending the earlier image along by itself. That doubles the image tokens
  of every delivery, also when the sheet is new. The agent fetches it when needed.
- **Niet:** detecting in Tafel whether it is the same sheet.

## Acceptatiecriteria

1. A delivery names the latest earlier delivery in its session that has a camera in common, in the text and as `previousSeq`. `[feature]`
2. A first delivery, or one from a camera that has not sent before, names none. `[feature]`
3. An older delivery that is read again names the one before it, not a later one. `[unit]`
4. The workflow says to compare with the earlier delivery, change only what the new marks ask for, remove what is crossed out, and treat a different sheet as a new prompt. `[handmatig]`
5. With a real sheet: after a first result, red marks on the same paper change only the marked parts, in Claude and in ChatGPT. `[handmatig]`

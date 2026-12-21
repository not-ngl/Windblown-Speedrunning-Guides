# Deck Pruning and RNG Optimization

The **Memory Deck** acts as a filter for run generation. Because speedrun builds rely on narrow, specific synergies, deck pruning is used to manipulate the item pool to aggressively reduce variance so that RNG is forced to offer your core build pieces.

To plan, validate, and test your deck's exact spawn cascades before starting a run, use the [Windblown Deck Builder](https://not-ngl.github.io/Windblown-s-Deck-Builder)[^1].

> Shared across **Any%** and **Kill All Enemies**. Relevant since ["From the Leapers" Update](https://windblown.wiki.gg/wiki/Version_0.5).

[^1]: It should be noted that the Deck Builder relies on Lua modules from the Wiki: the descriptions of each items are representative of the current version, not the legacy.

## Memory Deck Requirements

To be valid, a Memory Deck must satisfy per-category minimums.

> Note that version 0.99 nerfed deck pruning by raising individual category minimums. This forces runners to include more items, and made 0.99 less competitive for both **Any%** and **Kill All Enemies**.

| Category | QoL Minimum | Branches Minimum |
| **Weapons** | 8 | 15 |
| **Trinkets** | 8 | 12 |
| **Magifishes** | 2 | 3 |
| **Gifts** | 35 | 65 |
| **Hexes** | 8 | 12 |
| **Global Minimum** (in addition) | **80** | **Removed** |

## Core Pruning Strategies

### Cascade Exploitation

*Windblown* restricts gift drops behind prerequisite triggers. An item only enters your run's drop pool once your loadout provides its required status or mechanic.

- Instead of padding your quota with mediocre gear that could dilute your shops and chests, fill the remaining slots with **deadpool gifts** whose prerequisites you never intend to equip.
- Because their unlock triggers stay inactive throughout the run, these filler picks stay invisible in the active drop pool while still counting toward your minimum deck size.
- In the Deck Builder[^2], grayed-out entries show which gifts stay locked out by your current setup.

[^2]: The Deck Builder doesn't account for the affixes that could trigger a cascade. See [Affixes management below](#managing-random-weapon-affixes)

### Leaving Trinket Slots Empty

In [Hunters Gonna Hunt Update](https://windblown.wiki.gg/wiki/Version_0.10), ten trinket-dependent gifts only appear if you actually equip a trinket:

- 4 Cooldown Refills: Critical, Deadly, Power, and Crystallize Refill
- 5 Trigger Effects: Brutal, Corrosive, Mark, Rush, and Scythe Trinkets
- 1 Utility: Energised Trinkets

Skipping trinkets altogether blocks all 10 of those upgrades from ever appearing in your choices. While you still have to place 8 to 12 trinkets in your deck to satisfy the category floor, leaving your active slots empty keeps your run pool clean without costing you cooldown downtime. A few trinkets provides [decent utility](../appendix/trinkets-magifishes.md), so check the [backpack manipulation below](#backpack-hiding)

### Managing Random Weapon Affixes

Upgrading weapons at levels 3, 5, 8, and 11 adds random affixes that can accidentally unlock unwanted gift cascades. Because every gift source rolls three distinct options that match your active triggers, a single stray status affix can flood your choices with off-build perks:

- Cap each affix family at 2 gifts: Never include more than two gifts tied to any single status or trigger so one unlucky roll cannot fill all three draft slots.
- Designate a run-killer trigger: Assign one specific status effect to carry your deadpool filler; rolling that affix becomes an instant reset, while every other roll preserves a clean pool.
- Check odds beforehand: Use the [Affixes Calculator](https://not-ngl.github.io/Windblown-s-Affixes-Calculator/) to see the roll probabilities before finalizing your deck.

### Backpack Hiding

If a weapon rolls an unwanted status affix mid-run, stash that weapon in your backpack right before opening a gift source.

- Items stored in the backpack are temporarily excluded from gift-generation checks, preventing their affixes from polluting the three draft choices at the cost of roughly three seconds of menuing.

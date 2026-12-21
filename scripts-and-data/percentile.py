from random import random, sample
import matplotlib.pyplot as plt
import numpy as np

GIFTS = [
    'Bleeding Criticals',
    'Hemorrhage',
    'Heavy Bleeding',
    'Cursed Criticals',
    'Blood Gush',
]

# Precompute damage multipliers per rarity [0, 1, 2, 3, 4] for fast lookups
RARITIES = np.arange(5)
STAT_TABLES = {
    'Bleeding Criticals': 1.5 * (1 + 0.4 * (RARITIES + 3)),  # base
    'Hemorrhage': 1.0 * (1 + 0.2 * RARITIES),  # total
    'Heavy Bleeding': 15.0 * (1 + 0.2 * RARITIES),  # count
    'Cursed Criticals': (
        0.05 * 10 * 2 * (1 + 0.4 * (RARITIES + 3))
    ),  # bonus
    'Blood Gush': 9.0 * (1 + (1 / 3) * RARITIES),  # cap
}

# Cumulative probabilities for rarities 0, 1, 2, 3, 4
RARITY_THRESHOLDS = (0.1309, 0.32725, 0.595, 0.85)


def roll_rarity() -> int:
  r = random()
  if r < RARITY_THRESHOLDS[0]:
    return 0
  if r < RARITY_THRESHOLDS[1]:
    return 1
  if r < RARITY_THRESHOLDS[2]:
    return 2
  if r < RARITY_THRESHOLDS[3]:
    return 3
  return 4


def to_damage(build: dict[str, int]) -> float:
  base = STAT_TABLES['Bleeding Criticals'][build['Bleeding Criticals']]
  count = 15.0 + (
      STAT_TABLES['Heavy Bleeding'][build['Heavy Bleeding']]
      if 'Heavy Bleeding' in build
      else 0.0
  )
  total = (
      STAT_TABLES['Hemorrhage'][build['Hemorrhage']]
      if 'Hemorrhage' in build
      else 0.0
  )
  bonus = (
      STAT_TABLES['Cursed Criticals'][build['Cursed Criticals']]
      if 'Cursed Criticals' in build
      else 0.0
  )
  cap = 6.0 + (
      STAT_TABLES['Blood Gush'][build['Blood Gush']]
      if 'Blood Gush' in build
      else 0.0
  )

  return base * count * (1.0 + bonus) * (1.0 + total) * min(cap, 31.4)


def draft_step(
    build: dict[str, int], rerolls_left: int, loadout_size: int
) -> tuple[dict[str, int], int]:
  # First pick MUST be Bleeding Criticals (other bleed gifts aren't unlocked yet)
  if not build:
    rolled = roll_rarity()
    if rolled <= 2 and rerolls_left > 0:
      return draft_step(build, rerolls_left - 1, loadout_size)
    return {'Bleeding Criticals': rolled}, rerolls_left

  # All gifts not yet maxed out at Rarity 4 can appear in the 3 shop slots
  available_pool = [g for g in GIFTS if build.get(g, -1) < 4]

  if not available_pool:
    return build, rerolls_left

  # Always suggest 3 distinct gifts (or fewer only if <3 non-maxed gifts remain)
  chosen_names = sample(available_pool, min(3, len(available_pool)))

  # Roll classic rarity, then clamp upward to at least (current_rarity + 1) if owned
  suggestions = []
  for g in chosen_names:
    r = roll_rarity()
    if g in build:
      r = max(r, build[g] + 1)
    suggestions.append((g, r))

  # Filter out "garbage" options: if loadout is at capacity, ignore unequipped gifts
  is_full = len(build) >= loadout_size
  valid_choices = [
      (g, r) for g, r in suggestions if (g in build or not is_full)
  ]

  # If the source only offered unequipped "garbage" gifts when loadout is full:
  if not valid_choices:
    if rerolls_left > 0:
      return draft_step(build, rerolls_left - 1, loadout_size)
    return build, rerolls_left  # Skip pick rather than taking garbage

  # Score valid choices by player priorities:
  # 1. New gift over upgrading an existing one (is_new: True > False)
  # 2. Highest resulting damage
  # 3. Highest rarity
  scored_choices = []
  for g, r in valid_choices:
    is_new = g not in build
    test_build = {**build, g: r}
    dmg = to_damage(test_build)
    scored_choices.append((is_new, dmg, r, g))

  best_is_new, best_dmg, best_rarity, best_gift = max(scored_choices)

  # Reroll if the best valid option isn't above Rare (rarity <= 2)
  if best_rarity <= 2 and rerolls_left > 0:
    return draft_step(build, rerolls_left - 1, loadout_size)

  build[best_gift] = best_rarity
  return build, rerolls_left


def simulate_run(
    loadout_size: int = 5, max_rerolls: int = 2, total_drafts: int = 5
) -> float:
  build: dict[str, int] = {}
  rerolls = max_rerolls

  for _ in range(total_drafts):
    build, rerolls = draft_step(build, rerolls, loadout_size)

  return to_damage(build)


# --- Run Simulation ---
LOADOUT_SIZE = 4  # e.g. 5 for full build, or 3 if 2 slots are reserved for non-bleed gifts
MAX_REROLLS = 2
TOTAL_DRAFTS = 5  # Total gift altars encountered in the run
N_SIMS = 10**5

dmg = [
    simulate_run(LOADOUT_SIZE, MAX_REROLLS, TOTAL_DRAFTS) for _ in range(N_SIMS)
]

plt.hist(dmg, bins=1000)
plt.title(
    f'Damage Distribution (Loadout: {LOADOUT_SIZE}, Rerolls: {MAX_REROLLS},'
    f' Drafts: {TOTAL_DRAFTS})'
)
plt.xlabel('Total Damage')
plt.ylabel('Frequency')
plt.show()

percentiles = np.percentile(dmg, [2, 5, 25, 50, 75, 95, 98])
for p, val in zip([2, 5, 25, 50, 75, 95, 98], percentiles):
  print(f'{p:>2}th percentile: {val:,.2f}')


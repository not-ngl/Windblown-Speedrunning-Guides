# Any% Damage: Echo-Alterattack (v0.7-0.10)

This guide defines the Echo-Alterattack build-family for Any% in Windblown.

## Scope and Compatibility
- **Difficulty**: Optimized for Cataclysmic (overkill for < Cataclysmic).
- **Versions**: Viable for all versions post-0.7 (QoL and Branches).
- **Objective**: To provide a consistent, high-probability path to one-combo the final boss.

This page shows why the Echo-Alterattack build is a viable solution for Cataclysmic Any% since [Lost and Altered Update](https://windblown.wiki.gg/wiki/Version_0.7), and probably the only one for speedrun.

## TL;DR: Build Target
| Primary-Weapon | Alterattack-Weapon | Gifts | Hex (QoL) |
| Charged Blade, Heavy Blade, Ravenblade, Katars | Golem Flail, Worm Claws, Cuprik's Hammer, Jar | Echoing Hits, Critical Echo, Spread Echo, Aggressive Alterattack (opt. Dissolve/Intense Freeze) | Weapon/Critical Hex |

Use the [Deck Builder](https://not-ngl.github.io/Windblown-s-Deck-Builder) to optimize your deck and reduce variance. [0.8 deck](../deck/any-qol.json) and [0.10 deck](../deck/any-branches.json).

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [The Any% Framework](#the-any-framework)
3. [Damage Architecture and Echo-Alterattack proof](#damage-architecture-and-echo-alterattack-proof)
4. [Version Implementation](#version-implementation)
5. [In Practice](#in-practice)
6. [Appendixes](#appendixes)

## Prerequisites

To utilize this guide, it is recommended to be familiar with:

1. Damage Calculation: See the [damage page](https://windblown.wiki.gg/wiki/Damage) and [Example 1](https://windblown.wiki.gg/wiki/Damage/Example_1).
2. Alterattacks since The [Lost and Altered Update](https://windblown.wiki.gg/wiki/Version_0.7): See the [Wiki page](https://windblown.wiki.gg/wiki/Alterattack) and [Example 3](https://windblown.wiki.gg/wiki/Damage/Example_3).

> **Note on Deck Optimization**: For detailed information on deck pruning, deadpool strategy, trinket void, and affix mitigation, see [Memory Deck Pruning](../common/deck-pruning.md).

## The Any% Framework

The goal of an Any% run is to defeat the final boss as fast as possible. This requires a minimalist approach: defeating only the bosses themselves (6 kills if biome 2 is Lost Archipelago, 7 kills if biome 2 is Factory) and minimizing time spent in menus, animations, and cinematics. For this run, less is more.

### The HP Gauntlet

To maintain pace, you must hit specific damage thresholds for each biome boss. Note that *Crystallize* allows you to terminate a boss when it reaches 7.5% HP, meaning your actual damage requirement is 92.5% of the values.

| Biome index | Bosses | Boss HP (QoL + v0.9) | Boss HP (v0.10) |
| 1 | Tribs / Infected Tribomber | 9,000 / 12,000 | 17,500 / 14,000 |
| 2 | Headbanger+Head / Brokenbanger | 30,000+9,000 / 30,000 | 42,000+10,500 / 35,000 |
| 3 | Head / Pirate Captain / Memoreaper | 48,000 / 54,000 / 54,000 | 56,000 / 63,000 / 63,000 |
| 4 | The Navelless Brothers | 18,000+45,000+90,000 | 21,000+52,500+105,000 |

### Resource Pipeline

Because we skip optional content, we cannot rely on random gate shops, additional rewards... Your gearing is limited to a strict, predictable timeline.

1. **The Starting Loadout**
   - Initial Spawn: You start with a Fish Knife (useless).
   - Permanent Upgrades: Your first reliable gear comes from starting upgrades, placing two distinct weapons (it can't be the Fish Knife) and two distinct trinkets from your deck onto the ground.
   - Starting Source: Shortly after spawn, you interact with the first gift source to pick your first gift.

2. **Per biome**
   - Boss Gift Source: One guaranteed gift selection.
   - Trial Chest (Timed variant): Completing the biome within 5 minutes (standard for speedruns) rewards you with two random items from the following pool: Weapons, Trinkets, Gifts, Boosts, or Amplifiers (Branches).

3. **Version-Specific Variance**
   - **QoL**
     - Main Shops: These are guaranteed stops. They are used for weapon upgrades, affix rerolling, and purchasing specific items from a 6-item suggestion pool.
     - Hex Sources: Guaranteed encounters. Hexes are essential in these versions and follow the gift cascade logic.
   - **Branches**: [Break the Path Update](https://windblown.wiki.gg/wiki/Version_0.9) spreads the main shop and the hex sources all across the biomes and cannot be relied upon for the build.

### Build Target

To maximize efficiency and minimize menuing, the target build is stripped down to the absolute minimum:

- 2 Weapons
- 4-5 Gifts
- 1 Hex (QoL only)

## Damage Architecture and Echo-Alterattack proof

To defeat the final boss efficiently, we need to maximize burst damage within a single window. Achieving x100k damage with weapons that have a base damage of only 100 to 200 requires a specific multiplicative synergy.

### The Damage Formula

[Damage](https://windblown.wiki.gg/wiki/Damage#The_base_formula) in Windblown is calculated as follows:

**Damage = Base Damage x Level factor x (1 + Bonus Damage) x (1 + Total Damage)**

- **Base Damage**: An internal property of the gear. Some weapons are intrinsically non-viable because their base is too low.
- **Level factor**: Scaling based on Trial chest rewards or Rarity tiers (Branches). The standard value for a run is around 2.
- **Total Damage**: Flat percentage increases from builds (e.g., Freeze +50%, Dissolve +100%, certain Hexes +50%).
- **Bonus Damage**: Driven primarily by the Ignition Bonus.

**The Ignition Bottleneck**: Even with a Level 5 Jar and +130% Total Damage, you would need a staggering +4,917% Bonus Damage to hit 90k damage. The only viable way to reach these numbers is through Chained Alterattacks (Super = 2 successive combos; Ultra = 3 successive combos).

### The Weaponry Spine

To satisfy the Memory Deck requirements while ensuring run viability, we select 8 weapons: 4 focused on Ignition (Primaries) and 4 focused on Alterattack Base Damage.

#### Primary Weapons (The Ignition Drivers)

We only select weapons with the highest base ignition. Our goal is to ensure the Starting Weapons I and II provide a high ignition floor.

| Weapon | Ignition (LVL1) | Value | Trade-off |
| [Shield](https://windblown.wiki.gg/wiki/Shield) | +400% | Absolute highest ignition; stacks persist through blocks. | Reactive; requires enemy attack (Bad for "Tri"-Bosses). |
| [Impactone](https://windblown.wiki.gg/wiki/Impactone) | +380% | High output. | Clunky timing; 5s stack window makes chaining frustrating. |
| [Charged Blade](https://windblown.wiki.gg/wiki/Charged_Blade) | +345% | Independent of attack speed, automatically dashes closer to your target. | When the last hit is not critical, the ignition bonus is divided by x16. |
| [Heavy Blade](https://windblown.wiki.gg/wiki/Heavy_Blade) | +330% | Strong stun; great dash-cancel ops (QoL). | Dash-cancels nerfed in Branches. |
| [Elder Sword](https://windblown.wiki.gg/wiki/Elder_Sword) | +310% | Swift combo. | Weak stuns; narrow hitbox; aggressive dash-cancels cause misses. |
| [Sharp Sisters](https://windblown.wiki.gg/wiki/Sharp_Sisters) | +275% | Decent ignition. | Slow. |
| [Ravenblade](https://windblown.wiki.gg/wiki/Ravenblade) | +230% | Great dash cancels opportunities. | Stats are mediocre. |
| [Katars](https://windblown.wiki.gg/wiki/Katars) | +220% | Swift by default, they gain attack speed on backstabs. | Stats are mediocre. |

Anything below is too bad for this category.

**Recommended Deck Selection**: Charged Blade + Heavy Blade + Ravenblade + Katars or Shield.

#### Alterattack Weapons (The Base Hitters)

We seek the highest sum of base alterattack damage to maximize the initial number that the multipliers act upon.

| Weapon | Base Alterattack | Value | Trade-off |
| [Jar](https://windblown.wiki.gg/wiki/Jar) | 353.7 | Highest raw potential. | Projectile spread; adjusted effective damage around 253.8. |
| [Golem Flail](https://windblown.wiki.gg/wiki/Golem_Flail) | 200 | Scaling explosion size with the alterattack tier. | High risk; missing the hit loses 100% of damage. |
| [Worm Claws](https://windblown.wiki.gg/wiki/Worm_Claws) | 170 | Great Dissolve synergy; wide sweeps. | Long animations. |
| [Cuprik's Hammer](https://windblown.wiki.gg/wiki/Cuprik%27s_Hammer) | 150 | Freeze shattering (+50% Total Dmg); freeze mode for extra damage if needed. | Low mobility; easy to overshoot targets. |

Anything below is too bad for this category.

**Recommended Deck Selection**: Jar (Branches only), Golem Flail, Worm Claws, Cuprik's Hammer.

(Note: In QoL, the 8th slot is filled by the Fish Knife to validate the deck).

### The Viability Gap: Why Gear is Not Enough

If we assume a *strong* setup of the mean-weapon from our deck:

- Primary: Avg +281% Ignition (Level 5).
- Alterattack: Avg 193.45 (Level 5).
- Total Damage: +130% (Hex +50%, Freeze +50%, Affix +30%).
- Execution: A perfect Ultra Alterattack (3 consecutive combos with all hits landed).

The resulting damage is **60,933**.

Breakdown (will be skipped for future examples):

60,933 = 193.45 x 2.2 x (1 + 0.5 + 2.81 x 3 x 7.2) x (1 + 1.3)

- 2.2 is the Damage level factor at level 5
- 0.5 is the bonus damage of Criticals (alterattacks are Criticals)
- 3 is the Ignition level factor at level 5
- 7.2 is the perfect Ultra Alterattack factor

Despite the level luck, and the highly skilled execution, this is insufficient to one-shot the final boss. To make the run consistent, we need a multiplier on damage instances to lower the minimum requirements.

### The Solution: The Echo Family

[Echoing Hits](https://windblown.wiki.gg/wiki/Echoing_Hits) replicates 125% of damage after 0.5s.

- Base Multiplier: 2.25
- [Critical Echo](https://windblown.wiki.gg/wiki/Critical_Echo): Increases the multiplier to 2.875
- [Spread Echo](https://windblown.wiki.gg/wiki/Spread_Echo): Reapplies half of the damage echo leading to a final multiplier of 3.8125

This multiplier is the only way to reach the required damage thresholds consistently. However, Echo introduces a **Timing Constraint**: any new application of damage cancels the previous echo. To maximize this, you must ensure the delay between Alterattack hits is large enough to allow the replication to trigger.

**Adjusted Echo-Effective Base Damage**:

- Golem Flail: 200.0 (Full Echo)
- Jar: 187.2 (166.6 lost to overlap)
- Cuprik Hammer: 110.0 (40.0 lost to overlap)
- Worm Claws: 95.0 (75.0 lost to overlap)

## Version Implementation

### QoL

**Note**: [Fungal Bloom Update](https://windblown.wiki.gg/wiki/Version_0.8) is required for Cuprik's Hammer.

All builds below assume a Common Base and utilize a fully charged Super Alterattack to reduce Boss HP below the 7.5% Crystallize threshold.

#### Common base
- Primary-weapon: Heavy Blade (level 4: starting weapon +2 upgrades)
- Core Gifts: [Aggressive Alterattack](https://windblown.wiki.gg/wiki/Aggressive_Alterattack), Echoing Hits, Critical Echo, Spread Echo
- Hex: Critical, or Melee, or Weapon Hex

#### Build Variants

| Weapon (Lvl 4) | Add. Gift | Damage | Note |
| Golem Flail | None | x87,121 | Most time-efficient; minimal menuing. |
| Cuprik's Hammer | [Intense Freeze](https://windblown.wiki.gg/wiki/Intense_Freeze) | x86,647 | Freeze limit: Max 2 applications per 20s. |
| Worm Claws | [Dissolve](https://windblown.wiki.gg/wiki/Dissolve) | x87,910 | Strongest variant due to Corrosive synergy. |

#### Note on Jar

The Jar is excluded from this deck to prevent "bad luck" scenarios where a Melee Hex is selected, rendering the Jar non-viable.

### Branches

**Note**: [Hunters Gonna Hunt Update](https://windblown.wiki.gg/wiki/Version_0.10) is preferred as it includes [Swiftness](https://windblown.wiki.gg/wiki/Swiftness), increasing movement speed (out of the scope of this guide). [The 0.9999999 Update](https://windblown.wiki.gg/wiki/Version_0.99) is suboptimal for a dozen reasons (including Deck nerf, a Crystallize threshold at 5% for bosses instead of 7.5%, and many others).

While the core builds from QoL remain viable, gear power is now determined by the **Rarity system**. Gifts and Hexes also have levels for even stronger effects. The following chart is true only in versions 0.9 and 0.10.

| Rarity | Bonus level | Spawn Odds |
| Common | +0 | 13.09% |
| Uncommon | +1 | 19.635% |
| Rare | +2 | 26.775% |
| Epic | +3 | 25.5% |
| Mythic | +4 | 15% |
| **Mean** | **+2.09685** | **-** |

Level variance can allow runners to hit damage thresholds faster than expected, potentially enabling shortcuts in the build.

#### The Optimist (God Run)
- Gear: Mythic Golem Flail, Mythic Charged Blade, Mythic Echoing Hits, Mythic Critical Echo.
- Damage: 89,961 (Super Alterattack).
- Verdict: Enough to clear any% (accounting the Damage dealt by the Charged Blade initiating the combo).

The odds of getting 4 mythic items are around **0.05%**. 

#### The Pessimist (Dead Run)
- Gear: All Common (Katars, Cuprik's Hammer, 6 Gifts, 1 Hex)
- Damage: 29,613 (Ultra Alterattack).
- Verdict: Insufficient to one-shot final boss.

The odds of getting 9 common items are around **0.000001%**. 

#### The Realistic (Standard Run)

Based on the [04:43.199 by not_ngl](https://www.speedrun.com/Windblown/runs/zxrl44gz).

- Gear: Mixed Rarity (1 Common, 2 Uncommon, 1 Rare, 2 Epic, 1 Mythic), including Worm Claws, Charged Blade, Echoing Hits, Critical Echo, Dissolve, Swiftness.
- Odds:
  - Rarity: Close to average, what you can expect in average runs.
  - Cascade: The two Trial Chest gifts were particularly lucky (estimated at 1 in 10, twice in a row). When accounting for the required gift order, this specific run is estimated at **1 in 50**: uncommon, but not exceptional.

## In Practice

### Reset Conditions

Because this guide focuses on the final boss and excludes specific affix optimization, there is no single "perfect" recipe. However, the following conditions generally indicate a run is no longer viable for a competitive Any% time.

**Reset the run if**:
- **Weapon Class Clash**: Starting weapons are of the same class (e.g., two Primaries or two Alterattacks).
- **Low Base Alterattack**: You roll a Common Cuprik's Hammer.
- **Low-Tier Primaries**: You roll Common/Uncommon Katars or Ravenblade.
- **Insufficient Scaling**: You roll a Common Heavy Blade/Charged Blade and fail to find Echoing Hits early

### Damage Benchmarking

Since calculating real-time damage is difficult during a run, use these intermediate bosses as "health checks" to evaluate your current power level. For example:

| Boss | Result | Analysis |
| Broken Banger | Survives an Ultra Alterattack | Underpowered: You likely lack the multipliers needed to finish, consider resetting. |
| Memoreaper | Dies to a Normal Alterattack | Overpowered: A Super Alterattack will one-shot the final brother. |

### RNG and Variance

While a perfect start is always possible, remember that approximately **50% of runs will be automatic resets (Weapon Class Clash)**. Do not chase perfection, chase sufficiency. If your build hits the minimum thresholds for the final boss, the run is viable.

## Appendixes

- [How to Weapon and Boss Openers](../appendix/how-to-weapon.md): A weapon guide to teach you how to chain Alterattacks using primary-weapons against all bosses.
- [A Note on Trinkets and Magifishes](../appendix/trinkets-magifishes.md): Various remarks on the use of Trinkets and Magifishes.
- [Fish Knife as Primary Weapon (Branches)](../appendix/fish-knife-primary.md): Starting with a Fish Knife.
- [Shield as Primary Weapon](../appendix/shield-primary.md): Playing the Shield as Primary Weapon.
# Kill All Enemies Damage: SSBB (v0.7-0.10)

This page proposes the **Sharp Sister Boomerang Bleed (SSBB)** build as a solution to clear Kill All Enemies (KAE) in Windblown.

## Scope and compatibility

- **Difficulty**: Thought for Cataclysmic (works < Cataclysmic).
- **Versions**: Viable for all versions post-0.7 (QoL and Branches).
- **Objective**: To provide an efficient build to clear all enemies.

This document shows the performances of the SSBB build for KAE in Cataclysmic, and provides an indicator that this solution is probably close to the optimum we could expect.

## TL;DR: Build Target

| Primary-Weapon | Alterattack-Weapon | Gifts | Hex (QoL) |
| Boomerang <br>(To start: Fish Knife, Katars, Ravenblade, Telepike) | Sharp Sisters <br>(To start: Fish Knife, Boomerang, Telepike) | Starting Gift: Bleeding Criticals<br> Followings (favored order): Blood Gush, Cursed Criticals, Heavy Bleeding, Hemorrhage | Affliction Hex |

Use the [Deck Builder](https://not-ngl.github.io/Windblown-s-Deck-Builder) to optimize your deck and reduce variance. [0.8 deck](../deck/kae-qol.json) and [0.10 deck](../deck/kae-branches.json).

## Prerequisites

To utilize this guide, it is recommended to be familiar with:

1. [Bleed Damage Calculation](https://windblown.wiki.gg/wiki/Damage/Example_2): See the damage page and Example 2.
2. [Enemies' Types and Flags](https://windblown.wiki.gg): See the enemy page.

> **Note on Deck Optimization**: For detailed information on deck pruning, deadpool strategy, trinket void, and affix mitigation, see [Memory Deck Pruning](../common/deck-pruning.md).

## Table of Contents

1. [The KAE Framework](#the-kae-framework)
2. [Bleed build](#bleed-build)
3. [Per version evaluation and strategies](#per-version-evaluation-and-strategies)
4. [The actual RNG wall of KAE](#the-actual-rng-wall-of-kae)
5. [Remarks](#remarks)
6. [Appendixes](#appendixes)

## The KAE Framework

The goal of a KAE run is to defeat all enemies on your path (and in all secret rooms since the [Break the Path Update](https://windblown.wiki.gg/wiki/Version_0.9)). This requires efficiently defeating both the weakest enemies and the bulkiest enemy of the entire game within the same build. Ideally, the build comes with minimal menuing to limit the time spent not killing enemies.

### Fight is compressible, navigation is not

In Legacy and QoL, the biomes generate in a straight line: you start at the beginning, and the boss is at the end. This means that Any% and KAE roughly need to navigate the same distance, with KAE only being slowed down by enemies on the path and optional arenas. Comparing the same player's performances in these two categories for QoL highlights something very peculiar:

| Category | Time (LRT) | Enemies killed | Damage dealt |
| Any% | [08:07.215](https://www.speedrun.com/Windblown/runs/m324vw4y) | 10 | 485,855 |
| KAE | [12:13.217](https://www.speedrun.com/Windblown/runs/zqo9x15y) | 158 | 1,046,501 |

Despite a kill count **16x bigger**, the run is only **50% longer**. This is inherent to biomes being very long to traverse in Any% for this version range. If we assume these runs have fairly standard generation, then all encounters in KAE happen within a **4-minute time frame**, which leads to about **one kill every 1.6s on average**. Beyond killing enemies, this time includes:

- Getting gear (we need more pieces than in Any%).
- Ensuring no enemies are left behind.
- Taking optional branches.
- Triggering challenge rooms.
- Waiting for waves of enemies to spawn.

In other words, **KAE is about navigating as efficiently as possible to ensure all enemies are effectively killed**, while compressing the fights as much as possible, since they are the only place to save time.

Now, if we subtract the bosses' HP from the total damage dealt, we find that for KAE we are dealing about **830,000** damage to regular enemies. Over a span of 4 minutes, that's **3,500 constant DPS**.

While Any% in QoL and Branches are no longer comparable, KAE remains quite similar in execution, with a few key differences:

- Enemies have even more HP in Cataclysmic (x3.5 instead of x3).
- There are even more enemies.
- Obsidian enemies generate, and they also have more HP than their regular versions.

Reference runs in Branches show that, in Cataclysmic, the total amount of damage dealt in a run is around **1,500,000** when bosses are excluded. Keeping a 4-minute pace just to clear enemies requires **6,250 constant DPS**.

### Crystallize slows you down

While [Crystallize](https://windblown.wiki.gg/wiki/Crystallize#Gallery) is useful to terminate an enemy when it reaches a low health threshold (**15% for enemies, 7.5% for bosses**), it comes with a **0.5-second-long animation per group of enemies crystallized at the same time**.

The issue with skipping Crystallize is that you receive the signal that you can terminate the enemy right now, but if you don't while it still has more than 0 HP, **it won't die**. Even when an enemy goes directly from 100% HP to exactly 0 HP, it can still be crystallized: unless you know your exact DPS and the exact HP of every enemy at all times, you end up having to wait for the Crystallize window to expire just to see if the enemy actually died.

**The build we are looking for needs to provide so much DPS that even when an enemy is off-screen, we know it has a 0% chance of having survived.**

### Remark for verification

Since the verifier of the run also needs to see whether all enemies were killed, having the **Kill Streak on your UI is not optional** when using the build presented in this guide.

## Bleed build

[Bleed](https://windblown.wiki.gg/wiki/Bleed) builds were known to be strong even in version 0.1. Here is the core concept of Bleed: **hits deal bonus damage for each stack**. Why is it strong on paper:

- Assume you deal serious bleed damage to a target (around 22.5: 15 applications at 1.5 each).
- Assume you have a hit frequency like the Fish Knife's Alterattack (around 15 hits/s).

The [Fish Knife](https://windblown.wiki.gg/wiki/Fish_Knife) alterattack on its own is weak with a base of 0.582 damage per hit. But with bleed, it skyrockets to **337.5 DPS** instead of 8.73. This is probably why in version 0.1, a hard-cap of **6 triggers per second** was added to Bleed! Since then, this hard-cap became a soft-cap in version 0.7 with [Blood Gush](https://windblown.wiki.gg/wiki/Blood_Gush).

And this calculation still does not account for a single bonus damage, nor total damage!

Because the cap exists, we must maximize every lever we have to bring our DPS to values that can beat all enemies of the roster in less than a second (a bit more for bosses).

### Damage

**Bleed bonus damage** goes as:

**Bleed Damage = Base x Applications x (1 + Bonus Damage) x (1 + Total Damage of Bleed)**

### Base

It is your source of Bleed. Bleed applications can be done either via:

| Name | Type | Pros | Cons |
| [Bleeding Hits](https://windblown.wiki.gg/wiki/Bleeding_Hits) | Gift | Auto-scales | Weaker than Bleeding Criticals (1 vs 1.5) |
| [Bleeding Criticals](https://windblown.wiki.gg/wiki/Bleeding_Criticals) | Gift | Auto-scales | None |
| [Gory Flame](https://windblown.wiki.gg/wiki/Gory_Flame) | Gift | Auto-scales | Need Burn |
| [Bleeding Trail](https://windblown.wiki.gg/wiki/Bleeding_Trail) | Gift | Auto-scales | Need to Dash regularly |
| [Bleed Aura](https://windblown.wiki.gg/wiki/Bleed_Aura) | Trinket | - | Triggers trinket cascade + Cooldown |
| [Apply x Bleed](https://windblown.wiki.gg/wiki/Affixes#HitBleed) | Affix | Always applies | RNG dependant |

### Number of stacks

By default the number of stacks is limited to **15**. But it can be extended with the Gift [Heavy Bleeding](https://windblown.wiki.gg/wiki/Heavy_Bleeding) for an extra 15 applications (and even more in Branches). It doubles the damage output.

### Total Damage

We have only 2 levers:

- [Hemorrhage](https://windblown.wiki.gg/wiki/Hemorrhage): +100% of total damage for bleed, when the target is at max stacks.
- [Affliction Hex](https://windblown.wiki.gg/wiki/Affliction_Hex): +100% of total damage for burn and bleed, -50% to everything else.

With the hit frequency we aim for, Hemorrhage should always be reached (unless the enemy dies before), so the restriction is not an issue in this case. Affliction Hex's restriction is not that restrictive either: since the build heavily focuses on bleed damage, we don't care about anything else. 

Having the first pick early in the run is crucial as it directly provides damage x2. The second one can be obtained later on, as it provides a marginal gain of +50% of current damage.

### Bonus Damage

Ideally, we would like not to collect any boosts (as they provide up to +15% of bonus damage per pickup). Instead, we rely on [Curses](https://windblown.wiki.gg/wiki/Curse). Curse is an affliction effect that does not damage a target directly, but: **"Each stack increases damage dealt to the target by a percentage. At 10 stacks, triggers a Final Curse that multiplies the bonus by 2 for 4s."**

In a similar manner, enumerating all the sources of Curse brings us to the conclusion that [Cursed Criticals](https://windblown.wiki.gg/wiki/Cursed_Criticals) is our candidate: it applies one stack for each critical dealt, and starts at 5% with auto-scaling. With 3 bosses killed, the auto-scaling for the final biome puts each curse application at 11%. The Final Curse associated with this bonus gives **+220%**, which roughly multiplies your bleed damage by 3.

### Cap of 6 applications per seconds

In the last biome, with only 3 auto-scaling and no rarity, if we pack up all our ingredients we reach **950.4 bleed damage per trigger**, or **5,702.4 DPS** with the base cap.

The toughest enemy of the Incubator in Branches stands at **24,150 HP** in Cataclysmic: it would take **3.9s** to take it down.

Even if this estimation is pessimistic (we would need to roll all items in the lowest rarity tier, which is below a 0.004% chance to happen), we would have a tight margin to account for variance.

### Cap beyond 6 applications per seconds

In game version [Lost & Altered](https://windblown.wiki.gg/wiki/Version_0.7), [Blood Gush](https://windblown.wiki.gg/wiki/Blood_Gush) has been added: it increases the bleed trigger cap per second from 6 to 15 (and beyond with rarity!).

It is the last piece that multiplies the raw damage output by at least **2.5** (if the hit frequency is high enough).

With that, even with the lowest rarity roll, the toughest enemy dies in **1.6s**, and the final brother in **6.8s**. In QoL, it is more optimistic: given the free auto-scaling provided by the difficulty, your damage per bleed is expected to be around **7,581.6 damage per hit**, rising to **18,954 DPS** and killing the final brother in **4.4s**.

### Additional requirements

Hidden hypotheses were used for this build:

- High hit frequency: which weapons can land more than 6 instances of damage per second over a long enough (but not too long, it's still a speedrun) period of time.
- Easy alterattack to trigger.

## Per version evaluation and strategies

### QoL

All ingredients are needed, ideally as early as possible. Note that **5 gifts are required**, which means at least one extra gift slot must be gathered. This brings the full shopping list to: **2 weapons, 5 gifts, 1 gift slot, and 1 hex**.

Depending on how strict you are with your build, having fewer than 5 of these 9 ingredients by the end of Biome 1 can be grounds for a reset.

**Not all gifts have the same value!**

- Since both **Affliction Hex** and Hemorrhage contribute to Total Damage, the first one picked will effectively double your damage output, while the second will "only" multiply it by 1.5x.
- Blood Gush more than doubles your damage output when using the Sharp Sisters alterattack.
- Cursed Criticals provides over 100% bonus damage even in Biome 1 (and scales even higher in later biomes), making it more valuable than Heavy Bleeding or Hemorrhage. However, it unlocks the cascade of Curse gifts in your draft pool—which can dilute future rolls depending on your Deck, though this can be mitigated using [backpack hiding](../common/deck-pruning.md#backpack-hiding).

### Branches

Ingredients can be skipped, and it is even recommended not to rely on the hex at all. By doing so:

- You no longer depend on when the Hex Source spawns during a run.
- You can fill your deck with 20 hexes to quickly meet the requirements.

The downside is that you need to be much pickier with the rarity of your gifts. This is actually manageable, as you can reroll gift suggestions in the Gift Giver menu if all 3 rarities are poor. Make sure to pick up only gifts you do not already possess, and aim for at least *Rare* rarity.

A multiplicative matrix of gifts and rarities is provided below (without auto-scaling). It shows that securing **Blood Gush** and **Cursed Criticals** as early as possible is favored.

| Gift | Not Equipped | Common | Uncommon | Rare | Epic | Mythic |
| Bleeding Criticals | - | 1.0x | 1.4x | 1.8x | 2.2x | 2.6x |
| Blood Gush | 1.0x | 2.5x | 3.0x | 3.5x | 4.0x | 4.5x |
| Cursed Criticals | 1.0x | 2.0x | 2.4x | 2.8x | 3.2x | 3.6x |
| Hemorrhage | 1.0x | 2.0x | 2.2x | 2.4x | 2.6x | 2.8x |
| Heavy Bleeding | 1.0x | 2.0x | 2.2x | 2.4x | 2.6x | 2.8x |

> **Note:** Bleeding Criticals is mandatory to enable bleed damage. It is important to secure a high-rarity roll early on.

A statistical study based on the rarity of these gifts reveals the following bleed DPS benchmarks (in Incubator, with +3 auto-scaling):

| Percentile | 2nd | 5th | 25th | 50th | 75th | 95th | 98th |
| kDPS (5 gifts, 2 rerolls) | 11.4 | 13.9 | 24.0 | 40.7 | 55.0 | 70.8 | 74.5 |
| kDPS (5 gifts, 1 reroll) | 10.5 | 12.8 | 21.8 | 35.5 | 48.3 | 66.2 | 71.7 |
| kDPS (5 gifts, 0 rerolls) | 9.58 | 11.7 | 19.3 | 30.6 | 42.0 | 57.6 | 64.2 |
| kDPS (4 gifts, 2 rerolls) | 9.53 | 11.3 | 16.5 | 21.6 | 25.8 | 31.0 | 31.0 |
| kDPS (4 gifts, 1 reroll) | 8.80 | 10.3 | 15.2 | 19.4 | 23.6 | 28.8 | 31.0 |
| kDPS (4 gifts, 0 rerolls) | 8.21 | 9.62 | 13.9 | 17.5 | 21.5 | 26.6 | 28.8 |

These figures were obtained by [simulating](../scripts-and-data/percentile.py) suggestions from a Gift Source and greedily picking the best immediate option. The reference run of Branches at [13:00.480 by `not_ngl`](https://www.speedrun.com/Windblown/runs/zxple9gy) sits at **38,918 DPS**: among all possible rolls of 5 gifts without rerolls, it is beaten in roughly 30% of cases.

Note that including [Swiftness](https://windblown.wiki.gg/wiki/Swiftness) in your build (leaving only 4 slots for bleed gifts) makes it very unlikely to exceed **25 kDPS**.

**Remark for Branches**: Since clearing secret locations is now required and one of them cannot be accessed without a Burn source, having a gift such as [Burning Hits](https://windblown.wiki.gg/wiki/Burning_Hits), [Burning Criticals](https://windblown.wiki.gg/wiki/Burning_Criticals), [Blood Boil](https://windblown.wiki.gg/wiki/Blood_Boil) or the trinket [Burn Aura](https://windblown.wiki.gg/wiki/Burn_Aura), or the weapons [Fiery Claws](https://windblown.wiki.gg/wiki/Fiery_Claws) or [Sirocco](https://windblown.wiki.gg/wiki/Sirocco) in your Deck is highly recommended. If using a weapon, place it in your [backpack](../common/tech-glitches.md#swap-and-quick-drop-actions-since-0.9). Because of the scarcity of gift slots, Burn Aura is the most manageable item to pick up.

## The actual RNG wall of KAE

**Weapon selections**:

- **Alterattack**: We could mention the honorable Telepike's alterattack with its 27 instances of damage over 4s (6.75 hits/s), the Boomerang's alterattack at 14 hits for its entire animation lasting 1.2s (11.6 hits/s), or the Fish Knife's alterattack and its 69 instances of damage over 3.8s (18.1 hits/s), but we cannot ignore the Sharp Sisters' alterattack with its **84 instances of damage over 2.7s (31.1 hits/s)**.
- **Primary weapon**: Swift candidates are known for the primary weapon—such as the Fish Knife, the Katars, or the Eyeblade—but **nothing beats a Boomerang**, which only needs two inputs and can be dash-canceled on top of that: it is the definitive pick.

### [Boomerang](https://windblown.wiki.gg/wiki/Boomerang)

You throw, you recall, alterattack signal. For KAE, **Alterattack Bonus doesn't matter**: you don't even need to land hits on targets.

**Dash-cancel optimization**:
- Throw, dash, recall, alterattack signal.
- (Optional) Throw before triggering the alterattack, so that your following recall is even faster.

**Known issue**: since the Boomerang is stationary once thrown, **do not leave a room without recalling it**, otherwise you will need to wait for it to catch up.

### [Sharp Sisters](https://windblown.wiki.gg/wiki/Sharp_Sisters)

Besides its hit frequency, it comes with a unique feature compared to all the weapons mentioned above: while the alterattacks of Telepike, Boomerang, and Fish Knife are tied to your future locations (the **AoE follows you**), the Sharp Sisters **leave their alterattack where it was triggered**. In other words, while with the former three you need to wait for the enemy to be killed, with the Sharp Sisters **you can move on**, which is ideal for speedrunning.

In addition, the animation of Sharp Sisters' alterattack has been criticized for being short and not providing enough i-frames. Which, in the case of speedrunning, is a blessing: **you will alterattack about 100 times in this run**, so the faster the better: it is quick (unlike Fish Knife's one), and makes you dash (unique feature).

The only downside (also shared with the Fish Knife) is the **AoE size**: you might fail to trap the enemy in the damaging area, leaving enemies barely surviving. It takes practice to position well and to know beforehand whether the alterattack performed will be enough to kill the enemy. The other issue with the small size is that if enemies are spread out, you need to alterattack once per enemy, which is suboptimal.

However, Sharp Sisters have access to **size affixes** which can make them twice as big and up to 6x bigger! Unfortunately, affixes are purely RNG-dependent: either one generates on your pair, or it doesn't.

By design, **for Bleed builds in speedrunning, nothing even comes close to Sharp Sisters**; it fits the exact requirements needed for KAE:

- High-frequency hits (Mythic Blood Gush is still the bottleneck).
- Swift animations.
- Freedom to move after the alterattack without losing damage output.

## Remarks

### Is a better option available?

While I cannot prove the **Sharp Sisters–Boomerang Bleed build** is the absolute optimal setup, I consider it highly efficient for KAE. The SSBB is convenient as it satisfies all of the following criteria:

- Reaches more than **5,000 DPS**.
- Easy and fast (**<0.5s**) to activate.
- Doesn't restrict your mobility.
- Requires fewer than **~10 menu actions** to complete.

Any build satisfying these while being slightly better in even one domain would be considered an upgrade.

### It is so narrow

Which leads to this objective remark: **KAE Cataclysmic is brutal to run once it has been optimized to this stage**. First, you need to start with both Boomerang and Sharp Sisters specifically, which already has only a **1 in 21 (4.76%)** chance. Then, assuming you actually roll Sharp Sisters as a starting weapon, getting them at Rare or better with a size affix is only an **8.82%** chance (bringing the combined odds down to a marginal **0.42%**).

And this is just to get started:
- If the game decides to give you **5 Yua arenas in the same biome (adding +4 unskippable seconds each)**, there is nothing you can do about it.
- If the game decides not to give you gift rewards before the first boss, **you deal terrible DPS**.
- If the game throws more than 200 enemies at you instead of 150, there is nothing you can do about that either.

It is a millefeuille of RNG that lasts all the way to the very end of a run. Even after a starting *god-roll*, a run can still die to a mediocre third or fourth biome after you have already spent 10 minutes of RTA thinking that was the one.

## Appendixes

- [Early-Run Priorities](../appendix/kae-early-routing.md): A guide to help you around in early game.
- [A Note on Trinkets and Magifishes](../appendix/trinkets-magifishes.md): Various remarks on the use of Trinkets and Magifishes.
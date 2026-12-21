# Optimizing RNG without Decks

The ["From the Leapers" Update](https://windblown.wiki.gg/wiki/Version_0.5) was the very first quality-of-life feature for speedrunning (which explains the bracket's name). While RNG optimization was known and practiced by some runners (typically under Custom Start rules), it often requires starting a new save file and being particularly meticulous with your unlocks.

The core idea is simple: don't unlock pieces of gear you don't want to see in runs. Easy, right? As a speedrunner, you surely don't mind grinding an extra 10-20 hours to get the right save parameters just to compete with other runners. Besides, 0.1 is SO pleasant to play, managing saves through a file explorer is so easy, and losing them to a wrong manipulation is a thing that never happens.

## Resources

That's enough sarcasm. Save files are not convenient to use or grind, and save trading doesn't work when saves are linked to an account. That's why I ran all Legacy versions in offline mode and collected (almost[^1]) every memory without unlocking any of them. I published each of them as a public [resource](https://www.speedrun.com/Windblown/resources).

The remainder of this document will be a step-by-step guide to using these files and theorycrafting with the [Deck Builder](https://not-ngl.github.io/Windblown-s-Deck-Builder/) in Legacy versions.

[^1]: Unless someone manages to prove that [Brutal Trinkets](https://windblown.wiki.gg/wiki/Brutal_Trinkets) is a key component of a build, *almost* is sufficient.

## Step-by-step installation of the resources

Before we start, note that **you move saves at your own risk**; I **cannot be held responsible for lost saves**.
- **Back up your saves**: In `%APPDATA%\LocalLow\Motion Twin\Windblown\Steam_ID\`[^2], copy all files and store them in a separate location.
- Pick the version you want to compete in:
    - [Version 0.1](https://www.speedrun.com/Windblown/resources/2kpyx)
    - [Version 0.2](https://www.speedrun.com/Windblown/resources/ebeph)
    - [Version 0.3](https://www.speedrun.com/Windblown/resources/w9icg)
    - [Version 0.4](https://www.speedrun.com/Windblown/resources/irhng)
- Remove all `.sav` and `.bak` files and the `index` file from the `%APPDATA%\LocalLow\Motion Twin\Windblown\` directory.
- Start the game in the version you chose.
- Stay offline.
- Open the File menu and confirm that only one empty save exists.
- Exit the game.
- In File Explorer, replace the newly created `.sav` file with the resource file.
- Restart the game.
- Load the profile.
- You should now control a character named *Custom Start - ASVSF*[^3].

[^2]: If you are still playing 0.9 or earlier (why?), the actual directory ends at `Windblown`.
[^3]: ASVSF stands for AllSubVersionSaveFile.

## Unlocks

These resources were initially provided to optimize Custom Start practice, but they can also serve as custom pruning resources.

For *regular usage*, unlock the memories you actually want to generate in a run. Don't forget to unlock the mandatory permanent upgrades for Eperin (such as [Variant Bait](https://windblown.wiki.gg/wiki/Variant_Bait_Upgrade) and [Challenges](https://windblown.wiki.gg/wiki/Upgrades#Challenges_Upgrade) if you run KAE). Start an expedition, and give up to *clear*[^4] the items you've just unlocked, and you are good to go!

Have fun in Legacy!

[^4]: To meet *Normal Start* standards and avoid carrying items from FREND, a *blank* run ensures you don't have extra stuff for your PB attempt.

## Deck Builder

Load the appropriate version[^5] (top-right corner). Click the Fresh File button to load all pieces of gear unlocked by default[^6], plus the ones you've selected, to see the cascade displayed in the interface.

[^5]: Version 0.3 is not shown, as it adds no new pieces of gear. Therefore, 0.2 and 0.3 have the same available options.
[^6]: The *Fresh File* filter checks the unlock conditions of pieces of gear in the Wiki datasets. Since the Wiki is up to date, the unlock conditions are representative of current versions rather than the Legacy ones. Double-check in the Wiki history or directly in the game.

## Restore your current saves

Move the files you duplicated in the `Steam` directory back to their original location, then restart the game in the version you were playing. It works again![^7]

[^7]: If you are connected to a Steam account, the `index` file contains your Steam ID and is the only file required to restore your saves from the cloud.
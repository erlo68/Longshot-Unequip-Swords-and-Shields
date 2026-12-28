# Unequip Swords and Shields

**Requires [Longshot Nightly 2047](https://git.magicbean.dev/MagicBeanDev/Longshot/releases/tag/nightly-2047-df9eb0f4) or newer.** [Stable 4.3.1](https://git.magicbean.dev/MagicBeanDev/Longshot/releases/tag/v4.3.1) is missing the Equipment API this mod uses. If you play on Stable, wait for the next Stable release that includes [Equipment card support](https://git.magicbean.dev/MagicBeanDev/Longshot/pulls/4777).

Take off your sword or shield with **A** in Longshot’s Equipment menu. You can remove both, keep one equipped or switch straight to another item.

![From left to right, Link with a sword and shield and then with both removed](mod/media/cover.png)

## How to play

1. Open the pause menu and go to **Equipment**.
2. Select the sword or shield you’re wearing and press **A** to take it off.
3. Select that item again to put it back on, or choose another piece of gear.

Both child and adult Link can leave the slots empty. The items stay in your inventory, and the game still decides which ones you can equip.

| Sword and shield equipped | Both slots empty |
| --- | --- |
| [![Equipment screen with the worn sword and shield highlighted in gold](mod/media/equipped.png)](mod/media/equipped.png) | [![Equipment screen after removal, with both items still available](mod/media/unequipped.png)](mod/media/unequipped.png) |

**Save after removing gear** to keep those slots empty next time you play. If the mod is disabled or reloaded before you save, Longshot can restore the items you took off. It only restores gear for the same age and leaves any newer equipment in place.

## Install

The launcher checks for `items.setClearOnReselect` before the mod can run.

1. [Download the mod for Longshot](https://github.com/erlo68/Longshot-Unequip-Swords-and-Shields/releases/download/v0.1.0/erlo68.unequip-swords-and-shields_0.1.0.lsmod).
2. In the launcher, choose **Mods → Add mods → Add a file** and select the intact `.lsmod` file.
3. Enable **Unequip Swords and Shields** and accept **`state.write`** so the mod can change the equipped slots.

The mod uses the usual Equipment controls. It adds no settings or keybinds and needs no separate loader.

## Development

The [script](mod/src/main.ts) uses Longshot’s public mod API. To check a source checkout, run these commands from the repository root with a compatible Longshot builder and TypeScript 7 (`tsgo`) on your path.

```sh
Longshot.exe mod types mod
Longshot.exe mod check --types mod
Longshot.exe mod test mod
Longshot.exe mod pack mod
```

## Credits and license

Inspired by [Nayru1224’s Unequip Swords and Shields](https://gamebanana.com/mods/749299). This is an independent implementation by erlo68. It contains no code or assets from the original mod.

The [source](mod/src) and [launcher icon](artwork/icon.svg) are available under the [GNU General Public License, version 3 or later](LICENSE). The two Equipment screenshots show gameplay. The cover is an AI-assisted comparison made from those screenshots. The depicted game artwork belongs to its respective owners.

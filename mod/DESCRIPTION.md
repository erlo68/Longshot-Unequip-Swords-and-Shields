Open **Equipment**, highlight the sword or shield Link is wearing and press **A** to take it off. Press **A** on the same item to put it back on, or choose another item to switch directly.

The two slots work independently. You can leave either one empty or remove both items. Everything stays in your inventory, and the usual equipment restrictions still apply to child and adult Link.

## Saving your choice

Save after removing your gear to keep the slots empty next time you play. If you disable or reload the mod before saving, Longshot can restore the items you took off. It only restores gear for the same age and leaves any newer equipment in place.

## Requirements

- A Longshot build with [Equipment card support](https://git.magicbean.dev/MagicBeanDev/Longshot/pulls/4777) (`items.setClearOnReselect`).
- The `state.write` permission, which lets the mod change the equipped slots.

The mod uses the existing Equipment controls. It adds no keybinds or settings and needs no separate loader.

Inspired by [Nayru1224’s Unequip Swords and Shields](https://gamebanana.com/mods/749299). This independent implementation uses Longshot’s public mod API.

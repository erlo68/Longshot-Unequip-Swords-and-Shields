import type { FakeGame, Tests, TestSpec } from "longshot/testing";

const sword = "Weapon_Sword_Kokiri", shield = "Weapon_Shield_Deku", next = "Weapon_Shield_Hylian";
const weaponSlot = "PlayerStatus.EquipWeapon", shieldSlot = "PlayerStatus.EquipShield";

async function equipped(game: FakeGame) {
  game.allowEquipmentCards().enterMap("field", { age: "child" })
    .setHeld(sword, 1).setHeld(shield, 1).setHeld(next, 1).setHeld("Weapon_Sword_Master", 1)
    .setEquipment("weapon", sword).setEquipment("shield", shield);
  await game.frames(2);
}

function pendingCard(item: string, restored: boolean): TestSpec {
  return { fake: true, run: async (game, assert) => {
    await equipped(game);
    game.menu.openPause("equipment");
    const worn = () => [game.flag(weaponSlot), game.flag(shieldSlot)];
    assert.ok(game.confirmEquipment(item));
    game.revoke("state.write").grant("state.write");
    if (!restored) game.revoke("state.write");
    await game.frames(2);
    assert.equal(game.granted.has("state.write"), restored);
    assert.deepEqual(worn(), [sword, shield], "the pending confirmation expired");
    if (!restored) {
      assert.ok(game.confirmEquipment(item));
      await game.frames(1);
      assert.deepEqual(worn(), [sword, shield], "no clear while permission is off");
      game.grant("state.write");
      await game.frames(2);
      assert.deepEqual(worn(), [sword, shield], "restoring a grant needs a new choice");
    }
    assert.ok(game.confirmEquipment(item));
    await game.frames(2);
    assert.deepEqual(worn(), item === sword ? ["", shield] : [sword, ""]);
    assert.equal([...game.logs, ...game.hostLogs].filter(line => line.text.includes("PermissionError")).length, 0);
    assert.equal(game.faults.length, 0);
  } };
}

export default {
  "withdrawn grant with a pending sword confirmation": pendingCard(sword, false),
  "withdrawn grant with a pending shield confirmation": pendingCard(shield, false),
  "rapid restoration with a pending sword confirmation": pendingCard(sword, true),
  "rapid restoration with a pending shield confirmation": pendingCard(shield, true),
  "restoring permission waits for a new card confirmation": { fake: true, run: async (game, assert) => {
    await equipped(game);
    game.menu.openPause("equipment");
    for (const item of [sword, shield]) {
      assert.ok(game.confirmEquipment(item));
      game.revoke("state.write");
      await game.frames(2);
      game.grant("state.write");
      await game.frames(2);
      assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, shield]);
      assert.ok(game.confirmEquipment(item));
      await game.frames(2);
      assert.equal(game.flag(item === sword ? weaponSlot : shieldSlot), "", item);
      assert.ok(game.confirmEquipment(item));
      await game.frames(2);
    }
    assert.equal(game.faults.length, 0);
  } },
  "clear only a reselected slot, then equip normally": { fake: true, run: async (game, assert) => {
    await equipped(game);
    assert.equal(game.confirmEquipment(shield), false);
    game.menu.openPause("equipment");
    assert.equal(game.confirmEquipment("Weapon_Sword_Master"), false);
    assert.ok(game.confirmEquipment(sword));
    await game.frames(1);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], ["", shield]);
    assert.ok(game.confirmEquipment(sword));
    assert.ok(game.confirmEquipment(next));
    await game.frames(1);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, next]);
    assert.ok(game.confirmEquipment(next));
    await game.frames(1);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, ""]);
  } },
  "discard a clear when the page, selection or permission changes": { fake: true, run: async (game, assert) => {
    await equipped(game);
    game.menu.openPause("equipment");
    assert.ok(game.confirmEquipment(sword));
    game.menu.closePause().openPause("equipment");
    assert.ok(game.confirmEquipment(shield));
    game.setEquipment("shield", next);
    await game.frames(1);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, next]);
    assert.ok(game.confirmEquipment(sword));
    game.revoke("state.write");
    await game.frames(2);
    assert.equal(game.flag(weaponSlot), sword);
  } },
  "an adult can stow both pieces, resume and re-equip each independently": { fake: true, run: async (game, assert) => {
    const master = "Weapon_Sword_Master";
    game.allowEquipmentCards().enterMap("field", { age: "adult" })
      .setHeld(master, 1).setHeld(next, 1).setEquipment("weapon", master).setEquipment("shield", next);
    await game.frames(2);
    game.menu.openPause("equipment");
    assert.ok(game.confirmEquipment(master));
    assert.ok(game.confirmEquipment(next));
    await game.frames(2);
    game.menu.closePause();
    await game.frames(3);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], ["", ""]);
    game.menu.openPause("equipment");
    assert.ok(game.confirmEquipment(master));
    await game.frames(2);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [master, ""]);
    assert.ok(game.confirmEquipment(next));
    await game.frames(2);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [master, next]);
  } },
  "disabling restores only unsaved, still-empty slots": { fake: true, run: async (game, assert) => {
    await equipped(game);
    game.menu.openPause("equipment");
    assert.ok(game.confirmEquipment(sword));
    assert.ok(game.confirmEquipment(shield));
    await game.frames(2);
    game.menu.closePause();
    await game.frames(2);
    game.setEquipment("shield", next);
    await game.turnOff();
    await game.frames(4);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, next]);
  } },
  "a saved clear survives disable": { fake: true, run: async (game, assert) => {
    await equipped(game);
    game.menu.openPause("equipment");
    assert.ok(game.confirmEquipment(shield));
    await game.frames(2);
    game.menu.closePause();
    await game.frames(2);
    game.saveGame(0);
    await game.frames(3);
    await game.turnOff();
    await game.frames(4);
    assert.deepEqual([game.flag(weaponSlot), game.flag(shieldSlot)], [sword, ""]);
  } },
} satisfies Tests;

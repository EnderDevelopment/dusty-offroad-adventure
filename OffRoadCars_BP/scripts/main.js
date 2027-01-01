import { world, system } from "@minecraft/server";

// Blocks that count as "dirt" for the dirty vehicle mechanic
const DIRT_BLOCKS = new Set([
  "minecraft:mud",
  "minecraft:mangrove_mud",
  "minecraft:dirt",
  "minecraft:coarse_dirt",
  "minecraft:farmland",
  "minecraft:packed_mud"
]);

// entity.id -> { dirty: boolean }
const carState = new Map();

function isOnDirt(entity) {
  try {
    const block = entity.dimension.getBlock({
      x: Math.floor(entity.location.x),
      y: Math.floor(entity.location.y - 0.5),
      z: Math.floor(entity.location.z)
    });
    return block !== undefined && DIRT_BLOCKS.has(block.typeId);
  } catch {
    return false;
  }
}

function setSpeed(entity, dirty) {
  try {
    if (dirty) {
      // Mud drags the car down: slowness while dirty
      entity.runCommand(`effect @s slowness 3 1 true`);
    } else {
      entity.runCommand("effect @s clear");
    }
  } catch {
    // effect not applicable, ignore
  }
}

function cleanCar(entity) {
  const state = carState.get(entity.id);
  if (state && state.dirty) {
    state.dirty = false;
    setSpeed(entity, false);
    world.sendMessage("The off-road car is clean again!");
  }
}

system.runInterval(() => {
  for (const entity of world.getEntities({ families: ["offroad_car"] })) {
    if (!carState.has(entity.id)) carState.set(entity.id, { dirty: false });
    const state = carState.get(entity.id);
    const onDirt = isOnDirt(entity);

    if (onDirt && !state.dirty) {
      state.dirty = true;
      setSpeed(entity, true);
      const rider = entity.getComponent("minecraft:rideable")?.getRiders?.()[0];
      if (rider && rider.typeId === "minecraft:player") {
        rider.sendMessage("The car got dirty in the mud and slows down! Use a water bucket or shovel on it to clean it.");
      }
    } else if (!onDirt && state.dirty) {
      // stays dirty until actively cleaned, but regains speed on hard ground
      setSpeed(entity, false);
    }
  }
}, 20);

// Clean the car when a player interacts with it holding water bucket or shovel
world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
  const target = event.target;
  if (!carState.has(target.id)) return;
  const held = event.itemStack;
  if (held && (held.typeId === "minecraft:water_bucket" || held.typeId === "minecraft:shovel_iron" || held.typeId === "minecraft:iron_shovel")) {
    system.run(() => cleanCar(target));
  }
});

// Remove state for dead/removed entities
world.afterEvents.entityDie.subscribe((event) => {
  carState.delete(event.deadEntity.id);
});

system.runInterval(() => {
  for (const id of carState.keys()) {
    try {
      world.getEntity(id);
    } catch {
      carState.delete(id);
    }
  }
}, 200);

# Dusty Off-Road Adventure

A Minecraft Bedrock Edition add-on that adds a rideable off-road car which gets dirty when driven through mud, dirt and other soft terrain, slowing the vehicle down until the player cleans it. This behavior pack adds a drivable off-road vehicle entity that can be controlled with a carrot on a stick, detects when it is standing on mud, dirt, coarse dirt, farmland or packed mud, applies a slowness effect while dirty, and lets players wash the car with a water bucket or an iron shovel. The pack uses the official Minecraft scripting API and requires no experimental toggles.

## Install

1. Download or build the add-on as an `.mcaddon` file containing the `OffRoadCars_BP` behavior pack.
2. Open the `.mcaddon` file with Minecraft Bedrock Edition (double-click it on Windows, or open it with Minecraft on Android/iOS).
3. Minecraft will import the behavior pack automatically.
4. Create or edit a world and activate the "Off-Road Cars" behavior pack in the world's resource/behavior pack settings.
5. No experimental features need to be enabled; the pack works with the stable scripting API.

## Use

1. In your world, summon the car with the command `/summon offroad:offroad_car`, or use the spawn egg available in the creative inventory.
2. Hold a carrot on a stick and interact with the car to ride it. While riding, use the carrot on a stick to steer the car.
3. Drive through mud, mangrove mud, dirt, coarse dirt, farmland or packed mud: the car becomes dirty and is slowed down (a slowness effect is applied). The rider receives a chat message explaining this.
4. Back on normal ground the car regains its full speed, but it stays dirty until you clean it.
5. To clean the car, interact with it while holding a water bucket or an iron shovel. A chat message confirms the car is clean again.

## Notes

- This pack includes only a behavior pack and scripts. There is no custom model, texture or sound: the car uses a default appearance, and "dirty" is expressed through the speed effect and chat messages, not visual mud overlays. Custom textures and models can be added with a separate resource pack if desired.
- The car has 100 health, one seat, cannot be knocked back, and can be leashed and pushed.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/0b49186b-b895-4f69-8fec-64ee5054753e?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=0b49186b-b895-4f69-8fec-64ee5054753e

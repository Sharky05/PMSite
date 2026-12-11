# The Base Stats
Every character has a level. This typically ranges from 0 to 100.
The stats below are:
- Speed Slots:  This is how many actions a character can take in a single round.
- Health (HP):  Health represents a character’s fortitude and ability to mitigate incoming damage. They die or are knocked out when this hits 0.
- Stagger Resist (SR):  Represents a character’s balance and guard. Once Stagger hits 0, they enter a [STAGGERED] state and cannot act for the rest of the round, as well as the next round. All resistances are set to weak (1.5x).
- Sanity (SP):  Represents a character's mental health and stress levels. Low sanity levels lead to worse performance in battle and panic. When SP is below 50%, all rolls receive a -1. Passives can make this debuff stronger or weaker. When a character starts with 0 SP at the start of the round, the character enters a [PANICKED] state for the rest of that round. They cannot act while panicked, but their resistances stay as normal. Afterward, their SP is reset back to max.
- Speed:  The character’s speed is a value added to their d100 speed roll to determine their speed slot initiative.
- Universal Points (UP):  These are points that can be added to any one of your skills, or used to increase your stats, or buy Passives. You can also gain these by reducing your stats instead of upgrading them.
- Light Attunement:  This determines which light-based magical abilities the character can access. Most NPCs have this set to 1.
- Skill Slots:  This determines how many unique skills your character has access to in battle.

## Levels
- Speed Slots
    - At levels 0 ~ 10, you have 1 speed slot.
    - At levels 11 ~ 50, you have 2 speed slots.
    - At levels 51 ~ 80, you have 3 speed slots.
    - At levels 81 ~ 100, you have 4 speed slots.
- Your HP (Health) starts at 40 and increases by 2 per level.
- Your SR (Stagger) starts at 20 and increases by 1 per level.
- Your SP (Sanity) starts at 40 and increases by 2 per level.
- Your Speed is equal to your level.
- You receive a single Universal Point every 3 levels.
- You start with 4 Skill Slots and gain a slot every 20 levels.



# Resistances
Each character has varying resistances to the three types of damage (Slash, Pierce, Blunt).
Starting off, you will have the following:
- Weak (1.5x damage)
- Normal (1x damage)
- Endured (0.75x damage)

You will personally tie each resistance to each type of damage, so for example:
- Pierce: Weak (1.5x damage)
- Slash: Normal (1x damage)
- Blunt: Endured (0.75x damage)

Any other combination is also fine.
You can also later acquire passives that will reduce your vulnerability to damage types. There are several Uniform passives, for example, which in-universe are your armor. These cost no points, as you have to simply find, buy, steal, lend, or in some other way acquire armor.
For example: `Workshop Uniform III: Lower three resistances by 0.25, or one resistance by 0.5 and another by 0.25.`
You could reduce your Pierce resistance by 0.5 and your Slash resistance by 0.25 to have the following:
- Pierce: Normal (1x damage)
- Slash: Endured (0.75x damage)
- Blunt: Endured (0.75x damage)

Good uniforms and armor make you a lot harder to kill.
Do note, if the passive says ‘another’ resistance, you cannot stack both on the same damage type.

# Passives

Passives are abilities you can buy using your universal points that you gain on every third level-up. They can only be bought using universal points, but in a pinch, you can reduce your other stats (such as reducing your HP by 6 to get 3 Universal Points) to afford a passive you really want, or buff another stat.
A full list of passives, categorized, can be found on [this page](./passives).

Your Max HP, Stagger Resist, SP, and Speed can be buffed or nerfed for Universal Points.
- 2 HP is worth 1 UP
- 1 SR is worth 1 UP
- 2 SP is worth 1 UP
- 10 Speed is worth 1 UP

All of these are capped at 6 points.


# Sin Affinities
You are able to harness the seven deadly sins to empower your own fighting ability. Once this ability is unlocked by your character, you may assign a Sin to a skill in your arsenal at the cost of 1 point.

- WRATH is associated with Burn
- LUST is associated with Bleed
- SLOTH is associated with Tremor
- GLUTTONY is associated with Rupture
- GLOOM is associated with Sinking
- PRIDE is associated with Poise
- ENVY is associated with Charge

When a skill has a certain sin assigned to it, all corresponding statuses on that skill are increased by 25%, rounding up.
Each time a skill with a Sin is used, a Sin Resource is stored on the person. This resets when their Emotion Level resets.
Once thresholds are reached, see the table below.

|Name|Icon|7|14|
|:---:|:---:|:---|:---|
|Wrath||Gain a permanent 1 strength.|Gain a permanent 2 strength and 4 disarm.|
|Lust||Gain a permanent 30 speed.|Gain a permanent 60 speed. Each attack you do applies 2 tremor to yourself.|
|Sloth||Each attack applies +1 tremor.|Each attack applies +2 tremor. Lose 40 speed permanently.|
|Gluttony||Each attack heals 2 HP.|Each attack heals 4 HP. After halving negative Keyword status effects on self, add +1 stack.|
|Gloom||Each attack deals 5 Sanity damage.|Each attack deals 10 Sanity damage. Lose 10 Sanity every round.|
|Pride||Critical hits deal 50% extra FINAL damage.|Critical hits deal 100% extra FINAL damage. Gain a permanent 2 Fragile.|
|Envy||At the start of the round, gain 2 positive statuses of an enemy on the field.|At the start of the round, copy all positive statuses of an enemy on the field. Copy their negative statuses twice.|

# Light Refraction
Light Refraction is an ability related to Light usage. By giving in to one’s emotions very briefly, one can gain immense power in return for Sanity.
- For 10 SP, you may immediately restore 1 Light
- For 2 SP, you may immediately heal 2 HP, 2 SP, or 1 SR
- For 20 SP, you may permanently gain 1 Strength or Endurance

Beware, Light Refraction can only be used before the first panic state of the battle.
After reaching 0 Sanity for the first time, you cannot use Light Refraction in that fight anymore.
You can use this right before you die or get staggered to sacrifice Sanity and survive a blow that would otherwise kill you. Beware, some enemies can also refract Light.

# Mang

Mang is an ability related to Shin and Sin Affinities, wherein you gain uses of Mang equal to the amount of total Sin Resources you have acquired in battle.
The ability to use this is unlocked at maximum Light Attunement.
- At 0~7 Sin Resources, 1 Mang.
- At 8~14 Sin Resources, 2 Mang.
- At 15+ Sin Resources, 3 Mang.

Mang can be spent when rolling in a clash or when you are hit by an attack.
1 Mang can be spent to activate any of the following:
- +2 to Clash rolls this clash;
- +6 to the Damage roll;
- +2 Protection when about to be hit;

Mang is recharged back to full at the start of every round.

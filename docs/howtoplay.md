# Round Structure
A round always occurs in these phases:
Start of Round > Speed Phase > Combat Phase > End of Round > Range Declaration

## Start of Round
All start-of-round effects trigger, but no one may typically make any plays.
This includes Emotion Level rising and Light gain at the start of the round.

## Speed Phase
Everyone rolls a d100+Speed (rolling a d100 and adding their Speed stat) for every Speed Slot they have. Each Speed Slot has its own turn in the initiative order.
Anyone who declared one or more Ranged Attacks the round prior gains a +100 to their Speed roll, and Speed Slots rolled this way are now Ranged Speed Slots, and can only accept Ranged Attacks.

## Combat Phase
Start with the Speed Slot with the highest speed, that player may take their turn.
If it’s tied, you may flip a coin to see who goes first, but the speed value won’t change.
Speed Slots can target any character with an Unopposed Attack, or they may target a **slower** Speed Slot with a Clash.
> [!WARNING] Unopposed Attacks
> In Unopposed Attacks, first check if the target has any Reserved Dice. These are gained through defense or through some special abilities. Reserved Dice never carry over their effects from the original skill, but do carry the type (evade, guard, etc.). If they have Reserved Dice, you Clash with them against those dice. 
> If they don’t, you immediately roll your final damage and hit the target. [On Clash] effects do not trigger.

> [!WARNING] Clashing
> In a Clash, both sides roll their dice and add all modifiers. Both Speed Slots (of the attacker and defender) are considered used. The loser of the clash will essentially lose their action, and their attack will not go through. The winner of the clash will re-roll their attack and hit the opponent.
> Reserved Dice never activate if the original attack was a Clash, even on a loss.

Note: Making an Unopposed Attack with a defensive skill will trigger [On Use] and such effects, but no effects that require a clash win or hit. Any dice on the skill are then added to your Reserve, which are then used when you are next targeted by an Unopposed Attack. These can be removed by an Offset if your opponent targets you with their own Unopposed defense skill.

### Types of Skills
There are offensive skills and defensive skills.
Offensive skills come in the following types:
- :slash: Slash
- :pierce: Pierce
- :blunt: Blunt


The actual type of attack only matters in the context of adding modifiers if the type matches, and changing damage based on resistances.
Defensive skills do matter in how they operate:


- A :counter: Counter skill is the simplest. You let your opponent hit you first with an unopposed attack. Then you make an unopposed attack against them. Counter skills are made just like regular attacks. However, you may only attack with a Counter skill if you were attacked and clashed with. You cannot make a normal unopposed attack with this.
- A :guard: Guard skill, on win, will win the clash as normal and deal Stagger damage to the enemy equal to its Stagger value. It does not deal normal damage. On a tie, neither side does damage to the other. [On Use] and other such effects still trigger, but no [On Hit] or [On Clash Win/Lose] effects. On a loss, the incoming final damage and stagger damage are both reduced by your roll value.
- An :evade: Evade skill is all-or-nothing. On a win, you count as having won and evaded the attack in its entirety. [On Use] effects and other such effects still apply. You will also heal your own Stagger Resist by your own skill’s Stagger value. However, if you lose, you take the full brunt of the attack. If you tie, you will still evade, but won’t heal Stagger.

Defense skills never reroll the damage reroll. Their clash roll is final. This is what sets them apart from offensive skills.

### Offset
If two defense skills clash one another, they do not clash, and no rolling occurs. Light is still taken from both parties, but both skills count as not having been used. No effects on them trigger, but the turn still counts as being done. As such, stuff like Bleed still counts down without dealing damage (due to Bleed requiring an offense skill to deal damage).

## End of Round
After all Speed Slots are used and no one can play, the round ends. Any effects that trigger on round end happen now. A lot of status effects decay at the end of a round.

## Range Declaration
If anyone has any Ranged Attacks, they may declare using them now, before the new round begins. They can declare one or more Ranged Attacks and then roll that many Speed Slots with the +100 Speed bonus.
This is the only time these attacks can be declared, and they cannot be canceled.
Special attacks that mess with Speed are also declared in this phase.


# Emotion Level
Emotion Level is a mechanic that ramps up your power and the power of other characters in the fight as it drags on and emotions heighten. This prevents stalemates and fights from dragging on too long, while gradually unlocking your kit as you learn your opponent.
Higher Emotion Levels increase how much Light you regenerate and how much you can hold, how many Speed Slots you have, and even unlock the use of E.G.O.
Additionally, every time you increase your EL at the start of a round, you fully regenerate all your Light to max.

|Emotion Level|Coins For Next Level|Max :light: Light|:light: Light Gain|Misc|
|:---:|:---:|:---:|:---:|:---|
|0|3|3|1||
|1|3|4|1||
|2|5|5|2||
|3|7|6|2|+1 Speed Slot|
|4|9|7|3|E.G.O. Use Unlocked|
|5|X|8|3|+1 Speed Slot|

Leveling up your Emotion Level happens at the start of a new round.

To level up your EL, you must gain Emotion Coins, which you gain when you roll max or min on dice, when you clash, or when somebody dies.

Coins are gained in the following ways:
- +1: Engaging in a clash
- +1: Rolling min/max on all dice (per die)*
- +3: Killing an enemy (except if they’re 40+ levels below you)
- +3: Losing an ally (except if they’re 40+ levels below you)

*If you roll an 8 on a d8, you will gain 1 coin. If you roll an 8 and a 4 on a 2d8 roll, you will NOT gain a coin, but if you roll an 8 and an 8 on a 2d8, you will gain 2 coins.

Coins do not roll over from one level to another. If you’re at EL0 and you gain 6 coins because two of your allies are immediately killed, you do **not** shoot up to EL2 on the start of your next turn.
Instead, you just jump to EL1 and the 3 leftover coins are discarded.

## Outnumbered
When outnumbered by enemies that aren't far below your level (at most 10 levels below you), your coin threshold decreases by 1 for every extra enemy. For example, in a 1v2, the lone fighter has to only reach 2 emotion coins instead of 3 to get to EL1.

# Light

:light: Light is your core stamina resource in the game. You need Light to use most of your abilities. You can have skills that cost 0 Light if you run out, and you can have skills that give you back more Light, but these tend to be weak in terms of dealing damage or winning clashes.
You gain Light at the start of a round, but the amount you gain depends on your Emotion Level.
For example, at EL0 you will only gain 1 Light per round, but at EL4 you will gain 3 per round.

You also gain Light when you kill or stagger your target. If you kill and stagger them both on the same attack, you will gain 2 Light.

You should ideally have a 0 cost skill that gives you 1 Light on use, and you should use this to keep your Light level high if you do not think you will level up EL this round.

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

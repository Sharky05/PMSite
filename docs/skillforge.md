# The Skill Forge
All abilities you use in battle are created beforehand, and are fully customizable.

## The Steps
Creating skills is a four step process:
1. Choose the Light cost;
2. Choose the skill type (attack/damage/defense type);
3. Choose the dice;
4. Add conditions from the Skill Shop;

## Light Cost

::: warning :light: Light Cost

[0] : 2 Base Points\
[1] : 6 Base Points\
[2] : 10 Base Points\
[3] : 15 Base Points\
[4] : 20 Base Points\
[5] : 26 Base Points\
[6] : 32 Base Points\
[7] : 40 Base Points\
[8] : 48 Base Points

:::

## Dice Table
|   Tier    |   Cost    |   Stagger |           |   Dice    |           |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
|   0       |   0       |   0       |   2d4     |   1d8     |           |
|   1       |   2       |   4       |   1d10    |           |           |
|   2       |   4       |   8       |   3d4     |   2d6     |   1d12+1  |
|   3       |   6       |   12      |   4d4     |   2d8+1   |           |
|   4       |   8       |   16      |   3d6     |   1d20    |           |
|   5       |   10      |   20      |   2d10+1  |   2d12    |           |
|   6       |   12      |   24      |   4d6+1   |   3d8+1   |           |





### Dice Pips
When upgrading or downgrading your Tier, you can choose to add pips instead of changing the dice. Every point of cost gives a +1 or -1 to the roll. This means going up a Tier gives you +2, and a -2 if you're going down a Tier. Don't forget to adjust Stagger as well when adding pips.

## Skill Types
There are broadly two categories of skills: offensive skills (these are affected by Strength and Feeble, and trigger Bleed) and defensive skills (these are affected by Endurance and Disarm).

### Offensive Skills

In the City, there are three types of offensive skills you can choose from:
- :slash: Slash
- :pierce: Pierce
- :blunt: Blunt

These are mostly cosmetic and only interact with the damage resistance system, plus some passives.

### Defensive Skills

- A :counter: Counter skill is the simplest. You let your opponent hit you first with an unopposed attack. Then you make an unopposed attack against them. Counter skills are made just like regular attacks. However, you may only attack with a Counter skill if you were attacked and clashed with. You cannot make a normal unopposed attack with this.
- A :guard: Guard skill, on win, will win the clash as normal and deal Stagger damage to the enemy equal to its Stagger value. It does not deal normal damage. On a tie, neither side does damage to the other. [On Use] and other such effects still trigger, but no [On Hit] or [On Clash Win/Lose] effects. On a loss, the incoming final damage and stagger damage are both reduced by your roll value.
- An :evade: Evade skill is all-or-nothing. On a win, you count as having won and evaded the attack in its entirety. [On Use] effects and other such effects still apply. You will also heal your own Stagger Resist by your own skill’s Stagger value. However, if you lose, you take the full brunt of the attack. If you tie, you will still evade, but won’t heal Stagger.

Defense skills never reroll the damage reroll. Their clash roll is final. This is what sets them apart from offensive skills.




## Status Effects
### Keyword Status

The following status effects can be gained/applied immediately by default, or at the start of the next round (this must be specified).

|Name|Icon|Description|
|:----:|:----:|:----|
|Burn|:burn:|At the end of the round, take damage equal to Burn, then halve Burn on self (rounding down). You can buy 3 Burn per point (capped at 4 points, 12 Burn).|
|Bleed|:bleed:|Each time you use an offensive skill, first take damage equal to Bleed, then halve Bleed on self (rounding down). You can buy 2 Bleed per point (capped at 4 points, 8 Bleed).|
|Tremor|:tremor:|At the end of the round, take stagger damage equal to Tremor, then halve Tremor on self (rounding down). You can buy 1 Tremor per point (capped at 4 points, 4 Tremor).|
|Rupture|:rupture:|When hit by an offensive skill, take bonus damage equal to Rupture, then halve Rupture on self (rounding down). You can buy 2 Rupture per point (capped at 4 points, 8 Rupture).|
|Sinking|:sinking:|At the end of the round, take sanity damage equal to Sinking, then halve Sinking on self (rounding down). You can buy 5 Sinking per point (capped at 4 points, 20 Sinking).|
|Poise|:poise:|Beneficial status. When rolling max value on all dice during the damage roll, consume all Poise on self and add it as damage. If not, consume only half. You can buy 3 Poise per point (capped at 4 points, 12 Poise).|
|Charge|:charge:|Beneficial status. Does nothing on its own, instead acting as a 'stored up' status. NOTE: When gaining Charge, gain 50% more, rounded down. This means if you bought two points worth of Charge gain, you actually gain three. You can buy 2 Charge per point (capped at 6 points, 12 Charge).|

### Standard Status

All of the following status effects are gained/applied at the start of the next round by default.
Strength, Feeble, Endurance, Disarm, Protection, and Fragile can be applied immediately, but this must be specified.
Haste and Bind cannot be applied immediately.

|Name|Icon|Description|
|:----:|:----:|:----|
|Strength|:strength:|A positive modifier on all offensive rolls. You can buy 1 Strength for 2 points (capped at 6 points, 3 Strength).|
|Feeble|:feeble:|A negative modifier on all offensive rolls. You can buy 1 Feeble for 2 points (capped at 6 points, 3 Feeble).|
|Endurance|:endurance:|A positive modifier on all defensive rolls (including Counters). You can buy 1 Endurance for 2 points (capped at 6 points, 3 Endurance).|
|Disarm|:disarm:|A negative modifier on all defensive rolls (including Counters). You can buy 1 Disarm for 2 points (capped at 6 points, 3 Disarm).|
|Haste|:haste:|A positive modifier on your speed roll at the start of the round. You can buy 10 Haste for 1 point (capped at 6 points, 60 Haste).|
|Bind|:bind:|A negative modifier on your speed roll at the start of the round. You can buy 10 Bind for 1 point (capped at 6 points, 60 Bind).|
|Protection|:protection:|Reduces incoming FINAL damage by 10% per stack, up to a max of 90%. You can buy 1 Protection for 2 points (capped at 6 points, 3 Protection).|
|Fragile|:fragile:|Increases incoming FINAL damage by 10% per stack. You can buy 1 Fragile for 2 points (capped at 6 points, 3 Fragile).|
|Paralysis||Reduces the max roll of dice by 3. 1 stack of Paralysis is expended for every die affected. (example: d8 > d5). You can buy 1 Paralysis for 1 point (capped at 3 points, 3 Paralysis).|

## Skill Shop

### Status Effect Application

Status can be added onto a Skill for the price stated in the above tables. There are three ways of adding status application to your skill:
1. (0) [On Hit], [On Evade], or [On Block], applies the status after the clash is over and the damage step is over. This is the default.
2. (-1) [On Clash Win], [On Clash Lose], applies the status before the damage step. This costs 1 extra point.
3. (-2) [On Use], applies the status before the clash begins. This costs 2 extra points.

### Power Gain

Power can be gained on many different conditions:
- (-2) Gain +1 power for every POINT of STATUS on self / target (max +6).
- (-2) Gain +1 power for every 10 speed above / below target (max +6).

The above can have more points invested to increase the power gain, but the cap always remains +6. For example, you can make it a '(-4) Gain +2 power for every point of status' instead.

- (-2) Gain +3 power if user / target has STATUS.

The above cannot be modified further.

### Conditionals

Conditionals can be used to reduce the cost of some effects:
- Reduce the cost by 1 if you add the condition: "If target has STATUS"
- Reduce the cost by 2 if you add the condition: "If target has 2 POINTS of STATUS"

These cannot reduce the cost below 1.

### Buffing / Nerfing Own Stats

Your Max HP, Stagger Resist, SP, and Speed can be buffed or nerfed for Universal Points.
- 2 HP is worth 1 UP
- 1 SR is worth 1 UP
- 2 SP is worth 1 UP
- 10 Speed is worth 1 UP

All of these are capped at 6 points.

### Light Gain

Light gain can be added to a skill. A skill can only recover 1 more Light than it costs.
Light gain costs 4 points per Light, and by default is limited to [On Hit], [On Evade], or [On Block].
For 1 extra point, this can be changed to trigger [On Use] instead.

### Emotion Coins

Skills may yield extra emotion coins. Adding this costs 3 points per Coin, and by default is limited to [On Hit], [On Evade], or [On Block].
Like with Light, for 1 extra point, this can be changed to trigger [On Use] instead.

### Ranged Attacks

An attack may be made ‘Ranged’ in which case it cannot be used in normal Speed Slots and only on Ranged Speed Slots. These can be declared at the end of one round to appear on the next, replacing any chosen number of regular Speed Slots.
The benefit is that their Speed is rolled with a +100, meaning they benefit from Speed conditionals or attacks that need to hit unopposed, but it costs 5 points to assign this to an attack.
They do not inherently cost Ammo.
**Additionally, a character must be specialized in the use of Ranged Attacks. Standard characters cannot use Ranged Attacks. See Passives (Ranged / Ranged Only)**

### Healing

HP, SP, and SR can be healed in combat, activated [On Hit], [On Evade], or [On Block].
For every point, 2 HP or 2 SP or 1 SR can be healed, capped at 6 points. You can invest more than 6 points as long as they are different values being healed (so you can spend 9 points, 6 on HP healing and 3 on SR healing).

### Sanity Conditionals

The following two can be applied to a skill:
- (0) When above 50% Sanity, roll with a -1. When below 50% Sanity, roll with a +1. (The standard -1 is ignored.)
- (-1) When above 50% Sanity, roll with a -2. When below 50% Sanity, roll with a +2. (The standard -1 is ignored.)
- (-1 ~ -3) Gain +1 ~ +3 power against targets with less than 50% Sanity.

### Sin Affinity

A single Sin Affinity can be assigned to a skill for a 1 point cost. This gives a 25% boost in corresponding status application, and gains you one of that Sin Resource on use.

### Chance-Based Trigger

As a modifier to any other effect, you may add the condition that it only activates based on a chance roll of the LAST die of a skill. This will reduce the cost of the effect based on the chance, and doubles its cap (letting you apply more healing / damage / status / etc.). The cost reduction is equal to the chance that it lands. For example, an effect that only activates on a 6 on a d6 will cost 6 times less (1/6 chance).

### Dice Reuse

On hit, dice may be reused and added as extra damage. These do not deal stagger damage.
Reusing d4 dice costs 3 points, d6 dice costs 4 points, d8 5 points, and d10 6 points. You may stack this.

### Charge

:charge: Charge may be spent by a skill at the cost of 1 point. This spent Charge can then be used to buy other effects, with every 2 Charge spent being equal to 1 point.
Spending is capped at 12 Charge.
Additionally:
- 3 Charge may be spent to gain +1 power on the skill.

### Bullets

:ammo: Bullets act similarly to Charge, but cannot be replenished until you rest (fully recovering and resetting EL and Sin Resources).
Bullets can be spent at a 1 point cost to buy other effects. Every Bullet is worth 4 points.
Additionally:
- 1 Bullet may be spent to gain +2 power on the skill.

### AoE On Allies

Status effects, light gain, and healing can be applied to all allies. Write down effects as normal, but these status effects cost three times as much as normal. ‘All allies’ includes yourself.
You can make it NOT include yourself, in which case the cost is doubled instead of tripled.

### Activate Skill

You can make a skill activate a 0-cost skill of a chosen ally. This costs 6 to apply [On Hit], [On Evade], or [On Block].
It costs 8 for [On Use].

## E.G.O. & Distortion

Before E.G.O. or Distortion can occur, the story must allow for it and you must have permission from the GM.
When a person has E.G.O. use unlocked (via high enough Light Attunement), and they reach Emotion Level 4, they may either **Manifest E.G.O**. or **Distort**.

Manifesting E.G.O. is a Guard skill unlocked at Level 4 with 2d12 dice. On use, regain all Stagger Resist and manifest E.G.O. at the start of the next round.
Being staggered will put you out of the **E.G.O. Manifested** state, but you can enter it again by using that skill.

### Partial Efflorescence

Partial Efflorescence allows someone to Manifest Partial E.G.O.
After manifesting their E.G.O., a person gains access to a custom-made low-medium strength passive that is completely free (marked (EX)).
Additionally, all their skills cost 1 less Light to use.
Lastly, they gain access to a custom E.G.O. skill which costs 4, 5, or 6 Light to use, whose cost is not lowered by the earlier bonus.

### Complete Efflorescence

Complete Efflorescence allows someone to Manifest E.G.O.
Their passive becomes a high strength passive.
All skills (except E.G.O. skills) cost 3 less Light to use rather than 1.
Additionally, you get access to one more E.G.O. skill at 4, 5, or 6 cost. Both E.G.O. skills start with 50% more points than normal. You can make one skill a Mass Attack skill by forfeiting this point bonus.

You can also choose to have a completely different skillset when manifested.

### Distortion

After distorting, a person gains access to a free, high strength passive. All skills (except E.G.O. skills) cost 3 less Light to use.
Additionally, you get access to two E.G.O. skills at 4, 5, or 6 cost. Both E.G.O. skills start with 50% more points than normal. You can make one skill a Mass Attack skill by forfeiting this point bonus.
Your skillset is also completely replaced.

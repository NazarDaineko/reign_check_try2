ServerEvents.recipes(event => {

event.remove({ output: 'magistuarmory:steel_ingot' })

event.remove({ output: 'overgeared:diamond_upgrade_smithing_template' })

event.remove({ output: 'overgeared:crude_steel' })

//Шаблон алмазного улучшения
event.shaped(
  Item.of('overgeared:diamond_upgrade_smithing_template', 1), // arg 1: output
  [
    'AAA',
    'ABA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'minecraft:diamond',
    B: 'minecraft:diamond_block', 
  }
)
//Дублирование алмазного улучшения
event.shaped(
  Item.of('overgeared:diamond_upgrade_smithing_template', 2), // arg 1: output
  [
    'AAA',
    'ABA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'minecraft:diamond',
    B: 'overgeared:diamond_upgrade_smithing_template',
  }
)

event.shapeless(
  Item.of('overgeared:crude_steel', 2), // arg 1: output
  [
    '3x minecraft:iron_ingot',
    'minecraft:coal' 	       // arg 2: the array of inputs
  ]
)




})
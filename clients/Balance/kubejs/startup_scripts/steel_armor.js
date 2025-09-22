ItemEvents.modification(event => {
    event.modify('overgeared:steel_helmet', item => {
        item.armorProtection = 2;          // Устанавливает защиту (броню)
        item.armorToughness = 1;
        item.maxDamage = 240
    });

    event.modify('overgeared:steel_chestplate', item => {
        item.armorProtection = 6;          // Устанавливает защиту (броню)
        item.armorToughness = 1;
        item.maxDamage = 240
    });

    event.modify('overgeared:steel_leggings', item => {
        item.armorProtection = 5;          // Устанавливает защиту (броню)
        item.armorToughness = 1;
        item.maxDamage = 240
    });

    event.modify('overgeared:steel_boots', item => {
        item.armorProtection = 2;          // Устанавливает защиту (броню)
        item.armorToughness = 1;
        item.maxDamage = 240
    });

    // event.modify('irons_spellbooks:netherite_mage_chestplate', item => {
    //     item.armorProtection = 8;          // Устанавливает защиту (броню)
    //     item.armorToughness = 1;
    // });

    // event.modify('irons_spellbooks:netherite_mage_leggings', item => {
    //     item.armorProtection = 6;          // Устанавливает защиту (броню)
    //     item.armorToughness = 1;
    // });

    // event.modify('irons_spellbooks:netherite_mage_helmet', item => {
    //     item.armorProtection = 3;          // Устанавливает защиту (броню)
    //     item.armorToughness = 1;
    // });

    // event.modify('irons_spellbooks:netherite_mage_boots', item => {
    //     item.armorProtection = 3;          // Устанавливает защиту (броню)
    //     item.armorToughness = 1;
    // });


    
});
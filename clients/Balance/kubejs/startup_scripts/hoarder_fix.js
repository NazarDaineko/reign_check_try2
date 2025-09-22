ItemEvents.modification(event => {
    event.modify('handcrafted:wood_plate', item => {
        item.maxStackSize = 63
    });

    event.modify('handcrafted:wood_cup', item => {
        item.maxStackSize = 63
    });

    event.modify('minecraft:bowl', item => {
        item.maxStackSize = 63
    });

    event.modify('immersive_weathering:stone_brick', item => {
        item.maxStackSize = 63
    });

    event.modify('immersive_weathering:blackstone_brick', item => {
        item.maxStackSize = 63
    });

    event.modify('immersive_weathering:end_stone_brick', item => {
        item.maxStackSize = 63
    });

    event.modify('immersive_weathering:deepslate_brick', item => {
        item.maxStackSize = 63
    });

        event.modify('immersive_weathering:prismarine_brick', item => {
        item.maxStackSize = 63
    });
});
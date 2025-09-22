ItemEvents.modification(event => {
    event.modify('slavicarmory:tagancha_helmet', item => {
        item.armorProtection = 3;          // Устанавливает защиту (броню)
        item.armorToughness = 2;      // Устанавливает прочность (твёрдость)
    });

    event.modify('slavicarmory:shater_helmet', item => {
        item.armorProtection = 3;    
        item.armorToughness = 1;     
    });

    event.modify('slavicarmory:gilded_shater_helmet', item => {
        item.armorProtection = 3;    
        item.armorToughness = 1;     
    });

    event.modify('slavicarmory:nikolskoe_helmet', item => {
        item.armorProtection = 3;    
        item.armorToughness = 3;     
    });

    event.modify('slavicarmory:gilded_nikolskoe_helmet', item => {
        item.armorProtection = 3;    
        item.armorToughness = 3;     
    });

    event.modify('slavicarmory:byzantine_lamellar_chestplate', item => {
        item.armorProtection = 8;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:gilded_byzantine_lamellar_chestplate', item => {
        item.armorProtection = 8;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:kuyak_chestplate', item => {
        item.armorProtection = 8;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:yushman_chestplate', item => {
        item.armorProtection = 8;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:rus_heavy_lamellar_chestplate', item => {
        item.armorProtection = 9;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:rus_scale_boots', item => {
        item.armorProtection = 3;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:gilded_rus_scale_boots', item => {
        item.armorProtection = 3;        
        item.armorToughness = 2;     
    });

    event.modify('slavicarmory:rus_heavy_lamellar_boots', item => {
        item.armorProtection = 4;        
        item.armorToughness = 2;     
    });

    event.modify('magistuarmoryaddon:heavy_brigandine_leggings', item => {
        item.armorProtection = 6;        
        item.armorToughness = 2;     
    });
    
    event.modify('magistuarmoryaddon:heavy_brigandine_boots', item => {
        item.armorProtection = 2;        
        item.armorToughness = 2;     
    });
});


import {Page, test} from "@playwright/test"
 import { DropDown_Locator } from "../Locator/Dynamic_DropDown_Locator"
import { Drop_down_country } from "../TestData/Dynamic_dropDown_data"


 export class  Dynamic_Drop_Down {
    constructor(private page:Page)
    { }

    async Dynamic_Drop_Down_Method ()
    {
    await this.page.fill(DropDown_Locator.Drop_down_Field,Drop_down_country)
    const suggest = this.page.locator(DropDown_Locator.Drop_down_Options)
    const count = await suggest.count();
    for (let i=0; i<count; i++)
    {
        const text = await suggest.nth(i).textContent()
    
        if(text === 'British Indian Ocean Territory')
            await suggest.nth(i).click();
    }


    }
    
    
 }


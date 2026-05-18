
import { Page } from "@playwright/test";
import { CheckBoxLocator } from "../Locator/CheckBox_Locator";

export class Check_Box_Enable  {
constructor(private page:Page)
{}
 
     async CheckBox_Enable_Method ()
{
    const option = [CheckBoxLocator.checkBoxOne,CheckBoxLocator.checkBoxtwo,CheckBoxLocator.checkboxThree]

    for( const Box of option ){
        const checkBoxClick  = this.page.locator(Box)
            if(await checkBoxClick.isEnabled())
            {
                 checkBoxClick.check()
            }   
    }
}
}

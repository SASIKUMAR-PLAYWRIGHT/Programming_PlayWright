

import { expect, Page } from "@playwright/test";
import { LoginNegativeLocator } from "../Locator/Login_Negative_Locator";

export class Login_Negative_Page {
constructor (private page:Page)
{
    
}

async LoginNegativeUserNameMethod (UserNameNegativeData:string,PasswordData:string)
{
//Open page

//Type username incorrectUser into Username field
    await this.page.fill(LoginNegativeLocator.UserNameLocator,UserNameNegativeData)

//Type password Password123 into Password field
     await this.page.fill(LoginNegativeLocator.pwdLocator,PasswordData)

//Push Submit button
     await this.page.locator(LoginNegativeLocator.SubButton).click()

//Verify error message is displayed
    await expect(this.page.locator(LoginNegativeLocator.AlertUserNameError)).toBeVisible();
  

//Verify error message text is Your username is invalid!
    const AlertContent = this.page.locator(LoginNegativeLocator.AlertUserNameError)
    await expect (AlertContent).toContainText("Your username is invalid!")
}
}
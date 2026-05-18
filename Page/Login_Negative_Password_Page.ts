

import { expect, Page } from "@playwright/test";
import { Login_Negative_Password_Locator } from "../Locator/Login_NegativePassword_Locator";

export class Login_Negative_Password {
constructor (private page:Page)
{}

async Login_Negative_passwordMethod(UserName_Negative_Pwd_Data:string,Password_Negative_Data:string)
{
  
//Open page

//Type username student into Username field
    await this.page.fill(Login_Negative_Password_Locator.UserName_Negative_pwd_locator,UserName_Negative_Pwd_Data)

//Type password incorrectPassword into Password field
    await this.page.fill(Login_Negative_Password_Locator.Password_Negative_Locator,Password_Negative_Data)

//Push Submit button
await this.page.locator(Login_Negative_Password_Locator.SubButton_Negative_Locator).click()

//Verify error message is displayed
await expect (this.page.locator(Login_Negative_Password_Locator.Alert_Negative_Password)).toBeVisible();

//Verify error message text is Your password is invalid!
const AlertErrorNegativePassword = this.page.locator(Login_Negative_Password_Locator.Alert_Negative_Password)
await expect(AlertErrorNegativePassword).toContainText("Your password is invalid!")

}
}                                                                   
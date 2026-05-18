
import { LoginLocator } from "../Locator/Login_Locator";
import {expect, Page} from "@playwright/test"


export class Login_Page_case1 {
constructor(private page:Page)
{}

async PositiveLoginMethod (UserNameData : string,PasswordData:string)
{
//Open page

//Type username student into Username field
    await this.page.fill(LoginLocator.User,UserNameData)

//Type password Password123 into Password field   
    await this.page.fill(LoginLocator.Pwd,PasswordData)

//Push Submit button
    await this.page.locator(LoginLocator.SubButton).click()

//Verify new page URL contains practicetestautomation.com/logged-in-successfully/
    await expect(this.page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")

//Verify new page contains expected text ('Congratulations' or 'successfully logged in')
    const SuccessPageContent = this.page.locator(LoginLocator.SuccessPageContent)
    await expect (SuccessPageContent).toHaveText("Congratulations student. You successfully logged in!")
// or
    await expect (SuccessPageContent).toContainText("Congratulations")

//Verify button Log out is displayed on the new page
  await expect (this.page.locator(LoginLocator.LogOutButton)).toBeVisible();
}
}
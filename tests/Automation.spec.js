
import{test} from"@playwright/test"
import { Login_Page_case1 } from "../Page/Login_Page"
import { Login_Negative_Page } from "../Page/Login_Negative_UserName_page"
import { UserNameData,PasswordData,Practice_URL } from "../TestData/Login_data"
import { Login_Negative_Password } from "../Page/Login_Negative_Password_Page"
import { AutomationUrl, UserNameNegativeData,PasswordData1 } from "../TestData/Login_Negative_UserName_Data"
import { UserName_Negative_Pwd_Data,Password_Negative_Data,Negative_Pwd_URL_Data } from "../TestData/Login_Negative_Password_Data"
import { Check_Box_Enable } from "../Page/CheckBox_Page"
import { Check_Box_URL } from "../TestData/CheckBox_Data"
import { Dynamic_Drop_Down } from "../Page/Dynamic_DropDown_page"
import { Drop_Down_URL } from "../TestData/Dynamic_dropDown_data"


//  Login Page 
 
test('Test case 1: Positive LogIn test',async({page})=>{
    const PositiveLogin = new Login_Page_case1(page)

await page.goto(Practice_URL)
await PositiveLogin.PositiveLoginMethod(UserNameData,PasswordData)

})

// Login For Negative User Name 
test('Test case 2: Negative username test',async({page})=>{

    const NegativeUnseNmaeLogin = new Login_Negative_Page(page)
     await page.goto(AutomationUrl)
    await NegativeUnseNmaeLogin.LoginNegativeUserNameMethod(UserNameNegativeData,PasswordData)
})

// Login For Negative Password
test ('Test case 3: Negative password test',async({page})=>{

const NegativePasswordLogin = new Login_Negative_Password(page)

await page.goto(Negative_Pwd_URL_Data)
await NegativePasswordLogin.Login_Negative_passwordMethod(UserName_Negative_Pwd_Data,Password_Negative_Data)

})

test ('check box enable',async({page})=>{

    const Click_Check_box = new Check_Box_Enable(page)

    await page.goto(Check_Box_URL)
    await Click_Check_box.CheckBox_Enable_Method()
 
})

test ('Dynamic Drop Down',async({page})=>{

    const drop = new Dynamic_Drop_Down(page)

    await page.goto(Drop_Down_URL)
    await drop.Dynamic_Drop_Down_Method()
 
})
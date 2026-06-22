import { test, expect } from '@playwright/test'
// import { HomePage } from '../pageObjects/HomePage'
// import { RegistrationPage } from '../pageObjects/RegistrationPage'
 import { POManager } from '../pageObjects/POManager'
 import testdata from '../utils/parabank.json'

// test('registration', async ({ page }) => {
//      const poManager=new POManager(page)
//   //  const hompage = new HomePage(page)
//     const homepage=poManager.getHomePage()
//     await homepage.goTo()
//     await homepage.clickOnRegisterLink()

//     const registerpage=poManager.getRegistrationPage()
//   //  const registerpage = new RegistrationPage(page)
//     await registerpage.registerUser('riya',
//         'bind', 'delhi', 'saket', 'delhi', '110001',
//         '11111', '987654321', 'typesc', 'asdf')
//         await registerpage.clickOnRegistrationbutton()
//         await page.waitForTimeout(2000)
// })

testdata.forEach((data)=>
{
test(`registration ${data.username}`,async({page})=>
{
    const poManager=new POManager(page)
    const homepage=poManager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage=poManager.getRegistrationPage()
     await registerpage.registerUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.zipcode,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
        //data.confirmpassword
     )
        await registerpage.clickOnRegistrationbutton()
        await page.waitForTimeout(2000)
})

})


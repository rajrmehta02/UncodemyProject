import { Page, Locator } from '@playwright/test'

export class RegistrationPage {
    private page: Page
    private firstName: Locator
    private lastName: Locator
    private address: Locator
    private city: Locator
    private state: Locator
    private zipcode: Locator
    private phonenumber: Locator
    private ssn: Locator
    private userName: Locator
    private password: Locator
    private confirm: Locator
    private registerbutton: Locator
    
    constructor(page:Page)
    {
          this.page=page
          this.firstName= page.locator("//input[@id='customer.firstName']")
          this.lastName= page.locator("//input[@id='customer.lastName']")
          this.address= page.locator("//input[@id='customer.address.street']")
          this.city= page.locator("//input[@id='customer.address.city']")
          this.state= page.locator("//input[@id='customer.address.state']")
          this.zipcode= page.locator("//input[@id='customer.address.zipCode']")
          this.phonenumber= page.locator("//input[@id='customer.phoneNumber']")
          this.ssn= page.locator("//input[@id='customer.ssn']")
          this.userName= page.locator("//input[@id='customer.username']")
          this.password= page.locator("//input[@id='customer.password']")
          this.confirm= page.locator("//input[@id='repeatedPassword']")
          this.registerbutton=page.locator("//input[@value='Register']")

    }

     async registerUser(
          fname:string,
          lname:string,
          address:string,
          city:string,
          state:string,
          zipcode:string,
          phone:string,
          ssn:string,
          username:string,
          pass:string,   
     ):Promise<void>
     {
          await this.firstName.fill(fname)
          await this.lastName.fill(lname)
          await this.address.fill(address)
          await this.city.fill(city)
          await this.state.fill(state)
          await this.zipcode.fill(phone)
          await this.phonenumber.fill(phone)
          await this.ssn.fill(ssn)
          await this.userName.fill(username)
          await this.password.fill(pass)
          await this.confirm.fill(pass)
     }

     async clickOnRegistrationbutton():Promise<void>
     {
            await this.registerbutton.click()
     }


}
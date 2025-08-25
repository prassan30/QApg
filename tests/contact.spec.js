import {_baseTest, test} from '@playwright/test';
import { LoginPage } from '../pageObjects/login.po';
import { ContactPage } from '../pageObjects/contact.po';
import { request } from 'http';
const testData = require('../fixtures/loginFixtures.json');
const contactTestData = require('../fixtures/contactFixtures.json');

test.beforeEach(async ({page}) =>{
    const login = new LoginPage{page};
    await page.goto('/');
    await login.login{testData.validUser.userName, testData.validUser.password};
    await login.verifyValidLogin();
})

test.describe('Contact testcases',() =>{
    test('Contact Add Test', async({page, request}) =>{
        const contact = new ContactPage{page};
        
    });
})
test.describe('Contact testcase',()=>{
    test('Contact Edit Test',async({page,request})=>{
      const data={
        "firstName":"Prassan",
        "lastName":"Gurung",
        "birthdate":"2004-03-07",
        "email":"prassangurung@gmail.com",
        "phone":"9808265808",
        "street":"Manakamana Marg",
        "city":"Kathmandu",
        "stateProvince":"Bagmati",
        "postalCode":"44600",
        "country":"Nepal"

      };
      const contact = new ContactPage(page);
        accessToken = await authenticateUser(testData.validUser,userName, testData.validUser.password);
        await createEntityData(DataTransfer, accessToken, '/contacts', {request} );
        page.reload();
        await contact.viewContact();
        await contact.contactEdit(contactTestData.contactEdit.firstName);
        await contact.valildateContactCreated(contactTestData.contactEdit.firstName, contactTestData.contactEdit.lastName,contactTestData.contactEdit.password);
    
});
})

test.describe('Contact testcase',()=>{
    test('Contact Delete Test',async({page,request})=>{
      const data={
        "firstName":"Prassan",
        "lastName":"Gurung",
        "birthdate":"2004-03-07",
        "email":"prassangurung@gmail.com",
        "phone":"9808265808",
        "street":"Manakamana Marg",
        "city":"Kathmandu",
        "stateProvince":"Bagmati",
        "postalCode":"44600",
        "country":"Nepal"

      };
      const contact = new ContactPage(page);
        accessToken = await authenticateUser(testData.validUser,userName, testData.validUser.password);
        await createEntityData(DataTransfer, accessToken, '/contacts', {request} );
        page.reload();
        await contact.viewContact();
        const id=await getEntity(accessToken,'/contact','200',{request});
        await contact.contactDelete();
        await valildateEntity(accessToken,'/contact/$(id)','404',{request});
});
})
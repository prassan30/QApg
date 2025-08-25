import {test,expect} from '@playwright/test';

test('login',async({page})=>{
     await page.goto('https://www.pizzahut.co.in/')
});

test('login',async({page})=>{
  await page.goto('https://www.pizzahut.co.in/')
  await page.getByPlaceholder("Email or phone number").fill("9849159092");
  await page.getByPlaceholder("Password").fill("prassan");
  await page.getByText("login in").click()
  await page.waitForTimeout(20000)
});

test('invalid login',async({page})=>{
  await page.goto('https://www.pizzahut.co.in/')
  await page.getByPlaceholder("Email or phone number").fill("oopppp");
  await page.getByPlaceholder("Password").fill("prassan");
  await page.getByText("login in").click()
  await page.waitForTimeout(20000)
});


test('invalid password',async({page})=>{
  await page.goto('https://www.pizzahut.co.in/')
  await page.getByPlaceholder("Email or phone number").fill("oopppp");
  await page.getByPlaceholder("Password").fill("praddfssan");
  await page.getByText("login in").click()
  await page.waitForTimeout(20000)
});



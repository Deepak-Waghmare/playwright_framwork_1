import {test,expect} from "@playwright/test";
import { loginpage } from "../Pages/Loginpage";


test('Login verification test', async ({page})=>{

  const login=new loginpage(page);
  login.gotapp();
  login.login();


})



// npx playwright test tests/logintest.spec.ts --headed
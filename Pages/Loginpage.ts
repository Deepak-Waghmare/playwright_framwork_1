import {Page,Locator} from "@playwright/test";
import { BASSURL,USENAME,PASSWORD } from "../utils/envariable";

export class loginpage{

    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;

    constructor(page:Page){

        this.page=page;
        this.username=page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
        this.password=page.getByRole('textbox', { name: 'Password' });
        this.loginbutton=page.getByRole('button', { name: 'Login' });

    }

    async gotapp(){
        await this.page.goto(BASSURL);

    }

    async login(){
        this.username.fill(USENAME);
        this.password.fill(PASSWORD);
        this.loginbutton.click();
    }

}

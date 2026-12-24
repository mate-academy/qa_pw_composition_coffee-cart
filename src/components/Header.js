import { BaseComponent } from "./BaseComponent";
import { test } from '@playwright/test';

export class Header extends BaseComponent{
 constructor(page) {
   super(page);
   this.cartLink = page.getByLabel('Cart page');
 }

   async step(title, body) {
    return await test.step(title, body);
  }

   async clickCartLink() {
    await this.step(`Click 'Cart' link`, async () => {
      await this.cartLink.click();
    });
  }
}

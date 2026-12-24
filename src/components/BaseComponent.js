import { test } from '@playwright/test';

export class BaseComponent {
 constructor(page) {
   this.page = page;
 }

 async step(title, body) {
    return await test.step(title, body);
  }
}
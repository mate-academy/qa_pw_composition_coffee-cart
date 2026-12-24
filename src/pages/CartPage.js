import { Header } from '../components/Header';
import { BasePage } from './BasePage';
import { TotalCount } from '../components/TotalCount';
import { CartList } from '../components/CartList';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.header = new Header(page);
    this.totalCount = new TotalCount(page);
    this.cartList = new CartList(page);
    this._url = '/cart';
  }
}

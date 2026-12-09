import { expect, type Page } from '@playwright/test';
import { Homepage } from './Homepage';

export class Card extends Homepage {
    readonly card;
    readonly cardBody;
    readonly cardImage;
    readonly cardTitle;
    readonly cardText;
    readonly cardPrice;
    readonly cardFooter;
    readonly addToBasketButton;
    constructor(page: Page) {
        super(page);
        this.card = this.page.locator('.card').first();
        this.cardBody = this.card.locator('.card-body');
        this.cardImage = this.card.locator('.card-img-top');
        this.cardTitle = this.cardBody.locator('.card-title');
        this.cardText = this.cardBody.locator('.card-text');
        this.cardPrice = this.cardBody.locator('.card-text');
        this.cardFooter = this.card.locator('.card-footer');
        this.addToBasketButton = this.cardFooter.locator('.btn');
    }
    async verifyCardToBeVisible() {
        await expect(this.card).toBeVisible();
    }
    async verifyCardImageToBeVisible() {
        await expect(this.cardImage).toBeVisible();
    }
    async verifyCardTitleToBeVisible() {
        await expect(this.cardTitle).toBeVisible();
    }
    async verifyCardTextToBeVisible() {
        await expect(this.cardText).toBeVisible();
    }
    async verifyCardPriceToBeVisible() {
        await expect(this.cardPrice).toBeVisible();
    }
    async verifyAddToBasketButtonToBeVisible() {
        await expect(this.addToBasketButton).toBeVisible();
    }

}
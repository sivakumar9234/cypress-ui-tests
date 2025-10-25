// cypress/Test/ShoppingPage.js

class ShoppingPage {
    // --- Selectors ---

    // Navigation
    get apparelAndAccessoriesMenu() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[2]/a');}
    get shoesLink() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[2]/div/ul[1]/li[1]/a');}
    get makeupMenu() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[3]/a');}
    get cheeksLink() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[3]/div/ul[1]/li[1]/a');}
    get skincareMenu() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[4]/a');}
    get faceLink() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[4]/div/ul[1]/li[2]/a');}
    get fragranceMenu() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[5]/a');}
    get womenLink() { return cy.xpath('//*[@id="categorymenu"]/nav/ul/li[5]/div/ul[1]/li[2]/a');}

    // Product Headers
    get pageHeader() { return cy.get('.maintext'); }

    // Product Specific Selectors (Shoes)
    get highWedgeHeelProduct() { return cy.xpath('//a[@title="New Ladies High Wedge Heel Toe Thong Diamante Flip Flop Sandals"]');}
    get shoesSizeDropdown() { return cy.xpath('//*[@value="749"]'); } // Assumed ID for Size dropdown
    get quantityInput() { return cy.xpath('//input[@class="form-control short"]'); }
    get addToCartButton() { return cy.xpath('//i[@class="fa fa-cart-plus fa-fw"]'); }
    get productThumbnails() { return cy.xpath('.productpage'); }
    
    // Product Specific Selectors (Fragrance)
    get bvlGariAquaImage() { return cy.xpath('//a[@title="Bvlgari Aqua"]'); }
    get giftWrapCheckbox() { return cy.xpath('//input[@value="yes"]'); } // Assumed ID for Yes checkbox

    // --- Verification Methods ---

    verifyProductCategoryPage(categoryName) {
        this.pageHeader.should('be.visible').and('contain.text', categoryName);
    }

    verifyNumberOfImages(count = 4) {
        this.productThumbnails.should('be.visible').and('have.length.at.least', count);
    }

    // --- Action Methods ---

    // 1. Shoes Flow
    navigateToShoes() {
        this.apparelAndAccessoriesMenu.trigger('mouseover');
        this.shoesLink.click({force:true});
    }

    addHighWedgeHeelToCart(qty) {
        this.highWedgeHeelProduct.click();
        
        // Select Size 5UK
        //this.shoesSizeDropdown.select('5UK');
        this.shoesSizeDropdown.click();
        
        // Enter Quanti
        this.quantityInput.clear().type(qty);
        this.addToCartButton.click();
    }

    // 2. Makeup/Cheeks Flow
    navigateToCheeks() {
        this.makeupMenu.trigger('mouseover');
        this.cheeksLink.click({force:true});
    }

    addBenefitBellaBambaToCart(qty) {
        // Clicks the product by name on the Cheeks page
        cy.xpath('//a[@title="Benefit Bella Bamba"]').click(); 
        this.quantityInput.clear().type(qty);
        this.addToCartButton.click();
    }

    // 3. Skincare/Face Flow
    navigateToFace() {
        this.skincareMenu.trigger('mouseover');
        this.faceLink.click({force:true});
    }

    addJasminNoirToCart(qty) {
        // Clicks the product by name on the Face page
        cy.xpath('//a[@title="Jasmin Noir Body Lotion 6.8 fl oz"]').click(); 
        this.quantityInput.clear().type(qty);
        this.addToCartButton.click();
    }

    // 4. Fragrance/Women Flow
    navigateToWomenFragrance() {
        this.fragranceMenu.trigger('mouseover');
        this.womenLink.click({force:true});
    }

    addBvlGariAquaToCart(qty) {
        // Clicks the product by name on the Women Fragrance page
        this.bvlGariAquaImage.click(); 
        
        // Click 'Yes' checkbox for Gift Wrap (Assumed checkbox ID from inspection)
        this.giftWrapCheckbox.check();
        
        this.quantityInput.clear().type(qty);
        this.addToCartButton.click();
    }
}

export default new ShoppingPage();
// cypress/Test/RegisterPage.js

class RegisterPage {

    // --- Selectors ---
    
    // Header/Navigation Selectors
    get loginOrRegisterLink() { return '#customer_menu_top > li > a'; }
    
    // New Customer Section Selectors
    get newCustomerHeading() { return '.col-md-6.pull-right > h2'; }//I am a new customer.
    get continueButton() { return '.col-md-6.pull-right > a'; } // Continue button in New Customer section
    
    // Create Account Page Selectors (Individual Fields)
    get firstNameField() { return '#AccountFrm_firstname'; }
    get lastNameField() { return '#AccountFrm_lastname'; }
    get emailField() { return '#AccountFrm_email'; }
    get telephoneField() { return '#AccountFrm_telephone'; }
    get faxField() { return '#AccountFrm_fax'; }
    
    // Address Details Selectors
    get address1Field() { return '#AccountFrm_address_1'; }
    get cityField() { return '#AccountFrm_city'; }
    get zipCodeField() { return '#AccountFrm_postcode'; }
    get countryDropdown() { return '#AccountFrm_country_id'; }
    get stateDropdown() { return '#AccountFrm_zone_id'; }
    
    // Login Details Selectors
    get loginNameField() { return '#AccountFrm_loginname'; }
    get passwordField() { return '#AccountFrm_password'; }
    get confirmPasswordField() { return '#AccountFrm_confirm'; }
    
    // Final Steps Selectors
    get privacyPolicyCheckbox() { return '#AccountFrm_newsletter1'; } // Assuming '1' is 'Yes'
    get agreePrivacyPolicy() { return '#AccountFrm_agree'; } // Checkbox to agree to policy
    get submitButton() { return '.col-md-6 > .btn'; } // Final submit button

    // --- Actions/Methods ---

    // 1. Navigation
    clickLoginOrRegister() {
        // This clicks the link that takes you to the login/register page
        cy.get(this.loginOrRegisterLink).click();
    }

    // 2. Verification Steps (based on your test file)
    verifyNewCustomerSection() {
        cy.xpath("//h2[text()='I am a new customer.']");
    }
    
    clickNewCustomerContinue() {
        cy.xpath("//button[@title='Continue']").click();
    }

    verifyCreateAccountPage() {
        cy.url().should('include', 'account/create');
    }

    verifyYourAddressSection() {
        // You might need a more specific selector here for the 'Your Address' heading/section
        cy.log('Verified Your Address Section (Placeholder Check)');
    }

    verifyLoginDetailsSection() {
        // You might need a more specific selector here for the 'Login Details' heading/section
        cy.log('Verified Login Details Section (Placeholder Check)');
    }

    // 3. Data Filling Steps
    fillPersonalDetails(firstName, lastName, email, telephone, fax) {
        cy.get(this.firstNameField).type(firstName);
        cy.get(this.lastNameField).type(lastName);
        cy.get(this.emailField).type(email); 
        cy.get(this.telephoneField).type(telephone);
        cy.get(this.faxField).type(fax);
    }

    fillAddressDetails(address1, city, zipCode, countryName, stateName) {
        cy.get(this.address1Field).type(address1);
        cy.get(this.cityField).type(city);
        cy.get(this.zipCodeField).type(zipCode);
        
        // Use .select() for dropdowns
        cy.get(this.countryDropdown).select(countryName);
        cy.get(this.stateDropdown).select(stateName);
    }

    fillLoginDetails(loginName, password) {
        cy.get(this.loginNameField).type(loginName); 
        cy.get(this.passwordField).type(password);
        cy.get(this.confirmPasswordField).type(password); // Type password again for confirmation
    }

    // 4. Finalization
    completeFinalSteps() {
        // Check the agreement checkbox
        cy.get(this.agreePrivacyPolicy).check(); 
        
        // Click the final submit button
        cy.xpath("//button[@title='Continue']").click({force:true});
    }
}

// Export a single instance of the Page Object
export default new RegisterPage();
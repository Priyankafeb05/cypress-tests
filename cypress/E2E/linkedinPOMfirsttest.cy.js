import LinkedInLoginPage from '../support/PageObjects/LinkedInLoginPage'

//cypress\support\PageObjects\LinkedInLoginPage.js

describe('LinkedIn Login Test', () => {
    
  
    it('should log in successfully', () => {
        
        LinkedInLoginPage.visit();
        LinkedInLoginPage.Click();
        LinkedInLoginPage.enterUsername('T3M3K6@gmail.com');
        LinkedInLoginPage.enterPassword('test123@86');
        LinkedInLoginPage.clickSignIn();

});

});


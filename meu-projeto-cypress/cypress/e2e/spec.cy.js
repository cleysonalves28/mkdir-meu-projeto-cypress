describe('meu primeiro teste', () => {
  it('visita um site e verifica o título', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.title().should('eq', 'Swag Labs');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Verifica se a URL contém '/inventory.html' após o login
    cy.url().should('include', '/inventory.html');

    // clicar no primeiro produto da lista
    //cy.get('.inventory_item').first().find('button').click();
    cy.get('#add-to-cart-sauce-labs-backpack').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
    cy.get('.shopping_cart_link').click();

    // Expecionar pagina de carrinho
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('contain', 'Your Cart');
    cy.get('.cart_quantity').should('have.text', '1');
    cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Backpack');

    // prosseguir para o checkout
    cy.get('#checkout').click();
    // Expecionar pagina de checkout step one
    cy.url().should('include', '/checkout-step-one.html');

    //preencher informações do checkout
    cy.get('#first-name').type('Cleyson');
    cy.get('#last-name').type('Nascimento');
    cy.get('#postal-code').type('12345');
    cy.get('#continue').click();

    // Expecionar pagina de checkout step two
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.title').should('contain', 'Checkout: Overview');
    cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Backpack');
    cy.get('.cart_quantity').should('have.text', '1');
    cy.get('.inventory_item_price').should('have.text', '$29.99');

    // finalizar compra
    cy.get('#finish').click();

    // Expecionar pagina de checkout complete
    cy.url().should('include', '/checkout-complete.html');
    cy.get('.title').should('contain', 'Checkout: Complete');
    cy.contains('Thank you for your order').should('be.visible');


    // cy.url().should('include', '/checkout-complete.html');
    // cy.get('.title').should('contain', 'Checkout: Complete!');
    // cy.get('.complete-text', { timeout: 10000 }).should('contain', 'Thank you for your order');

    // //cy.get('.complete-text').should('contain', 'Thank you for your order');


  })
})
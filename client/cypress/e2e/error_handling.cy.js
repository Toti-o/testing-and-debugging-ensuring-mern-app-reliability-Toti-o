// client/cypress/e2e/error_handling.cy.js
describe('Error Handling and Edge Cases', () => {
  it('should display error for invalid login', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('wrong@example.com');
    cy.get('input[name="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();

    cy.contains('Invalid email or password').should('be.visible');
  });

  it('should handle network errors gracefully', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 500,
      body: { error: 'Server error' }
    });

    cy.visit('/login');
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();

    cy.contains('Something went wrong').should('be.visible');
  });

  it('should validate form inputs', () => {
    cy.visit('/register');
    
    // Test invalid email
    cy.get('input[name="email"]').type('invalid-email');
    cy.get('input[name="password"]').click(); // Trigger validation
    cy.contains('Invalid email format').should('be.visible');

    // Test password mismatch
    cy.get('input[name="password"]').type('password123');
    cy.get('input[name="confirmPassword"]').type('different');
    cy.contains('Passwords do not match').should('be.visible');
  });
});
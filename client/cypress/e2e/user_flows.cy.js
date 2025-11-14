// client/cypress/e2e/user_flows.cy.js
describe('User Registration and Login Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should complete user registration flow', () => {
    // Navigate to registration
    cy.get('a[href="/register"]').click();
    cy.url().should('include', '/register');

    // Fill registration form
    cy.get('input[name="name"]').type('Test User');
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Password123');
    cy.get('input[name="confirmPassword"]').type('Password123');

    // Submit form
    cy.get('button[type="submit"]').click();

    // Should redirect to dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome, Test User').should('be.visible');
  });

  it('should handle login and navigation', () => {
    // Login
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Password123');
    cy.get('button[type="submit"]').click();

    // Navigate to profile
    cy.get('nav').contains('Profile').click();
    cy.url().should('include', '/profile');

    // Update profile
    cy.get('input[name="name"]').clear().type('Updated Name');
    cy.contains('Save Changes').click();
    cy.contains('Profile updated successfully').should('be.visible');
  });

  it('should handle CRUD operations for items', () => {
    // Login first
    cy.login('test@example.com', 'Password123');

    // Create item
    cy.visit('/items');
    cy.contains('Add New Item').click();
    cy.get('input[name="title"]').type('Test Item');
    cy.get('textarea[name="description"]').type('Test Description');
    cy.contains('Create Item').click();

    // Verify item created
    cy.contains('Test Item').should('be.visible');

    // Edit item
    cy.contains('Test Item').parent().find('button').contains('Edit').click();
    cy.get('input[name="title"]').clear().type('Updated Item');
    cy.contains('Save Changes').click();
    cy.contains('Updated Item').should('be.visible');

    // Delete item
    cy.contains('Updated Item').parent().find('button').contains('Delete').click();
    cy.contains('Updated Item').should('not.exist');
  });
});
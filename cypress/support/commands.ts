/// <reference types="cypress" />

// Custom commands for accessibility testing
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to inject axe-core for accessibility testing
       */
      injectAxe(): Chainable<void>;
      
      /**
       * Custom command to run accessibility checks
       */
      checkA11y(context?: any, options?: any): Chainable<void>;
      
      /**
       * Custom command for keyboard navigation testing
       */
      tab(): Chainable<JQuery<HTMLElement>>;
      
      /**
       * Custom command to test theme switching
       */
      switchTheme(themeName: string): Chainable<void>;
      
      /**
       * Custom command to add product to cart
       */
      addToCart(productIndex?: number): Chainable<void>;
      
      /**
       * Custom command to clear all localStorage data
       */
      clearAppStorage(): Chainable<void>;
    }
  }
}

// Inject axe-core for accessibility testing
Cypress.Commands.add('injectAxe', () => {
  cy.window({ log: false }).then((win) => {
    const script = win.document.createElement('script');
    script.src = 'https://unpkg.com/axe-core@4.7.0/axe.min.js';
    win.document.head.appendChild(script);
  });
});

// Run accessibility checks
Cypress.Commands.add('checkA11y', (context, options) => {
  cy.window({ log: false }).then((win) => {
    if (win.axe) {
      return win.axe.run(context || win.document, options || {});
    }
    throw new Error('axe-core not loaded');
  }).then((results) => {
    if (results.violations.length > 0) {
      const violationMessages = results.violations.map(violation => 
        `${violation.id}: ${violation.description}\n` +
        violation.nodes.map(node => `  - ${node.target.join(', ')}: ${node.failureSummary}`).join('\n')
      ).join('\n\n');
      
      throw new Error(`Accessibility violations found:\n\n${violationMessages}`);
    }
  });
});

// Keyboard navigation helper
Cypress.Commands.add('tab', { prevSubject: 'optional' }, (subject) => {
  const focusable = subject || cy.get('body');
  return focusable.trigger('keydown', { key: 'Tab' });
});

// Theme switching helper
Cypress.Commands.add('switchTheme', (themeName: string) => {
  cy.get('[data-testid="theme-switcher"]').click();
  cy.get(`[data-testid="theme-option-${themeName}"]`).click();
  cy.get('body').should('have.attr', 'data-theme', themeName);
});

// Add to cart helper
Cypress.Commands.add('addToCart', (productIndex = 0) => {
  cy.get('[data-testid="product-card"]').eq(productIndex).trigger('mouseover');
  cy.get('[data-testid="buy-now-button"]').eq(productIndex).click();
  cy.get('[data-testid="notification"]').should('contain', 'added to cart');
});

// Clear app storage
Cypress.Commands.add('clearAppStorage', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('thrift-store-theme');
    win.localStorage.removeItem('thrift-store-cart');
    win.localStorage.removeItem('thrift-store-user');
    win.localStorage.removeItem('thrift-store-chat-history');
  });
});

// Prevent Cypress from failing on uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore specific errors that might occur during testing
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false;
  }
  if (err.message.includes('Non-Error promise rejection captured')) {
    return false;
  }
  return true;
});
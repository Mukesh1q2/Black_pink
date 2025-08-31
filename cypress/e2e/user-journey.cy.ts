describe('Complete User Journey', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.injectAxe(); // For accessibility testing
  });

  it('should complete full shopping journey', () => {
    // 1. User lands on homepage
    cy.get('[data-testid="hero-section"]').should('be.visible');
    cy.get('[data-testid="animated-logo"]').should('be.visible');
    
    // 2. User browses featured products
    cy.get('[data-testid="featured-showcase"]').should('be.visible');
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0);
    
    // 3. User hovers over a product to see details
    cy.get('[data-testid="product-card"]').first().trigger('mouseover');
    cy.get('[data-testid="buy-now-button"]').should('be.visible');
    cy.get('[data-testid="wishlist-button"]').should('be.visible');
    
    // 4. User adds product to wishlist
    cy.get('[data-testid="wishlist-button"]').first().click();
    cy.get('[data-testid="notification"]').should('contain', 'added to wishlist');
    
    // 5. User adds product to cart
    cy.get('[data-testid="buy-now-button"]').first().click();
    cy.get('[data-testid="notification"]').should('contain', 'added to cart');
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    
    // 6. User opens cart
    cy.get('[data-testid="cart-button"]').click();
    cy.get('[data-testid="cart-modal"]').should('be.visible');
    cy.get('[data-testid="cart-item"]').should('have.length', 1);
    
    // 7. User updates quantity in cart
    cy.get('[data-testid="quantity-input"]').clear().type('2');
    cy.get('[data-testid="cart-total"]').should('not.contain', '$0.00');
    
    // 8. User closes cart and continues shopping
    cy.get('[data-testid="close-cart"]').click();
    cy.get('[data-testid="cart-modal"]').should('not.exist');
  });

  it('should handle theme switching', () => {
    // 1. Open theme switcher
    cy.get('[data-testid="theme-switcher"]').click();
    cy.get('[data-testid="theme-options"]').should('be.visible');
    
    // 2. Switch to Blush Pink theme
    cy.get('[data-testid="theme-option-blush-pink"]').click();
    
    // 3. Verify theme change
    cy.get('body').should('have.attr', 'data-theme', 'blush-pink');
    cy.get('[data-testid="theme-switcher"]').should('contain', 'Blush Pink');
    
    // 4. Verify theme persistence after page reload
    cy.reload();
    cy.get('body').should('have.attr', 'data-theme', 'blush-pink');
  });

  it('should interact with Nyra chatbot', () => {
    // 1. Open chatbot
    cy.get('[data-testid="chatbot-avatar"]').click();
    cy.get('[data-testid="chat-window"]').should('be.visible');
    
    // 2. Send a message
    cy.get('[data-testid="chat-input"]').type('Hello, I need help finding a dress');
    cy.get('[data-testid="send-message"]').click();
    
    // 3. Verify message appears
    cy.get('[data-testid="chat-message"]').should('contain', 'Hello, I need help finding a dress');
    
    // 4. Wait for bot response
    cy.get('[data-testid="typing-indicator"]').should('be.visible');
    cy.get('[data-testid="chat-message"]').should('have.length.greaterThan', 1);
    
    // 5. Close chat
    cy.get('[data-testid="close-chat"]').click();
    cy.get('[data-testid="chat-window"]').should('not.exist');
  });

  it('should display Instagram feed', () => {
    // 1. Scroll to Instagram section
    cy.get('[data-testid="instagram-feed"]').scrollIntoView();
    
    // 2. Verify Instagram posts load
    cy.get('[data-testid="instagram-post"]').should('have.length.greaterThan', 0);
    
    // 3. Click on Instagram post
    cy.get('[data-testid="instagram-post"]').first().click();
    
    // 4. Verify external link opens (in new tab)
    cy.get('[data-testid="instagram-post"]').first()
      .should('have.attr', 'target', '_blank');
  });

  it('should handle mobile responsive design', () => {
    // 1. Test mobile viewport
    cy.viewport('iphone-x');
    
    // 2. Verify mobile menu
    cy.get('[data-testid="mobile-menu-button"]').should('be.visible');
    cy.get('[data-testid="desktop-navigation"]').should('not.be.visible');
    
    // 3. Open mobile menu
    cy.get('[data-testid="mobile-menu-button"]').click();
    cy.get('[data-testid="mobile-menu"]').should('be.visible');
    
    // 4. Test touch interactions on product carousel
    cy.get('[data-testid="product-carousel"]').should('be.visible');
    cy.get('[data-testid="product-carousel"]')
      .trigger('touchstart', { touches: [{ clientX: 300, clientY: 300 }] })
      .trigger('touchmove', { touches: [{ clientX: 100, clientY: 300 }] })
      .trigger('touchend');
    
    // 5. Verify swipe navigation worked
    cy.get('[data-testid="carousel-indicator"]').should('have.class', 'active');
  });

  it('should pass accessibility checks', () => {
    // Run accessibility checks on main page
    cy.checkA11y();
    
    // Test keyboard navigation
    cy.get('body').tab();
    cy.focused().should('have.attr', 'data-testid', 'theme-switcher');
    
    cy.tab();
    cy.focused().should('have.attr', 'data-testid', 'cart-button');
    
    // Test skip links
    cy.get('[data-testid="skip-to-main"]').focus().click();
    cy.focused().should('have.attr', 'data-testid', 'main-content');
    
    // Test ARIA labels and roles
    cy.get('[data-testid="product-card"]').should('have.attr', 'role', 'article');
    cy.get('[data-testid="buy-now-button"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="wishlist-button"]').should('have.attr', 'aria-label');
    
    // Test color contrast (this would be handled by axe-core)
    cy.checkA11y(null, {
      rules: {
        'color-contrast': { enabled: true }
      }
    });
  });

  it('should handle error states gracefully', () => {
    // 1. Simulate network error for Instagram feed
    cy.intercept('GET', '**/instagram/**', { forceNetworkError: true });
    cy.reload();
    
    // 2. Verify error handling
    cy.get('[data-testid="instagram-error"]').should('be.visible');
    cy.get('[data-testid="instagram-retry"]').should('be.visible');
    
    // 3. Test retry functionality
    cy.intercept('GET', '**/instagram/**', { fixture: 'instagram-posts.json' });
    cy.get('[data-testid="instagram-retry"]').click();
    cy.get('[data-testid="instagram-post"]').should('be.visible');
  });

  it('should persist user preferences', () => {
    // 1. Add items to cart and wishlist
    cy.get('[data-testid="product-card"]').first().trigger('mouseover');
    cy.get('[data-testid="wishlist-button"]').first().click();
    cy.get('[data-testid="buy-now-button"]').first().click();
    
    // 2. Change theme
    cy.get('[data-testid="theme-switcher"]').click();
    cy.get('[data-testid="theme-option-velvet-noir"]').click();
    
    // 3. Reload page and verify persistence
    cy.reload();
    cy.get('body').should('have.attr', 'data-theme', 'velvet-noir');
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    
    // 4. Check localStorage
    cy.window().its('localStorage').invoke('getItem', 'thrift-store-theme')
      .should('equal', 'velvet-noir');
    cy.window().its('localStorage').invoke('getItem', 'thrift-store-cart')
      .should('exist');
  });
});
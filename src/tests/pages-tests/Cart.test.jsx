import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, test, expect, vi } from 'vitest';
import Cart from '../../pages/Cart';

describe('Cart Page', () => {
    const mockCartItems = [
        {
            id: 1,
            title: 'Test Products',
            price: 10,
            quantity: 2,
            image: 'test.jpg'
        }
    ];

    test('shows empty cart message when no items', () => {
        render(
            <BrowserRouter>
                <Cart 
                    cartItems={[]} 
                    removeFromCart={() => {}} 
                    updateQuantity={() => {}} 
                />
            </BrowserRouter>
        );
        
        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });

test('displays cart items when present', () => {
    render(
        <BrowserRouter>
            <Cart 
                cartItems={mockCartItems} 
                removeFromCart={() => {}} 
                updateQuantity={() => {}} 
            />
        </BrowserRouter>
    );
    
    expect(screen.getByText('Test Products')).toBeInTheDocument();
    expect(screen.getByText('$10')).toBeInTheDocument();
    
    const quantitySpan = screen.getByText(/quantity: 2/i);
    expect(quantitySpan).toBeInTheDocument();
});

    test('calculates total correctly', () => {
        render(
            <BrowserRouter>
                <Cart 
                    cartItems={mockCartItems} 
                    removeFromCart={() => {}} 
                    updateQuantity={() => {}} 
                />
            </BrowserRouter>
        );
        
        expect(screen.getByText(/total: \$20.00/i)).toBeInTheDocument();
    });

    test('calls removeFromCart when remove button clicked', async () => {
        const user = userEvent.setup();
        const mockRemove = vi.fn();
        
        render(
            <BrowserRouter>
                <Cart 
                    cartItems={mockCartItems} 
                    removeFromCart={mockRemove} 
                    updateQuantity={() => {}} 
                />
            </BrowserRouter>
        );
        
        const removeButton = screen.getByRole('button', { name: /remove/i });
        await user.click(removeButton);
        
        expect(mockRemove).toHaveBeenCalledWith(1);
    });

    test('calls updateQuantity when + button clicked', async () => {
        const user = userEvent.setup();
        const mockUpdate = vi.fn();
        
        render(
            <BrowserRouter>
                <Cart 
                    cartItems={mockCartItems} 
                    removeFromCart={() => {}} 
                    updateQuantity={mockUpdate} 
                />
            </BrowserRouter>
        );
        
        const increaseButton = screen.getByRole('button', { name: '+' });
        await user.click(increaseButton);
        
        expect(mockUpdate).toHaveBeenCalledWith(1, 3);
    });
});
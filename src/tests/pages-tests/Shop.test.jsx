import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import Shop from '../../pages/Shop';

describe('Shop Page', () => {
    beforeEach(() => {
        // Mock fetch before each test
        global.fetch = vi.fn();
    });

    test('shows loading initially', () => {
        // Make fetch return a promise that never resolves to keep loading state
        global.fetch.mockReturnValue(new Promise(() => {}));
        
        render(<Shop addToCart={() => {}} />);
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    test('displays products after fetch', async () => {
        const mockProducts = [
            { id: 1, title: 'Test Product', price: 10, image: 'test.jpg' },
            { id: 2, title: 'Another Product', price: 20, image: 'test2.jpg' }
        ];

        global.fetch.mockResolvedValueOnce({
            json: async () => mockProducts,
            ok: true
        });

        render(<Shop addToCart={() => {}} />);

        await waitFor(() => {
            expect(screen.getByText('Test Product...')).toBeInTheDocument();
            expect(screen.getByText('Another Product...')).toBeInTheDocument();
        });
    });

    test('calls addToCart when button is clicked', async () => {
        const user = userEvent.setup();
        const mockAddToCart = vi.fn();
        const mockProducts = [
            { id: 1, title: 'Test Product', price: 10, image: 'test.jpg' }
        ];

        global.fetch.mockResolvedValueOnce({
            json: async () => mockProducts,
            ok: true
        });

        render(<Shop addToCart={mockAddToCart} />);

        await waitFor(() => {
            expect(screen.getByText('Test Product...')).toBeInTheDocument();
        });

        const addButton = screen.getAllByRole('button', { name: /add to cart/i })[0];
        await user.click(addButton);

        expect(mockAddToCart).toHaveBeenCalledTimes(1);
        expect(mockAddToCart).toHaveBeenCalledWith(mockProducts[0]);
    });
});

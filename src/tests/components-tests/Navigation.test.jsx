import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, test, expect } from 'vitest';
import Navigation from '../../components/Navigation';

describe('Testing Navigation Component', () => {
    test('renders all navigation links', () => {
        render(
            <BrowserRouter>
                <Navigation cartCount={0} />
            </BrowserRouter>
        );
        
        const links = screen.getAllByRole('link');
        expect(links.length).toBe(3);
    });

    test('display correct cart count', () => {
        render(
            <BrowserRouter>
                <Navigation cartCount={5} />
            </BrowserRouter>
        );
        
        const cartCount = screen.getByText('5');
        expect(cartCount).toBeInTheDocument();
    });
});
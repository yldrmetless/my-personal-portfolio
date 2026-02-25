import React from 'react';
import { render } from '@testing-library/react';
import Home from '@/app/page';

describe('Home Page', () => {
    it('renders the root page successfully', () => {
        const { container } = render(<Home />);

        // Verify the component mounted to the DOM correctly
        expect(container).toBeInTheDocument();
    });
});

import { format } from 'date-fns';
import React from 'react';

const Header = () => {
    return (
        <div>
            <p>{format(new Date(), "d.MM.yyyy") }</p>
        </div>
    );
};

export default Header;
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import '../styles/FilterSidebar.css';

const FilterGroup = ({ title, options, type = 'checkbox' }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="filter-group">
            <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
                <h4>{title}</h4>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
            {isOpen && (
                <div className="filter-options">
                    {options.map((option, index) => (
                        <label key={index} className="filter-option">
                            <input type={type} name={title} />
                            <span className="checkmark"></span>
                            {option}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

const FilterSidebar = () => {
    return (
        <aside className="filter-sidebar">
            <h3 className="sidebar-title">Filters</h3>

            <FilterGroup
                title="Category"
                options={['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bridal', 'Watches']}
            />

            <FilterGroup
                title="Material"
                options={['Gold', 'White Gold', 'Rose Gold', 'Platinum', 'Silver']}
            />

            <FilterGroup
                title="Gemstone"
                options={['Diamond', 'Sapphire', 'Emerald', 'Ruby', 'Pearl']}
            />

            <FilterGroup
                title="Price Range"
                options={['Under $500', '$500 - $1,000', '$1,000 - $5,000', '$5,000+']}
                type="radio"
            />
        </aside>
    );
};

export default FilterSidebar;

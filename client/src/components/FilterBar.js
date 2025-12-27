// Filter bar component for filtering and sorting tasks
import React from 'react';
import '../styles/FilterBar.css';

const FilterBar = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="status">Status:</label>
        <select
          id="status"
          name="status"
          value={filters.status || ''}
          onChange={handleChange}
        >
          <option value="">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority">Priority:</label>
        <select
          id="priority"
          name="priority"
          value={filters.priority || ''}
          onChange={handleChange}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Sort By:</label>
        <select
          id="sort"
          name="sort"
          value={filters.sort || ''}
          onChange={handleChange}
        >
          <option value="">Latest First</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
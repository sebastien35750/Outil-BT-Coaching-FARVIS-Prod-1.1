import React from 'react';

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

const FormSelect: React.FC<FormSelectProps> = ({ label, id, options, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-gray-800 block mb-1">{label}</label>
      <select
        id={id}
        {...props}
        className="form-select mt-1 block w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-500 focus:ring-opacity-50 transition duration-150 ease-in-out"
        data-required={props.required}
      >
        <option value="">Choisir...</option>
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
};

export default FormSelect;
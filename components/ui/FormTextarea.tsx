import React from 'react';

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const FormTextarea: React.FC<FormTextareaProps> = ({ label, id, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-gray-800 block mb-1">{label}</label>
      <textarea
        id={id}
        {...props}
        className="form-textarea mt-1 block w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-orange-500 focus:ring focus:ring-orange-500 focus:ring-opacity-50 transition duration-150 ease-in-out"
        data-required={props.required}
      />
    </div>
  );
};

export default FormTextarea;
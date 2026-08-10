import React from "react";

export const Field = ({
  icon,
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  className,
  required,
  list,
}) => (
  <div>
    <label className="font-heading text-brand-lime text-sm flex items-center gap-1 mb-1">
      {icon}
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required || false}
      className="flex h-10 w-full px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-brand-forest border-2 border-brand-lime/30 text-brand-cream rounded-xl focus:border-brand-yellow"
    />
  </div>
);

"use client";

import React, { useState } from "react";
import { Input, InputProps } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";

interface FormInputProps extends Omit<InputProps, "onChange"> {
  id?: string;
  name: string;
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  isRequired = false,
  variant = "bordered",
  labelPlacement = "outside",
  className = "",
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = type === "password";

  const toggleVisibility = () => setIsPasswordVisible((prev) => !prev);

  return (
    <div className={`w-full ${className}`}>
      <Input
        id={id || name}
        name={name}
        value={value}
        onChange={onChange}
        isRequired={isRequired}
        type={isPasswordField && !isPasswordVisible ? "password" : "text"}
        variant={variant}
        placeholder={placeholder}
        label={label}
        labelPlacement={labelPlacement}
        classNames={{
          inputWrapper:
            "input-control w-full rounded-xl border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary bg-white",
          label: "text-sm font-medium text-gray-700",
          input: "text-base text-gray-800 placeholder:text-gray-400",
        }}
        endContent={
          isPasswordField && (
            <button
              type="button"
              onClick={toggleVisibility}
              className="focus:outline-none"
              aria-label={
                isPasswordVisible ? "Masquer le mot de passe" : "Afficher le mot de passe"
              }
            >
              {isPasswordVisible ? (
                <EyeOff className="h-5 w-5 text-gray-500" />
              ) : (
                <Eye className="h-5 w-5 text-gray-500" />
              )}
            </button>
          )
        }
        {...props}
      />
    </div>
  );
};

export default FormInput;

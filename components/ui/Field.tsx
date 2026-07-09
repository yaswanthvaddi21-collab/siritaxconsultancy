import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-foreground-subtle transition-colors duration-200 focus:border-royal-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-royal-500/40 disabled:opacity-50";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Label + control + error wrapper shared by all form fields. */
export function FieldWrapper({
  label,
  htmlFor,
  required,
  error,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="ml-0.5 text-royal-300">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  wrapperClassName?: string;
}

export function InputField({
  label,
  id,
  error,
  required,
  wrapperClassName,
  className,
  ...props
}: InputFieldProps) {
  return (
    <FieldWrapper
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      className={wrapperClassName}
    >
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldBase, className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
  wrapperClassName?: string;
}

export function TextareaField({
  label,
  id,
  error,
  required,
  wrapperClassName,
  className,
  ...props
}: TextareaFieldProps) {
  return (
    <FieldWrapper
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      className={wrapperClassName}
    >
      <textarea
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldBase, "min-h-32 resize-y", className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  error?: string;
  wrapperClassName?: string;
  children: ReactNode;
}

export function SelectField({
  label,
  id,
  error,
  required,
  wrapperClassName,
  className,
  children,
  ...props
}: SelectFieldProps) {
  return (
    <FieldWrapper
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      className={wrapperClassName}
    >
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldBase, "appearance-none bg-[right_1rem_center] pr-10", className)}
        {...props}
      >
        {children}
      </select>
    </FieldWrapper>
  );
}

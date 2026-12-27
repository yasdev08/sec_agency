import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type Common = { id: string; label: string; error?: string; optional?: boolean };
type InputProps = Common & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>;
type AreaProps = Common & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function Field(props: InputProps | AreaProps) {
  const { label, error, optional, multiline, ...rest } = props;
  const { id } = props;
  const controlProps = {
    ...rest,
    className: "field",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold text-ink">
        {label}
        {optional && (
          <span className="font-normal text-sectext"> (facultatif)</span>
        )}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          {...(controlProps as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input {...(controlProps as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-logcol2">
          {error}
        </p>
      )}
    </div>
  );
}


import { forwardRef } from "react";
import type { ReactElement, RefAttributes } from "react";
import type { FieldValues } from "react-hook-form";
import { FormProvider } from "react-hook-form";
import { useLanguage } from "../../providers/LanguageProvider";
import type { FormProps } from "./types";

function FormComponent<TFieldValues extends FieldValues>(
  {
    children,
    form,
    onSubmit,
    className = "",
  }: FormProps<TFieldValues>,
  ref: React.ForwardedRef<HTMLFormElement>,
) {
  const { direction } = useLanguage();
  const isRTL = direction === "rtl";

  return (
    <FormProvider {...form}>
      <form
        ref={ref}
        onSubmit={form.handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          width: "100%",
          direction: isRTL ? "rtl" : "ltr",
        }}
        className={className}
      >
        {children}
      </form>
    </FormProvider>
  );
}

export const Form = forwardRef(FormComponent) as <
  TFieldValues extends FieldValues = FieldValues,
>(
  props: FormProps<TFieldValues> & RefAttributes<HTMLFormElement>,
) => ReactElement;


export default Form;

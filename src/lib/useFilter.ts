import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FieldValues, DefaultValues } from "react-hook-form";
import type { ZodType } from "zod";

export function useFilters<T extends FieldValues>(
  schema: ZodType<T, T>,
  defaultValues: DefaultValues<T>,
) {
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const filters = useWatch({
    control: form.control,
  }) as T;

  return {
    ...form,
    filters,
  };
}

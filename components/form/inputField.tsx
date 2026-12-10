import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form"

interface TextInputProps<T extends FieldValues> {
  control: Control<T>,
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: string;
}

export const InputField = <T extends FieldValues,>({ control, name, label, placeholder, type = "text" }: TextInputProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <Input type={type} placeholder={placeholder} {...field} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

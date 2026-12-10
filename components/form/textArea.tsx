import { Textarea } from "../ui/textarea";
import { FormField, FormLabel, FormControl, FormMessage, FormItem } from "../ui/form";
import { Control, FieldValues, Path } from "react-hook-form";
import React from "react";

interface TextAreaProps<T extends FieldValues> {
  control: Control<T>,
  name: Path<T>,
  label: string,
  placeholder?:string
}

export const TextAreaField = <T extends FieldValues,>({control, name, label, placeholder }: TextAreaProps<T>) => (
  <FormField
  control={control}
  name={name}
  render={({ field }) => (
    <FormItem>
      <FormLabel>{label}</FormLabel>
      <FormControl>
        <Textarea
          placeholder={placeholder} 
          className="resize-y w-full"
          {...field}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
)
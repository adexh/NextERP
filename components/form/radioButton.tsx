import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface RadioButtonProps<T extends FieldValues> {
  control: Control<T>,
  name: Path<T>;
  label: string;
  radioButtons: {
    label: string,
    value: string
  }[]
}

export const RadioButton = <T extends FieldValues,>({ control, name, label, radioButtons, }: RadioButtonProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className="">
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <RadioGroup
            onValueChange={field.onChange}
            className="flex space-x-6"
          >
            {radioButtons.map(rb => (
              <FormItem key={rb.value} className="space-x-1">
                <FormControl>
                  <RadioGroupItem value={rb.value} />
                </FormControl>
                <FormLabel className="font-normal">
                  {rb.label}
                </FormLabel>
              </FormItem>
            ))}
          </RadioGroup>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

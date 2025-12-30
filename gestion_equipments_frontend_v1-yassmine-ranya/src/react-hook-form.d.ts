// src/react-hook-form.d.ts
import { ControllerRenderProps, FieldError } from 'react-hook-form';

declare module 'react-hook-form' {
  export interface ControllerRenderProps<TFieldValues, TName> {
    onChange: (...event: any[]) => void;
    onBlur: () => void;
    value: any;
    name: TName;
    ref: React.Ref<any>;
  }
  
  export interface FieldError {
    type: string;
    ref?: Ref;
    types?: MultipleFieldErrors;
    message?: string;
  }
}
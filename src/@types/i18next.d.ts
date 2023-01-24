import { resources } from "../i18n";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: typeof resources["sv"];
  }
}

// returns the property value from object O given property path T
type GetDictValue<T extends string, O> = T extends `${infer A}.${infer B}`
  ? A extends keyof O
    ? GetDictValue<B, O[A]>
    : never
  : T extends keyof O
  ? O[T]
  : never;

// returns the same string literal T, if props match, else never
type CheckDictString<T extends string, O> = T extends `${infer A}.${infer B}`
  ? A extends keyof O
    ? `${A}.${Extract<CheckDictString<B, O[A]>, string>}`
    : never
  : T extends keyof O
  ? T
  : never;

declare function t<P extends string>(
  p: CheckDictString<P, typeof resources["sv"]>
): GetDictValue<P, typeof resources["sv"]>;

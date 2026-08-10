declare const brand: unique symbol;

export type Brand<TValue, TName extends string> = TValue & {
  readonly [brand]: TName;
};

export type WeakBrand<TValue, TName extends string> = TValue & {
  readonly [brand]?: TName;
};

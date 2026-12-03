/**
 * Empty Object Type
 * - created to allow empty objects as default parameters in connection.ts
 * - base on code from https://mercury.com/blog/creating-an-emptyobject-type-in-typescript
 */

const emptySymbol = Symbol('EmptyObject type');
export type EmptyObject = {[emptySymbol]? :never};

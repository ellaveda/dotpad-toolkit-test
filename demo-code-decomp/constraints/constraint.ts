export interface constraint{
    encoding():number;
    impl():constraint_impl;
    orientation():number;
    is_none():boolean;
    is_external():boolean;
    toString():string;
    tag():string;
}
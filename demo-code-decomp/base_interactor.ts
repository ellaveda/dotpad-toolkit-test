//TODO-whole class - lots of imports
class base_interactor{ //TODO: add extends mininteractor and implements movedragfilter if those become important
    protected _x:number;
    protected _y:number;
    protected _w:number;
    protected _h:number;

    protected _x_constraint:number;
    protected _y_constraint:number;
    protected _w_constraint:number;
    protected _h_constraint:number;
    protected _visible_constraint:number;
    protected _enabled_constraint:number;
    protected _part_a_constraint:number;
    protected _part_b_constraint:number;

    protected _parent:interactor;

    protected _child_index:number;

    protected _child_list:Array<interactor>; //TODO: implement interactor

    protected _flags:number = 0;

    protected _constraint_flags:number = 0;

    protected _user_data:Array<Object>;

    protected _clip_bounds:Rectangle; //TODO: implement rectangle

    constructor(x_v:number,y_v:number,w_v:number,h_v:number){
        this._parent = null;
        this._child_list = []; //was null in java
        this._x = x_v;
        this._y = y_v;
        this._w = w_v;
        this._h = h_v;
        
    }

    damage_self():void;
    damage_self(originator?: interactor, user_info?: Object, top_left?: Point, sz?: Dimension):void{
        parent_tl: Point;
        p: interactor;

        set_flag_bit(DAMAGED);

        p = parent();
        if(p != null){
            top_left.x = top_left.x + this._x;
            top_left.y = top_left.y + this._y;
            p.damage_from_child(originator, user_info, top_left, sz);
        }
    }

    damage_from_child(originator: interactor, user_info: Object, top_left: Point, sz: Dimension){
        damage_self(originator, user_info, top_left, sz);
    }
}
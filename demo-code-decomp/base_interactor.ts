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

    constructor();
    constructor(x_v:number, y_v:number);
    constructor(x_v?:number,y_v?:number,w_v?:number,h_v?:number){
        this._parent = null;
        this._child_list = []; //was null in java
        this._x = x_v ?? 0;
        this._y = y_v ?? 0;
        this._w = w_v ?? 1; //"choose a small size we are unlikely to get otherwise"
        this._h = h_v ?? 1;
        this._x_constraint = std_constraint_consts.NO_CONSTRAINT.encoding(); //TODO: implement std_constraint_consts
        this._y_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._w_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._h_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._visible_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._enabled_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._part_a_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        this._part_b_constraint = std_constraint_consts.NO_CONSTRAINT.encoding();
        _flags = IS_VISIBLE | IS_ENABLED | DAMAGED; //TODO: add flags
        this._constraint_flags = 0;
        this._user_data = []; //was null
    }

    protected static readonly default_child_hint:number = 3;
    protected setup_for_children():void;
    protected setup_for_children(size_hint?:number):void{
        this._flags |= SUPPORTS_CHILDREN; //TODO: implement SUPPORTS_CHILDREN
        this._child_list = new Array(size_hint??base_interactor.default_child_hint);
    }
    protected setup_for_fixed_children(number: number):void{
        _flags |= SUPPORTS_CHILDREN | FIXED_CHILDREN;
        this._child_list = new Array(number);
        //this._child_list.setSize(number); //was included in sub_arctic but unclear if necessary and throws an error
    }

    public pos():Point{return new PointerEvent(x(),y());} //TODO: implement point

    public x():int{
        eval_x(); //TODO: implement eval_x
        return this._x;
    }

    public y():int{
        eval_y(); //TODO: implement eval_y
        return this._y;
    }

    public size():Dimension{
        var d:Dimension = {height: this.h(), width: this.w()};
        return d;
    }

    public w():number{
        eval_w(); //TODO: implement eval_w
        return this._w;
    }

    public h():number{
        eval_h(); //TODO: implement eval_h
        return this._h;
    }

    public bound():Rectangle{
        return new Rectangle(x(), y(), w(), h()); //TODO: implement Rectangle
    }

    public get_part(what_code:number):number{
        switch(what_code){
            case X: return this.x();
            case Y: return this.y();
            case W: return this.w();
            case H: return this.h();
            case VISIBLE: return this.visible()?1:0;
            case ENABLED: return this.enabled()?1:0;
            case PART_A: return this.part_a();
            case PART_B: return this.part_b();
            default:
                //throw an error
                return 0;
        }
    }

    public set_pos(xv:number, yv:number):void;
    public set_pos(p:Point):void; //TODO: implement Point
    public set_pos(xv?:number,yv?:number,p?:Point):void{
        this.set_x(xv??p.x); 
        this.set_y(yv??p.y);
    }

    protected set_raw_x(v:number):void{
        if(v != this._x){
            this.damage_self();
            this._x = v;
            this.damage_self();
        }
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
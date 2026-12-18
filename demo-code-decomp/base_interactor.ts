import {std_encoding_consts} from "./constraints/std_encoding_consts.ts"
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
        this._child_index = -1; 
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
        this._flags = IS_VISIBLE | IS_ENABLED | DAMAGED; //TODO: add flags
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
        this._flags |= SUPPORTS_CHILDREN | FIXED_CHILDREN;
        this._child_list = new Array(number);
        //this._child_list.setSize(number); //was included in sub_arctic but unclear if necessary and throws an error
    }

    public pos():Point{return new PointerEvent(this.x(),this.y());} //TODO: implement point

    public x():number{
        this.eval_x(); //TODO: implement eval_x
        return this._x;
    }

    public y():number{
        this.eval_y(); //TODO: implement eval_y
        return this._y;
    }

    public size():Dimension{
        var d:Dimension = {height: this.h(), width: this.w()};
        return d;
    }

    public w():number{
        this.eval_w(); //TODO: implement eval_w
        return this._w;
    }

    public h():number{
        this.eval_h(); //TODO: implement eval_h
        return this._h;
    }

    public bound():Rectangle{
        return new Rectangle(this.x(), this.y(), this.w(), this.h()); //TODO: implement Rectangle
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

    public set_x(v:number):void{
        if((this.active_constraints()&X) != 0){ //TODO: implement functions
            //throw an error
        }
        if(v != this._x){
            this.set_raw_x(v);
            this.mark_x_ood();
        }
    }

    protected set_raw_y(v:number):void{
        if(v != this._y){
            this.damage_self();

            this._y = v;

            this.damage_self();
        }
    }

    public set_y(v:number):void{
        if((this.active_constraints()&Y)!=0){ //TODO: implement functions
            //throw error
        }
        if (v!=this._y){
            this.set_raw_y(v);
            this.mark_y_ood();
        }
    }

    public set_size(wv:number, hv:number):void{
        this.set_w(wv);
        this.set_h(hv);
    }

    protected set_intrinsic_size(wv:number, hv:number):void{
        this.set_intrinsic_w(wv);
        this.set_intrinsic_h(hv);
    }

    protected set_raw_w(v:number):void{
        if( v!= this._w){
            this.damage_self();

            this._w = v;

            this.damage_self ();
        }
    }

    public set_w(v:number):void{
        if((this.active_constraints() & W) != 0){
            //throw an error
        }

        if(v!=this._w){
            this.set_raw_w(v);
            this.mark_w_ood();
        }
    }

    protected set_intrinsic_w(wv:number):void{
        if((W & this.intrinsic_constraints())==0){
            //throw error
        }

        if(wv != this._w){
            this.set_raw_w(wv);
            this.mark_w_ood();
        }
    }

    protected set_raw_h(v:number):void{
        if(v!=this._h){
            this.damage_self();

            this._h = v;

            this.damage_self;
        }
    }

    public set_h(v:number):void{
        if((this.active_constraints() & H) != 0){
            //throw error
        }
        if (v != this._h){
            this.set_raw_h(v);
            this.mark_h_ood();
        }
    }

    protected set_intrinsic_h(hv:number):void{
        if((H & this.intrinsic_constraints()) == 0){
            //throw error
        }

        if(hv != this._h){
            this.set_raw_h(hv);
            this.mark_h_ood();
        }
    }

    public visible():boolean{ //TODO: implement eval and flag set
        this.eval_visible();
        return this.flag_is_set(IS_VISIBLE);
    }

    protected set_raw_visible(v:boolean):void{
        if(v != this.flag_is_set(IS_VISIBLE)){
            this.set_flag_bit(IS_VISIBLE, v);
            this.damage_self();
        }
    }

    public set_visible(v:boolean):void{
        if((this.active_constraints() & VISIBLE) != 0){
            //throw an error
        }

        if(v != this.flag_is_set(IS_VISIBLE)){
            this.set_raw_visible(v);
            this.mark_visible_ood();
        }
    }

    public enabled():boolean{
        this.eval_enabled();
        return this.flag_is_set(IS_ENABLED);
    }

    protected set_raw_enabled(v:boolean):void{
        if (v!=this.flag_is_set(IS_ENABLED)){
            this.set_flag_bit(IS_ENABLED,v);
            this.damage_self();
        }
    }

    public set_enabled(v:boolean){
        if((this.active_constraints() & ENABLED) != 0){
            //throw error
        }
        if(v != this.enabled()){
            this.set_raw_enabled(v);
            this.mark_enabled_ood();
        }
    }

    public part_a():number{
        return 0;
        //in subclasses could be:
        //eval_part_a();
        //return this._part_a;
    }

    protected set_raw_part_a(v:number):void{
        //in subclasses could be:
        //if (v != this._part_a){
        //  this._part_a = v;
        //  damage_self();
        //}
    }

    public set_part_a(v:number):void{
        //in subclasses could be:
        //if ((active_constraints() & PART_A) != 0){
        //  //throw an error
        //}
        //if(v != this._part_a){
        //  this.set_raw_part_a(v);
        //  this.mark_part_a_ood();
        //}
    }

    public part_b():number{
        return 0;
        //in subclasses could be:
        //eval_part_b();
        //return this._part_b;
    }

    protected set_raw_part_b(v:number):void{
        //in subclasses could be:
        //if (v != this._part_b){
        //  this._part_b = v;
        //  damage_self();
        //}
    }

    public set_part_b(v:number):void{
        //in subclasses could be:
        //if ((active_constraints() & PART_B) != 0){
        //  //throw an error
        //}
        //if(v != this._part_b){
        //  this.set_raw_part_b(v);
        //  this.mark_part_b_ood();
        //}
    }

    public local_to_global(xv:number,yv:number):Point;
    public local_to_global(local_pt:Point):Point;
    public local_to_global(xv?:number,yv?:number,local_pt?:Point):Point{ //TODO: implement point and interactor
        var result:Point = new Point(xv, yv) ?? new Point(local_pt.x,local_pt.y);

        for(var i:interactor = this; i != null; i = i.parent()){
            result = i.into_parent(result);
        }

        return result;
    }

    public global_to_local(xv:number,yv:number):Point;
    public global_to_local(global_pt:Point):Point;
    public global_to_local(xv?:number, yv?:number,global_pt?:Point):Point{
        var p:interactor = this.parent();

        if(p==null){
            return new Point(xv,yv) ?? new Point(global_pt.x,global_pt.y);
        } else {
            return this.into_local(p.global_to_local(new Point(xv,yv)??new Point(global_pt.x,global_pt.y)));
        }

    }

    public into_local(xv:number,yv:number):Point;
    public into_local(parent_pt:Point):Point;
    public into_local(xv?:number,yv?:number,parent_pt?:Point):Point{
        var result:Point = new Point(xv,yv) ?? new Point(parent_pt.x,parent_pt.y);
        result.x = this.x_into_local(result.x);
        result.y = this.y_into_local(result.y);
        return result;
    }

    public x_into_local(xv:number):number{
        return xv - this.x();
    }

    public y_into_local(yv:number):number{
        return yv - this.y();
    }

    public into_parent(xv:number,yv:number):Point;
    public into_parent(local_pt:Point):Point;
    public into_parent(xv?:number,yv?:number,local_pt?:Point):Point{
        var result:Point = new Point(xv,yv) ?? new Point(local_pt.x,local_pt.y)
        result.x = this.x_into_parent(result.x);
        result.y = this.y_into_parent(result.y);
        return result;
    }

    public x_into_parent(xv:number):number{
        return xv + this.x();
    }

    public y_into_parent(yv:number):number{
        return yv + this.y();
    }

    public parent():interactor{
        return this._parent;
    }

    public set_parent(par:interactor):void{
        if (par != this._parent){
            this._parent = par;
            this.damage_self();
        }
    }

    public get_top_level():top_level{ //TODO: implement top level?
        var parnt:interactor;

        for(parnt = this; parnt.parent() != null; parnt = parnt.parent());

        if (parnt instanceof top_level){
            return parnt as top_level;
        } else {
            return null;
        }
    }

    public get_awt_component():Component{
        var top:top_level = this.get_top_level();
        if (top != null){
            return top.awt_parent();
        } else {
            return null;
        }
    }

    public child_index():number{
        return this._child_index;
    }

    public set_child_index(indx:number):void{
        this._child_index = indx;
    }

    public prev_sibling():interactor{
        if(this.parent() == null || this.child_index() == 0){
            return null;
        } else {
            return this.parent().child(this.child_index()-1);
        }
    }

    public next_sibling():interactor{
        if(this.parent() == null || this.child_index() == this.parent().num_children()-1){
            return null;
        } else {
            return this.parent().child(this.child_index()+1);
        }
    }

    public supports_children():boolean{
        return this.flag_is_set(SUPPORTS_CHILDREN);
    }

    public fixed_children():boolean{
        return this.flag_is_set(FIXED_CHILDREN);
    }

    public num_children():number{
        if(this.supports_children()){
            return this._child_list.length; //TODO: confirm correctness (was .size())
        } else {
            return 0;
        }
    }

    public child(i:number):interactor{
        if(i < 0){
            //throw an error
        }

        if(i < this.num_children()){
            return this._child_list.at(i) as interactor; //TODO: confirm correctness
        } else {
            return null;
        }
    }

    public set_child(at_indx:number, chld:interactor):void{ //TODO: confirm correctness of whole method
        if(!this.supports_children()){
            //throw an error
        }

        if(chld != null && chld.parent() != null){
            chld.parent().remove_child(chld);
        }

        if(at_indx >= this._child_list.length && !this.fixed_children()){ 
            this._child_list.length = at_indx+1; 
        }

        var replaced:interactor = this._child_list.at(at_indx);

        if(replaced != null){
            replaced.damage_self();
            replaced.mark_reparented_ood();
            replaced.set_parent(null);
        }

        this._child_list[at_indx] = chld;

        if(chld != null){
            chld.set_child_index(at_indx);
            chld.set_parent(this);
            chld.mark_reparented_ood();
        }
    }

    public add_child(chld:interactor):void{
        if(chld == null) return;

        if(!this.supports_children()){
            //throw an error
        }

        if(this.fixed_children()){
            //throw an error
        }

        if(chld.parent() != null){
            chld.parent().remove_child(chld);
        }

        this._child_list.push(chld);
        chld.set_child_index(this._child_list.length-1); //TODO: would it be better to find the exact index of the child just in case?

        chld.set_parent(this);
        chld.mark_reparented_ood();
    }

    public insert_child(at_indx:number, chld:interactor):void{
        if(chld == null) return;

        var a_child:interactor;

        if(!this.supports_children()){
            //throw an error
        }

        if(this.fixed_children()){
            //throw an error
        }

        this._child_list.splice(at_indx, 0, chld); // confirm correctness

        chld.set_parent(this);

        for(var i:number = at_indx; i < this._child_list.length;i++){
            a_child = this._child_list.at(i) as interactor;
            if(a_child != null){
                a_child.set_child_index(i);
            }
        }

        chld.mark_reparented_ood();
    }

    public clear_child_list():void{
        while(this.num_children() != 0){
            this.remove_child_at(0);
        }
    }

    public remove_child_at(at_indx:number):interactor{ //TODO: was remove_child -- update all calls accordingly
        var chld:interactor;

        if(!this.supports_children()){
            //throw an error
        }

        if(at_indx < 0 || at_indx >= this._child_list.length){
            return null;
        }

        var result:interactor = this._child_list.at(at_indx) as interactor;
        
        if(result != null){
            result.damage_self();
            result.mark_reparented_ood();
        }

        if(this.fixed_children()){
            this._child_list[at_indx] = null; //TODO: confirm correctness
        } else {
            this._child_list.splice(at_indx,1);
            for(var i:number = at_indx; i < this._child_list.length; i++){
                chld = this._child_list.at(i) as interactor;
                if(chld != null){
                    chld.set_child_index(i);
                }
            }
        }

        if(result != null){
            result.set_parent(null);
        }

        return result;
    }

    public remove_this_child(the_child:interactor):void{ //TODO: was remove_child -- update all calls accordingly
        if(!this.supports_children()){
            //throw an error
        }

        var indx:number = this.find_child(the_child);
        if(indx >= 0){
            this.remove_child_at(indx);
        }
    }

    public find_child(the_child:interactor):number{
        if(!this.supports_children()){
            //throw an error
        }
        return this._child_list.indexOf(the_child);
    }

    public move_child_to_top(chld_indx):void{
        var the_child:interactor, chld:interactor;

        if(!this.supports_children()){
            //throw an error
        }

        if(this.flag_is_set(FIXED_CHILDREN)){
            //throw an error
        }

        if(chld_indx >= 0 && chld_indx < this._child_list.length-1){
            this.damage_self();

            the_child = this._child_list.at(chld_indx) as interactor;

            if(the_child != null){
                the_child.mark_reparented_ood();
            }

            this._child_list.splice(chld_indx,1);
            this._child_list.push(the_child);

            for(var i:number = 0; i< this._child_list.length; i++){
                chld = this._child_list.at(i) as interactor;
                if(chld != null){
                    chld.set_child_index(i);
                }
            }

            if(the_child != null){
                the_child.mark_reparented_ood();
            }
        }
    }

    public move_this_child_to_top(the_child:interactor):void{ //TODO: was named "move_child_to_top"
        var indx:number = this.find_child(the_child);
        if(indx >= 0){
            this.move_child_to_top(indx);
        }
    }

    public move_child_to_bottom(chld_indx:number):void{
        var the_child:interactor,chld:interactor;
        if(!this.supports_children()){
            //throw an error
        }
        if(this.flag_is_set(FIXED_CHILDREN)){
            //throw an error
        }

        if(chld_indx >0 && chld_indx < this._child_list.length){
            this.damage_self();

            the_child = this._child_list.at(chld_indx) as interactor;
            if(the_child != null){
                the_child.mark_reparented_ood();
            }

            this._child_list.splice(chld_indx,1);
            this._child_list.unshift(the_child);

            for(var i:number = 0; i < this._child_list.length; i++){
                chld = this._child_list.at(i);
                if(chld != null){
                    chld.set_child_index(i);
                }
            }

            if(the_child != null){
                the_child.mark_reparented_ood();
            }
        }
    }

    public move_this_child_to_bottom(the_child:interactor):void{ //TODO: was named "move_child_to_bottom"
        var indx:number = this.find_child(the_child);
        if(indx >= 0){
            this.move_child_to_bottom(indx);
        }
    }

    public move_child_upward(chld_indx:number):void{
        var the_child:interactor, chld:interactor;
        if(!this.supports_children()){ //TODO: make this combo of errors it's own function
            //throw an error
        }
        if(this.flag_is_set(FIXED_CHILDREN)){
            //throw an error
        }

        if(chld_indx >=0 && chld_indx < this._child_list.length-1){
            this.damage_self();

            the_child = this._child_list.at(chld_indx) as interactor;
            if(the_child != null){
                the_child.mark_reparented_ood();
            }

            this._child_list.splice(chld_indx,1); //TODO: confirm these two lines' correctness and see if they can be combined?
            this._child_list.splice(chld_indx+1,0,the_child);

            for(var i:number = 0; i < this._child_list.length; i++){
                chld = this._child_list.at(i) as interactor;
                if(chld != null){
                    chld.set_child_index(i);
                }
            }
            if(the_child != null){
                the_child.mark_reparented_ood();
            }
        }
    }

    public move_this_child_upward(the_child:interactor):void{ //TODO: name was "move_child_upward"
        var indx:number = this.find_child(the_child);
        if(indx > 0){
            this.move_child_upward(indx);
        }
    }

    public move_child_downward(chld_indx:number):void{
        var the_child:interactor, chld:interactor;

        if(!this.supports_children()){
            //throw an error
        }

        if(this.fixed_children()){ //TODO: why do we sometimes call flag is set and sometimes call this
            //throw an error
        }

        if(chld_indx > 0 && chld_indx < this._child_list.length){
            this.damage_self();

            the_child = this._child_list.at(chld_indx) as interactor;
            if (the_child != null){
                the_child.mark_reparented_ood();
            }

            this._child_list.splice(chld_indx,1);
            this._child_list.splice(chld_indx-1,0,the_child);

            for(var i:number = 0; i < this._child_list.length; i++){
                chld = this._child_list.at(i) as interactor;
                if(chld != null){
                    chld.set_child_index(i);
                }
            }

            if(the_child != null){
                the_child.mark_reparented_ood();
            }
        }
    }

    public move_this_child_downward(the_child:interactor):void{ //TODO: name was "move_child_downward"
        var indx:number = this.find_child(the_child);
        if(indx>0) this.move_child_downward(indx);
    }

    public move_to_top():void{
        if(this.parent() != null){
            this.parent().move_this_child_to_top(this); //TODO: confirm correct "this"
        }
    }

    public move_to_bottom():void{
        if(this.parent() != null){
            this.parent().move_this_child_to_bottom(this); //TODO: confirm correct "this"
        }
    }

    public move_upward():void{
        if(this.parent() != null){
            this.parent().move_this_child_upward(this); //TODO: confirm correct "this"
        }
    }

    public move_downward():void{
        if(this.parent() != null){
            this.parent().move_this_child_downward(this); //TODO: confirm correct "this"
        }
    }

    public intrinsic_constraints():number{
        return PART_A | PART_B;
    }

    public active_constraints():number{
        var result:number = this.intrinsic_constraints();
        if (!std_constraint_impl.the_impl().is_none(this._x_constraint)) result |= X;
        if (!std_constraint_impl.the_impl().is_none(this._y_constraint)) result |= Y;
        if (!std_constraint_impl.the_impl().is_none(this._w_constraint)) result |= W;
        if (!std_constraint_impl.the_impl().is_none(this._h_constraint)) result |= H;
        if (!std_constraint_impl.the_impl().is_none(this._visible_constraint)) result |= VISIBLE;
        if (!std_constraint_impl.the_impl().is_none(this._enabled_constraint)) result |= ENABLED;
        if (!std_constraint_impl.the_impl().is_none(this._part_a_constraint)) result |= PART_A;
        if (!std_constraint_impl.the_impl().is_none(this._part_b_constraint)) result |= PART_B;
        return result;
    }

    public is_constrained(coord_code:number):boolean{
        switch(coord_code){
            case X: return !std_constraint_impl.the_impl().is_none(this._x_constraint);
            case Y: return !std_constraint_impl.the_impl().is_none(this._y_constraint);
            case W: return !std_constraint_impl.the_impl().is_none(this._w_constraint);
            case H: return !std_constraint_impl.the_impl().is_none(this._h_constraint);
            case VISIBLE: return !std_constraint_impl.the_impl().is_none(this._visible_constraint);
            case ENABLED: return !std_constraint_impl.the_impl().is_none(this._enabled_constraint);
            case PART_A: return !std_constraint_impl.the_impl().is_none(this._part_a_constraint);
            case PART_B: return !std_constraint_impl.the_impl().is_none(this._part_b_constraint);
            default: return false;
        }
    }

    public constraint_on(coord_code:number):constraint{
        switch(coord_code){
            case X: return this.x_constraint(); 
            case Y: return this.y_constraint();
            case W: return this.w_constraint();
            case H: return this.h_constraint();
            case VISIBLE: return this.visible_constraint();
            case ENABLED: return this.enabled_constraint();
            case PART_A:  return this.part_a_constraint();
            case PART_B:  return this.part_b_constraint();
            default: //throw an error
        }
    }

    public x_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._x_constraint, std_encoding_consts.HORIZONTAL);
    }

    public y_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._y_constraint, std_encoding_consts.VERTICAL);
    }

    public w_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._w_constraint, std_encoding_consts.HORIZONTAL);
    }

    public h_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._h_constraint, std_encoding_consts.VERTICAL);
    }

    public visible_constraint():constraint{
        return new std_constraint(this._visible_constraint,((this._constraint_flags & VISIBLE_IS_HORIZONTAL)!= 0)?std_encoding_consts.HORIZONTAL : std_encoding_consts.VERTICAL);
    }

    public enabled_constraint():constraint{
        return new std_constraint(this._enabled_constraint, ((this._constraint_flags & ENABLED_IS_HORIZONTAL)!= 0)?std_encoding_consts.HORIZONTAL : std_encoding_consts.VERTICAL);
    }

    public part_a_constraint():constraint{
        return new std_constraint(this._part_a_constraint,((this._constraint_flags & PART_A_IS_HORIZONTAL) != 0)?std_encoding_consts.HORIZONTAL : std_encoding_consts.VERTICAL);
    }

    public part_b_constraint():constraint{
        return new std_constraint(this._part_b_constraint,((this._constraint_flags & PART_B_IS_HORIZONTAL) != 0)?std_encoding_consts.HORIZONTAL : std_encoding_consts.VERTICAL);
    }

    public set_constraint(coord_code:number, a_constraint:constraint):void;
    public set_constraint(coord_code:number, ext_obj:value_provider,ext_part:number):void;
    public set_constraint(coord_code?:number, a_constraint?:constraint, ext_obj?:value_provider,ext_part?:number):void{
        switch(coord_code){
            case X: this.set_x_constraint(a_constraint)??this.set_x_constraint(ext_obj,ext_part); break;
            case Y: this.set_y_constraint(a_constraint)??this.set_y_constraint(ext_obj,ext_part); break;
            case W: this.set_w_constraint(a_constraint)??this.set_w_constraint(ext_obj,ext_part); break;
            case H: this.set_h_constraint(a_constraint)??this.set_h_constraint(ext_obj,ext_part); break;
            case VISIBLE: this.set_visible_constraint(a_constraint)??this.set_visible_constraint(ext_obj,ext_part); break;
            case ENABLED: this.set_enabled_constraint(a_constraint)??this.set_enabled_constraint(ext_obj,ext_part); break;
            case PART_A:  this.set_part_a_constraint(a_constraint)??this.set_part_a_constraint(ext_obj,ext_part); break;
            case PART_B:  this.set_part_b_constraint(a_constraint)??this.set_part_b_constraint(ext_obj,ext_part); break;
            default:
                //throw an error
        }
    }

    public set_x_constraint(a_constraint:constraint):void{
        if((X & this.intrinsic_constraints()) != 0){
            //throw an error
        }

        if((a_constraint.orientation() & std_encoding_consts.VERTICAL)!=0){
            //throw an error
        }

        if(this.x_constraint().is_external()){
            manager.drop_extern_constraint(this,X);
        }

        this._x_constraint = a_constraint.encoding();
        if(!a_constraint.is_none()){
            this.mark_x_ood();
        }
    }

    public set_x_constraint_ext(ext_obj:value_provider, ext_part:number):void{ //TODO: was named set_x_constraint
        if(ext_obj==null){
            //throw an error
        }

        this.set_x_constraint(std_function.external());

        manager.establish_extern_constraint(this, X, ext_obj, ext_part);

        this.mark_x_ood();
    }

    public set_this_x_constraint(ext_cnstr:std_ext_constraint):void{ //TODO: was set_x_constraint
        this.set_x_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
        ext_cnstr.set_orientation(std_encoding_consts.HORIZONTAL);
    }

    public set_y_constraint(a_constraint:constraint):void{
        if((Y & this.intrinsic_constraints()) != 0){
            //throw an error
        }

        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            //throw an error
        }

        if(this.y_constraint().is_external()){
            manager.drop_extern_constraint(this,Y);
        }

        this._y_constraint = a_constraint.encoding();
        if(!a_constraint.is_none()){
            this.mark_y_ood();
        }
    }

    public set_y_constraint_ext(ext_obj:value_provider, ext_part:number):void{ //TODO: was named set_x_constraint
        if(ext_obj==null){
            //throw an error
        }

        this.set_y_constraint(std_function.external());

        manager.establish_extern_constraint(this, Y, ext_obj, ext_part);

        this.mark_y_ood();
    }

    public set_this_y_constraint(ext_cnstr:std_ext_constraint):void{ //TODO: was set_x_constraint
        this.set_y_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
        ext_cnstr.set_orientation(std_encoding_consts.VERTICAL);
    }

    public set_w_constraint(a_constraint:constraint):void{
        if((W & this.intrinsic_constraints()) != 0){
            //throw an error
        }

        if((a_constraint.orientation() & std_encoding_consts.VERTICAL)!=0){
            //throw an error
        }

        if(this.w_constraint().is_external()){
            manager.drop_extern_constraint(this,W);
        }

        this._w_constraint = a_constraint.encoding();
        if(!a_constraint.is_none()){
            this.mark_w_ood();
        }
    }

    public set_w_constraint_ext(ext_obj:value_provider, ext_part:number):void{ //TODO: was named set_x_constraint
        if(ext_obj==null){
            //throw an error
        }

        this.set_w_constraint(std_function.external());

        manager.establish_extern_constraint(this, W, ext_obj, ext_part);

        this.mark_w_ood();
    }

    public set_this_w_constraint(ext_cnstr:std_ext_constraint):void{ //TODO: was set_x_constraint
        this.set_w_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
        ext_cnstr.set_orientation(std_encoding_consts.HORIZONTAL);
    }

    public set_h_constraint(a_constraint:constraint):void{
        if((H & this.intrinsic_constraints()) != 0){
            //throw an error
        }

        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            //throw an error
        }

        if(this.h_constraint().is_external()){
            manager.drop_extern_constraint(this,H);
        }

        this._h_constraint = a_constraint.encoding();
        if(!a_constraint.is_none()){
            this.mark_h_ood();
        }
    }

    public set_h_constraint_ext(ext_obj:value_provider, ext_part:number):void{ //TODO: was named set_x_constraint
        if(ext_obj==null){
            //throw an error
        }

        this.set_h_constraint(std_function.external());

        manager.establish_extern_constraint(this, H, ext_obj, ext_part);

        this.mark_h_ood();
    }

    public set_this_h_constraint(ext_cnstr:std_ext_constraint):void{ //TODO: was set_x_constraint
        this.set_h_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
        ext_cnstr.set_orientation(std_encoding_consts.VERTICAL);
    }

    public set_visible_constraint(a_constraint:constraint):void{
        if((VISIBLE & this.intrinsic_constraints())!=0){
            //throw an error
        }

        if(this.visible_constraint().is_external()){
            manager.drop_extern_constraint(this,VISIBLE);
        }

        this._visible_constraint = a_constraint.encoding();
        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            this._constraint_flags |= VISIBLE_IS_HORIZONTAL;
        } else {
            this._constraint_flags &= ~VISIBLE_IS_HORIZONTAL;
        }
        if(!a_constraint.is_none()){
            this.mark_visible_ood();
        }
    }

    public set_visible_constraint_ext(ext_obj:value_provider, ext_part:number):void{
        if(ext_obj == null){
            //throw an error
        }

        this.set_visible_constraint(std_function.external());

        manager.establish_extern_constraint(this, VISIBLE, ext_obj, ext_part);

        this.mark_visible_ood();
    }

    public set_this_visible_constraint(ext_cnstr:std_ext_constraint):void{
        this.set_visible_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
    }

    public set_enabled_constraint(a_constraint:constraint):void{
        if((ENABLED & this.intrinsic_constraints())!=0){
            //throw an error
        }

        if(this.enabled_constraint().is_external()){
            manager.drop_extern_constraint(this,ENABLED);
        }

        this._enabled_constraint = a_constraint.encoding();
        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            this._constraint_flags |= ENABLED_IS_HORIZONTAL;
        } else {
            this._constraint_flags &= ~ENABLED_IS_HORIZONTAL;
        }
        if(!a_constraint.is_none()){
            this.mark_enabled_ood();
        }
    }

    public set_enabled_constraint_ext(ext_obj:value_provider, ext_part:number):void{
        if(ext_obj == null){
            //throw an error
        }

        this.set_enabled_constraint(std_function.external());

        manager.establish_extern_constraint(this, ENABLED, ext_obj, ext_part);

        this.mark_enabled_ood();
    }

    public set_this_enabled_constraint(ext_cnstr:std_ext_constraint):void{
        this.set_enabled_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
    }

    public set_part_a_constraint(a_constraint:constraint):void{
        if((PART_A & this.intrinsic_constraints())!=0){
            //throw an error
        }

        if(this.part_a_constraint().is_external()){
            manager.drop_extern_constraint(this,PART_A);
        }

        this._part_a_constraint = a_constraint.encoding();
        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            this._constraint_flags |= PART_A_IS_HORIZONTAL;
        } else {
            this._constraint_flags &= ~PART_A_IS_HORIZONTAL;
        }
        if(!a_constraint.is_none()){
            this.mark_part_a_ood();
        }
    }

    public set_part_a_constraint_ext(ext_obj:value_provider, ext_part:number):void{
        if(ext_obj == null){
            //throw an error
        }

        this.set_part_a_constraint(std_function.external());

        manager.establish_extern_constraint(this, PART_A, ext_obj, ext_part);

        this.mark_part_a_ood();
    }

    public set_this_part_a_constraint(ext_cnstr:std_ext_constraint):void{
        this.set_part_a_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
    }

    public set_part_b_constraint(a_constraint:constraint):void{
        if((PART_B & this.intrinsic_constraints())!=0){
            //throw an error
        }

        if(this.part_b_constraint().is_external()){
            manager.drop_extern_constraint(this,PART_B);
        }

        this._part_b_constraint = a_constraint.encoding();
        if((a_constraint.orientation() & std_encoding_consts.HORIZONTAL)!=0){
            this._constraint_flags |= PART_B_IS_HORIZONTAL;
        } else {
            this._constraint_flags &= ~PART_B_IS_HORIZONTAL;
        }
        if(!a_constraint.is_none()){
            this.mark_part_b_ood();
        }
    }

    public set_part_b_constraint_ext(ext_obj:value_provider, ext_part:number):void{
        if(ext_obj == null){
            //throw an error
        }

        this.set_part_b_constraint(std_function.external());

        manager.establish_extern_constraint(this, PART_B, ext_obj, ext_part);

        this.mark_part_b_ood();
    }

    public set_this_part_b_constraint(ext_cnstr:std_ext_constraint):void{
        this.set_part_b_constraint_ext(ext_cnstr, 0);
        ext_cnstr.set_self_obj(this);
    }

    public marked_ood():number{
        return this._constraint_flags & OOD_BITS;
    }

    public mark_ood(coord_code:number):void{
        switch(coord_code){
            case X: this.mark_x_ood(); break;
            case Y: this.mark_y_ood(); break;
            case W: this.mark_w_ood(); break;
            case H: this.mark_h_ood(); break;
            case VISIBLE: this.mark_visible_ood(); break;
            case ENABLED: this.mark_enabled_ood(); break;
            case PART_A: this.mark_part_a_ood(); break;
            case PART_B: this.mark_part_b_ood(); break;
            default:
                //throw an error
        }
    }

    public mark_all_ood():void{
        this.mark_x_ood();
        this.mark_y_ood();
        this.mark_w_ood();
        this.mark_h_ood();
        this.mark_visible_ood();
        this.mark_enabled_ood();
        this.mark_part_a_ood();
        this.mark_part_b_ood();
    }

    public mark_x_ood():void{
        if((this._constraint_flags & X_OOD) != 0){
            return;
        }

        this._constraint_flags |= X_OOD;

        this.ood_inform_all(X);
    }

    public mark_y_ood():void{
        if((this._constraint_flags & Y_OOD) != 0){
            return;
        }

        this._constraint_flags |= Y_OOD;

        this.ood_inform_all(Y);
    }

    public mark_w_ood():void{
        if((this._constraint_flags & W_OOD) != 0){
            return;
        }

        this._constraint_flags |= W_OOD;

        this.ood_inform_all(W);
    }

    public mark_h_ood():void{
        if((this._constraint_flags & H_OOD) != 0){
            return;
        }

        this._constraint_flags |= H_OOD;

        this.ood_inform_all(H);
    }

    public mark_visible_ood():void{
        if((this._constraint_flags & VISIBLE_OOD) != 0){
            return;
        }

        this._constraint_flags |= VISIBLE_OOD;

        this.ood_inform_all(VISIBLE);
    }

    public mark_enabled_ood():void{
        if((this._constraint_flags & ENABLED_OOD) != 0){
            return;
        }

        this._constraint_flags |= ENABLED_OOD;

        this.ood_inform_all(ENABLED);
    }

    public mark_part_a_ood():void{
        if((this._constraint_flags & PART_A_OOD) != 0){
            return;
        }

        this._constraint_flags |= PART_A_OOD;

        this.ood_inform_all(PART_A);
    }

    public mark_part_b_ood():void{
        if((this._constraint_flags & PART_B_OOD) != 0){
            return;
        }

        this._constraint_flags |= PART_B_OOD;

        this.ood_inform_all(PART_B);
    }

    protected ood_inform_all(which_part:number):void{
        var ch:interactor;
        var have_ext:boolean = false;
        var notify_list:Array<consumer_part_ref>; //TODO: confirm list item type
        var notif:consumer_part_ref;

        this.inform_ood(std_encoding_consts.OBJCODE_SELF, which_part, 0);

        if(this.parent() != null){
            this.parent().inform_ood(std_encoding_consts.OBJCODE_SOME_CHILD,which_part,this.child_index());
        }

        if(this.next_sibling() != null){
            this.next_sibling().inform_ood(std_encoding_consts.OBJCODE_PREV_SIBLING,which_part,0);
        }

        if(this.prev_sibling() != null){
            this.prev_sibling().inform_ood(std_encoding_consts.OBJCODE_NEXT_SIBLING,which_part,0);
        }

        for(var i:number = 0; i < this.num_children(); i++){
            ch = this.child(i);
            if(ch != null){
                ch.inform_ood(std_encoding_consts.OBJCODE_PARENT,which_part,0);
            }
        }

        switch(which_part){
            case X: have_ext = this.constraint_flag_is_set(X_HAS_EXT_NOTIFY); break;
            case Y: have_ext = this.constraint_flag_is_set(Y_HAS_EXT_NOTIFY); break;
            case W: have_ext = this.constraint_flag_is_set(W_HAS_EXT_NOTIFY); break;
            case H: have_ext = this.constraint_flag_is_set(H_HAS_EXT_NOTIFY); break;
            case VISIBLE: have_ext = this.constraint_flag_is_set(VISIBLE_HAS_EXT_NOTIFY); break;
            case ENABLED: have_ext = this.constraint_flag_is_set(ENABLED_HAS_EXT_NOTIFY); break;
            case PART_A: have_ext = this.constraint_flag_is_set(PART_A_HAS_EXT_NOTIFY); break;
            case PART_B: have_ext = this.constraint_flag_is_set(PART_B_HAS_EXT_NOTIFY); break;
        }

        if(have_ext){
            notify_list = manager.get_ood_notify(this, which_part);
            if(notify_list != null){
                for(var i:number = 0; i < notify_list.length; i++){
                    notif = notify_list.at(i) as consumer_part_ref;
                    notif.obj.value_ood(notif.part_num, this, which_part);
                }
            }
        }
    }

    public mark_reparented_ood():void{
        if((this.marked_ood() & X) != 0){
            this.ood_inform_all(X);
        } else {
            this.mark_x_ood();
        }
        if((this.marked_ood() & Y) != 0){
            this.ood_inform_all(Y);
        } else {
            this.mark_y_ood();
        }
        if((this.marked_ood() & W) != 0){
            this.ood_inform_all(W);
        } else {
            this.mark_w_ood();
        }
        if((this.marked_ood() & H) != 0){
            this.ood_inform_all(H);
        } else {
            this.mark_h_ood();
        }
    }

    public inform_ood(from_type:number,from_part:number,nth_child:number):void{
        if(from_part == X || from_part == W){
            if(std_constraint_impl.the_impl().depends_on(this._x_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_x_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._w_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_w_ood();
            }

            if((this._constraint_flags & VISIBLE_IS_HORIZONTAL) != 0 && std_constraint_impl.the_impl().depends_on(this._visible_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_visible_ood();
            }

            if((this._constraint_flags & ENABLED_IS_HORIZONTAL) != 0 && std_constraint_impl.the_impl().depends_on(this._enabled_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_enabled_ood();
            }

            if((this._constraint_flags & PART_A_IS_HORIZONTAL) != 0 && std_constraint_impl.the_impl().depends_on(this._part_a_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_part_a_ood();
            }
            
            if((this._constraint_flags & PART_B_IS_HORIZONTAL) != 0 && std_constraint_impl.the_impl().depends_on(this._part_b_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_part_b_ood();
            }
        } else if (from_part == Y || from_part == H){
            if(std_constraint_impl.the_impl().depends_on(this._y_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_y_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._h_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_h_ood();
            }

            if((this._constraint_flags & VISIBLE_IS_HORIZONTAL) == 0 && std_constraint_impl.the_impl().depends_on(this._visible_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_visible_ood();
            }

            if((this._constraint_flags & ENABLED_IS_HORIZONTAL) == 0 && std_constraint_impl.the_impl().depends_on(this._enabled_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_enabled_ood();
            }

            if((this._constraint_flags & PART_A_IS_HORIZONTAL) == 0 && std_constraint_impl.the_impl().depends_on(this._part_a_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_part_a_ood();
            }
            
            if((this._constraint_flags & PART_B_IS_HORIZONTAL) == 0 && std_constraint_impl.the_impl().depends_on(this._part_b_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_part_b_ood();
            }
        } else {
            if(std_constraint_impl.the_impl().depends_on(this._x_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_x_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._w_constraint,this,from_type,from_part,nth_child,std_encoding_consts.HORIZONTAL)){
                this.mark_w_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._y_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_y_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._h_constraint,this,from_type,from_part,nth_child,std_encoding_consts.VERTICAL)){
                this.mark_h_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._visible_constraint, this, from_type, from_part,nth_child,0)){
                this.mark_visible_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._enabled_constraint, this, from_type, from_part,nth_child,0)){
                this.mark_enabled_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._part_a_constraint, this, from_type, from_part,nth_child,0)){
                this.mark_part_a_ood();
            }

            if(std_constraint_impl.the_impl().depends_on(this._part_b_constraint, this, from_type, from_part,nth_child,0)){
                this.mark_part_b_ood();
            }
        }
    }

    public handle_cycle(part_code:number):boolean{
        return manager.handle_cycle(this,part_code);//TODO: may create a loop? check naming convention works
    }

    public eval(coord_code:number):void{
        switch(coord_code){
            case X: this.eval_x(); break;
            case Y: this.eval_y(); break;
            case W: this.eval_w(); break;
            case H: this.eval_h(); break;
            case VISIBLE: this.eval_visible(); break;
            case ENABLED: this.eval_enabled(); break;
            case PART_A: this.eval_part_a(); break;
            case PART_B: this.eval_part_b(); break;
            default:
                //throw an error
        }
    }

    public eval_x():void{
        var v:number;

        if((this._constraint_flags & X_IN_PROCESS) != 0){
            this._constraint_flags &= ~X_IN_PROCESS;
            if(!this.handle_cycle(X)){
                this._constraint_flags &= ~X_OOD;
                return;
            }
        }

        if((this._constraint_flags & X_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~X_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._x_constraint)){
            this._constraint_flags |= X_IN_PROCESS;
        }

        v = std_constraint_impl.the_impl.eval(this._x_constraint, this, X,std_encoding_consts.HORIZONTAL);

        this._constraint_flags &= ~X_IN_PROCESS;

        this.set_raw_x(v);
    }

    public eval_y():void{
        var v:number;

        if((this._constraint_flags & Y_IN_PROCESS) != 0){
            this._constraint_flags &= ~Y_IN_PROCESS;
            if(!this.handle_cycle(Y)){
                this._constraint_flags &= ~Y_OOD;
                return;
            }
        }

        if((this._constraint_flags & Y_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~Y_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._y_constraint)){
            this._constraint_flags |= Y_IN_PROCESS;
        }

        v = std_constraint_impl.the_impl.eval(this._y_constraint, this, Y,std_encoding_consts.VERTICAL);

        this._constraint_flags &= ~Y_IN_PROCESS;

        this.set_raw_y(v);
    }

    public eval_w():void{
        var v:number;

        if((this._constraint_flags & W_IN_PROCESS) != 0){
            this._constraint_flags &= ~W_IN_PROCESS;
            if(!this.handle_cycle(W)){
                this._constraint_flags &= ~W_OOD;
                return;
            }
        }

        if((this._constraint_flags & W_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~W_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._w_constraint)){
            this._constraint_flags |= W_IN_PROCESS;
        }

        v = std_constraint_impl.the_impl.eval(this._w_constraint, this, W,std_encoding_consts.HORIZONTAL);

        this._constraint_flags &= ~W_IN_PROCESS;

        this.set_raw_w(v);
    }

    public eval_h():void{
        var v:number;

        if((this._constraint_flags & H_IN_PROCESS) != 0){
            this._constraint_flags &= ~H_IN_PROCESS;
            if(!this.handle_cycle(H)){
                this._constraint_flags &= ~H_OOD;
                return;
            }
        }

        if((this._constraint_flags & H_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~H_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._h_constraint)){
            this._constraint_flags |= H_IN_PROCESS;
        }

        v = std_constraint_impl.the_impl.eval(this._h_constraint, this, H,std_encoding_consts.VERTICAL);

        this._constraint_flags &= ~H_IN_PROCESS;

        this.set_raw_h(v);
    }

    public eval_visible():void{
        var hv:number;
        var val:boolean;

        if((this._constraint_flags & VISIBLE_IN_PROCESS) != 0){
            this._constraint_flags &= ~VISIBLE_IN_PROCESS;
            if(!this.handle_cycle(VISIBLE)){
                this._constraint_flags &= ~VISIBLE_OOD;
                return;
            }
        }

        if((this._constraint_flags & VISIBLE_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~VISIBLE_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._visible_constraint)){
            this._constraint_flags |= VISIBLE_IN_PROCESS;
        }

        if((this._constraint_flags & VISIBLE_IS_HORIZONTAL) != 0){
            hv = std_encoding_consts.HORIZONTAL;
        } else {
            hv = std_encoding_consts.VERTICAL;
        }

        val = std_constraint_impl.the_impl().eval(this._visible_constraint, this, VISIBLE,hv) != 0;

        this._constraint_flags &= ~VISIBLE_IN_PROCESS;

        this.set_raw_visible(val);
    }

    public eval_enabled():void{
        var hv:number;
        var val:boolean;

        if((this._constraint_flags & ENABLED_IN_PROCESS) != 0){
            this._constraint_flags &= ~ENABLED_IN_PROCESS;
            if(!this.handle_cycle(ENABLED)){
                this._constraint_flags &= ~ENABLED_OOD;
                return;
            }
        }

        if((this._constraint_flags & ENABLED_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~ENABLED_OOD;

        if(!std_constraint_impl.the_impl().is_none(this._enabled_constraint)){
            this._constraint_flags |= ENABLED_IN_PROCESS;
        }

        if((this._constraint_flags & ENABLED_IS_HORIZONTAL) != 0){
            hv = std_encoding_consts.HORIZONTAL;
        } else {
            hv = std_encoding_consts.VERTICAL;
        }

        val = std_constraint_impl.the_impl().eval(this._enabled_constraint, this, ENABLED,hv) != 0;

        this._constraint_flags &= ~ENABLED_IN_PROCESS;

        this.set_raw_enabled(val);
    }

    public eval_part_a():void{
        var hv:number;
        var val:number;

        if((this._constraint_flags & PART_A_IN_PROCESS) != 0){
            this._constraint_flags &= ~PART_A_IN_PROCESS;
            if(!this.handle_cycle(PART_A)){
                this._constraint_flags &= ~PART_A_OOD;
                return;
            }
        }

        if((this._constraint_flags & PART_A_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~this.mark_part_a_ood;

        if(!std_constraint_impl.the_impl().is_none(this._part_a_constraint)){
            this._constraint_flags |= PART_A_IN_PROCESS;
        }

        if((this._constraint_flags & PART_A_IS_HORIZONTAL) != 0){
            hv = std_encoding_consts.HORIZONTAL;
        } else {
            hv = std_encoding_consts.VERTICAL;
        }

        val = std_constraint_impl.the_impl().eval(this._part_a_constraint, this, PART_A, hv);

        this._constraint_flags &= ~PART_A_IN_PROCESS;

        this.set_raw_part_a(val);
    }

    public eval_part_b():void{
        var hv:number;
        var val:number;

        if((this._constraint_flags & PART_B_IN_PROCESS) != 0){
            this._constraint_flags &= ~PART_B_IN_PROCESS;
            if(!this.handle_cycle(PART_B)){
                this._constraint_flags &= ~PART_B_OOD;
                return;
            }
        }

        if((this._constraint_flags & PART_B_OOD) == 0){
            return;
        }

        this._constraint_flags &= ~this.mark_part_b_ood;

        if(!std_constraint_impl.the_impl().is_none(this._part_b_constraint)){
            this._constraint_flags |= PART_B_IN_PROCESS;
        }

        if((this._constraint_flags & PART_B_IS_HORIZONTAL) != 0){
            hv = std_encoding_consts.HORIZONTAL;
        } else {
            hv = std_encoding_consts.VERTICAL;
        }

        val = std_constraint_impl.the_impl().eval(this._part_b_constraint, this, PART_B, hv);

        this._constraint_flags &= ~PART_B_IN_PROCESS;

        this.set_raw_part_b(val);
    }

    public get_external_constraint(for_part:number):provider_part_ref{
        return LockManager.find_extern_constraint(this, for_part);
    }

    public get_value(part_number:number):Object{
        switch(part_number){
            case X: return new Integer(this.x()); //TODO: why are we returning an object with a value instead of a number
            case Y: return new Integer(this.y());
            case W: return new Integer(this.w());
            case H: return new Integer(this.h());
            case VISIBLE: return new Integer(this.visible());
            case ENABLED: return new Integer(this.enabled());
            case PART_A: return new Integer(this.part_a());
            case PART_B: return new Integer(this.part_b());
            default:
                //throw an error
        }
    }

    public attach_dependent(on_part_num:number,dep_obj:value_consumer, dep_part:number):void{
        switch(on_part_num){
            case X: this.set_constraint_flag_bit(X_HAS_EXT_NOTIFY); break;
            case Y: this.set_constraint_flag_bit(Y_HAS_EXT_NOTIFY); break;
            case W: this.set_constraint_flag_bit(W_HAS_EXT_NOTIFY); break;
            case H: this.set_constraint_flag_bit(H_HAS_EXT_NOTIFY); break;
            case VISIBLE: this.set_constraint_flag_bit(VISIBLE_HAS_EXT_NOTIFY); break;
            case ENABLED: this.set_constraint_flag_bit(ENABLED_HAS_EXT_NOTIFY); break;
            case PART_A: this.set_constraint_flag_bit(PART_A_HAS_EXT_NOTIFY); break;
            case PART_B: this.set_constraint_flag_bit(PART_B_HAS_EXT_NOTIFY); break;
            default:
                //throw an error
        }

        manager.add_to_ood_notify(this, on_part_num, dep_obj, dep_part);
    }

    public detach_dependent(on_part_num:number, dep_obj:value_consumer, dep_part:number):void{
        var empty:boolean;
        if(on_part_num < X || on_part_num > PART_B){
            //throw an error
        }

        empty = manager.remove_ood_notify(this, on_part_num, dep_obj, dep_part);

        if(empty){
            switch(on_part_num){
                case X: this.clear_constraint_flag_bit(X_HAS_EXT_NOTIFY); break;
                case Y: this.clear_constraint_flag_bit(Y_HAS_EXT_NOTIFY); break;
                case W: this.clear_constraint_flag_bit(W_HAS_EXT_NOTIFY); break;
                case H: this.clear_constraint_flag_bit(H_HAS_EXT_NOTIFY); break;
                case VISIBLE: this.clear_constraint_flag_bit(VISIBLE_HAS_EXT_NOTIFY); break;
                case ENABLED: this.clear_constraint_flag_bit(ENABLED_HAS_EXT_NOTIFY); break;
                case PART_A: this.clear_constraint_flag_bit(PART_A_HAS_EXT_NOTIFY); break;
                case PART_B: this.clear_constraint_flag_bit(PART_B_HAS_EXT_NOTIFY); break;
            }
        }
    }

    public value_ood(for_part_here:number, prov_obj:value_provider,prov_part:number):void{
        switch(for_part_here){
            case X: this.mark_x_ood(); break;
            case Y: this.mark_y_ood(); break;
            case W: this.mark_w_ood(); break;
            case H: this.mark_h_ood(); break;
            case VISIBLE: this.mark_visible_ood(); break;
            case ENABLED: this.mark_enabled_ood(); break;
            case PART_A:  this.mark_part_a_ood(); break;
            case PART_B:  this.mark_part_b_ood(); break;
            default:
                //throw an error
        }
    }
    
    public custom_fun1(val1:number,const_val:number):number{ //TODO: what is the utility of this section?
        return val1+const_val;
    }

    public custom_fun2(val1:number, val2:number, const_val:number):number{
        return val1 + val2 + const_val;
    }

    public configure():void{
        var chld:interactor;

        if(!this.visible()){
            return;
        }

        this.eval_x();
        this.eval_y();
        this.eval_w();
        this.eval_h();

        this.enabled();
        this.part_a();
        this.part_b();

        for(var i:number = 0; i < num_children();i++){
            chld = this.child(i);
            if(chld != null){
                chld.configure();
            }
        }
    }

    public inside_bounds(pt_x:number, pt_y:number):boolean{
        return (new Rectangle(0,0,w(),h())).constains(pt_x,pt_y);
    }

    public picked_by(pt_x:number, pt_y:number):boolean{ //TODO: what is the point of this
        return this.inside_bounds(pt_x,pt_y);
    }

    public pick(pt_x:number,pt_y:number, pick_list:pick_collector):void{
        if(this.enabled() && this.visible() && this.picked_by(pt_x,pt_y)){
            this.pick_within_children(pt_x, pt_y, pick_list);
            pick_list.report_pick(this);
        }
    }

    protected pick_within_children(pt_x:number, pt_y:number, pick_list:pick_collector):void{
        var child_point:Point;
        var ch:interactor;

        for(var i:number = this.num_children()-1; i >= 0; i--){
            ch = child(i);
            if(ch != null){
                child_point = ch.into_local(new Point(pt_x,pt_y));
                ch.pick(child_point.x, child_point.y,pick_list);
            }
        }
    }

    public callback_obj():callback_object{
        return null;
    }

    public set_callback_obj(callbk:callback_object):void{
        //throw an error
    }

    public first_callback_num():number{
        return 0;
    }

    public last_callback_num():number{
        return -1;
    }

    public do_callback(evt:event):void{
        this.do_callback(evt, this.first_callback_num(),null);
    }

    public do_this_callback(evt:event, callback_num:number, callback_info:Object):void{ //TODO: was called do_callback
        if(this.callback_obj() != null){
            this.callback_obj().callback(this, evt, callback_num, callback_info);
        }
    }

    public num_actions():number{
        return this.last_callback_num() + 1;
    }

    public do_this_action(action_num:number, evt:event, parm:Object):void{ //TODO: was called do_action
        if(action_num >= this.first_callback_num() && action_num <= this.last_callback_num()){
            this.do_this_callback(evt, action_num,parm);
        } else {
            //throw an error
        }
    }

    public do_action(evt:event):void{
        this.do_this_action(0,evt,null);
    }

    public traverse_and_collect(traversal_kind:number, traversal_order:number, inclusion_test:interactor_pred, continue_test:interactor_pred, xform_parent_to_child:traversal_xform, parameters:Object, collection_result:pick_collector):void{
        var i:number;
        var ch:interactor;

        switch(traversal_order){
            default:
                //throw an error
            case TRAV_DRAW:
            case TRAV_PRE:
                this.traverse_and_collect_parent(traversal_kind, inclusion_test, parameters, collection_result);
                this.traverse_and_collect_children(traversal_kind, traversal_order, true, inclusion_test, continue_test, xform_parent_to_child, parameters, collection_result);
                break;
            case TRAV_PICK:
                this.traverse_and_collect_children(traversal_kind, traversal_order, false, inclusion_test, continue_test, xform_parent_to_child, parameters, collection_result);
                this.traverse_and_collect_parent(traversal_kind, inclusion_test, parameters, collection_result);
                break;
            case TRAV_POST:
                this.traverse_and_collect_children(traversal_kind, traversal_order, true, inclusion_test, continue_test, xform_parent_to_child, parameters, collection_result);
                this.traverse_and_collect_parent(traversal_kind, inclusion_test, parameters, collection_result);
                break;
        }
    }

    protected traverse_and_collect_parent(traversal_kind:number, inclusion_test:interactor_pred, parameters:Object, collection_result:pick_collector):void{
        if(inclusion_test == null || inclusion_test.test(this,parameters)){
            if(collection_result != null){
                collection_result.report_pick(this, parameters);
            }
        }
    }

    public traverse_and_collect_children(traversal_kind:number, traversal_order:number,l_to_r:boolean, inclusion_test:interactor_pred,continue_test:interactor_pred,xform_parent_to_child:traversal_xform, parameters:Object,collection_result:pick_collector):void{
        var i:number;
        var ch:interactor;
        var ch_parms:Object;

        if(continue_test != null && !continue_test.test(this, parameters)){
            return;
        }

        for(var i:number = (l_to_r) ? 0 : this.num_children()-1; (l_to_r) ? (i < this.num_children()) : (i >= 0); i += ((l_to_r) ? 1 : -1)){
            ch = this.child(i);
            if(ch != null){
                if(xform_parent_to_child != null){
                    ch_parms = xform_parent_to_child.xform(parameters, ch, i);
                } else {
                    ch_parms = parameters;
                }

                ch.traverse_and_collect(traversal_kind, traversal_order, inclusion_test, continue_test, xform_parent_to_child, ch_parms, collection_result);
            }
        }
    }

    public readonly flag_is_set(mask_value:number):boolean{ //TODO: why are these final? (also asked in java)
        return (this._flags & mask_value) == mask_value;
    }

    protected readonly set_flag_bit(mask_value:number):void;
    protected readonly set_flag_bit(mask_value:number, v?:boolean):void{
        if(v == true || undefined){ //TODO: confirm logic
            this._flags |= (mask_value & 0xffffffff);
        } else {
            this._flags &= ~mask_value;
        }
    }

    protected readonly clear_flag_bit(mask_value:number):void{
        this._flags &= ~mask_value;
    }

    public readonly constraint_flag_is_set(mask_value:number):boolean{
        return (this._constraint_flags & mask_value) == mask_value;
    }

    protected readonly set_constraint_flag_bit(mask_value:number):void;
    protected readonly set_constraint_flag_bit(mask_value:number, v?:boolean):void{
        if(v == true || undefined){
            this._constraint_flags |= (mask_value & 0xffffffff);
        } else {
            this._constraint_flags &= ~mask_value;
        }
    }

    protected readonly clear_constraint_flag_bit(mask_value:number):void{
        this._constraint_flags &= ~mask_value;
    }

    protected enter_local_coordinates(parent_draw:drawable):drawable{
        if(this.parent() != null){
            this._clip_bounds = parent_draw.get_clip_bounds();

            parent_draw.translate(this.x(),this.y());

            parent_draw.clip_rect(0,0,this.w(),this.h());
        }
        return parent_draw;
    }

    protected exit_local_coords(parent_draw:drawable, local_draw:drawable):void{
        if(this.parent()!=null){
            local_draw.translate(-(this.x()),-(this.y()));

            local_draw.set_clip(this._clip_bounds.x, this._clip_bounds.y, this._clip_bounds.width, this._clip_bounds.height);
        }
    }

    public static trivial_reject_bound(d:drawable, bounding_box:Rectangle):boolean{ //TODO: was trivial_reject
        var clip:Rectangle = d.getClipBounds(); 
        return (clip != null) && !clip.intersects(bounding_box);
    }

    public trivial_reject(d:drawable):boolean{
        return this.trivial_reject_bound(d,this.bound());
    }

    public draw_self(parent_d):void{
        var local_d:drawable;

        if(this.visible() && !this.trivial_reject(parent_d)){
            local_d = this.enter_local_coordinates(parent_d);

            if(local_d.start_interactor_draw(this)){
                this.draw_self_local(local_d);
            }

            local_d.end_interactor_draw(this);

            this.exit_local_coords(parent_d,local_d);
        }
        this.damage_fixed();
    }

    protected draw_self_local(d:drawable):void{
        this.draw_children(d);
    }

    protected draw_children(d:drawable):void{
        var chld:interactor;

        for(var i:number = 0; i < this.num_children(); i++){
            chld = this.child(i);
            if(chld != null){
                chld.draw_self(d);
            }
        }
    }

    protected damage_fixed():void{
        this.clear_flag_bit(DAMAGED);
    }

    public damage_self_pt_sz(top_left:Point,sz:Dimension):void{ //TODO: was named damage_self
        this.damage_self_full(this,null,top_left,sz);
    }

    public damage_self_coords(left:number, top:number, wid:number, hi:number):void{ //TODO: was damage_self -- also shoudl lef tand top be x and y?
        this.damage_self_full(this, null, new Point(left,top), new Dimension(wid,hi)); //TODO: fix new Dimension syntax
    }

    public damage_self():void{ //TODO: was most called damage_self
        this.damage_self_full(this, null, new Point(0,0), new Dimension (this._w, this._h));
    }

    public damage_from_child(originator: interactor, user_info: Object, top_left: Point, sz: Dimension):void{
        this.damage_self_full(originator, user_info, top_left, sz);
    }

    public damage_self_info(user_info:Object):void{ //TODO: combine sub-versions of damage self into one that calls the full version
        this.damage_self_full(this, user_info, new Point(0,0), new Dimension(this._w,this._h));
    }

    public damage_self_full(originator: interactor, user_info: Object, top_left: Point, sz: Dimension):void{
        var parent_tl: Point;
        var p: interactor;

        this.set_flag_bit(DAMAGED);

        p = this.parent();
        if(p != null){
            top_left.x = top_left.x + this._x;
            top_left.y = top_left.y + this._y;
            p.damage_from_child(originator, user_info, top_left, sz);
        }
    }

    public num_feature_points():number{
        return 5;
    }

    public feature_point(indx:number):Point{
        switch(indx){
            default:
            case FEATURE_TOP_LEFT:
                return new Point(0,0);
            case FEATURE_TOP_RIGHT:
                return new Point(this.w()-1,0);
            case FEATURE_BOTTOM_LEFT:
                return new Point(0,this.h()-1);
            case FEATURE_BOTTOM_RIGHT:
                return new Point(this.w()-1,this.h()-1);
            case FEATURE_CENTER:
                return new Point(this.w()/2, this.h()/2);    
        }
    }

    public feature_point_enabled(indx:number):boolean{
        return (indx >= 0) && (indx < FIRST_FREE_FEATURE);
    }

    public drag_feature_point():number{
        return FEATURE_TOP_LEFT; 
    }

    public focus_set_enter(cause_evt:event, of_agent:focus_dispatch_agent, user_info:Object):void{
        //TODO: why ignored by default?
    }

    public focus_set_exit(cause_evt:event, of_agent:focus_dispatch_agent, user_info:Object):void{
        //TODO: why ignored by default?
    }

    public filter_pt(original_pt:Point, obj:interactor, feature_pt:Point):Point{
        return original_pt;
    }

    public user_data():Enumeration{
        var result:Enumeration;

        if(this._user_data == null){
            result = (new Array(0)).elements(); //TODO: implement elements to return Enumerations
        } else {
            result = this._user_data.elements();
            result.nextElement(); // skips the user_info slot
        }

        return result;
    }

    public add_user_datum(datum:Object):void{
        if(this._user_data == null){
            this._user_data = new Array(2); //TODO: check capacity increment
            this._user_data.addElement(null); //TODO: confirm Typescript syntax
        }
        this._user_data.addElement(datum); //TODO: confirm Typescript syntax
    }

    public remove_user_datum(datum:Object):boolean{
        var result:boolean = false;

        if(this._user_data == null){
            //throw an error
        } else if(this._user_data.size() < 2){
            //throw an error
        } else {
            var index:number = this._user_data.indexOf(datum,1);
            if(index > 0){
                this._user_data.removeElementAt(index);
                result = true;
            } else {
                //throw an error
            }
        }
        return result;
    }

    public user_info():Object{
        var result:Object = null;
        if(this._user_data != null){
            result = this._user_data.at(0);
        }
        return result;
    }

    public set_user_info(user_inf:Object):void{
        if(this._user_data == null) {
            this._user_data = new Array(1); //TODO: check capacity increment
            this._user_data.addElement(user_inf);
        } else {
            this._user_data.setElementAt(user_inf,0);
        }
    }

    //_____these are all style functions -- unclear if they are still needed______
    public static register_resource_names():void{

    }

    public set_style_lock(lock_v:boolean):void{
        this.set_flag_bit(STYLE_LOCKED, lock_v);
    }

    public style_change_local():void{
        if(!this.flag_is_set(STYLE_LOCKED)){
            this.restyle(style_manager.current_style());
        }
    }

    public style_change():void{
        var i:number;

        this.style_change_local();

        for(var i:number = 0; i < this.num_children(); i++){
            this.child(i).style_change();
        }
    }

    public restyle(new_style:style):void{
        if(!this.flag_is_set(STYLE_LOCKED)){
            restyle_look_resources(new_style);
            new_look_configure();
        }
    }

    protected restyle_look_resources(new_style:style):void{

    }

    protected new_look_configure():void{

    }

    public flag_string():string{
        var result:StringBuffer = new StringBuffer();

        if (this.constraint_flag_is_set(IS_VISIBLE)){
            result.append("IS_VISIBLE ");
        }
        if (this.constraint_flag_is_set(IS_ENABLED)){
            result.append("IS_ENABLED ");
        } 
        if (this.constraint_flag_is_set(SUPPORTS_CHILDREN)){
            result.append("SUPPORTS_CHILDREN ");
        }
        if (this.flag_is_set(FIXED_CHILDREN)){
            result.append("FIXED_CHILDREN ");
        }
        if (this.flag_is_set(DAMAGED)){
            result.append("DAMAGED ");
        }
        if (this.flag_is_set(STYLE_LOCKED)){
            result.append("STYLE_LOCKED ");
        } 

        return result.toString();
    }

    public constraint_flag_string():string{
        var result:StringBuffer = new StringBuffer();

        if (this.constraint_flag_is_set(X_OOD)){
            result.append("X_OOD ");
        }
        if (this.constraint_flag_is_set(Y_OOD)){
            result.append("Y_OOD ");
        }
        if (this.constraint_flag_is_set(W_OOD)){
            result.append("W_OOD ");
        }
        if (this.constraint_flag_is_set(H_OOD)){
            result.append("H_OOD ");
        }
        if (this.constraint_flag_is_set(VISIBLE_OOD)){
            result.append("VISIBLE_OOD ");
        }
        if (this.constraint_flag_is_set(ENABLED_OOD)){
            result.append("ENABLED_OOD ");
        }
        if (this.constraint_flag_is_set(PART_A_OOD)){
            result.append("PART_A_OOD ");
        }
        if (this.constraint_flag_is_set(PART_B_OOD)){
            result.append("PART_B_OOD ");
        }
        if (this.constraint_flag_is_set(X_IN_PROCESS)){
            result.append("X_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(Y_IN_PROCESS)){
            result.append("Y_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(W_IN_PROCESS)){
            result.append("W_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(H_IN_PROCESS)){
            result.append("H_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(VISIBLE_IN_PROCESS)){
            result.append("VISIBLE_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(ENABLED_IN_PROCESS)){
            result.append("ENABLED_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(PART_A_IN_PROCESS)){
            result.append("PART_A_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(PART_B_IN_PROCESS)){
            result.append("PART_B_IN_PROCESS ");
        }
        if (this.constraint_flag_is_set(X_HAS_EXT_NOTIFY)){
            result.append("X_HAS_EXT_NOTIFY ");
        } 
        if (this.constraint_flag_is_set(Y_HAS_EXT_NOTIFY)){
            result.append("Y_HAS_EXT_NOTIFY ");
        }
        if (this.constraint_flag_is_set(W_HAS_EXT_NOTIFY)){
            result.append("W_HAS_EXT_NOTIFY ");
        }
        if (this.constraint_flag_is_set(H_HAS_EXT_NOTIFY)){
            result.append("H_HAS_EXT_NOTIFY ");
        }
        if (this.constraint_flag_is_set(VISIBLE_HAS_EXT_NOTIFY)){
            result.append("VISIBLE_HAS_EXT_NOTIFY ");
        } 
        if (this.constraint_flag_is_set(ENABLED_HAS_EXT_NOTIFY)){
            result.append("ENABLED_HAS_EXT_NOTIFY ");
        }
        if (this.constraint_flag_is_set(PART_A_HAS_EXT_NOTIFY)){
            result.append("PART_A_HAS_EXT_NOTIFY ");
        }
        if (this.constraint_flag_is_set(PART_B_HAS_EXT_NOTIFY)){
            result.append("PART_B_HAS_EXT_NOTIFY ");
        }
        if (this.flag_is_set(VISIBLE_IS_HORIZONTAL)){
            result.append("VISIBLE_IS_HORIZONTAL ");
        }
        if (this.flag_is_set(ENABLED_IS_HORIZONTAL)){
            result.append("ENABLED_IS_HORIZONTAL ");
        }
        if (this.flag_is_set(PART_A_IS_HORIZONTAL)){
            result.append("PART_A_IS_HORIZONTAL ");
        }
        if (this.flag_is_set(PART_B_IS_HORIZONTAL)){
            result.append("PART_B_IS_HORIZONTAL ");
        }

        return result.toString();
    }

    public toString():string{
        var result:StringBuffer = new StringBuffer();

        result.append(getClass().getName());
        result.append(":[x="); result.append(x());
        result.append(", y="); result.append(y());
        result.append(", w="); result.append(w());
        result.append(", h="); result.append(h());
        result.append(", flags={"); 
        result.append(this.flag_string());
        result.append(this.constraint_flag_string());
        result.append("}]");

        return result.toString();
    }

    public tag_str():string{
        return getClass().getName() + ":" + hashCode(); 
    }

}
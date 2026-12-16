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

    public set_x(v:number):void{
        if((active_constraints()&X) != 0){ //TODO: implement functions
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
        if((active_constraints()&Y)!=0){ //TODO: implement functions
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
        if((active_constraints() & W) != 0){
            //throw an error
        }

        if(v!=this._w){
            this.set_raw_w(v);
            this.mark_w_ood();
        }
    }

    protected set_intrinsic_w(wv:number):void{
        if((W & intrinsic_constraints())==0){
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
        if((active_constraints() & H) != 0){
            //throw error
        }
        if (v != this._h){
            this.set_raw_h(v);
            this.mark_h_ood();
        }
    }

    protected set_intrinsic_h(hv:number):void{
        if((H & intrinsic_constraints()) == 0){
            //throw error
        }

        if(hv != this._h){
            this.set_raw_h(hv);
            this.mark_h_ood();
        }
    }

    public visible():boolean{ //TODO: implement eval and flag set
        eval_visible();
        return flag_is_set(IS_VISIBLE);
    }

    protected set_raw_visible(v:boolean):void{
        if(v != flag_is_set(IS_VISIBLE)){
            set_flag_bit(IS_VISIBLE, v);
            this.damage_self();
        }
    }

    public set_visible(v:boolean):void{
        if((active_constraints() & VISIBLE) != 0){
            //throw an error
        }

        if(v != flag_is_set(IS_VISIBLE)){
            this.set_raw_visible(v);
            mark_visible_ood();
        }
    }

    public enabled():boolean{
        eval_enabled();
        return flag_is_set(IS_ENABLED);
    }

    protected set_raw_enabled(v:boolean):void{
        if (v!=flag_is_set(IS_ENABLED)){
            set_flag_bit(IS_ENABLED,v);
            this.damage_self();
        }
    }

    public set_enabled(v:boolean){
        if((active_constraints() & EABLED) != 0){
            //throw error
        }
        if(v != this.enabled()){
            this.set_raw_enabled(v);
            mark_enabled_ood();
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
        return flag_is_set(SUPPORTS_CHILDREN);
    }

    public fixed_children():boolean{
        return flag_is_set(FIXED_CHILDREN);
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

        if(flag_is_set(FIXED_CHILDREN)){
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
        if(flag_is_set(FIXED_CHILDREN)){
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
        if(flag_is_set(FIXED_CHILDREN)){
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
        return new std_constraint(this._x_constraint, std_encoding_const.HORIZONTAL);
    }

    public y_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._y_constraint, std_encoding_const.VERTICAL);
    }

    public w_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._w_constraint, std_encoding_const.HORIZONTAL);
    }

    public h_constraint():constraint{//TODO: implement std_constraint()
        return new std_constraint(this._h_constraint, std_encoding_const.VERTICAL);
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

    public set_x_constraint(a_constraint:constraint):void;
    public set_x_constraint(ext_obj:value_provider, ext_part:number):void;
    public set_x_constraint(a_constraint?:constraint,ext_obj?:value_provider,ext_part?:number):void{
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






    public damage_self():void;
    public damage_self(originator?: interactor, user_info?: Object, top_left?: Point, sz?: Dimension):void{
        var parent_tl: Point;
        var p: interactor;

        set_flag_bit(DAMAGED);

        p = this.parent();
        if(p != null){
            top_left.x = top_left.x + this._x;
            top_left.y = top_left.y + this._y;
            p.damage_from_child(originator, user_info, top_left, sz);
        }
    }

    damage_from_child(originator: interactor, user_info: Object, top_left: Point, sz: Dimension):void{
        this.damage_self(originator, user_info, top_left, sz);
    }
}
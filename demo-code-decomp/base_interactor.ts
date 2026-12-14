//TODO-whole class
class base_interactor{
    constructor(){

    }

    damage_self(): void{
        //TODO: implement damage_self
        
    }

    damage_self(originator: interactor, user_info: Object, top_left: Point, sz: Dimension){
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
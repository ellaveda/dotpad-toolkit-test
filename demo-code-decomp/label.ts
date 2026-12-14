//TODO add style manager, drawable, and dimension (don't need to add color or font to braille display?)

class label extends oneline_text_display{

    protected _opaque: boolean = false;
    opaque(): boolean {return this._opaque;}
    set_opaque(v:boolean): void {
        if (v != this._opaque){
            this._opaque = v;
            this.damage_self();
        }
    }

    protected _above_spacing: number = 3;
    above_spacing():number {return this._above_spacing;}
    set_above_spacing(as:number){
        this._above_spacing = as;
        this.calculate_size(); //fairly certain this way of calling methods is wrong and that i should write methods in a way that is able to be used by other classes
    }

    calculate_size():void{
        if(!this._autosize) return;
        set_intrinsic_h(this._metric.getAscent() + this._above_spacing + this._below_spacing);
    }

    constructor(_opaque: boolean = false, _above_spacing: number = 3){ // not sure this is all necessary
        super();
        this._opaque = _opaque;
        this._above_spacing = _above_spacing;
    }

}
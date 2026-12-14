//TODO add style manager, drawable, and dimension (don't need to add color or font to braille display?)

class label extends oneline_text_display{

    protected _opaque: boolean = false; //TODO: is opaque important?
    opaque(): boolean {return this._opaque;}
    set_opaque(v:boolean): void {
        if (v != this._opaque){
            this._opaque = v;
            this.damage_self();
        }
    }

    protected _above_spacing: number = 3; //TODO: are these defaults correct/useful
    above_spacing():number {return this._above_spacing;}
    set_above_spacing(as:number){
        this._above_spacing = as;
        this.calculate_size(); //fairly certain this way of calling methods is wrong and that i should write methods in a way that is able to be used by other classes
    }

    protected _below_spacing: number = 3;
    below_spacing():number {return this._below_spacing;}
    set_below_spacing(bs: number){
        this._below_spacing = bs;
        this.calculate_size();
    }

    calculate_size():void{
        if(!this._autosize) return;
        set_intrinsic_h(this._metric.getAscent() + this._above_spacing + this._below_spacing); //TODO: implement intrinsic h method
    }

    protected _autosize:boolean=true;
    autosize():boolean{return this._autosize;}
    set_autosize(a: boolean){
        var d: Dimension; //TODO: fix Dimension
        if (a==this._autosize){
            return;
        }
        this._autosize = a;
        if (a==true){ //TODO: implement size methods
            d = natural_size();
            set_h(this.d.height);
            set_w(this.d.width);
        }
    }

    //skipped font and color

    constructor();
    constructor(s: string);
    constructor(s: string, width: number); //also a version w/ font specification, but excluded
    constructor(x:number, y:number, s: string);
    constructor(x?:number, y?:number, s?: string, width?:number, _opaque?: boolean, _above_spacing?: number, _below_spacing?: number){ // not sure this is all necessary
        super(); //TODO - super(x,y,s)?
        this._x = x ?? 0;
        this._y = y ?? 0; 
        this._opaque = _opaque ?? false;
        this._above_spacing = _above_spacing ?? 3;
        this._below_spacing = _below_spacing ?? 3;
        //TODO - if x,y,s -- set_boxed(false)
        //TODO - if string width -- super (0,0,width, s, style_mangaer.default_font(), true) and set_boxed(false)
    }

    protected draw_self_local(d: drawable){ //TODO: implement "drawable" type
        var x,y:number;
        if(this.opaque()){
            d.fillRect(0,0,w()-1,h()-1); //TODO: implement w&h getters and confirm parameters' logic
        }

        if(this._autosize){
            d.drawString(text(), _h_spacing, this._above_spacing+_metric.getAscent()); //TODO: implement variables in base interactor
        } else { //TODO: confirm logic and implement _metric
            x = (w()-_metric.stringWidth(text()))/2;
            y = (h()-(_metric.getHeight() - _metric.getLeading()))/2;
            d.drawString(text(), x, y + _metric.getAscent);
        }

        if (boxed()){ //TODO: implement boxed()
            d.drawRect(0,0,w()-1,h()-1);
        }
    }

    set_text(t:string):void{
        super.set_text(t); //implement set_text()
        if(this._autosize){
            set_w(_metric.stringWidth(text()) + 2*_h_spacing); //TODO: change to dotpad constraints
        }

        this.damage_self();
    }

    intrinsic_constraints():number{
        if(this._autosize){
            return H; //TODO: make H a number
        } else {
            return 0;
        }
    }

    natural_size(): Dimension{
        var height:number = (_metric.getHeight()-_metric.getLeading()) + (2*_v_spacing);
        var width:number = (_metric.stringWidth(text()))+(2*_h_spacing);
        return new Dimension(width,height);
    }

    set_intrinsic_h(h:number):void{
        if((H & this.intrinsic_constraints()) != 0){
            super.set_intrinsic_h(h); //TODO - implement oneline version of set_intrinsic_h
        } else {
            set_h(h); //TODO: implement normal set_h
        }
    }

    

}
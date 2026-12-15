//TODO add style manager, drawable, and dimension (don't need to add color or font to braille display?)

class label extends oneline_text_display implements Dimension{

    //for dimension interface
    width:number = 0;
    height: number = 0;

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
        this.set_intrinsic_h(this._metric.getAscent() + this._above_spacing + this._below_spacing); //TODO: implement intrinsic h method
    }

    protected _autosize:boolean=true;
    autosize():boolean{return this._autosize;}
    set_autosize(a: boolean){
        var d: Dimension; 
        if (a==this._autosize){
            return;
        }
        this._autosize = a;
        if (a==true){ //TODO: implement size methods
            d = this.natural_size();
            set_h(d.height);
            set_w(d.width);
        }
    }

    //skipped font and color

    constructor();
    constructor(s: string);
    constructor(s: string, width: number); //also a version w/ font specification, but excluded
    constructor(s: string, x:number, y:number); //reordered parameters to put string first
    constructor(s?: string, x?:number, y?:number, width?:number, _opaque?: boolean, _above_spacing?: number, _below_spacing?: number){ // not sure this is all necessary
        super(s ?? '', x??0, y??0, width??10);
        this._opaque = _opaque ?? false;
        this._above_spacing = _above_spacing ?? 3;
        this._below_spacing = _below_spacing ?? 3;
        this.set_boxed(false);
    }

    protected draw_self_local(d: drawable){ //TODO: implement "drawable" type
        var x,y:number;
        if(this.opaque()){
            d.fillRect(0,0,w()-1,h()-1); //TODO: implement w&h getters and confirm parameters' logic
        }

        if(this._autosize){
            d.drawString(this.text(), this._h_spacing, this._above_spacing+this._metric.getAscent()); //TODO: implement variables in base interactor
        } else { //TODO: confirm logic and implement _metric
            x = (w()-this._metric.getStringWidth(this.text()))/2;
            y = (h()-(this._metric.getHeight() - this._metric.getLeading()))/2;
            d.drawString(this.text(), x, y + this._metric.getAscent());
        }

        if (this.boxed()){
            d.drawRect(0,0,w()-1,h()-1);
        }
    }

    set_text(t:string):void{
        super.set_text(t); //implement set_text()
        if(this._autosize){
            set_w(this._metric.getStringWidth(this.text()) + 2*this._h_spacing); //TODO: change to dotpad constraints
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
        var height:number = (this._metric.getHeight()-this._metric.getLeading()) + (2*this._v_spacing);
        var width:number = (this._metric.getStringWidth(this.text()))+(2*this._h_spacing);
        var d:Dimension = {height: height, width: width};
        return d;
    }

    set_intrinsic_h(h:number):void{
        if((H & this.intrinsic_constraints()) != 0){
            super.set_intrinsic_h(h); //TODO - implement oneline version of set_intrinsic_h
        } else {
            set_h(h); //TODO: implement normal set_h
        }
    }

}
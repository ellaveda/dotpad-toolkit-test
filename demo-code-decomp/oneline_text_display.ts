//TODO - add imports

class oneline_text_display extends base_interactor{
    protected have_focus: boolean = false;

    protected _v_spacing: number = 3;
    v_spacing():number{return this._v_spacing;}
    set_v_spacing(n: number):void{
        this._v_spacing = n;
        set_intrinsic_h(_metric.getHeight()-_metric.getLeading()+(2*this._v_spacing));
        
        this.damage_self();
    }

    protected _h_spacing:number = 3;
    h_spacing():number{return this._h_spacing;}
    set_h_spacing(n:number){
        this._h_spacing = n;
        set_w(_metric.stringWidth(text()) + 2*this._h_spacing);
    }

    protected FontMetrics = _metric; //TODO: can all mentions of _metric be ignored if we're constraining text to be 3x2

    //skipped font and color

    protected _text:string = "";
    text():string{return this._text;}
    set_text(txt: string):void{
        if(txt == null){
            txt = "";
        }
        set_selection(start_of_selection(),end_of_selection());
        this._text = txt;
        this.damage_self();
    }

    protected _x_adjust:number = 0;
    x_adjust():number{return this._x_adjust;}

    ensure_inside(pos:number):void{
        var pixel_pos:number;

        if(pos < 0){
            pos = 0;
        }

        if(pos > this.text().length()){
            pos = this.text().length();
        }

        var pixel_pos:number = _metric.stringWidth(text().substring(0,pos)); //TODO - really think this will just be Braille cell math and doesn't need a metric

        if(this._x_adjust + pixel_pos < this._h_spacing){
            this._x_adjust = - pixel_pos; //unclear if it's negative pixel pos or smth else?
            this.damage_self();
        } else if (this._x_adjust + pixel_pos > w() - 2*this._h_spacing){
            this._x_adjust = (w() - 2*this._h_spacing) - pixel_pos;
            this.damage_self();
        }
    }

    public static readonly NO_SELECTION: number = -1;
    public static readonly SELECT_END:number = -2;

    protected _start_of_selection:number = 0;
    start_of_selection():number{return this._start_of_selection;}

    protected _end_of_selection:number = 0;
    end_of_selection():number{return this._end_of_selection;}

    set_selection(start_loc:number, end_loc:number):void{
        var last_pos:number = this.text().length();
        
        if(start_loc>last_pos){
            start_loc = last_pos;
        }
        if(end_loc>last_pos){
            end_loc = last_pos;
        }
        if(start_loc<0 && start_loc!=oneline_text_display.NO_SELECTION){
            start_loc = 0;
        }
        if(end_loc<0 && end_loc!=oneline_text_display.NO_SELECTION){
            start_loc = 0;
        }

        if(start_loc == oneline_text_display.NO_SELECTION){
            end_loc = oneline_text_display.NO_SELECTION;
        }
        if(end_loc == oneline_text_display.NO_SELECTION){
            start_loc = oneline_text_display.NO_SELECTION;
        }

        if(start_loc == oneline_text_display.SELECT_END){
            start_loc = this.text().length();
        }
        if(end_loc == oneline_text_display.SELECT_END){
            end_loc = this.text().length();
        }

        
    }


}
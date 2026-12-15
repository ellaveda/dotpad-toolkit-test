//TODO - add imports

class oneline_text_display extends base_interactor{
    protected have_focus: boolean = false;

    protected _v_spacing: number = 3;
    v_spacing():number{return this._v_spacing;}
    set_v_spacing(n: number):void{
        this._v_spacing = n;
        set_intrinsic_h(this._metric.getHeight()-this._metric.getLeading()+(2*this._v_spacing));
        
        this.damage_self();
    }

    protected _h_spacing:number = 3;
    h_spacing():number{return this._h_spacing;}
    set_h_spacing(n:number){
        this._h_spacing = n;
        set_w(this._metric.getStringWidth(this.text()) + 2*this._h_spacing);
    }

    protected _metric:FontMetrics = new FontMetrics; //TODO: can all mentions of _metric be ignored if we're constraining text to be 3x2

    //skipped font and color

    protected _text:string = "";
    text():string{return this._text;}
    set_text(txt: string):void{
        if(txt == null){
            txt = "";
        }
        this.set_selection(this.start_of_selection(),this.end_of_selection());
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

        if(pos > this.text().length){
            pos = this.text().length;
        }

        var pixel_pos:number = this._metric.getStringWidth(this.text().substring(0,pos)); //TODO - really think this will just be Braille cell math and doesn't need a metric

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
        var last_pos:number = this.text().length;
        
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
            start_loc = this.text().length;
        }
        if(end_loc == oneline_text_display.SELECT_END){
            end_loc = this.text().length;
        }

        if(end_loc < start_loc){
            var temp:number = end_loc;
            end_loc = start_loc;
            start_loc = temp;
        }

        if(start_loc>last_pos) {
            start_loc = last_pos;
        }
        if(end_loc>last_pos){
            end_loc = last_pos;
        }
        if(start_loc<0 && start_loc != oneline_text_display.NO_SELECTION){
            start_loc = 0;
        }
        if(end_loc<0 && end_loc != oneline_text_display.NO_SELECTION){
            end_loc = 0;
        }

        if (start_loc != this._start_of_selection || this._end_of_selection){
            this._start_of_selection = start_loc;
            this._end_of_selection = end_loc;

            if(start_loc != oneline_text_display.NO_SELECTION && start_loc == end_loc){
                this.ensure_inside(start_loc);
            }

            this.damage_self();
        }

    }

    public static readonly BOXED:number = FIRST_FREE_FLAG; //TODO: implement flags in interactor

    boxed():boolean{
        return flag_is_set(oneline_text_display.BOXED); //TODO: implement flag_is_set
    }

    set_boxed(bxv: boolean):void{
        if (bxv != this.boxed()){
            set_flag_bit(oneline_text_display.BOXED,bxv) //TODO:implement set_flag_bit
            this.damage_self();
        }
    }

    constructor(init_str:string);
    constructor(init_str:string,xv:number,yv:number)
    constructor(init_str:string,xv:number,yv:number,wv:number); // used to have boxed:boolean instead of wv:number
    constructor(init_str:string,xv?:number,yv?:number,wv?:number,boxed?:boolean){
        super(); //potentially add xv??0,yv??0,wv??10,h_v=10 as parameters
        this.set_text(init_str);
        this.set_boxed(boxed ?? true);
        this.set_selection(oneline_text_display.NO_SELECTION, oneline_text_display.NO_SELECTION);
        set_w(wv ?? (this._metric.getStringWidth(this.text())+2*this._h_spacing));
    }

    intrinsic_constraints():number{return H;}

    protected draw_self_local(d:drawable):void{
        var x_pos,y_pos,wid,sel_pos:number;
        var front:string = ''; //TODO: check if "null" for this is important or if empty string is ok
        var selection:string = '';
        var back:string = ''; //TODO: see above
        var cs:style = style_manager.current_style(); //TODO: implement style manager
        var dvs:number = cs.drawable_vertical_space(); //TODO: implement drawable_vertical_space -- or just drawable in general
        var dhs:number = cs.drawable_horizontal_space();
        //skipped color pair

        if((this._v_spacing>=dvs)&&(this._h_spacing>=dhs)){
            cs.drawable_prepare_rect(d,0,0,w(),h(),false,true);

            d.fillRect(dhs,dvs,w()-(2*dhs),h()-(2*dvs)); //TODO: consider replacing with some type of clearing function? unsure if fill rect is important for Braille displays/hard copies
        } else {
            d.fillRect(0,0,w()-1,h()-1);
        }

        if((this._text == null) && (this._text === "")){
            if(this.boxed()){
                d.drawRect(0,0,w()-1,h()-1);
                return;
            }
        }

        if(this.start_of_selection() == oneline_text_display.NO_SELECTION){
            front = this.text();
        } else {
            if(this.start_of_selection()>this.text().length){
                this.set_selection(this.text().length,this.end_of_selection());
            }
            if(this.start_of_selection()>0){
                front = this.text().substring(0,this.start_of_selection());
            }
            if(this.end_of_selection() - this.start_of_selection() > 0){
                selection = this.text().substring(this.start_of_selection(),this.end_of_selection());
            }
            if(this.end_of_selection() < this.text().length){
                back = this.text().substring(this.end_of_selection(),this.text().length);
            }
        }

        x_pos = this._h_spacing + this.x_adjust();
        y_pos = this._v_spacing + this._metric.getAscent();
        sel_pos = x_pos;

        if((front != null) && !(front === '')){
            d.drawString(front,x_pos, y_pos);
            x_pos += this._metric.getStringWidth(front);
            sel_pos = x_pos;
        }

        if(((selection != null)&&!(selection === '')) && this.have_focus){
            wid = this._metric.getStringWidth(selection);
            d.fillRect(x_pos,this._v_spacing, wid, h()-2*this._v_spacing);
            d.drawString(selection, x_pos, y_pos);

            x_pos += wid;
        }

        if((back != null) && !(back === '')){
            d.drawString(back, x_pos,y_pos);
        }

        if(this.start_of_selection()!=oneline_text_display.NO_SELECTION && this.start_of_selection() == this.end_of_selection() && this.have_focus){
            d.drawLine(sel_pos,this._v_spacing,sel_pos,h()-this._v_spacing);
        }

        if(this.boxed()){
            d.drawRect(0,0,w()-1,h()-1);
        }
    }
}
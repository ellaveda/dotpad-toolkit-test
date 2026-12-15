interface Dimension{
    height: number;
    width: number;
}

class FontMetrics{
    protected readonly ASCENT: number = 3;
    protected readonly HEIGHT: number = 3;
    protected readonly LEADING: number = 1;
    protected stringWidth: number;

    constructor();
    constructor(str?:string){
        var numChar:number = str?.length ?? 0;
        this.stringWidth = numChar*2;
    }

    getAscent():number{return this.ASCENT;}

    getHeight():number{return this.HEIGHT;}

    getLeading():number{return this.LEADING;}

    getStringWidth(str:string):number{return str.length*2;}

}
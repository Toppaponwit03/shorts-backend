
class Color {
    color: string;
    constructor({color}: { color: string }){
        this.color = color;
    }

    isValid(): boolean{
        return this.color.trim().length > 0;
    }
}

export default Color;
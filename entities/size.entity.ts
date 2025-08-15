
type SizeType = {
    size: string;
};

class Size {
    size: string;
    constructor({ size }: SizeType){
        this.size = size;
    }

    isValid(): boolean{
        return this.size.trim().length > 0;
    }
}

export default Size;
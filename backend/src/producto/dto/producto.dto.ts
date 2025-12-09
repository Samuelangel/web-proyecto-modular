import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { IsNotBlank } from "src/decorators/is-not-blank.decorator";

export class ProductoDto{
    
    @IsString()
    @IsNotEmpty()
    @IsNotBlank({message: 'el nombre no puede estar vacio'})
    nombre?: string;

    @IsNumber()
    @IsNotEmpty()
    @Min(10)
    precio?: number;
}
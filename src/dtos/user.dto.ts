import z, { email } from 'zod';
import { userSchema } from '../types/user.type';

export const createUserDto=userSchema.pick(
    {
        firstName:true,
        lastName:true,
        email:true,
        userName:true,
        password:true
    }
).extend( //add new atrribute to schema
    {
        confirmPassword:z.string().min(6)
    }
).refine( //extra validation from existing attributes
    (data)=> data.password === data.confirmPassword,
    {
        message:"password &confirmPassword do not match",
        path:["confirmPassword"]//throws error
    }
)

export type createUserDto=z.infer<typeof createUserDto>;

export const LoginUserDto=z.object({
    email:z.email(),
    password:z.string().min(6)
})
export type LoginUserDto=z.infer<typeof LoginUserDto>;
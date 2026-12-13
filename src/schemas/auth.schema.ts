import * as zod from "zod";


export const registerSchema = zod.object({
  name: zod
    .string("name must be text")
    .nonempty("name is required")
    .min(3, "min length is 3 chars")
    .max(10, "max length is 10 chars"),
  email: zod.email("invalid email").nonempty("email is required"),

  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      `password must contain 1 number (0-9) password must contain 1 uppercase letters password must contain 1 lowercase 
      letters password must contain 1 non-alpha numeric number password is 8-16 characters with no space`,
    ),
  rePassword: zod.string().nonempty("rePassword is required"),
  phone: zod
    .string()
    .nonempty("phone is required")
    .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),
}).refine((obj)=>{
    return obj.rePassword === obj.password
},{
    error:"password and rePassword not match",
    path:['rePassword']
});

export type registerSchemaType = zod.infer<typeof registerSchema>



// ------------------------------------------------Signin Schema-----------------------------------
export const signInSchema = zod.object({

  email: zod.email("invalid email").nonempty("email is required"),

  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      `password must contain 1 number (0-9) password must contain 1 uppercase letters password must contain 1 lowercase 
      letters password must contain 1 non-alpha numeric number password is 8-16 characters with no space`,
    ),

});

export type signInSchemaType = zod.infer<typeof signInSchema>

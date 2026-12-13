

import * as zod from "zod";
export const checkOutSchema = zod.object({

  details: zod.string().nonempty("details is required"),

  phone: zod
    .string()
    .nonempty("phone is required")
    .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),
    city: zod.string().nonempty("city is required"),

});

export type checkOutSchemaType = zod.infer<typeof checkOutSchema>

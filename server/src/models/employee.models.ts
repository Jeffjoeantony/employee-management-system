import z from "zod";

export const  createEmployeeSchema = z.object({
    userId: z.string().uuid("Invalid user ID"),

    departmentId: z
    .string()
    .uuid("Invalid department ID")
    .optional(),

    phone: z
    .string()
    .min(10, "Phone must be atleast 10 digits"),

    address: z
    .string()
    .min(3, "Address is required"),

    salary: z
    .number()
    .int("Salary must be a whole number")
    .min(0, "Salary cannot be negative")
})

export const updateEmployeeSchema= createEmployeeSchema.partial();
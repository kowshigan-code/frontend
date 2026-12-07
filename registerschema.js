import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    age: z.number().min(18, "Must be at least 18")
});
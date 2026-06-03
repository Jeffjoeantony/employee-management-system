import { eq, ilike, or, count, SQL } from "drizzle-orm";
import { db } from "../db/index.ts";
import { employees, users, departments } from "../db/index.ts";

export const createEmployeeService = async(
    data: {
        userId: string,
        departmentId?: string;
        phone: string;
        address: string;
        salary: number;
    }
) => {
    const existingUser = await db 
    .select()
    .from(users)
    .where(eq(users.id, data.userId))

    if(existingUser.length===0){
        throw new Error("User not found");
    }

    if(data.departmentId){
        const existingDepartment = await db
        .select()
        .from(departments)
        .where(eq(departments.id, data.departmentId))

        if(existingDepartment.length === 0){
            throw new Error("Department not found")
        }
    }

    const created = await db
    .insert(employees)
    .values(data)
    .returning();

    return created [0];
}

export const getAllEmployeesService = async (
    search?: string,
    limit: number = 10,
    offset: number = 0
) => {
    // Build optional WHERE clause for search
    const searchFilter: SQL | undefined = search
        ? or(
            ilike(users.name, `%${search}%`),
            ilike(users.email, `%${search}%`),
            ilike(employees.phone, `%${search}%`)
          )
        : undefined;

    const [rows, totalResult] = await Promise.all([
        db
            .select({
                id: employees.id,
                userId: employees.userId,
                departmentId: employees.departmentId,
                phone: employees.phone,
                address: employees.address,
                salary: employees.salary,
                joiningDate: employees.joiningDate,
                createdAt: employees.createdAt,
                name: users.name,
                email: users.email,
                role: users.role,
            })
            .from(employees)
            .innerJoin(users, eq(employees.userId, users.id))
            .where(searchFilter)
            .limit(limit)
            .offset(offset),
        db
            .select({ total: count() })
            .from(employees)
            .innerJoin(users, eq(employees.userId, users.id))
            .where(searchFilter),
    ]);

    return {
        rows,
        total: totalResult[0]?.total ?? 0,
    };
};

export const getEmployeeByIdService = async (id: string) => {
    let result = await db
        .select()
        .from(employees)
        .where(eq(employees.id, id));

    if (result.length === 0) {
        result = await db
            .select()
            .from(employees)
            .where(eq(employees.userId, id));
    }

    if (result.length === 0) {
        throw new Error("Employee not found");
    }
    return result[0];
}

export const updateEmployeeService = async (id: string, data: any) => {
    const updated = await db
    .update(employees)
    .set(data)
    .where(eq(employees.id,id))
    .returning();

    if(updated.length === 0){
        throw new Error("Employee not found")
    }
    return updated[0]
}

 export const deleteEmployeeService = async(id: string) => {
    const deleted = await db
    .delete(employees)
    .where(eq(employees.id,id))
    .returning();

    if(deleted.length === 0){
        throw new Error (
            "Employee not found"
        )
    }

    return{
        message:"Employee deleted successfully"
    }
 }
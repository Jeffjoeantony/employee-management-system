import { pool } from "../clients/index.ts";

export class SalaryService {

  static async generateSalary(
    employeeId: string,
    month: string,
    bonus = 0,
    deductions = 0
  ) {

    // check employee exists
    const employeeResult =
      await pool.query(
        `
        SELECT * FROM employees
        WHERE id = $1
        `,
        [employeeId]
      );

    if (
      employeeResult.rows.length === 0
    ) {
      throw new Error(
        "Employee not found"
      );
    }

    const employee =
      employeeResult.rows[0];

    // prevent duplicate salary
    const existing =
      await pool.query(
        `
        SELECT * FROM salary_records
        WHERE employee_id = $1
        AND month = $2
        `,
        [employeeId, month]
      );

    if (existing.rows.length > 0) {
      throw new Error(
        "Salary already generated for this month"
      );
    }

    const baseSalary =
      employee.salary;

    const net =
      baseSalary +
      bonus -
      deductions;

    const result =
      await pool.query(
        `
        INSERT INTO salary_records(
          employee_id,
          month,
          base_salary,
          bonus,
          deductions,
          net
        )
        VALUES($1,$2,$3,$4,$5,$6)
        RETURNING *
        `,
        [
          employeeId,
          month,
          baseSalary,
          bonus,
          deductions,
          net
        ]
      );

    return result.rows[0];
  }

  static async getAllSalary() {

    const result =
      await pool.query(`
        SELECT *
        FROM salary_records
        ORDER BY created_at DESC
      `);

    return result.rows;
  }

  static async getEmployeeSalary(
    employeeId: string
  ) {

    const result =
      await pool.query(
        `
        SELECT *
        FROM salary_records
        WHERE employee_id = $1
        ORDER BY created_at DESC
        `,
        [employeeId]
      );

    return result.rows;
  }

  static async markSalaryPaid(
    salaryId: string
  ) {

    const result =
      await pool.query(
        `
        UPDATE salary_records
        SET
          status = 'paid',
          paid_at = now()
        WHERE id = $1
        RETURNING *
        `,
        [salaryId]
      );

    if (
      result.rows.length === 0
    ) {
      throw new Error(
        "Salary record not found"
      );
    }

    return result.rows[0];
  }
}
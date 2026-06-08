import { pool } from "../clients/index.ts";

/**
 * Resolves an input ID to the actual employees.id.
 * Accepts either:
 *   - employees.id  (direct employee primary key)
 *   - users.id      (the user_id stored on the employee row)
 * Throws if no matching employee is found.
 */
async function resolveEmployeeId(input: string): Promise<string> {
  // First try it as employees.id (direct PK)
  const byId = await pool.query(
    `SELECT id FROM employees WHERE id = $1`,
    [input]
  );
  if (byId.rows.length) return byId.rows[0].id;

  // Fall back: treat input as users.id (user_id column on employees)
  const byUserId = await pool.query(
    `SELECT id FROM employees WHERE user_id = $1`,
    [input]
  );
  if (byUserId.rows.length) return byUserId.rows[0].id;

  throw new Error("Employee not found");
}

export const checkInService = async (employeeId: string) => {
  const resolvedId = await resolveEmployeeId(employeeId);

  const today = new Date().toISOString().split("T")[0];
  const time = new Date().toTimeString().split(" ")[0];

  const existing = await pool.query(
    `
    SELECT * FROM attendance
    WHERE employee_id = $1 AND date = $2 AND check_out IS NULL
    `,
    [resolvedId, today]
  );

  if (existing.rows.length) {
    throw new Error("Employee already has an active check-in");
  }

  const result = await pool.query(
    `
    INSERT INTO attendance
    (employee_id, date, check_in, status)
    VALUES ($1, $2, $3, 'present')
    RETURNING *
    `,
    [resolvedId, today, time]
  );

  return result.rows[0];
};

export const checkOutService = async (
  employeeId: string
) => {
  const resolvedId = await resolveEmployeeId(employeeId);

  const result = await pool.query(
    `
    UPDATE attendance
    SET
      check_out = NOW(),
      status = 'absent'
    WHERE employee_id = $1
      AND date = CURRENT_DATE
      AND check_out IS NULL
    RETURNING *;
    `,
    [resolvedId]
  );

  if (!result.rows.length) {
    throw new Error("No active attendance found");
  }

  return result.rows[0];
};

export const getAllAttendanceService = async (limit: number = 10, offset: number = 0) => {
  const [data, countResult] = await Promise.all([
    pool.query(
      `SELECT * FROM attendance ORDER BY date DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    ),
    pool.query(`SELECT COUNT(*) AS total FROM attendance`),
  ]);

  return {
    rows: data.rows,
    total: Number(countResult.rows[0]?.total ?? 0),
  };
};

export const getEmployeeAttendanceService = async (
  employeeId: string,
  limit: number = 10,
  offset: number = 0
) => {
  const [data, countResult] = await Promise.all([
    pool.query(
      `SELECT * FROM attendance WHERE employee_id = $1 ORDER BY date DESC LIMIT $2 OFFSET $3`,
      [employeeId, limit, offset]
    ),
    pool.query(
      `SELECT COUNT(*) AS total FROM attendance WHERE employee_id = $1`,
      [employeeId]
    ),
  ]);

  return {
    rows: data.rows,
    total: Number(countResult.rows[0]?.total ?? 0),
  };
};

export const manualAttendanceService = async (
  employeeId: string,
  date: string,
  status: string
) => {
  const result = await pool.query(
    `
    INSERT INTO attendance
    (employee_id, date, status)
    VALUES ($1, $2, $3)
    RETURNING *
    `,
    [employeeId, date, status]
  );

  return result.rows[0];
};

export const updateAttendanceService = async (
  id: string,
  fields: Partial<{ date: string; check_in: string; check_out: string; status: string }>
) => {
  const updates: string[] = [];
  const values: unknown[] = [];
  let idx = 1;

  if (fields.date !== undefined) { updates.push(`date = $${idx++}`); values.push(fields.date); }
  if (fields.check_in !== undefined) { updates.push(`check_in = $${idx++}`); values.push(fields.check_in); }
  if (fields.check_out !== undefined) { updates.push(`check_out = $${idx++}`); values.push(fields.check_out); }
  if (fields.status !== undefined) { updates.push(`status = $${idx++}`); values.push(fields.status); }

  if (updates.length === 0) {
    throw new Error("No fields provided for update");
  }

  values.push(id);
  const result = await pool.query(
    `UPDATE attendance SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`,
    values
  );

  if (result.rows.length === 0) {
    throw new Error("Attendance record not found");
  }

  return result.rows[0];
};

export const deleteAttendanceService = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM attendance WHERE id = $1 RETURNING *`,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Attendance record not found");
  }

  return { message: "Attendance record deleted", record: result.rows[0] };
};
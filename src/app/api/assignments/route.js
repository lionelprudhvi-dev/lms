import { authorizeRequest, jsonSuccess, jsonError } from '@/lib/api-response';
import { query } from '@/lib/db';

export async function GET(request) {
  try {
    const auth = await authorizeRequest(request);
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(request.url);
    const batchId = searchParams.get('batch_id');

    let sql = `
      SELECT e.id, e.id as exam_id, e.batch_id,
             e.start_time as start_window, e.end_time as end_window,
             e.name as exam_title, e.total_marks, e.duration_minutes, e.status,
             b.name as batch_name, c.name as course_name,
             (SELECT COUNT(*) FROM exam_assignments ea WHERE ea.exam_id = e.id) as assigned_count
      FROM examinations e
      LEFT JOIN batches b ON b.id = e.batch_id
      LEFT JOIN courses c ON c.id = COALESCE(e.course_id, b.course_id)
      WHERE e.organization_id = $1
    `;
    const params = [auth.user.organization_id];

    if (batchId) {
      params.push(batchId);
      sql += ` AND e.batch_id = $${params.length}`;
    }

    sql += ` ORDER BY e.created_at DESC`;

    const res = await query(sql, params);
    return jsonSuccess(res.rows);
  } catch (err) {
    return jsonError(err.message, 500);
  }
}

export async function POST(request) {
  try {
    const auth = await authorizeRequest(request);
    if (!auth.authorized) return auth.response;

    const body = await request.json();
    const { exam_id, batch_id, start_window, end_window } = body;

    if (!exam_id || !batch_id || !start_window || !end_window) {
      return jsonError('Exam, batch, and time window are required', 400);
    }

    const examRes = await query(
      `UPDATE examinations
       SET batch_id = $1, start_time = $2, end_time = $3, updated_at = CURRENT_TIMESTAMP
       WHERE id = $4 AND organization_id = $5
       RETURNING *`,
      [batch_id, start_window, end_window, exam_id, auth.user.organization_id]
    );

    if (examRes.rows.length === 0) {
      return jsonError('Examination not found', 404);
    }

    await query(
      `INSERT INTO exam_assignments (exam_id, student_id)
       SELECT $1, bs.student_id
       FROM batch_students bs
       WHERE bs.batch_id = $2
       ON CONFLICT (exam_id, student_id) DO NOTHING`,
      [exam_id, batch_id]
    );

    return jsonSuccess(examRes.rows[0], 'Assignment scheduled successfully', 201);
  } catch (err) {
    return jsonError(err.message, 500);
  }
}

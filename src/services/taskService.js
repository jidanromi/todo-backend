const { poolPromise, sql } = require("../config/db");

const getAllTasks = async () => {
    const pool = await poolPromise;
    const result = await pool
        .request()
        .query("SELECT * FROM Tasks ORDER BY CreatedAt DESC");
    return result.recordset;
};

const createTask = async (title) => {
    const pool = await poolPromise;

    const result = await pool
        .request()
        .input("Title", sql.NVarChar, title)
        .query(`
      INSERT INTO Tasks (Title)
      OUTPUT INSERTED.*
      VALUES (@Title)
    `);

    return result.recordset[0];
};

const updateTask = async (id, data) => {
    const pool = await poolPromise;

    const result = await pool
        .request()
        .input("Id", sql.UniqueIdentifier, id)
        .input("Title", sql.NVarChar, data.title)
        .input("IsCompleted", sql.Bit, data.isCompleted)
        .query(`
      UPDATE Tasks
      SET
        Title = @Title,
        IsCompleted = @IsCompleted,
        UpdatedAt = GETDATE()
      OUTPUT INSERTED.*
      WHERE Id = @Id
    `);

    return result.recordset[0];
};

const deleteTask = async (id) => {
    const pool = await poolPromise;

    const result = await pool
        .request()
        .input("Id", sql.UniqueIdentifier, id)
        .query("DELETE FROM Tasks WHERE Id = @Id");

    return result.rowsAffected[0] > 0;
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
};

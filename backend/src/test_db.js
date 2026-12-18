const pool = require(`./config/db`)

async function getDepartments(){
    try{
        const result = await pool.query('select * from departments');
        console.log(result.rows);
    } catch(error){
        console.error('database error',error.message)
    }finally {
        await pool.end();
    }
}

getDepartments()
import pool from "../db/config.js";

const GET = async(req, res) => {
    const users = await pool.query("select * from users")

    res.status(200).json({
        status:200,
        data:users.rows
    })
}

const POST = async(req, res) =>{
    const {name, age, phone, email, password} = req.body
    
    if (!name) {
        return res.status(400).json({message: "Name bosh bolishi mumkin emas"})
    }
    if (!age) {
        return res.status(400).json({message: "Agega raqam kiriting bosh bolishi mumkin emas"})
    }
    if (!email) {
        return res.status(400).json({message: "Email bosh bolishi mumkin emas"})
    }
    if (!phone) {
        return res.status(400).json({message: "Phonega raqam kiriting bosh bolishi mumkin emas"})
    }
    if (!password) {
        return res.status(400).json({message: "Password bosh bolishi mumkin emas"})
    }


    await pool.query("insert into users(name, age, phone, email, password) values($1, $2, $3, $4, $5)", [name, age, phone, email, password])

    res.status(201).json({
        status: 201,
        message: "User created"
    })
}

const PUT = async (req, res) => {
    const {id} = req.params

    let str = ""
    let i = 1
    let arr = []

    for (const el in req.body) {
        arr.push(req.body[el])
        str += el + "=" + "$" + i + ","
        i += 1
    }
    str = str.split("")
    str.splice(str.length-1, 1)
    str = str.join("")
    arr.push(+id)

    await pool.query(`update users set ${str} where id=$${i}`, arr)

    res.status(201).json({
        status: 201,
        message: "User update seccessfull"
    })
}

const DELETE = async (req, res) => {
    const {id} = req.params

    await pool.query("delete from users where id=$1", [+id])

    res.status(200).json({
        status: 200,
        message: "User delete seccessfull"
    })
}
export default {
    GET, 
    POST,
    PUT,
    DELETE
}
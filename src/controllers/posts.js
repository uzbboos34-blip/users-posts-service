import pool from "../db/config.js";

const GET = async (req, res) => {
    
    const posts = await pool.query("select posts.id, posts.title, posts.description, posts.userId, users.name, users.email from users LEFT JOIN posts ON users.id=posts.userId")
    res.status(200).json({
        status:200,
        data:posts.rows
    })
}

const POST = async (req, res) =>{
    const { title, description, userId } = req.body;

    if (!title) {
        return res.status(400).json({message: "Title bosh bolishi mumkin emas"})
    }
    if (!userId) {
        return res.status(400).json({message: "UserIdga raqam kiriting bosh bolishi mumkin emas"})
    }

    await  pool.query("insert into posts(title, description, userId) values ($1, $2, $3)", [title, description, userId])
    
    res.status(201).json({
        status: 201,
        message: "Posts created"
    })
}

const PUT = async (req, res) =>{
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

    await pool.query(`update posts set ${str} where id=$${i}`, arr)

    res.status(201).json({
        status: 201,
        message: "Post update seccessfull"
    })
}

const DELETE = async (req, res) => {
    const {id} = req.params

    await pool.query("delete from posts where id=$1", [+id])

    res.status(200).json({
        status: 200,
        message: "Post delete seccessfull"
    })
}

export default{
    GET,
    POST,
    PUT,
    DELETE
}
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql.createConnection({
	user:"sql12831630",
	password:"sIkIpGsgJ2",
	host:"sql12.freesqldatabase.com",
	database:"sql12831630"
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post("/ss", upload.single("file"),(req,res)=>{
		let sql ="insert into student values(?,?,?,?,?)";
		let data = [req.body.rno, req.body.name,req.body.marks, req.file.buffer, req.file.mimetype];
		console.log(data);
		con.execute(sql,data,(error, response)=>{
			if(error)
				res.send(error);
			else
				res.send(response);
		});
});

app.get("/gs",(req,res)=>{
		let sql ="select rno, name , marks, file, mime from student";
		con.execute(sql,(error, response)=>{
			if(error)
				res.send(error);
			else{
				let alldata = response.map((e)=>{
					return{
						rno:e.rno,
						name:e.name,
						marks:e.marks,
						file:e.file.toString("base64"),
						mime:e.mime
					};
				})
				res.send(alldata);
			}
		});
});

app.delete("/ds",(req,res)=>{
		let sql ="delete from student where rno = ?";
		let data = [req.body.rno];
		console.log(data);
		con.execute(sql,data,(error, response)=>{
			if(error)
				res.send(error);
			else
				res.send(response);
		});
});

app.listen(9000,()=>{
	console.log("ready @ 9000");
});

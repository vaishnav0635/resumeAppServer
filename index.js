// import json-server
const jsonServer=require('json-server')
// create server fore resume Generator
const resumeServer=jsonServer.create()
// connect with db
const router=jsonServer.router('db.json')

// middleware
const middleware = jsonServer.defaults()

const PORT =3000 || process.env.PORT

// uses middleware json
resumeServer.use(middleware)
//  define client request to db.json
resumeServer.use(router)

resumeServer.listen(PORT,()=>{
    console.log(`Resume-Builder Server started running at PORT:${PORT}...and waiting for client request` );
})
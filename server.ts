import { createServer } from 'http'
import next from 'next'
import { Server } from 'socket.io'

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = 3000

const app = next({ dev, hostname, port })
const handler = app.getRequestHandler()

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    handler(req, res)
  })

  const io = new Server(httpServer, {
    cors: {
      origin: '*'
    }
  })

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    socket.on('message', (msg) => {
      console.log(msg)
      io.emit('message', msg)
    })

    socket.on('disconnect', () => {
      console.log('User disconnected')
    })
  })

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
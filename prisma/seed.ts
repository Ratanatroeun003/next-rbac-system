import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs';
import 'dotenv/config'

async function main() {
  try {
    const passwordHash = await hash('ratana@123', 10)
    const username = 'ratana'
    await prisma.user.create({
      data: { username: username, password: passwordHash, role: 'SUPER_ADMIN' }
    })
  } catch (error) {
    console.log(error)
  }
}
main()




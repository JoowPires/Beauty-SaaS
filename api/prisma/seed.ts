// api/prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando o Seed...');

  // 1. Vamos criar uma senha criptografada padrão ("123456")
  // O número 10 é o "custo" do processamento (Salt)
  const passwordHash = await bcrypt.hash('123456', 10);

  // 2. Criar o Salão (Tenant) com tudo dentro
  const salon = await prisma.salon.create({
    data: {
      name: 'Beauty SaaS Demo',
      slug: 'beauty-demo',
      
      // Criando profissionais JÁ com email e senha
      professionals: {
        create: [
          { 
            name: 'Ana Cabelos', 
            email: 'ana@salao.com', 
            password: passwordHash 
          },
          { 
            name: 'João Barbeiro', 
            email: 'joao@salao.com', 
            password: passwordHash 
          },
        ],
      },
      
      // Criando Serviços
      services: {
        create: [
          { name: 'Corte Masculino', durationMin: 45, price: 50.00 },
          { name: 'Manicure', durationMin: 60, price: 35.00 },
        ],
      },
      
      // Criando Cliente Fictício
      customers: {
        create: [
          { name: 'Cliente Teste', phone: '11999999999' },
        ],
      },
    },
    include: {
      professionals: true,
      services: true,
      customers: true,
    },
  });

  console.log('✅ Seed completo!');
  console.log('-------------------');
  console.log(`🏢 Salão ID: ${salon.id}`);
  console.log('-------------------');
  console.log('🔑 USUÁRIOS PARA TESTE:');
  console.log('   Email: ana@salao.com  | Senha: 123456');
  console.log('   Email: joao@salao.com | Senha: 123456');
  console.log('-------------------');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
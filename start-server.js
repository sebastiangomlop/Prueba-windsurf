// Script para iniciar el servidor con verificación de puerto
const { spawn, exec } = require('child_process');

const PORT = 3001;

// Función para verificar si el puerto está en uso
function checkPort(port) {
  return new Promise((resolve) => {
    exec(`netstat -ano | findstr :${port}`, (error, stdout) => {
      if (stdout.trim()) {
        // Puerto en uso, extraer PID
        const lines = stdout.trim().split('\n');
        const pids = lines
          .filter(line => line.includes('LISTENING'))
          .map(line => {
            const parts = line.trim().split(/\s+/);
            return parts[parts.length - 1];
          })
          .filter(pid => pid && !isNaN(pid));
        
        resolve(pids);
      } else {
        resolve([]);
      }
    });
  });
}

// Función para terminar procesos
function killProcesses(pids) {
  return Promise.all(
    pids.map(pid => 
      new Promise((resolve) => {
        exec(`taskkill /PID ${pid} /F`, (error) => {
          console.log(`Terminando proceso PID ${pid}...`);
          resolve();
        });
      })
    )
  );
}

// Función principal
async function startServer() {
  console.log(`🔍 Verificando puerto ${PORT}...`);
  
  const pids = await checkPort(PORT);
  
  if (pids.length > 0) {
    console.log(`⚠️  Puerto ${PORT} en uso por procesos: ${pids.join(', ')}`);
    console.log('🔧 Liberando puerto...');
    await killProcesses(pids);
    
    // Esperar un momento para que se libere el puerto
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log(`✅ Puerto ${PORT} disponible`);
  console.log('🚀 Iniciando servidor Bun...');
  
  // Iniciar el servidor
  const server = spawn('bun', ['run', 'server.js'], {
    stdio: 'inherit',
    shell: true
  });
  
  server.on('error', (err) => {
    console.error('❌ Error al iniciar el servidor:', err);
  });
  
  server.on('close', (code) => {
    console.log(`🛑 Servidor terminado con código: ${code}`);
  });
}

startServer().catch(console.error);
